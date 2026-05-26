# Soldticker: TikTok Shop Sold-Price Intelligence Plan

Public build plan for a Chrome extension and pricing intelligence layer that helps TikTok Shop operators stop guessing competitor pricing by surfacing recent sold-price benchmarks, velocity, and cross-platform pricing signals.

- Source idea: https://www.ideabrowser.com/idea/tiktok-shop-comp-pricing-tool
- Date processed: 2026-05-26
- Repo purpose: public planning artifact + static prototype, not a production service.

## Core thesis

TikTok Shop sellers can see listing prices, but not what similar items actually sell through at. Amazon sellers have Jungle Scout/Helium 10; TikTok Shop operators are making margin and conversion decisions from screenshots, gut feel, and comment-thread anecdotes. A browser extension that summarizes recent sold-price bands, observed velocity, and cross-channel pricing can become the daily pricing cockpit for small and mid-market social-commerce sellers.

## Wedge

Start with one painful workflow: while viewing a TikTok Shop product, click the extension and get a 30-day sold-price range, median observed sale price, velocity estimate, matching confidence, and recommended test price.

## Plan artifacts

- [Office Hours diagnostic](docs/OFFICE_HOURS.md)
- [CEO review](docs/CEO_REVIEW.md)
- [PRD](docs/PRD.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Go-to-market](docs/GTM.md)
- [Risks](docs/RISKS.md)
- [Research notes](research/notes.md)
- [Static prototype](index.html)

## Prototype

Open `index.html` locally or on GitHub Pages. It demonstrates a seller dashboard with fake-but-realistic price intelligence, product matching, alerts, and an offer ladder.

## Compliance note

The plan assumes public-page collection only, no authenticated scraping, no private seller data resale, and clear confidence labels for inferred sales/velocity estimates.
