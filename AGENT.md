# AGENT.md — FLX Web Framework

This file is the working guide for coding agents and maintainers in this repository. Read it before making changes.

## Product identity

- Product: **FLX Web Framework**
- Organization: **Florynx Labs**
- CLI: `flx`
- Main package: `@florynx-labs/flx`
- Config filename: `flx.config.ts`
- Build output/cache directory: `.flx/`
- Do not introduce the former product name into new code, docs, package names, generated templates, or user-facing output. Historical migration notes may mention it only to explain the transition.

## Repository layout

```text
packages/
  flx/               Main framework and runtime
  flx-core/          Framework-agnostic primitives
  flx-react/         React bindings and hydration
  flx-cli/           flx command-line interface
  flx-pack/          Incremental bundler (experimental)
  flx-cache-redis/   Redis cache adapter
  create-flx-app/    Project scaffolder
website/             Documentation website
templates/           Starter templates
docs/                Framework documentation
scripts/             Repository maintenance scripts
```

## Development

Use the package manager version pinned in the root `package.json`.

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm test
pnpm build:packages
```

Check each package's `package.json` before assuming a script exists. Do not claim a command passed unless it was actually run and its output inspected.

## Engineering rules

- TypeScript strictness and explicit public types are expected.
- Keep imports within declared package exports; avoid reaching into another package's private source.
- Server-only modules must never be imported into browser-facing code.
- Preserve cache adapter contracts and request deduplication behavior.
- Keep request hot paths asynchronous; avoid synchronous filesystem work there.
- Do not silently swallow errors or weaken validation to make tests pass.
- Do not add compatibility aliases for retired product branding.
- Update tests and docs whenever a public API or generated project convention changes.
- Never describe an experimental feature as stable without test evidence and an explicit release decision.

## Current product principles

1. Correctness before feature count.
2. Small, explicit public APIs.
3. Predictable production builds.
4. Secure server/client boundaries.
5. Fast developer feedback.
6. Documentation that matches shipped behavior.

## Contribution workflow

- Use focused branches and conventional commits (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`).
- Add or update regression tests for behavior changes.
- Run the relevant package tests, then the full validation suite.
- Include reproduction steps and test output in pull requests.
- Do not change release versions or publish packages as part of routine refactoring without an explicit release plan.
