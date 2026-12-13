# sja-website

The public website of **St. Joseph's Academy of Malinao, Inc.**, a private Catholic
(Diocesan) junior and senior high school in Malinao, Aklan. Its students are the
**Guardians**. The design is the product. This file is the instruction source for every
agent on every provider; `CLAUDE.md` only imports it.

## Sources of truth

Read the doc for the area you touch. This file only points; the docs win.

| Topic | Where |
|---|---|
| Users, purpose, voice, photo and privacy rules, anti-references, accessibility | [PRODUCT.md](PRODUCT.md) |
| Look: palette and contrast, type, layout, components, motion | [DESIGN.md](DESIGN.md) |
| Vision, Mission, Goals, Philosophy (official wording) | [VMGO.md](VMGO.md) |
| Hosting, DNS, email, Turnstile, environment variables | [docs/architecture.md](docs/architecture.md) |
| Coming-soon gate and custom domain | [docs/coming-soon.md](docs/coming-soon.md) |
| Writing Guard Line news posts | [content/news/README.md](content/news/README.md) |
| School contact details and links | [lib/site-config.ts](lib/site-config.ts). Import from it; never retype them |
| Agent roles (builder, devil's advocate, security team) | [.claude/agents/](.claude/agents/) |

Read both PRODUCT.md and DESIGN.md before any UI work. In Claude Code, build new UI with
`/impeccable craft`, which reads them for you. Where code and DESIGN.md disagree, the doc
wins: treat that code as legacy to replace, never as a pattern to copy.

## Hard rules

- **School copy is the school's.** Quote Vision and Mission verbatim from VMGO.md. Never
  invent or paraphrase official wording, claims or honours. A draft gets a `PLACEHOLDER`
  comment and a line in
  [memory/project/school-copy-awaiting-sign-off.md](memory/project/school-copy-awaiting-sign-off.md).
- **Never name an individual student**, on the site or in any committed file. The
  repository is public.
- Enrollment copy stays evergreen. Never say enrollment is open now: the cycle runs from
  May to the school-year start in June, so such a line is wrong most of the year.
- No em dashes and no mid dots (interpunct) in site copy.
- Keep `.env*` out of every commit; real values live in Vercel.
- The CSP in `next.config.ts` is enforcing. A new third-party script, frame or beacon needs
  its origin added there, or the browser blocks it.

## Tech stack

- **Next.js 16.2** (App Router), React 19.2, TypeScript. Read the matching guide in
  `node_modules/next/dist/docs/` before Next.js work; it differs from older versions.
- **Tailwind CSS v4**, configured in `app/globals.css` (`@theme`); there is no
  `tailwind.config`.
- **shadcn/ui**, style `base-nova`, on **Base UI** (`@base-ui/react`), not Radix. Use a
  shadcn component when one exists (`pnpm exec shadcn add <name>`); otherwise follow
  `components/ui/button.tsx` (cva variants, `data-slot`). Icons: `lucide-react`.
- **pnpm** only. `pnpm-workspace.yaml` holds dependency overrides and the build-script
  allowlist.
- `@/*` maps to the repository root.
- No test runner. Verify with `pnpm lint`, `pnpm build`, `pnpm validate:content` for news
  posts, and the page in a browser at phone width. `pnpm dev` serves
  http://localhost:3000.

## How work is done

- **Size.** Small change: understand, change, validate. Large change: write a short plan
  and stop for the owner's OK before building.
- **Branches.** Work in a short-lived branch off `development`, in its own worktree; never
  develop two branches in one checkout. `main` is what is released; it changes only on the
  owner's go-ahead. The owner merges, so end by reporting branch and status.
- **Commits.** Conventional Commits (`type(scope): summary`, imperative, lower case, no
  trailing period, 72 chars max), small and atomic, no attribution lines.
- **Delegation, parallel tasks, handoff.** Follow the runbooks in the owner's memory library:
  `runbooks/agent-team.md`, `runbooks/communicator-and-leads.md` (board and task files in
  `.briefs/`, not committed) and `runbooks/context-handoff.md`. Your provider's global
  instruction file says where the library is. Parallel workers get disjoint files.

## Where a fact goes

Every fact has one home. Read [memory/INDEX.md](memory/INDEX.md) at the start of a session.
Product, design and school facts go to the sources above. Project context the code and docs
don't hold (open issues, decisions, gotchas) goes to `memory/`, by the rules in
[memory/README.md](memory/README.md). Owner and machine facts that hold beyond this repo go
to the owner's memory library. Never write memory into a provider's own store.
