# Architecture

## System overview

1. Chrome extension captures page context and displays results.
2. API receives product context and searches canonical catalog.
3. Collection workers fetch public marketplace pages and update observations.
4. Matching service clusters similar products using structured attributes + embeddings.
5. Recommendation engine generates price bands, alerts, and experiment suggestions.
6. Dashboard provides watchlists, bulk scans, reports, and billing.

## Suggested stack

- Extension: Manifest V3, TypeScript, React popup/sidebar.
- Web app/API: Next.js or Remix, TypeScript.
- Database: Postgres + pgvector for embeddings.
- Queue: BullMQ/Redis or Cloud Tasks.
- Scraping/collection: Playwright workers with strict public-page allowlist and rate limiting.
- Search: Postgres FTS initially, OpenSearch later.
- Auth/billing: Clerk/Auth.js + Stripe.
- Observability: OpenTelemetry, Sentry, structured job logs.

## Collection principles

- Public URLs only.
- Store source provenance and fetch timestamp.
- Respect robots/ToS risk decisions per platform.
- Throttle and cache aggressively.
- Separate raw observations from inferred metrics.

## Recommendation pipeline

- Input: current SKU context, category, visible price, margin assumptions.
- Match: retrieve comparable products and score similarity.
- Aggregate: compute price percentiles, trend direction, promo frequency, and velocity proxies.
- Explain: show source cards, confidence, and “why this recommendation.”
- Suggest: 2-3 A/B price tests with guardrails.

## Observability

- Collection success rate by source/platform/category.
- Staleness by product cluster.
- Match-confidence distribution.
- User action rate after recommendation.
- Alert open/click/action rate.
- Reported inaccurate match rate.

## Security/privacy

No collection of private Seller Center pages in MVP. User-entered margins and outcomes are private account data and should not appear in aggregated benchmarks without explicit opt-in/anonymization.
