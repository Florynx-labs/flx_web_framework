# FLX Pack Beta — Introduction

FLX Pack is the incremental build and bundling engine designed specifically for the FLX ecosystem.

## Why FLX Pack?

Existing bundlers treat web applications as generic JavaScript module trees. FLX Pack natively understands FLX conventions:
- **Server/Client boundary enforcement**: Prevents server modules (`server/`) from accidentally leaking into client bundles with explicit errors.
- **Route-based code splitting**: Automatically splits routes (`app/**/page.tsx`) into optimal client chunks.
- **Persistent graph-aware caching**: Rebuilds only modified modules and their direct dependents.
- **Deep HMR integration**: Lightning-fast hot module replacement.

## Quick Start

Enable FLX Pack in development:

```bash
flx dev --pack
```

Build for production with FLX Pack:

```bash
flx build --pack
```

Run FLX Pack diagnostics and analysis:

```bash
flx pack --analyze
```
