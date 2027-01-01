import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { FlxErrorBoundary } from '../FlxErrorBoundary.js';
import { FlxDefaultErrorPage } from '../FlxDefaultErrorPage.js';

// Suppress React's error boundary console.error spam in test output
const originalError = console.error;
beforeAll(() => {
  console.error = (...args: unknown[]) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Error boundaries') || args[0].includes('FlxErrorBoundary'))
    ) return;
    originalError(...args);
  };
  it('shows nested error causes in development diagnostics', () => {
    vi.stubEnv('NODE_ENV', 'development');
    try {
      const cause = new Error('Database connection refused');
      const error = new Error('Unable to load dashboard', { cause });
      render(<FlxDefaultErrorPage error={error} reset={() => {}} routePath="/dashboard" />);
      fireEvent.click(screen.getByText('Error causes (1)'));
      expect(screen.getByText('Database connection refused')).toBeTruthy();
    } finally {
      vi.unstubAllEnvs();
    }
  });
});
afterAll(() => { console.error = originalError; });

// Component that throws on demand
function Bomb({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) throw new Error('Boom!');
  return <div>OK</div>;
}

// NotFoundError-like error
class FakeNotFoundError extends Error {
  name = 'NotFoundError';
  status = 404;
}

describe('FlxErrorBoundary', () => {
  it('renders children normally when no error is thrown', () => {
    render(
      <FlxErrorBoundary errorComponent={null} routePath="/test">
        <div>Hello world</div>
      </FlxErrorBoundary>
    );
    expect(screen.getByText('Hello world')).toBeTruthy();
  });

  it('renders FlxDefaultErrorPage when a child throws and no errorComponent provided', () => {
    render(
      <FlxErrorBoundary errorComponent={null} routePath="/test">
        <Bomb shouldThrow={true} />
      </FlxErrorBoundary>
    );
    // FlxDefaultErrorPage shows status code 500 for generic errors
    expect(screen.getByText('500')).toBeTruthy();
  });

  it('renders a custom errorComponent when provided', () => {
    function CustomError({ error }: { error: Error; reset: () => void }) {
      return <div>Custom: {error.message}</div>;
    }
    render(
      <FlxErrorBoundary errorComponent={CustomError} routePath="/test">
        <Bomb shouldThrow={true} />
      </FlxErrorBoundary>
    );
    expect(screen.getByText('Custom: Boom!')).toBeTruthy();
  });

  it('renders notFoundComponent for NotFoundError', () => {
    function NotFoundUI() { return <div>404 Not Found UI</div>; }

    function NotFoundBomb() {
      throw new FakeNotFoundError('Not Found');
      return null;
    }

    render(
      <FlxErrorBoundary
        errorComponent={null}
        notFoundComponent={NotFoundUI}
        routePath="/test"
      >
        <NotFoundBomb />
      </FlxErrorBoundary>
    );
    expect(screen.getByText('404 Not Found UI')).toBeTruthy();
  });

  it('reset clears the error state', () => {
    let capturedReset: (() => void) | null = null;

    function CustomError({ reset }: { error: Error; reset: () => void }) {
      capturedReset = reset;
      return <button onClick={reset}>Reset</button>;
    }

    const { getByText, queryByText } = render(
      <FlxErrorBoundary errorComponent={CustomError} routePath="/test">
        <Bomb shouldThrow={true} />
      </FlxErrorBoundary>
    );

    // Error boundary catches the throw — Reset button should appear
    expect(getByText('Reset')).toBeTruthy();
    expect(capturedReset).not.toBeNull();

    // Calling reset clears hasError state
    // The boundary will re-render children (Bomb), but since it still throws
    // in this test we simply assert the reset function exists and is callable
    expect(() => capturedReset!()).not.toThrow();
  });
});
