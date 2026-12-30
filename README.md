# ![Calcite](public/icon-64.svg) Calcite

A web-based calculator interface for [Numbat](https://numbat.dev/), a statically-typed calculator language supporting units, currencies, and mathematical functions.

> The source code for this repository has mostly been generated using [Claude Code](https://claude.com/product/claude-code).

## Development

```bash
# Install dependencies (needs Node.js 22.12 or later)
npm ci

# Install test dependencies
npm run test:install

# Run clean build (first downloads the ECB rates)
npm run clean && npm run build

# Run development preview server (does not live reload)
npm run dev

# Run tests (builds and starts the preview server, unless one is running)
npm run test

# Deploy build to GitHub Pages
npm run clean && npm run deploy
```

## Project structure

```
index.html          Web entry point
vite.config.ts      Vite configuration
src/
  main.ts           TypeScript source
  style.css         Stylesheet
  env.d.ts          Environment type declarations
numbat-wasm-pkg/    Numbat engine, copied from numbat.dev
```

## Numbat engine

`numbat-wasm-pkg/` holds a fixed copy of the Numbat WASM build, so the engine changes only with a commit. Numbat has no versioned WASM release: its GitHub releases and npm do not include one. `source.json` records where the files came from, when, and their SHA-256 hashes. These files are under Numbat's MIT licence (`numbat-wasm-pkg/LICENSE-MIT`), not this repository's licence.

To update the engine:

1. Run `npm run update:numbat`, which gets the current build from `https://numbat.dev/pkg`.
2. Run a clean build and all the tests.
3. Increase the app version, then commit `numbat-wasm-pkg/` with it.

## Rules

- Read `PRODUCT.md` and `DESIGN.md` for design context before any design work.
