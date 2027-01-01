# FLX Web Framework Architecture

This document describes the current high-level architecture of FLX Web Framework. It is an orientation guide; package source and tests remain authoritative when implementation details differ.

## Package boundaries

```mermaid
graph TD
  CLI["@florynx-labs/flx-cli"] --> FLX["@florynx-labs/flx"]
  FLX --> CORE["@florynx-labs/flx-core"]
  FLX --> REACT["@florynx-labs/flx-react"]
  PACK["@florynx-labs/flx-pack"] --> CORE
  REDIS["@florynx-labs/flx-cache-redis"] --> CORE
  REACT --> R["React 19"]
```

- **flx** is the application-facing framework package. It composes routing, configuration, server runtime, rendering, metadata, actions, middleware, and build integration.
- **flx-core** contains shared primitives, including route and API manifests, cache contracts, request deduplication, middleware types, and server utilities.
- **flx-react** contains React-specific bindings, client hydration, hooks, and error UI.
- **flx-cli** exposes the `flx` developer command.
- **flx-pack** provides the incremental bundling pipeline. Treat it as experimental unless the current release documentation explicitly marks a capability stable.
- **flx-cache-redis** provides a Redis-backed cache adapter.

## Request lifecycle

At a high level, an application request moves through these stages:

1. The Node.js runtime receives the HTTP request.
2. Configured middleware runs.
3. The router resolves the request against the generated route manifest.
4. The framework evaluates cache policy and request deduplication where configured.
5. Server loaders and route handlers execute.
6. The React adapter renders the route using the supported server-rendering path.
7. The runtime returns the response and associated headers.

The exact ordering and streaming behavior are defined by the runtime implementation and its integration tests.

## Routing

The framework uses the application's `app/` directory as the route source. Route scanning, parsing, matching, and tree construction are separated into dedicated modules in the core package. Nested layouts and dynamic route segments are represented in the route manifest.

## Server/client boundary

Application UI belongs in `app/` and shared UI components belong in `components/`. Server-only handlers and data access belong in `server/` (API routes, loaders, and actions). Do not import server-only modules into browser-facing code.

## Caching

Caching is built around the cache adapter contract rather than direct application-level global state. The core package provides cache abstractions and request deduplication; adapters can implement storage-specific behavior. The Redis adapter is an optional package and requires a separately managed Redis service.

Cache correctness depends on key design, TTLs, tag invalidation, and mutation behavior. These concerns must be covered by tests before production use.

## Build and development tooling

The CLI starts development and production workflows and exposes diagnostics and generators. FLX Pack maintains a module graph and incremental transform/build pipeline. Its maturity and support guarantees must be read from the current release notes; do not assume experimental build paths are production-ready.

## Important constraints

- Keep server-only code out of client bundles.
- Keep package boundaries explicit and import through supported package exports.
- Avoid synchronous filesystem work in request hot paths.
- Preserve cache adapter contracts and request deduplication semantics.
- Treat generated declarations and coverage reports as build artifacts, not as source-of-truth documentation.
- Do not document planned functionality as implemented functionality.

## Validation

Run the repository's current scripts before proposing a release:

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build:packages
```

A successful documentation or branding update is not evidence that the framework is stable. Stability claims require a separate audit and reproducible test results.
