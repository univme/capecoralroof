# Cape Coral Roof — Kancor Companies inquiry site

A Next.js 16 App Router project for Vercel. This is the upgraded CapeCoralRoof.com source (2026-10-12), based on the supplied project.

## Run
```bash
npm ci
npm run typecheck
npm run lint
npm run build
npm run dev
```
Requires Node.js 20.9+ (use the version required by the installed Next.js package).

## Deploy
1. Push this directory to GitHub.
2. Import in Vercel using Next.js preset; production domain `capecoralroof.com`.
3. Set `NEXT_PUBLIC_SITE_URL=https://capecoralroof.com`.
4. Set `LEAD_WEBHOOK_URL` to an approved HTTPS destination accepting JSON lead submissions and optionally `LEAD_WEBHOOK_SECRET`.
5. Test online submissions end-to-end, including delivery, spam controls, privacy consent, and rate limits before enabling marketing of the form.
6. Confirm incoming calls to (239) 416-3999 route to the intended team.
7. Remove the existing forwarding rule only when ready to cut over to the new Vercel site.

## Business facts
CapeCoralRoof.com is a roofing inquiry / lead-gen brand for Kancor Companies, LLC; it is not a separate roofing contractor. Phone for this funnel: (239) 416-3999, supplied by the site owner. Kancor company information: https://kancorcompanies.com.

## Visual assets
Current hero and architecture section use **temporary third-party remote Unsplash URLs**. Replace these with owner-approved downloaded Kancor project photography in `/public/images/` and change image paths in `app/globals.css` before public launch. Linking to Kancor's gallery is not the same as including authorized local images. Do not imply placeholder architectural photos are Kancor projects.

## Known launch blockers
- Dependency install/build could not be completed within authoring runtime; run `npm ci && npm run build` in a networked environment.
- LEAD_WEBHOOK_URL is required. API returns HTTP 503 rather than false success if it is absent.
- Obtain actual Kancor images, store locally and optimize.
- Verify the listed service areas (the starter contained an extended coverage list) and job fit with Kancor.
- Validate Kancor company name, license details and service claims prior to publication. No license number displayed.
- Privacy / Terms / accessibility language needs owner/legal review.
- Conduct full keyboard, screen reader, mobile, Lighthouse and production lead-form verification.
- Phone number must be tested; the owner supplied it and Kancor's main website currently publishes a different main number.

## Important edits
- Call-first homepage and mobile sticky call CTA.
- Business identity across global config, lead messaging, footer, site copy, schema, llms.txt.
- Removed invented contractor-network premise.
- Replaced inaccessible/empty success on unconfigured forms with explicit delivery failure.
- Added skip navigation and mobile navigation keyboard interactions.
