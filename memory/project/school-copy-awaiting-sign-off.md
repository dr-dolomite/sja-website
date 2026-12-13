---
name: school-copy-awaiting-sign-off
description: which site copy is a draft waiting for the school's sign-off, and the copy that must never be paraphrased
type: project
recorded: 2026-07-16
source: owner
---

Some site copy is a draft that the school has not approved. In code each draft carries a
`PLACEHOLDER` comment, so `grep -rn PLACEHOLDER app components lib` finds them. Open items
as of 2026-12-13:

- **Philosophy** in `VMGO.md` is grammatically broken in the official wording. Show it at a
  modest size and wait for a corrected version from the school. Never fix or paraphrase it
  yourself.
- **Strategic goals** on `/about`: titles are verbatim from `VMGO.md`, the one-line glosses
  and the page intro are drafts.
- **Core values** (Selfless, Just, Achiever spell S-J-A): the three words are final, the
  line under each is a draft.
- **SHS clusters**: the codes STEM, ASSH and BE are official; the full names of ASSH and BE
  are not confirmed, so the site shows codes with an audience line, never an invented name.
- **Admissions requirements** ("what to bring"): school-provided, waiting for the
  registrar's check.
- **Formation copy** (Academic, Spiritual, Communitarian, Humanitarian) and the honours it
  lists: written by an agent and approved by the owner, not official school copy.
- **Contact form** intro, error and privacy lines are drafts, and the success line names
  the registrar's office for every inquiry type.
- **Ang Tanglaw** at `/publication`: students are credited by role and count only. Naming
  them needs the school's or adviser's sign-off.

**Why:** families act on this copy, and the school owns its official statements.
**How to apply:** when the school sends wording, swap it in verbatim, drop the
`PLACEHOLDER` comment and remove the line here. Never present a draft as official.
