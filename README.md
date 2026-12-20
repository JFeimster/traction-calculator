<img width="1200" height="630" alt="social-preview" src="https://github.com/user-attachments/assets/73b3a282-d7f1-4499-8241-7378dbe0a774" />

# TRACTION | AI-Powered Business Development

**Find opportunities. Build relationships. Create momentum.**

TRACTION is a repeatable business development methodology introduced in Edition 19 of The Funding Agency Blueprint (Moonshine Capital). Initially designed for independent funding brokers, affiliates and agency owners, it combines AI-assisted research and organization with meaningful human conversations.

**Automate the workload. Not the relationship.**

This repository contains TRACTION Tools: the free, independently deployable AI prospecting economics calculator and companion resource hub. Model campaign outcomes before scaling; assumptions are illustrative, not income predictions or lending decisions.

## Framework

The eight stages are Target your territory; Research real businesses; Assemble your prospect pipeline; Craft relevant conversations; Take the conversation offline; Implement disciplined follow-up; Observe the results; and Normalize and duplicate the process. See the [downloadable framework](resources/downloads/traction-framework.md).

## Ecosystem status

Available: calculator, resource hub, six AI prompts, seven-day checklist, blank prospect registry and participant Field Kit. The free [TRACTION: The Seven-Day Field Challenge](https://www.distilledfunding.com/challenge-page/traction-seven-day-field-challenge) is published in Wix; participant acceptance testing remains outstanding. This Phase 01 source release adds a printable workbook and editable templates. TRACTION Live workshops, Academy curriculum, future community activities, industry Field Guides, additional tools, Copilot and team training remain proposed extensions, not available products or enrollment offers. Validate participant needs and reuse existing delivery infrastructure before expanding.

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
- AGENTS.md — scoped development and maintenance guidance
- resources/ — resource hub, static downloads, checklist and campaign forwarding
- assets/traction/ — approved optimized artwork and asset manifest
- tests/resources.test.cjs — resource integrity checks
- docs/ — distribution kit, campaign registry and reusable release template

## Test
Run `node --test tests/*.test.cjs` using Node 18+. For calculator-specific changes, `node --test tests/calculator.test.cjs` remains available. Check keyboard navigation, invalid values, reset, copy fallback, print and narrow layouts in a browser.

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

Future improvements may include opt-in scenario comparison, reusable embeds and TRACTION companion tools such as a self-assessment, territory planner and activity planner. Keep the current implementation static and dependency-free unless a validated requirement and explicit approval justify a change.

## Resource hub

`/resources/` contains the Edition 19 framework, six prompts, seven-day checklist, blank prospect registry, participant workbook PDF, verification and follow-up logs, weekly scorecard, scorecard guide and operating workflow. The calculator remains at `/`. Downloads are static Markdown, CSV, PDF and ZIP files. The Wix course CTA is an ordinary external link. Checklist progress is session-only. See the [Phase 01 release notes](docs/phase01-release.md). Run `node --test tests/*.test.cjs`.

## Edition 19 artwork and distribution

The five approved WebP files are already stored in `assets/traction/` under their original optimized filenames. Preserve these files and their manifest; approved artwork loads natively. The expanded Field Kit ZIP contains ten matching public participant resources; no internal editorial files, assessment answers or filled participant records are included. Three additional optimized course artwork derivatives are registered in the existing manifest.

## Marketing distribution

See [distribution kit](docs/distribution-kit.md), [campaign registry](docs/campaigns.json) and [reusable release template](docs/engineering-as-marketing.md). UTMs propagate only to internal tool navigation and the approved recruitment URL; no analytics collection or conversion reporting is implemented. Approved artwork now loads natively.

## TRACTION Academy

The static [Academy](/resources/academy/) provides eight modules, onboarding, worksheets, self-assessment rubrics and a capstone. It reuses the Field Kit, prompt pack, Field Challenge and calculator. The resources remain freely accessible. The separate [free Wix Academy](https://www.distilledfunding.com/challenge-page/traction-academy) is self-paced with private, approval-based enrollment. Practical artifacts are retained locally for human review; this site does not host submissions or review. Curriculum and scoring remain unvalidated by a pilot.

## TRACTION Score

[TRACTION Score](https://traction-calculator.vercel.app/tools/traction-score/) is a free, browser-only eight-stage self-assessment. See [methodology](docs/traction-score-methodology.md). Illustrative and unvalidated; not a readiness or funding score.

## TRACTION Territory Planner

[Territory Planner](https://traction-calculator.vercel.app/tools/territory-planner/) produces a focused market brief and controlled research batches using the original research prompt. See [methodology](docs/territory-planner.md).

## TRACTION Activity Planner

[Activity Planner](https://traction-calculator.vercel.app/tools/activity-planner/) turns conversation goals into realistic weekly workloads. See [methodology](docs/activity-planner.md).

## TRACTION Prospect Intelligence Assistant

[Prospect Intelligence Assistant](https://traction-calculator.vercel.app/tools/prospect-intelligence/) formats research prompts and reviewable prospect records locally. See [methodology](docs/prospect-intelligence.md).

## TRACTION Tools Hub

[Explore all six tools](https://traction-calculator.vercel.app/tools/). The calculator remains at root. Each tool links to the shared directory and the next suggested workflow step.

## Partner activation

[Partner Activation Kit](https://traction-calculator.vercel.app/resources/partners/) provides sharing instructions, existing embeds, campaign links, copy-ready drafts and a reusable editorial calendar. No external content is published or scheduled by this release.

### Academy and Resource Hub artwork

Phase 03B.5C integrates five responsive Resource Hub artwork pairs and 18 optimized Academy images, including corrected diagrams with adjacent text equivalents. Module 06 and 07 covers remain text-only because their artwork needs further review; the campaign image is reserved for distribution. The onboarding page spells out the canonical stages. Artwork is displayed without cropping. The asset manifest records the imported files and checksums. Deployment and rendering status depend on the release checks, not this source record.

## TRACTION Outreach Studio

[Prepare human-reviewed introductions](https://traction-calculator.vercel.app/tools/outreach-studio/). Import the existing prospect registry, confirm permission and suppression, review facts and disclosures, and export a review record. No sending or live AI. See [methodology](docs/outreach-studio.md).

### Conversation Coach

[Conversation Coach](/tools/conversation-coach/) prepares and practices human conversations using browser-only, deterministic tools. It imports the 14-column prospect registry, carries suppression forward, provides synthetic practice and an illustrative self-review, and exports a registry handoff. Review permissions and all outputs; no outreach is sent and no live AI is used.

### Interactive utility mastheads

New TRACTION utilities should include a compact, product-specific interactive header demonstration as part of the same release. Reuse `tools/tool-hero.css` and `tools/tool-demo.css`; keep behavior in the utility directory, use fictional examples, support reduced motion and keyboard use, and keep demo state independent of the working application. Planned examples: Follow-Up Planner queue or timeline; Pipeline Analyzer conversion funnel; Agency Playbook Generator SOP preview; TRACTION Copilot guided workflow composer.

### Follow-Up Planner

[Follow-Up Planner](/tools/follow-up-planner/) supports local, permission-aware relationship planning. Import the 14-column registry, existing activity log, or planner handoff CSV; exports include the registry and a supplementary handoff retaining planning fields. Conversation Coach can export a compatible handoff. Nothing is automatically sent or scheduled; unknown permissions require review.

### Pipeline Analyzer

[Pipeline Analyzer](/tools/pipeline-analyzer/) compares user-entered or imported actual cohorts with explicit denominators, direct costs and illustrative scenarios. It imports existing weekly scorecards, registries, activity logs and planner handoffs as separate sources to avoid combining overlapping records. Unknown inputs remain unknown; cohort outcomes may be incomplete. All processing is local.

### Agency Playbook Generator

[Agency Playbook Generator](/tools/agency-playbook/) builds an editable, eight-stage operating playbook with roles, suggested capacity allocations, training and quality controls. A versioned JSON configuration enables user-controlled handoff and re-import; documents and CSVs are exported locally. Review and adapt all guidance to actual agency policies.

### TRACTION Copilot

[TRACTION Copilot](/tools/copilot/) is a deterministic guided entry point for the eight-stage workflow. It composes the six original prompts from the canonical prompt pack and supports explicit CSV and versioned JSON imports. Imported records stay in page memory until explicitly exported; it does not make external AI calls or send outreach.

### Structured handoffs

Conversation Coach can export a versioned conversation debrief JSON containing user-reported outcomes and next actions. Follow-Up Planner and Copilot can import it; Pipeline Analyzer displays debriefs as unconfirmed candidate matches. Follow-Up Planner can also export a versioned planner JSON preserving channel permission details. These files may contain sensitive business information and are transferred only when the user explicitly exports and imports them. The canonical 14-column prospect registry remains supported.
