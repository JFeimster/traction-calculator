<img width="1200" height="630" alt="social-preview" src="https://github.com/user-attachments/assets/73b3a282-d7f1-4499-8241-7378dbe0a774" />

# TRACTION Calculator

A free, independently deployable AI prospecting economics calculator from The Funding Agency Blueprint (Moonshine Capital). Model campaign outcomes before scaling; assumptions are illustrative, not income predictions or lending decisions.

## Use
Open index.html directly in a modern browser, or serve the repository root with `python -m http.server 8000`. No install, API, database, login or build is required. Inputs stay in the browser. Copy a scenario summary or print/save as PDF. Clipboard access may require HTTPS; a manual copy fallback is provided.

## Model
- Conversations = unique prospects × prospect-to-conversation rate.
- Applications = conversations × conversation-to-application rate.
- Expected funded deals = applications × application-to-funding rate.
- Gross commission = expected funded deals × commission per funded deal.
- Commission less direct costs = gross commission − direct campaign costs.
- Hours saved = manual hours − assisted hours (negative is possible).
- Cost per expected funded deal = direct costs ÷ expected funded deals; N/A at zero deals.
- Break-even funded deals = ceiling(direct costs ÷ commission per deal), N/A when commission is zero and costs are positive. Zero costs require zero deals.

Rates are percentages, not probabilities estimated by TRACTION. Fractional deals are statistical expectations, not actual deals. Excludes taxes, labor, chargebacks and overhead unless included in direct costs. Actual results may be zero.

## Files
- index.html — self-contained calculator, metadata, responsive interface and exports
- favicon.svg — original TRACTION mark
- assets/social-preview.svg and social-preview.png — matching 1200 × 630 artwork
- robots.txt — crawl guidance
- vercel.json — static security response headers
- tests/calculator.test.cjs — built-in Node test runner, no dependencies
- AGENTS.md — scoped maintenance guidance

## Test
Run `node --test tests/calculator.test.cjs` using Node 18+. Check keyboard navigation, invalid values, reset, copy fallback, print and narrow layouts in a browser.

## Deployment (not yet connected)
Import this existing repository in Vercel, choose the Other framework preset, leave install/build commands empty and use the repository root as the static site. Confirm the assigned production hostname before adding canonical, og:url, absolute og:image, twitter:image and sitemap.xml. Switch twitter:card to summary_large_image once its image URL is present. Preserve the two existing CTAs; do not add tracking or collect campaign inputs by default.

## Resources
[The Funding Agency Blueprint](https://www.linkedin.com/newsletters/the-funding-agency-blueprint-7327196925177327617/) · [Become a Business Funding Broker](https://tally.so/r/mOe658)

Future improvements may include opt-in scenario comparison, reusable embeds and TRACTION companion resources. Keep the initial release static and dependency-free.
