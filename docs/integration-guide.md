# TRACTION integration guide

## Existing interfaces

- Calculator: https://traction-calculator.vercel.app/
- Resource hub: https://traction-calculator.vercel.app/resources/
- Public resources and source paths: [tools registry](tools-registry.json).
- Campaign links and approved artwork: [distribution kit](distribution-kit.md) and [campaign registry](campaigns.json).

Static HTML/CSS/JS runs without installation, a build command, database, authentication or API keys. Serve the repository root locally with `python -m http.server 8000`. Calculator inputs remain in the browser; checklist progress is session-only. No API, webhook, CRM synchronization, automatic iframe resizing or analytics integration is implemented.

## Embedding and delivery

Use the existing [embed snippet in the distribution kit](distribution-kit.md#embed). Provide a full-screen link as fallback, accessible title, adequate height and scrolling. Check narrow screens and clipboard behavior in the actual host. Wix groups, programs, events and bookings are potential delivery channels; verify capabilities before using them. Do not create duplicate learning or community infrastructure.

## Attribution

The existing `traction_edition_19` campaign is preserved. Bounded UTM labels are forwarded to internal navigation and the approved recruitment link only. Do not include personal identifiers or sensitive data in URLs. Analytics and Tally hidden-field capture are not verified; UTMs do not establish conversions or commissions. Future campaigns require verified destinations and separate registry entries.

## Deployment and validation

The existing Vercel project is linked to main. Preserve `vercel.json`, canonical URLs, sitemap, security headers and the current static architecture. The current content security policy has `connect-src 'none'`; external network integrations would require a justified, approved design change. Do not weaken security headers merely to enable a proposed integration.

Run `node --test tests/*.test.cjs` with Node 18+ for functional changes. Check browser behavior, mobile layout, downloads, clipboard, embeds, link destinations and deployed commit. Document unsupported checks. A successful source commit or READY deployment alone does not prove runtime behavior. Manual deployment and external changes require explicit authorization.
