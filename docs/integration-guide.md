# TRACTION integration guide

## Existing interfaces

- Calculator: https://traction-calculator.vercel.app/
- Resource hub: https://traction-calculator.vercel.app/resources/
- Published free Wix course: https://www.distilledfunding.com/challenge-page/traction-seven-day-field-challenge (participant runtime verification pending).
- Public resources and source paths: [tools registry](tools-registry.json).
- Phase 01 participant downloads: [release notes](phase01-release.md).
- Campaign links and approved artwork: [distribution kit](distribution-kit.md) and [campaign registry](campaigns.json).

Static HTML/CSS/JS runs without installation, a build command, database, authentication or API keys. Serve the repository root locally with `python -m http.server 8000`. Calculator inputs remain in the browser; checklist progress is session-only. No API, webhook, CRM synchronization, automatic iframe resizing or analytics integration is implemented.

## Embedding and delivery

Use the existing [embed snippet in the distribution kit](distribution-kit.md#embed). Provide a full-screen link as fallback, accessible title, adequate height and scrolling. Check narrow screens and clipboard behavior in the actual host. Wix Online Programs hosts the published Field Challenge; the Resource Hub CTA is an ordinary external link. Groups, events and bookings remain potential companion delivery channels; verify capabilities and participant experience before use. Do not create duplicate learning or community infrastructure.

## Attribution

The existing `traction_edition_19` campaign is preserved. Bounded UTM labels are forwarded to internal navigation and the approved recruitment link only. Do not include personal identifiers or sensitive data in URLs. Analytics and Tally hidden-field capture are not verified; UTMs do not establish conversions or commissions. Future campaigns require verified destinations and separate registry entries.

## Deployment and validation

The existing Vercel project is linked to main. Preserve `vercel.json`, canonical URLs, sitemap, security headers and the current static architecture. The current content security policy has `connect-src 'none'`; external network integrations would require a justified, approved design change. Do not weaken security headers merely to enable a proposed integration.

Run `node --test tests/*.test.cjs` with Node 18+ for functional changes. Check browser behavior, mobile layout, downloads, clipboard, embeds, link destinations and deployed commit. Document unsupported checks. A successful source commit or READY deployment alone does not prove runtime behavior. Manual deployment and external changes require explicit authorization.

## Tools directory

The canonical directory is https://traction-calculator.vercel.app/tools/. All five existing tools retain their original routes. The directory provides direct links and copyable iframe examples. Use normal links as the default; host-specific clipboard, print, iframe and mobile behavior require host testing. No new infrastructure or analytics.
