# FLX Web Framework

<p align="center">
  <img src="./assets/flx_banner.png" width="100%" alt="FLX Web Framework by Florynx Labs" />
</p>

> **A modern full-stack React framework by Florynx Labs.**  
> Build without limits.

FLX is a TypeScript-first full-stack framework built around React 19. It brings file-based routing, server rendering, static generation, server-side data loading, mutations, caching, and a developer CLI into one cohesive application platform.

## What FLX provides

- **React 19 rendering** — server-side rendering and client hydration.
- **File-based routing** — nested layouts, dynamic segments, and catch-all routes.
- **Rendering strategies** — SSR, SSG, and incremental revalidation capabilities.
- **Server data loaders** — typed data loading with cache controls.
- **Server Actions** — validated server-side mutations.
- **API routes** — typed HTTP endpoints.
- **Islands architecture** — selective client hydration.
- **Caching** — adapter-based cache interfaces, request deduplication, tags, TTL, and SWR patterns.
- **Developer experience** — development server, HMR, diagnostics, generators, and bundle analysis.
- **FLX Pack** — incremental bundling and module-graph tooling (experimental; see its documentation before production use).
- **Extensibility** — plugin system and optional Redis cache adapter.

> React Server Components are not advertised as a supported feature in this release. Consult the current package implementation and release notes before relying on any experimental capability.

## Monorepo architecture

| Package | Responsibility |
|---|---|
| `@florynx-labs/flx` | Main framework, runtime, routing, rendering, and configuration |
| `@florynx-labs/flx-core` | Framework core, cache abstractions, router primitives, and shared types |
| `@florynx-labs/flx-react` | React bindings, hydration, hooks, and error components |
| `@florynx-labs/flx-cli` | `flx` command-line interface |
| `@florynx-labs/flx-pack` | Incremental build engine (experimental) |
| `@florynx-labs/flx-cache-redis` | Redis implementation of the cache adapter |
| `@florynx-labs/create-flx-app` | New-project scaffolder |

The repository is a pnpm workspace. Package source lives under `packages/`; the documentation website and starter templates are maintained alongside it.

## Requirements

- Node.js 18 or newer
- pnpm (use the version pinned in `package.json`)
- React 19 and React DOM 19 in applications

## Create an application

```bash
npx @florynx-labs/create-flx-app@latest my-app
cd my-app
npm run dev
```

## Install FLX in an existing application

```bash
npm install @florynx-labs/flx react react-dom
npm install -D @florynx-labs/flx-cli typescript @types/react @types/react-dom
```

Create `flx.config.ts`:

```ts
import { defineConfig } from "@florynx-labs/flx";

export default defineConfig({
  app: {
    name: "My FLX App",
    url: "https://example.com",
  },
  server: {
    host: "localhost",
    port: 3000,
  },
  seo: {
    sitemap: true,
    robots: true,
    openGraph: true,
  },
});
```

## Application structure

```text
my-app/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── dashboard/
│       ├── layout.tsx
│       └── page.tsx
├── server/
│   ├── api/
│   ├── loaders/
│   └── actions/
├── components/
├── public/
├── flx.config.ts
└── package.json
```

## CLI

```bash
flx dev                 # Start the development server
flx build               # Create a production build
flx start               # Start the production server
flx doctor              # Diagnose the local project and environment
flx info                # Print framework and environment information
flx analyze             # Inspect bundle output
flx g page dashboard    # Generate a page
flx g api users         # Generate an API route
flx pack --analyze      # Inspect FLX Pack output (experimental)
```

## Documentation

- [Getting started](./docs/README.md)
- [Architecture](./ARCHITECTURE.md)
- [API routes](./docs/api-routes.md)
- [Server Actions](./docs/server-actions.md)
- [Loaders](./docs/loaders.md)
- [HMR](./docs/hmr.md)
- [Best practices](./docs/best-practices.md)
- [Known issues](./docs/known-issues.md)
- [Roadmap](./docs/roadmap.md)
- [FLX Pack documentation](./docs/velix-pack/introduction.md)

## Development

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm test
pnpm build:packages
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines. Check the current CI workflows and package scripts for the authoritative validation commands.

## Project identity

FLX Web Framework is developed and maintained by **Florynx Labs**. FLX is the active product identity and the supported CLI name. Historical references to the former project name may remain in migration history or compatibility notes, but they are not active product branding.

## License

MIT
