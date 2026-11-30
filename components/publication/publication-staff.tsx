import { staffTotal, type PublicationIssue } from "@/lib/publication";

// "Made by Guardians": the printed masthead (Lupon ng Pamatnugutan), echoed
// as a centred colophon. Students are credited by role and number, not by
// name; the advisers are named. Coconut ground, so gold stays linework.
export function PublicationStaff({ issue }: { issue: PublicationIssue }) {
  const total = staffTotal(issue);

  return (
    <section
      aria-labelledby="publication-staff-heading"
      className="relative overflow-hidden bg-background text-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-32 size-[28rem] rounded-full border border-secondary/30"
      />
      <div className="relative mx-auto w-full max-w-[60rem] px-4 py-20 text-center sm:px-6 sm:py-28">
        <h2
          id="publication-staff-heading"
          className="mx-auto max-w-[22ch] text-balance font-serif text-[clamp(2.25rem,4.4vw,3.25rem)] leading-[1.08] text-grove-deep"
        >
          Every page, made by <em className="italic text-primary">Guardians</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[56ch] text-pretty text-[17px] leading-relaxed text-muted-foreground">
          {total} students wrote, photographed, drew, and laid out this issue,
          from the first interview to the last folio, under the guidance of
          two faculty advisers.
        </p>

        <div
          aria-hidden="true"
          className="mx-auto mt-12 flex items-center justify-center gap-3"
        >
          <span className="h-px w-16 bg-secondary/70" />
          <span className="size-1.5 rounded-full border border-secondary" />
          <span className="h-px w-16 bg-secondary/70" />
        </div>

        <p
          lang="fil"
          className="mt-8 font-serif text-[1.75rem] leading-tight text-grove-deep"
        >
          Lupon ng Pamatnugutan
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          The editorial board, school year {issue.schoolYear}
        </p>

        <dl className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
          {issue.staff.map((r) => (
            <div key={r.role} className="grid gap-1">
              <dt lang="fil" className="text-[15px] font-semibold text-grove-deep">
                {r.role}
              </dt>
              <dd className="text-[15px] text-muted-foreground">
                {r.gloss}
                {r.count > 1 ? (
                  <span className="tabular-nums">, {r.count} students</span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mx-auto mt-14 max-w-md border-t border-grove-deep/15 pt-8">
          <p lang="fil" className="text-[15px] font-semibold text-grove-deep">
            Mga Tagapayo
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Faculty advisers</p>
          <ul className="mt-4 grid gap-1">
            {issue.advisers.map((name) => (
              <li key={name} className="font-serif text-[1.5rem] leading-snug text-grove-deep">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
