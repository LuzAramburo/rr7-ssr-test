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

### SSR / Hydration gotchas

- **Controlled inputs cause hydration mismatches** — if reading the value via `FormData` on submit, use an uncontrolled input (no `value`/`onChange`). Only use controlled inputs when you need the value in render.
- **`fetch()` to a route that renders a component returns HTML, not JSON** — use `useFetcher` for in-page mutations, or return `Response.json()` from an action-only route.
- **`useSubmit` reads `method` from the form element** — omitting `method="post"` defaults to GET, which puts fields in the URL as query params and does not call the action.

### Form submission patterns

- **Stay on page (no navigation):** use `useFetcher` / `fetcher.Form` — data in `fetcher.data`, state in `fetcher.state`
- **Navigate away after submit:** use `<Form method="post">` + `redirect()` in the action
- **Set client state before submitting to action:** use `onSubmit` + `e.preventDefault()` + set state + `submit(e.currentTarget)`

### Client-side global state

- **Zustand** is installed (`app/store.ts`). The store is a module singleton — survives React Router navigations but resets on hard refresh.
- Zustand store is **not accessible in loaders** (server-side). Only use it in components.

### Cookie-based flow protection

- **Shared cookie instance:** `app/cookies.server.ts` exports `flowCookie` (`.server.ts` suffix keeps it out of the client bundle).
- **Route protection:** In loaders, parse the cookie and `throw redirect("/")` if `flowId` is missing — same pattern used in `/otp` and `/personal-information`.
- **Prefer `maxAge` over session cookies** — browser session restore makes no-`maxAge` cookies unreliable across browser restarts.
- **`createCookie` stores arbitrary JSON** — add fields directly to the parsed object and re-serialize; no schema needed.
