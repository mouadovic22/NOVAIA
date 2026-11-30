# NOVAIA Website V2

Bilingual Next.js App Router website. The original site remains in index.html and assets for reference. The presentation film and poster are also available in public/media.

## Local verification

Use Node.js 22 or newer. Run npm ci, npm run lint, npm run typecheck, npm test, and npm run build. Start the site with npm run dev and open /fr or /en.

## Deployment

Import this repository in Vercel with the Next.js preset. Keep main as the production branch and use feature/novaia-v2 for preview. Verify both locales, video, quote estimate, ROI, the demo, and a synthetic lead before requesting approval for production.

Set SITE_URL to the canonical HTTPS origin without a trailing slash for production; leave it unset for previews. Set BOOKING_URL to the approved HTTPS booking page. Configure the legal identity using the LEGAL_* variables and have the privacy and legal pages reviewed before launch.

## Lead delivery

POST /api/leads validates a JSON inquiry and sends it as JSON to LEAD_WEBHOOK_URL over HTTPS using the server-only LEAD_WEBHOOK_TOKEN as a bearer credential. The receiver returns a 2xx status only after persisting the lead and should deduplicate by id. The payload contains id, source, createdAt, name, email, company, message, offer, locale and consent. The website reports failure if delivery is unconfigured or the receiver fails. Use a test CRM destination for previews and synthetic requests. Configure production abuse controls and retention at the receiving service before enabling public submissions.

## Proposal demo

The website displays a fictional brief and draft. The demo cannot transmit proposals.
