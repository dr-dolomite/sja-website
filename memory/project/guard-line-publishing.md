---
name: guard-line-publishing
description: how Guard Line news posts are written from the school's Facebook posts, and when to move off flat files
type: project
recorded: 2026-08-04
source: observed
---

Guard Line articles (`content/news/`, guide in `content/news/README.md`) are written from
the school's Facebook posts. A Facebook link cannot be fetched from a server (it hits a
login wall), so the owner pastes the post text and photos into the chat. The article `date`
is the event date, not the post date, matching the "IN PHOTOS | date" lines in the source.

When rewriting, keep every fact and every clergy or teacher name exactly as given; drop the
all caps, emoji, hashtags and press-release filler. Never add a student's name. A
correction goes in a dated note below the byline, so it is not put on the student writers.

**Why:** wrong or invented dates on a school site cost families' trust.
**How to apply:** resize photos to the README's limits, check every article for invented
facts, then run `pnpm validate:content` and `pnpm build`. Stay on flat files; add a CMS such
as Keystatic over the same files only if two staff need to publish or authoring through the
GitHub web editor keeps breaking posts.
