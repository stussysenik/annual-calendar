# Journal

## 2026-11-29

- Created a pnpm + Turborepo repo at `/data/annual-calendar` from the approved visual mock: Expo SDK 58 app, Hono API, shared calendar core.
- Kept the approved constraint: three keepers per week, 159 for the year; Year, Month, and Keepers screens are all directly fillable.
- Chose device-first persistence with explicit Sync and Pull so the UI never claims a save it did not observe.
- Found and fixed an SDK 58 static-export defect: a custom `app/+html.tsx` must render `useServerDocumentContext().bodyNodes`, or the exported HTML has no JavaScript and never hydrates. Chrome proved it: 0 script tags before, 6 after.
- Added a Hono `serveStatic` fallback with a `.html` rewrite so one local origin serves both the Expo export and `/api/*`.
- Verified 5/5 core tests, strict TS, oxlint + eslint, Prettier, web export, API health/write/read/400, and a Chrome pass with 0 console errors, 159 keeper fields, 371 day fields, reload persistence, all three tabs, and `Saved to api`.
- Added `docs/mocks/` to the Prettier ignore list; mocks stay formatter-ignored.
- Vercel deploy is pending: no credentials in this session, so no push or deploy claim was made.
