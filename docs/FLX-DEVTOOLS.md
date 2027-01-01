# FLX 27 Development Tools

FLX DevTools are injected only while the development server is running. They are not included in production responses.

## Opening the inspector

Use the floating **FLX** control in the lower-left corner of the page. The panel contains four sections:

- **Route** — current browser pathname, query string, and document title. Route segment details will be added when the router publishes its runtime manifest.
- **Performance** — browser-observed First Contentful Paint, Largest Contentful Paint, Cumulative Layout Shift, Time to First Byte, and the most recent successful compile duration. Unsupported browser metrics remain unavailable rather than being guessed.
- **Diagnostics** — recent uncaught browser errors and unhandled promise rejections. Clear the list to reset the visible diagnostics.
- **Info** — FLX, Node.js, React, TypeScript, and development-mode metadata supplied by the server.

The inspector connects to the development HMR WebSocket endpoint. Its connection state is shown in the panel footer.

## Build error overlay

FLX displays compile failures in an accessible development overlay with the source file, line/column, error message, copy action, and an editor link when a source location is available. The overlay builds its content with DOM text nodes; compiler output is never interpolated as HTML.

Successful builds show a short-lived status toast. A failed build keeps the error overlay visible until dismissed or replaced by a later build result.

## Runtime error fallback

The React error boundary renders the FLX fallback when a component throws. In development it can show the stack, error digest, route, and up to five nested error causes. The error details can be copied for debugging.

Production fallbacks intentionally hide exception messages, stack traces, and internal digests. Applications can supply their own route-level error and not-found components.

## Current boundaries

The current inspector reports browser-observed metrics and runtime diagnostics. It does not yet expose server terminal logs, router-manifest segment trees, cache hit/miss counters, or server-action traces. Those integrations require explicit runtime instrumentation and will be added only when the framework can report them accurately.
