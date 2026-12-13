---
name: contact-email-plain-template
description: the contact form's notification email is plain inline HTML; the owner wants a branded template some day
type: project
recorded: 2026-07-15
source: owner
---

The email the school receives from the contact form is a plain, inline-styled HTML string
in `app/api/contact/route.ts`. On 2026-07-15 the owner asked to remember that it should get
a branded template later. Low priority; delivery and routing already work.

**Why:** it is cosmetic, so it was left for later.
**How to apply:** when touching the contact route, or when the owner asks, offer a template
in the site's current palette. Keep escaping every visitor value.
