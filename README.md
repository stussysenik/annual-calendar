# Annual Calendar

A fillable annual calendar: one 53-week sheet, three keepers a week, and a month view. Built as a pnpm + Turborepo monorepo with an Expo app, a Hono API, and shared calendar logic.

## Run

| Command                             | What it starts                      |
| ----------------------------------- | ----------------------------------- |
| `pnpm dev`                          | Every local surface concurrently    |
| `pnpm dev:web`                      | Expo web only                       |
| `pnpm dev:api`                      | Hono API on port 8787               |
| `pnpm build`                        | Build all workspaces                |
| `pnpm build:web`                    | Export static web app to `public/`  |
| `pnpm typecheck`                    | Strict TypeScript on all workspaces |
| `pnpm lint`                         | oxlint + eslint                     |
| `pnpm test`                         | Unit tests                          |
| `pnpm format` / `pnpm format:check` | Prettier                            |

Open the web app at `http://localhost:8787` after `pnpm build:web` and `pnpm dev:api`; the API serves the static export and `/api/*` from one origin. Native apps use `EXPO_PUBLIC_API_URL`, defaulting to `http://localhost:8787`.

## Structure

- `apps/mobile` — Expo Router app with Year, Month, and Keepers screens
- `apps/api` — Hono API and local static-file fallback
- `packages/calendar-core` — date math, types, validation, shared by both apps
- `api/index.ts` — Vercel Hono entrypoint
- `public/` — generated Expo web export, gitignored
- `docs/mocks/` — approved visual proposals, formatter-ignored
- `JOURNAL.md` — append-only decision log

## Product rules

- Three keepers per week, up to 159 for a 2026–2030 year.
- Day cells and keeper slots are inline editable fields.
- Device storage is the source of truth; Sync and Pull are explicit and show their result.
- Weekends are hatched; month names replace the day number on the first day of a month.
- White paper, alpha-black ink, sentence-case labels, no colour as decoration.

## API

| Route                     | Purpose                                                 |
| ------------------------- | ------------------------------------------------------- |
| `GET /api/health`         | Service and storage mode                                |
| `GET /api/years/:year`    | Read one year, 404 when absent                          |
| `PUT /api/years/:year`    | Save one year; rejects more than three keepers per week |
| `DELETE /api/years/:year` | Clear one year                                          |

Locally the API persists JSON under `apps/api/data/`. On Vercel it runs in memory, so device storage remains authoritative until a datastore is wired. The UI states this honestly as `Saved in api memory`.

## Deploy

Live: `https://annual-calendar-psi.vercel.app`

Vercel routes every path through the Hono function at `api/index.ts`, which serves the exported HTML from `public/` and handles `/api/*`. Run `pnpm build:web` before deploying; `vercel.json` sets that as the build command. Deployment needs an authenticated Vercel CLI in the publishing session.

## Verification

The last green run: 5/5 core tests, strict typecheck, oxlint/eslint, Prettier, Expo static export, API smoke (200 write/read, 400 invalid payload), and a Chrome pass with 0 console errors, 159 keeper fields, 371 day fields, reload persistence, all three tabs, and a successful sync.
