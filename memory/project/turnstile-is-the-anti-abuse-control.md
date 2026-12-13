---
name: turnstile-is-the-anti-abuse-control
description: the contact form relies on Turnstile failing closed, not on a rate limiter; and the CSP is not the XSS control
type: project
recorded: 2026-07-16
source: owner
---

The only untrusted input is the contact form (`app/api/contact/route.ts`). Its abuse
control is Cloudflare Turnstile, which fails closed in production when its secret is
missing. A rate limiter was built and then dropped on 2026-07-16 by the owner: an in-memory
one is per instance on Vercel and keyed on a spoofable header, and the durable Upstash
version was tied to the old Resend sender. The CSP needs `script-src 'unsafe-inline'`, so
it guards framing and mixed content; `escapeHtml()` in the contact route is the XSS control.

**Why:** a small, low-traffic school site does not justify extra infrastructure.
**How to apply:** do not revive the old rate-limit branch. If rate limiting is wanted
again, build it fresh against the current SMTP route (an Upstash sliding window per IP).
Keep escaping every visitor value that goes into the email body.
