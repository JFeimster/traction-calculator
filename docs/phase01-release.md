# TRACTION Phase 01 — Field Challenge resources

## Scope and status

The [TRACTION: The Seven-Day Field Challenge](https://www.distilledfunding.com/challenge-page/traction-seven-day-field-challenge) is a published free Wix Online Program. Publication and public access configuration were confirmed through the Wix backend on December 19, 2026; the public rendering, actual enrollment, participant capacity and complete participant journey still need runtime validation. Wix handles learning and enrollment; the existing [Resource Hub](https://traction-calculator.vercel.app/resources/) distributes ungated materials and the [calculator](https://traction-calculator.vercel.app/) models illustrative scenarios. Wix may require member sign-in to save progress.

This release adds static participant downloads and a course CTA to the existing hub. The root calculator, original routes, original campaign labels/forwarding, hosting configuration and five Edition 19 artwork files remain unchanged. No database, new dependency, tracking or external service integration is introduced. The course link is an ordinary external navigation link; the existing bounded UTM-forwarding allowlist is unchanged.

## Public download inventory

All ten resources are included in the expanded `resources/downloads/traction-field-kit.zip`, whose path is retained. Individual downloads have matching bytes. The three original framework, prompt pack and prospect registry files retain their previous repository content; the checklist is expanded to reflect the course.

| File | Role |
|---|---|
| `traction-framework.md` | Canonical eight-stage methodology |
| `traction-prompt-pack.md` | Original six draft-only prompts |
| `7-day-traction-challenge.md` | Expanded implementation checklist |
| `prospect-registry-template.csv` | Blank canonical prospect registry |
| `traction-seven-day-field-workbook.pdf` | 17-page printable participant workbook; no interactive form submission |
| `source-verification-log.csv` | Blank verification log, Days 2–3 |
| `activity-followup-log.csv` | Blank outreach/blocker and follow-up log, Days 5–6 |
| `weekly-scorecard.csv` | Blank cohort scorecard, Day 7 |
| `scorecard-guide.md` | Consistent measurement and denominator guidance |
| `operating-workflow.md` | Human-review operating reference; all canonical stage names preserved |

## Participant safeguards

Use permitted public business sources; verify facts and flag unknowns. Keep one canonical prospect record per business. Draft only by default, verify authority and channel suitability before outreach, honor suppression and opt-outs, stop automated sequences on reply or decline, and use approved intake for sensitive information. Do not upload filled workbooks, contact lists, borrower records or quiz submissions to the public repository. Completion measures documented work, not funding, sending, earnings, licensure or accreditation; role-play and documented permission blockers are acceptable. Calculator outcomes are illustrative, not predictions.

The resource bundle includes no facilitator-only runbook, assessment answers, private project materials or completed participant records. The original full-resolution artwork and production sources remain outside this public release. Three optimized approved artwork derivatives support the course and workbook/kit cards; existing Edition 19 assets remain in place.

## Validation and delivery

Before committing, run `node --test tests/*.test.cjs` (Node 18+); verify the diff scope and serve the root locally with `python -m http.server 8000`. Test desktop/mobile rendering, all downloads (including opening the PDF and expanding the ZIP), keyboard controls, clipboard, the checklist, original calculator scenarios, existing campaign propagation and the external Wix CTA. Do not claim a successful source test proves production behavior. After separate deployment authorization, check the deployed commit and repeat the smoke tests against production. Verify enrollment, participant access and AI Tutor separately within Wix.

**Automate the workload. Not the relationship.**
