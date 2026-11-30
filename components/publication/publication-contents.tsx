import Image from "next/image";

import { pageImage, type PublicationIssue } from "@/lib/publication";

// "Inside this issue": the paper's own table of contents, set as a list of
// rows rather than a card grid. Leaf Tint ground (bg-muted), so the page
// numerals are ink (grove-deep), never gold: gold is linework only here.
export function PublicationContents({ issue }: { issue: PublicationIssue }) {
  return (
    <section
      aria-labelledby="publication-contents-heading"
      className="bg-muted text-foreground"
    >
      <div className="mx-auto w-full max-w-[88rem] px-4 py-20 sm:px-6 sm:py-24 lg:px-4">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2
              id="publication-contents-heading"
              className="text-balance font-serif text-[clamp(2.25rem,4.4vw,3.25rem)] leading-[1.08] text-grove-deep"
            >
              Inside this issue
            </h2>
            <p className="mt-5 max-w-[40ch] text-pretty text-[17px] leading-relaxed text-muted-foreground">
              Six sections, the same order as the printed paper. The stories
              are in Filipino; pick a section to jump straight to its pages.
            </p>
          </div>

          <ol className="lg:col-span-8">
            {issue.sections.map((section) => {
              const lead = issue.pages.find(
                (p) => p.number === section.firstPage,
              )?.headlines[0];
              const range =
                section.firstPage === section.lastPage
                  ? `${section.firstPage}`
                  : `${section.firstPage} to ${section.lastPage}`;
              return (
                <li
                  key={section.name}
                  className="border-t border-grove-deep/15 last:border-b"
                >
                  <a
                    href={`#pahina-${section.firstPage}`}
                    className="group grid grid-cols-[4.5rem_1fr] items-center gap-x-5 gap-y-2 rounded-md py-6 transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring sm:grid-cols-[6rem_1fr_4.5rem] sm:gap-x-8"
                  >
                    <span className="font-serif text-[2.5rem] leading-none tabular-nums text-grove-deep sm:text-[3rem]">
                      {String(section.firstPage).padStart(2, "0")}
                      <span className="sr-only">
                        {section.firstPage === section.lastPage
                          ? `, page ${range}`
                          : `, pages ${range}`}
                      </span>
                    </span>

                    <span className="grid gap-1.5">
                      <span className="flex flex-wrap items-baseline gap-x-3">
                        <span
                          lang="fil"
                          className="font-serif text-[1.75rem] leading-tight text-grove-deep transition-colors group-hover:text-primary"
                        >
                          {section.name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {section.gloss}
                          <span aria-hidden="true">, </span>
                          <span aria-hidden="true">
                            {section.firstPage === section.lastPage
                              ? `page ${range}`
                              : `pages ${range}`}
                          </span>
                        </span>
                      </span>
                      {lead ? (
                        <span
                          lang="fil"
                          className="max-w-[60ch] text-pretty text-[15px] leading-snug text-foreground/80"
                        >
                          {lead}
                        </span>
                      ) : null}
                    </span>

                    <span
                      aria-hidden="true"
                      className="relative hidden aspect-[2/3] w-[4.5rem] overflow-hidden rounded-[3px] bg-background shadow-[0_8px_18px_-10px_rgba(14,61,43,0.4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:-rotate-2 motion-reduce:transition-none sm:block"
                    >
                      <Image
                        src={pageImage(issue, section.firstPage)}
                        alt=""
                        fill
                        quality={72}
                        sizes="72px"
                        className="object-cover"
                      />
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
