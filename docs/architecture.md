# Architecture Overview

This site is a fully static frontend built with Vite + React + Bun. The layout prioritizes a formal, trustworthy presentation with Japanese-first copy and restrained motion.

## Structure

- `src/app/App.tsx`: Router and high-level layout.
- `src/pages/`: Page-level composition (Home, Services, Company, Contact).
- `src/components/`: Reusable layout and UI building blocks.
- `src/content/`: JSON content for copy and structure.
- `src/styles/`: Design tokens and layered CSS (tokens, base, layout, components).

## Content

Content is centralized in JSON files so copy can be updated without touching component logic. Placeholder items are marked as "準備中" for later replacement.

## Assets

Logos and hero placeholders live in `public/`. The hero supports video with image fallback.

## Design Tokens

Primary accent: Copper. Alternate accents are defined as optional variables in `src/styles/tokens.css`.
