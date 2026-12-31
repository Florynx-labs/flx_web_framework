import React, { useMemo, useState } from 'react';

export interface ErrorPageProps {
  error: Error;
  reset: () => void;
  routePath?: string;
}

type ErrorLike = Error & { status?: number; digest?: string; cause?: unknown };

const STATUS_LABELS: Record<number, string> = {
  400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Page not found',
  408: 'Request timeout', 429: 'Too many requests', 500: 'Internal Server Error',
  502: 'Bad gateway', 503: 'Service unavailable', 504: 'Gateway timeout',
};

function getCauseChain(error: ErrorLike, limit = 5): Error[] {
  const chain: Error[] = [];
  const seen = new Set<unknown>([error]);
  let current: unknown = error.cause;
  while (current && chain.length < limit && !seen.has(current)) {
    seen.add(current);
    const normalized = current instanceof Error ? current : new Error(typeof current === 'string' ? current : 'Unknown error cause');
    chain.push(normalized);
    current = (normalized as ErrorLike).cause;
  }
  return chain;
}

const styles: Record<string, React.CSSProperties> = {
  page: { minHeight: '100vh', width: '100%', boxSizing: 'border-box', background: '#090a09', color: '#ededed', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px 20px', fontFamily: 'ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif' },
  shell: { width: '100%', maxWidth: 760 },
  eyebrow: { color: '#8b918b', fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 18 },
  row: { display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' },
  code: { fontSize: 'clamp(56px, 12vw, 104px)', lineHeight: 1, fontWeight: 650, letterSpacing: '-.075em', color: '#f5f5f5' },
  divider: { width: 1, height: 54, background: '#343734' },
  heading: { fontSize: 20, lineHeight: 1.3, fontWeight: 600, margin: 0 },
  message: { color: '#a3a8a3', fontSize: 14, lineHeight: 1.7, margin: '22px 0 24px', overflowWrap: 'anywhere' },
  actions: { display: 'flex', gap: 10, flexWrap: 'wrap' },
  primary: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 0, borderRadius: 7, padding: '10px 15px', background: '#f5f5f5', color: '#101110', fontSize: 13, fontWeight: 650, textDecoration: 'none', cursor: 'pointer' },
  secondary: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #343734', borderRadius: 7, padding: '9px 14px', background: 'transparent', color: '#e6e8e6', fontSize: 13, fontWeight: 550, cursor: 'pointer', textDecoration: 'none' },
  meta: { color: '#747b74', fontSize: 12, fontFamily: 'ui-monospace,SFMono-Regular,Menlo,monospace', marginTop: 22 },
  panel: { border: '1px solid #292d29', borderRadius: 9, background: '#101210', marginTop: 24, overflow: 'hidden' },
  panelButton: { display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '13px 15px', border: 0, background: 'transparent', color: '#d9ddd9', textAlign: 'left', cursor: 'pointer', fontSize: 13 },
  pre: { margin: 0, padding: '0 15px 15px', maxHeight: 280, overflow: 'auto', color: '#aeb5ae', fontSize: 12, lineHeight: 1.7, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', fontFamily: 'ui-monospace,SFMono-Regular,Menlo,monospace' },
  cause: { borderTop: '1px solid #292d29', padding: '12px 15px', color: '#aeb5ae', fontSize: 12, lineHeight: 1.6 },
};

export function FlxDefaultErrorPage({ error, reset, routePath }: ErrorPageProps) {
  const [stackOpen, setStackOpen] = useState(false);
  const [causesOpen, setCausesOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const isDev = process.env.NODE_ENV === 'development';
  const typedError = error as ErrorLike;
  const status = Number(typedError.status) || 500;
  const label = STATUS_LABELS[status] || 'Application error';
  const causes = useMemo(() => getCauseChain(typedError), [error]);
  const digest = typedError.digest;

  const copyDetails = async () => {
    const payload = [error.name + ': ' + error.message, routePath ? 'Route: ' + routePath : '', error.stack || '',
      ...causes.map((cause, index) => 'Caused by (' + (index + 1) + '): ' + cause.name + ': ' + cause.message)]
      .filter(Boolean).join('\n\n');
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch { setCopied(false); }
  };

  return (
    <main style={styles.page}>
      <div style={styles.shell}>
        <div style={styles.eyebrow}>FLX Web Framework{isDev ? ' / Development error' : ''}</div>
        <div style={styles.row}>
          <div style={styles.code}>{status}</div><div style={styles.divider} />
          <div><h1 style={styles.heading}>{label}</h1><div style={{ color: '#818781', fontSize: 13, marginTop: 7 }}>{isDev ? error.name || 'RuntimeError' : 'An unexpected error occurred'}</div></div>
        </div>
        <p style={styles.message}>{isDev ? error.message : 'The application could not complete this request. Please try again.'}</p>
        <div style={styles.actions}>
          <button type="button" style={styles.primary} onClick={reset}>Try again</button>
          <a href="/" style={styles.secondary}>Go to homepage</a>
          <button type="button" style={styles.secondary} onClick={() => window.history.back()}>Go back</button>
          {isDev && <button type="button" style={styles.secondary} onClick={copyDetails}>{copied ? 'Copied' : 'Copy error'}</button>}
        </div>
        {isDev && digest && <div style={styles.meta}>Error digest: {digest}</div>}
        {isDev && routePath && <div style={styles.meta}>Route: {routePath}</div>}
        {isDev && error.stack && <section style={styles.panel}>
          <button type="button" style={styles.panelButton} onClick={() => setStackOpen(value => !value)} aria-expanded={stackOpen}><span>Call stack</span><span>{stackOpen ? 'Hide' : 'Show'}</span></button>
          {stackOpen && <pre style={styles.pre}>{error.stack}</pre>}
        </section>}
        {isDev && causes.length > 0 && <section style={styles.panel}>
          <button type="button" style={styles.panelButton} onClick={() => setCausesOpen(value => !value)} aria-expanded={causesOpen}><span>Error causes ({causes.length})</span><span>{causesOpen ? 'Hide' : 'Show'}</span></button>
          {causesOpen && causes.map((cause, index) => <div key={index} style={styles.cause}>
            <strong>{cause.name}</strong>: {cause.message}
            {cause.stack && <pre style={{ ...styles.pre, padding: '8px 0 0' }}>{cause.stack}</pre>}
          </div>)}
        </section>}
        <div style={styles.meta}>FLX 27 · Florynx Labs</div>
      </div>
    </main>
  );
}

/** @deprecated Use FlxDefaultErrorPage. */
export const VelixDefaultErrorPage = FlxDefaultErrorPage;
