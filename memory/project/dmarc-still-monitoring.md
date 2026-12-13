---
name: dmarc-still-monitoring
description: the domain's DMARC policy is still p=none; tighten it in steps once reports are clean
type: project
recorded: 2026-07-15
source: observed
---

The DMARC record at `_dmarc.sjamalinao.edu.ph` was added on 2026-07-15 with `p=none`, so it
only collects reports. The rest of the DNS setup is described in `docs/architecture.md` and
`docs/coming-soon.md`.

**Why:** a new policy starts in monitoring mode so a wrong record does not block the
school's own mail.
**How to apply:** after a few weeks of clean aggregate reports, tighten the same TXT record
in Cloudflare from `p=none` to `p=quarantine`, then `p=reject`. The contact form sends from
the school's own Workspace mailbox to its own inboxes, so check that its mail still lands in
the inbox after each step.
