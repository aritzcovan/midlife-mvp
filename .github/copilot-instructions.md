## Quick orientation

This monorepo uses pnpm workspaces with two main app packages and a shared `@midlife/core` package:
- apps/mobile — Expo React Native app (entry: `src/App.tsx`).
- apps/server — Express API (entry: `src/index.ts`).
- packages/core — shared utilities and types (e.g. `src/utils.ts`, `src/srs.ts`, `src/types.ts`).

Top-level scripts (root `package.json`):
- `pnpm dev` — runs `pnpm -r --parallel dev` across workspaces.
- `pnpm build` — runs `pnpm -r build`.

Project toolchain notes:
- Uses pnpm v9 (see `packageManager`), TypeScript 5, and `tsx` for server dev (`apps/server/package.json` uses `tsx watch src/index.ts`).
- Mobile builds use Expo/EAS (`apps/mobile/package.json` scripts defer to Expo). Use `pnpm --filter @midlife/mobile dev` or `cd apps/mobile && pnpm dev` to run the mobile dev server.

Architecture and data flow (what matters):
- The mobile app calls the Express server under `/api/*` routes defined in `apps/server/src/router.ts`:
  - POST `/api/onboarding` — handler: `apps/server/src/handlers/onboarding.ts` (validates with `apps/server/src/schemas.ts` and uses `@midlife/core/utils`).
  - GET `/api/today` — handler: `apps/server/src/handlers/today.ts` (returns `TodaySession` shape from `@midlife/core/types`).
  - POST `/api/coach/chat` — handler: `apps/server/src/handlers/chat.ts` (very small reply logic local to file).
  - POST `/api/session/complete` — `completeSession.ts` (no-op response).
- Shared types and helper functions live in `packages/core/src` and are imported using the workspace alias `@core` / `@midlife/core` — respect those types when changing handlers or client calls.

Conventions & patterns to follow (project-specific):
- Minimal, explicit handlers: validation uses `zod` schemas in `apps/server/src/schemas.ts` — always validate request bodies there.
- Shared utilities are small and synchronous (e.g., `proteinTarget`, `pretty`) — prefer importing from `@midlife/core` instead of reimplementing.
- IDs are lightweight (example: `user_${Date.now()}` in onboarding); state is ephemeral (no DB) — assume stateless endpoints unless you add persistence.
- Mobile API client lives in `apps/mobile/src/api/client.ts` and `endpoints.ts` — update both client and server in tandem when changing route shapes.

Developer workflows and commands
- Start everything (root):
  - pnpm dev
  - or run per-package: `pnpm --filter @midlife/server dev` and `pnpm --filter @midlife/mobile dev`
- Build server for production: `pnpm --filter @midlife/server build` then `pnpm --filter @midlife/server start` (server build outputs to `dist/`).
- Mobile builds: `cd apps/mobile && pnpm dev` for local dev; production builds use EAS (not scripted here).

Testing & linting
- This repo contains no test harness or linter configuration. If adding tests, prefer lightweight Jest or Vitest in the package you change and a small `pnpm` script in that package's `package.json`.

Integration points / external dependencies
- Expo (mobile), Express (server), zod for validation, dotenv for env. Server reads `OPENAI_API_KEY` from env in `apps/server/src/env.ts` (present but unused) — be careful adding calls to OpenAI without managing keys.

How to modify safely (practical examples)
- Changing an API shape:
  1. Update `apps/server/src/schemas.ts` and handler response shape.
  2. Update `apps/mobile/src/api/endpoints.ts` and `apps/mobile/src/api/client.ts` to match.
  3. Run `pnpm --filter @midlife/server dev` and `pnpm --filter @midlife/mobile dev` to smoke-test end-to-end.
- Adding shared helpers: place them in `packages/core/src`, expose via `package.json` `main`/`types`, and update the dependant imports (workspace alias resolves without published packages).

Code style & small patterns
- Files are small and focused. Prefer small, single-purpose functions (see `packages/core/src/srs.ts` for algorithmic patterns).
- Type-first: types are exported from `packages/core/src/types.ts` and used by server handlers and mobile client DTOs.

What NOT to change without asking
- Do not assume a database exists; adding persistence is a non-trivial architecture change.
- Do not change workspace names or package.json `name` fields without updating imports across packages.

If you need more context
- Read `apps/server/src/*` and `apps/mobile/src/api/*` together to understand the client-server contract.
- Ask the repo owner for environment variables and EAS config before touching mobile production builds.

If anything above is unclear, tell me what area to expand (build, routes, types, mobile client) and I will iterate.
