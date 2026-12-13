---
name: canonical-host-mismatch
description: Vercel treats www as the canonical host but metadataBase points at the apex, so sitemap and og:image URLs take a redirect
type: project
recorded: 2026-08-04
source: observed
---

Vercel 308-redirects the apex domain to `www`, so `www.sjamalinao.edu.ph` is the canonical
host. `metadataBase` in `app/layout.tsx` is still the apex, so every sitemap URL and
`og:image` URL points at a host that redirects. Crawlers and the Facebook scraper follow the
hop, so nothing is broken; each crawl wastes one redirect. Still open on 2026-12-13.

**Why:** the two settings were made at different times and never aligned.
**How to apply:** pick one host and make both agree, either by setting `metadataBase` to
`www` or by flipping the Vercel redirect. Ask the owner which before changing the redirect.
