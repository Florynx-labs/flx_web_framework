import { describe, expect, it } from 'vitest';
import { generateDevToolsHtml } from '../server/devtools.js';

describe('FLX development inspector', () => {
  it('does not inject DevTools into production responses', () => {
    expect(generateDevToolsHtml(false)).toBe('');
  });

  it('renders route, performance, diagnostics, and runtime tabs in development', () => {
    const html = generateDevToolsHtml(true, {
      version: '27.0.0',
      host: 'localhost',
      port: 3000,
      nodeVersion: '22.0.0',
      reactVersion: '19.0.0',
      tsVersion: '5.9.0',
    });

    expect(html).toContain('FLX DevTools');
    expect(html).toContain('data-tab="route"');
    expect(html).toContain('data-tab="performance"');
    expect(html).toContain('data-tab="diagnostics"');
    expect(html).toContain('data-tab="info"');
    expect(html).toContain('largest-contentful-paint');
    expect(html).toContain('unhandledrejection');
    expect(html).toContain('27.0.0');
  });

  it('escapes server context values before injecting them into markup', () => {
    const html = generateDevToolsHtml(true, {
      host: '</script><script>globalThis.pwned=true</script>',
      version: '27.0.0',
    });
    expect(html).not.toContain('</script><script>globalThis.pwned=true</script>');
    expect(html).toContain('&lt;/script&gt;');
  });
});
