# FLX 27 Engineering Roadmap

**Release line:** 27.x  
**Year:** 2027  
**Status:** Engineering direction; proposed work, not a claim that these capabilities are implemented.

FLX 27 takes inspiration from the engineering principles behind modern Next.js while keeping FLX's own architecture, APIs, and product identity. The goal is a predictable, fast, secure full-stack framework with a small client payload and a strong developer experience.

## Version policy

- All published FLX workspace packages share the same release version.
- The 2027 release line starts at `27.0.0`.
- Use SemVer within the year: patch releases for compatible fixes, minor releases for backward-compatible features, and major releases only for breaking changes.
- Do not silently reset versions or publish from an unverified branch.
- Generated applications have their own application version; they do not inherit the framework package version.

## Principles to adopt

### 1. Incremental computation first
- Model transforms and builds as a dependency graph.
- Recompute only invalidated nodes; cache by stable content and relevant configuration.
- Persist cache metadata safely and define explicit invalidation rules.
- Test cold builds, warm builds, partial invalidation, and cache corruption recovery.

### 2. Lazy development compilation
- Compile routes and modules on demand where possible.
- Avoid scanning or compiling unrelated application code during startup.
- Keep watcher events coalesced and bounded; handle rename, delete, and rapid-save races.
- Track memory use during long development sessions.

### 3. A unified build graph
- Represent client, server, and shared modules in one graph with explicit execution targets.
- Enforce server/client import boundaries at build time.
- Make shared dependency deduplication and chunk ownership deterministic.
- Keep esbuild as the current production bundler until FLX Pack proves a replacement is correct and faster.

### 4. Modern routing and navigation
- Generate a deterministic route manifest.
- Support nested layouts, loading and error boundaries, streaming responses, and route-level code splitting.
- Design prefetching around intent and bounded payloads; avoid speculative network floods.
- Make dynamic rendering and caching behavior explicit rather than surprising.

### 5. Cache correctness and resilience
- Separate request memoization, data caching, and build caching.
- Use explicit keys, TTLs, tags, and invalidation contracts.
- Prevent cache stampedes and stale cross-deployment assets.
- Test multi-process behavior and Redis adapter failure modes.

### 6. Smaller, observable output
- Add bundle analysis and size budgets for client assets.
- Tree-shake by package export boundaries and avoid accidental server code in client bundles.
- Emit structured build timings, route diagnostics, cache hit/miss metrics, and actionable errors.
- Benchmark representative apps, not synthetic microbenchmarks alone.

### 7. Security and production readiness
- Validate server actions and route inputs at trust boundaries.
- Harden serialization, headers, redirects, and filesystem access.
- Keep secrets and server-only dependencies out of browser output.
- Add dependency, supply-chain, and security regression checks to CI.

## Release gates

A capability is not marked stable until it has:
1. A documented public contract.
2. Unit and integration regression tests.
3. Cross-platform CI coverage where relevant.
4. A benchmark against the previous release.
5. A migration note for breaking behavior.
6. A failure-mode and rollback strategy.

## Reference direction

The inspiration is the publicly documented Next.js 16 engineering direction: Turbopack's incremental and lazy compilation, build diagnostics, routing/prefetch improvements, caching controls, and agent-friendly debugging. FLX should adopt the underlying lessons, not copy Next.js APIs or depend on experimental features without independent validation.
