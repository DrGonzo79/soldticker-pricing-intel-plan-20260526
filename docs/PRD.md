# Product Requirements Document

## Product

Soldticker: a TikTok Shop pricing intelligence extension and dashboard.

## ICP

Operators of TikTok Shop stores with 20+ active SKUs or weekly launch/repricing cycles, selling products where competitors are visible and price elasticity matters. Secondary ICP: TikTok Shop agencies managing multiple seller accounts.

## Jobs to be done

- Decide the launch price for a new SKU.
- Reprice a SKU after sales slow.
- Watch competitor price/promotion moves.
- Benchmark TikTok price against Amazon/Shopify channels.
- Explain pricing decisions to a founder, client, or buyer.

## MVP scope

### Chrome extension

- Detect TikTok Shop product URL/title/category/image/visible price.
- Send current product context to API.
- Display comparable products, price bands, confidence, and recommended tests.
- Save SKU to watchlist.

### Web dashboard

- SKU watchlist.
- Price/velocity trend cards.
- Bulk CSV upload for SKU research.
- Alerts and pricing experiments.

### Data product

- Public-page collection jobs.
- Product matching by title, category, attributes, image embeddings, and price neighborhood.
- Confidence score and source trail for every recommendation.

## Non-goals for MVP

- Automated repricing inside TikTok Seller Center.
- Private authenticated scraping.
- Guaranteed exact unit sales.
- Full marketplace suite for every platform.

## Data model

- `sources`: platform, URL, fetch status, terms class, last fetched.
- `products`: canonical SKU cluster, title, category, normalized attributes, image hash/embedding.
- `observations`: product/source, timestamp, visible price, discount, review count, rank, inventory signal, sales badge/proxy, confidence.
- `matches`: query product, candidate product, similarity features, confidence, reviewer state.
- `recommendations`: SKU, suggested price tests, assumptions, expected margin/conversion impact, confidence.
- `watchlists`: user, product, thresholds, alert cadence.
- `outcomes`: user-entered actual price, sales, conversion, margin feedback.

## AI/model strategy

- Use embeddings for image/title matching, not for unsupported sales claims.
- Use deterministic rules for pricing bands and confidence.
- Use LLMs to summarize source trails and generate experiment plans once structured data is available.
- Fine-tune/learn from accepted/rejected matches and user outcomes after sufficient data.

## Success metrics

- Activation: 60% of installed beta users run 3+ lookups in week 1.
- Value: 30% create a watchlist or export a recommendation.
- Monetization: 10/50 beta sellers pay after concierge reports.
- Retention: 40% weekly active paid users by week 8.
- Data: >80% useful match rate for selected starter categories.
