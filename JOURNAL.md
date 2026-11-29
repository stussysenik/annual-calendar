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

## 2026-11-29 — deploy

- Supersedes the pending-deploy line above: credentials appeared, the repo was pushed to `https://github.com/stussysenik/annual-calendar`, and the app deployed to `https://annual-calendar-psi.vercel.app`.
- Vercel fixes recorded: project Node set to 24.x, all paths routed through the Hono function with `includeFiles: public/**`, root marked `type: module`, and explicit `.js` specifiers used in the function bundle.
- Production checks: `/`, `/month`, `/keepers` all 200; `/api/health` reports `storage: memory`; PUT/GET round-trip; Chrome 0 console errors, 159 keeper fields, 371 day fields, three tabs, `Saved in api memory`.
- Server persistence on Vercel is memory-only by design; device storage stays authoritative.
