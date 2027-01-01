# FLX Pack Configuration

FLX Pack works with zero-config by default. Options can be customized in `flx.config.ts`:

```typescript
import { defineConfig } from '@florynx-labs/flx';

export default defineConfig({
  build: {
    target: 'es2022',
    minify: true,
    sourcemap: true,
    outDir: '.flx',
  },
});
```

## CLI Flags

- `--pack`: Enable FLX Pack engine for `dev` or `build`.
- `--analyze`: Print bundle breakdown and cache hit ratio.
- `--debug`: Display detailed module graph output.
- `--profile`: Output build timing breakdown.
