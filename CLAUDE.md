# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (available at http://localhost:5173)
- **Build:** `npm run build`
- **Start production:** `npm run start` (serves from `./build/server/index.js`)
- **Typecheck:** `npm run typecheck` (runs `react-router typegen` then `tsc`)

No test runner is configured.

## Architecture

This is a React Router v7 app in **framework mode with SSR enabled** (`ssr: true` in `react-router.config.ts`). It uses Vite as the bundler and Tailwind CSS v4 for styling.

### Key conventions

- **Routing:** Routes are defined manually in `app/routes.ts` using `index()` and `route()` helpers from `@react-router/dev/routes` — not file-based routing.
- **Route types:** Each route gets auto-generated types at `.react-router/types/`. Import route-specific types like `import type { Route } from "./+types/home"`. Run `react-router typegen` (part of `npm run typecheck`) to regenerate.
- **Path alias:** `~/*` maps to `./app/*` (configured in `tsconfig.json`).
- **Loaders:** Routes export `loader` functions for server-side data loading. Components receive data via `loaderData` prop (typed through `Route.ComponentProps`).
- **Root layout:** `app/root.tsx` provides the HTML shell, error boundary, and renders child routes via `<Outlet />`.
