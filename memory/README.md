# Memory bank

Where agents keep what they learn about this project that is not already in the code, the
docs or the git history. Every provider reads and writes these same files.

## What belongs here

Save a fact when it would change what an agent does in a later session and will still be
true then. Task status, finished work and anything the repo already records do not belong.
Product, design and school facts have their own homes, listed in `AGENTS.md` under
"Sources of truth". Owner and machine facts that hold beyond this repo go to the owner's
memory library.

## Format

One fact per file, `<slug>.md`, in `project/` (goals, quirks, context) or `reference/`
(pointers to outside resources).

```markdown
---
name: short-kebab-slug            # same as the file name
description: one line that tells a reader whether to open the file
type: project | reference
recorded: YYYY-MM-DD
source: owner | observed | agent
---

The fact, in a few sentences. Dates are absolute.

**Why:** the reason behind it.
**How to apply:** when it matters and what to do.
```

## Rules

- Search first; update the file that covers the fact, and delete one that proves wrong.
- Add or update its line in `INDEX.md` in the same commit:
  `- [slug](project/slug.md): description`.
- One writer per task. A delegated agent lists "Memory candidates" in its report and the
  session that owns the task files them.
- The repository is public. No secrets, tokens, private addresses, or names and details of
  students or staff. Save where a secret is kept, never the secret.
- Relative Markdown links, LF line endings, simple short English.
