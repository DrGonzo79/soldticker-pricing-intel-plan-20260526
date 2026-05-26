# Source Implementation Notes

This repository currently contains a static prototype and planning documents. A production build would split into:

- `extension/` Manifest V3 Chrome extension.
- `apps/web/` dashboard and landing app.
- `apps/api/` API and auth.
- `workers/collector/` public-page collection jobs.
- `packages/matching/` product matching and confidence scoring.
- `packages/pricing/` pricing band/recommendation logic.

MVP first implementation target: extension popup + Next.js API + Postgres/pgvector.
