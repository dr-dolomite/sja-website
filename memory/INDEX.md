# Memory index

- [school-copy-awaiting-sign-off](project/school-copy-awaiting-sign-off.md): which site copy is a draft waiting for the school's sign-off, and the copy that must never be paraphrased
- [canonical-host-mismatch](project/canonical-host-mismatch.md): Vercel treats www as the canonical host but metadataBase points at the apex, so sitemap and og:image URLs take a redirect
- [dmarc-still-monitoring](project/dmarc-still-monitoring.md): the domain's DMARC policy is still p=none; tighten it in steps once reports are clean
- [turnstile-is-the-anti-abuse-control](project/turnstile-is-the-anti-abuse-control.md): the contact form relies on Turnstile failing closed, not on a rate limiter; and the CSP is not the XSS control
- [guard-line-publishing](project/guard-line-publishing.md): how Guard Line news posts are written from the school's Facebook posts, and when to move off flat files
- [contact-email-plain-template](project/contact-email-plain-template.md): the contact form's notification email is plain inline HTML; the owner wants a branded template some day
