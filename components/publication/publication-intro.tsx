"use client";

import Image from "next/image";
import Link from "next/link";
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  type Variants,
} from "motion/react";
import { ArrowDown, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  pageImage,
  type PublicationIssue,
} from "@/lib/publication";

// Same transform-only rise + stagger contract as academics-intro.tsx and the
// rest of the site: content paints at full opacity on the first frame and only
// slides the last 24px into place (Enhancement-Not-Gate).
const containerVariants: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 0.05, staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { y: 24 },
  show: { y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export function PublicationIntro({ issue }: { issue: PublicationIssue }) {
  const meta = [
    { term: "Issue", value: `${issue.volume}, ${issue.number}` },
    { term: "Covers", value: issue.period },
    { term: "Length", value: `${issue.pages.length} pages` },
  ];

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        {/* Coconut ground: a calm, light opening beat. The evergreen mass
           arrives with the reader band below. */}
        <section
          aria-labelledby="publication-heading"
          className="relative overflow-hidden bg-background text-foreground"
        >
          <m.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="relative mx-auto grid w-full max-w-[88rem] grid-cols-1 gap-10 px-4 pb-20 pt-12 sm:px-6 sm:pb-28 sm:pt-20 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-0 lg:px-4"
          >
            {/* Mobile order: title, then the paper itself, then the rest, so
               the cover lands on a phone's first screen. On lg the cover
               spans both text rows on the right. */}
            <div className="lg:col-span-7 lg:row-start-1 lg:self-end">
              <m.h1
                id="publication-heading"
                variants={itemVariants}
                className="text-balance font-serif text-[clamp(3rem,7vw,5.5rem)] leading-[1.02] tracking-[-0.01em] text-grove-deep"
              >
                <span lang="fil">
                  Ang <em className="italic text-primary">Tanglaw</em>
                </span>
              </m.h1>

              <m.p
                variants={itemVariants}
                className="mt-6 max-w-[34ch] text-balance font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-[1.2] text-grove-deep"
              >
                The school paper, reported and drawn by Guardians.
              </m.p>
            </div>

            {/* The cover as a physical object: the paper itself, set down
               slightly askew on the page, with a thin gold ring behind it
               (decorative linework, legal on this light ground). It settles
               square when hovered or when the link takes focus. 2D rotate
               only, no perspective; static under reduced motion. */}
            <m.div
              variants={itemVariants}
              className="relative mx-auto w-full max-w-[16rem] sm:max-w-[22rem] lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-[70%] rounded-full border border-secondary/50"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -left-8 size-24 rounded-full border border-secondary/40"
              />
              <a
                href="#pahina-1"
                className="group relative block rounded-[6px] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <span className="sr-only">
                  Open the front page in the reader
                </span>
                <div className="relative mx-auto aspect-[2/3] w-full max-w-[24rem] -rotate-[2.5deg] overflow-hidden rounded-[6px] bg-muted shadow-[0_30px_60px_-24px_rgba(14,61,43,0.45),0_8px_18px_-10px_rgba(14,61,43,0.3)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:rotate-0 group-hover:shadow-[0_40px_70px_-24px_rgba(14,61,43,0.5),0_10px_22px_-10px_rgba(14,61,43,0.3)] group-focus-visible:rotate-0 motion-reduce:rotate-0 motion-reduce:transition-none">
                  <Image
                    src={pageImage(issue, 1)}
                    alt={`Front page of Ang Tanglaw, ${issue.volume}, ${issue.number}, ${issue.period}`}
                    fill
                    priority
                    quality={75}
                    sizes="(max-width: 640px) 16rem, 24rem"
                    className="object-cover"
                  />
                </div>
              </a>
            </m.div>
            <div className="lg:col-span-7 lg:row-start-2 lg:self-start lg:pt-6">
              <m.p
                variants={itemVariants}
                className="max-w-[58ch] text-pretty text-lg leading-[1.7] text-muted-foreground"
              >
                <span lang="fil">Tanglaw</span>{" "}means a lamp, a light to see
                by. Once a year the student staff of St. Joseph&rsquo;s Academy
                turn that light on their campus, their province, and the
                country, in the official Filipino-language newspaper of the
                school. Here is this year&rsquo;s issue, every page of it.
              </m.p>

              {/* Issue facts: a quiet definition list, separated by thin
                 gold rules (Gold-as-Detail: linework only on this light
                 ground, never text). */}
              <m.dl
                variants={itemVariants}
                className="mt-10 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0"
              >
                {meta.map((item, i) => (
                  <div
                    key={item.term}
                    className={
                      i === 0
                        ? "sm:pr-6"
                        : "border-t border-secondary/60 pt-4 sm:border-l sm:border-t-0 sm:px-6 sm:pt-0"
                    }
                  >
                    <dt className="text-sm text-muted-foreground">{item.term}</dt>
                    <dd
                      className="mt-1 text-[15px] font-semibold text-grove-deep"
                      lang={item.term === "Issue" ? "fil" : undefined}
                    >
                      {item.value}
                    </dd>
                  </div>
                ))}
              </m.dl>

              <m.div
                variants={itemVariants}
                className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8"
              >
                <Button
                  render={<Link href="#basahin" />}
                  nativeButton={false}
                  className="h-12 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  Read the issue
                  <ArrowDown aria-hidden="true" className="size-4" />
                </Button>
                <a
                  href={issue.pdf.href}
                  download
                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-primary underline decoration-primary/40 decoration-[1.5px] underline-offset-[6px] transition-colors hover:text-grove-deep hover:decoration-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <Download aria-hidden="true" className="size-4" />
                  Download the PDF
                  <span className="font-normal text-muted-foreground">
                    ({issue.pdf.sizeLabel})
                  </span>
                </a>
              </m.div>
            </div>

          </m.div>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}
