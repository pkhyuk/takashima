# Takashima Website

Japanese-first, formal presentation for 株式会社タカシマ. Built as a static frontend with Vite + React + Bun.

## Development

```sh
bun install
bun dev
```

## Build

```sh
bun run build
bun run preview
```

## Structure

- `src/pages/`: Page-level composition
- `src/components/`: Reusable UI blocks
- `src/content/`: Copy and content data (JSON)
- `src/styles/`: Design tokens and CSS layers

See `docs/architecture.md` for details.
