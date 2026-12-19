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
- sitemap.xml — canonical production URL
- vercel.json — static security response headers
- tests/calculator.test.cjs — built-in Node test runner, no dependencies
- AGENTS.md — scoped maintenance guidance

## Test
Run `node --test tests/calculator.test.cjs` using Node 18+. Check keyboard navigation, invalid values, reset, copy fallback, print and narrow layouts in a browser.

## Production
[Open the live TRACTION Calculator](https://traction-calculator.vercel.app/)

Hosted on the existing Vercel project linked to this repository's main branch. No dependencies, environment variables, install or build commands are required. Canonical URL, absolute Open Graph and social image metadata, and sitemap are configured for the production hostname. If that hostname changes, update index.html, robots.txt, sitemap.xml and this README together.

### Embed
Use a normal link by default. For a trusted website, an iframe can use the production URL with width 100%, an accessible title, and a height appropriate to its container (allow scrolling). For example:

```html
<iframe src="https://traction-calculator.vercel.app/" title="TRACTION AI Prospecting Economics Calculator" width="100%" height="1000" style="border:0" loading="lazy"></iframe>
```

Narrow containers may need more height. No automatic parent-frame resizing is included. Use a regular link if embedding is restricted by the host platform. Preserve existing CTAs and local-only calculation behavior.

## Resources
[The Funding Agency Blueprint](https://www.linkedin.com/newsletters/the-funding-agency-blueprint-7327196925177327617/) · [Become a Business Funding Broker](https://tally.so/r/mOe658)

Future improvements may include opt-in scenario comparison, reusable embeds and TRACTION companion resources. Keep the initial release static and dependency-free.

## Resource hub

`/resources/` contains the Edition 19 framework, six prompts, seven-day challenge and blank prospect registry. The calculator remains at `/`. Downloads are static Markdown and CSV files. Checklist progress is session-only. Run `node --test tests/*.test.cjs`.

## Edition 19 artwork and distribution

Upload the five approved WebP files into `assets/traction/` using their original optimized filenames. The hub progressively reveals artwork when available, retaining the original hero otherwise. The Field Kit ZIP contains the four public operating resources; no internal editorial files are included.

## Marketing distribution

See [distribution kit](docs/distribution-kit.md), [campaign registry](docs/campaigns.json) and [reusable release template](docs/engineering-as-marketing.md). UTMs propagate only to internal tool navigation and the approved recruitment URL; no analytics collection or conversion reporting is implemented. Approved artwork now loads natively.
