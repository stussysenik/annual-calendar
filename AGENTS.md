# Project deltas

This file carries deltas only. The global `ULTIMATE.md` governs everything not named here.

- Structure: pnpm + Turborepo; `apps/mobile` is Expo Router SDK 58, `apps/api` is Hono, `packages/calendar-core` is shared pure TS; Vercel function lives at `api/index.ts`.
- Commands: root manifest owns `dev`, `dev:web`, `dev:api`, `build`, `build:web`, `typecheck`, `lint`, `test`, `format`, `format:check`; README run table mirrors it.
- `docs/mocks/` holds approved visual proposals and is formatter-ignored; never import or reformat it.
- `JOURNAL.md` is append-only; `README.md` and this file are the mutable views.
- No `DESIGN.md` in this repo; `docs/mocks/2026-11-29-annual-constrained-calendar/design.md` is the approved design record.
- Vercel is the deploy target. Native EAS builds are not configured; do not claim store builds or cloud build credit use.
- Device storage is authoritative. The API's Vercel storage is memory-only until a datastore is wired; never claim durable server persistence.
- Owner-kept manual markdown is hands-off; none is declared in this repo.
