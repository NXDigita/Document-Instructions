# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Talent Forge — Theming

- next-themes powers dark/light switching via `<ThemeProvider>` (attribute="class", defaultTheme="dark", localStorage key `talent-forge-theme`).
- `ThemeToggle` (Sun/Moon button) lives in the navbar for both signed-in and signed-out states.
- Light/dark CSS variables defined in `.light` and `.dark` blocks of `src/index.css`. A dedicated `theme-overrides` Tailwind layer maps hardcoded arbitrary hex Tailwind classes (e.g. `bg-[#0A0F1E]`) to light-mode equivalents — avoids refactoring every page.
- Clerk appearance is rebuilt reactively via `makeClerkAppearance(mode)` keyed off `useTheme().resolvedTheme`, so sign-in / sign-up flip with the rest of the app.

## Talent Forge — Notifications Inbox

- `mockData.ts` exports `mockNotifications` (sim results, challenge invites, badge mints, system events) typed as `MockNotification`.
- `NotificationsInbox` (signed-in only) replaces the static bell. It shows an unread count badge, supports All / Unread filters, mark-all-read, per-row read state, status badges (SAFE/WARN/CRITICAL/NEW/MINTED/INFO), and routes to the relevant page on click.
