# CEO Review

## Red-team critique

### Premise

The pain is real, but “real sold data” may be harder than the idea implies. If public pages only expose list prices, review counts, inventory counters, rankings, or promotion states, the product must be honest about inferred velocity rather than claiming exact sales. Trust will make or break adoption.

### Wedge

The original plan risks going too broad: TikTok Shop + Amazon + Shopify + AI suggestions. The launch wedge should be TikTok-first with Amazon/Shopify as secondary comparison context. Sellers will pay if one SKU decision improves margin by more than $59/month.

### ICP

“800K sellers” is too broad. The beachhead is operators with enough SKU volume and margin pressure to care, but not enough analyst/agency budget to build internal tooling. Avoid hobby sellers and massive brands at first.

### GTM

Communities are promising but noisy. Case studies must be concrete: “Raised price from $21.99 to $24.99, conversion held, gross margin +11%.” YouTube creator credibility matters more than generic ads.

### Economics

At $29-$59/month, support and scraping costs can eat margin unless collection is efficient. Pro tier should include limits. Agency/bulk tier ($199-$499/month) is necessary for meaningful ARR.

### Moat

The extension is copyable. Moat comes from historical matched-product data, seller feedback loops, and pricing outcome benchmarks. Every lookup should improve match confidence.

### Architecture

The riskiest architecture choice is browser-only scraping. Move collection server-side where compliant, keep extension as context capture and UI. Use queues, source provenance, confidence scoring, and human review for low-confidence matches.

### Observability

Need source-level collection health, match-confidence drift, recommendation acceptance, pricing action outcomes, and complaint/appeal logs. If the data gets stale, the product becomes actively harmful.

### Failure modes

- ToS or anti-bot blocking breaks collection.
- Product matching groups unrelated SKUs.
- Sellers treat estimates as guarantees.
- TikTok ships native analytics.
- Low-ARPU sellers churn after one lookup.

## Decisions after review

1. Position MVP as “sold-price proxy and pricing confidence cockpit,” not exact ground truth.
2. TikTok-first SKU repricing workflow; Amazon/Shopify context is phase 2.
3. Add Agency tier and bulk scans to improve economics.
4. Make confidence/provenance first-class in UI and docs.
5. Validate with concierge reports before fully automating AI suggestions.
6. Build alerting/watchlists earlier than broad dashboards because alerts drive retention.

## Updated go/no-go

Go, with a 30-day validation gate: secure 10 sellers willing to pay or prepay after seeing 3 manual benchmark reports; otherwise pivot to an agency-only pricing research service.
