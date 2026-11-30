"use client";

import * as React from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  ExternalLink,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  pageImage,
  sectionForPage,
  type PublicationIssue,
} from "@/lib/publication";
import { cn } from "@/lib/utils";

// The reader. A horizontal scroll-snap strip of every printed page that works
// with no JavaScript at all (native scroll, swipe, and #pahina-N anchors).
// JS adds: prev/next buttons, a "current section" chip, the lamplight (the
// page centred under the glow is lit, the rest dim slightly), and a large
// reading view, since print-size text needs the full-width image to be read.

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const iconButton =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-grove-foreground/25 text-grove-foreground transition-colors hover:bg-grove-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grove-foreground/80 disabled:pointer-events-none disabled:opacity-40";

export function PublicationReader({ issue }: { issue: PublicationIssue }) {
  const total = issue.pages.length;
  const stripRef = React.useRef<HTMLOListElement>(null);
  // Null until JS measures: the no-JS render shows every page fully lit.
  const [active, setActive] = React.useState<number | null>(null);
  const [viewerPage, setViewerPage] = React.useState<number | null>(null);


  const centerOn = React.useCallback((page: number) => {
    const el = stripRef.current?.querySelector<HTMLElement>(
      `[data-page="${page}"]`,
    );
    el?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  }, []);

  // Track which page sits nearest the strip's centre, under the lamp.
  React.useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = strip.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      let best = 1;
      let bestDist = Infinity;
      strip.querySelectorAll<HTMLElement>("[data-page]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = Number(el.dataset.page);
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    strip.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      strip.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Deep links (#pahina-7) from the contents list or a shared URL: centre the
  // page in the strip once the browser has brought the strip into view.
  React.useEffect(() => {
    const fromHash = () => {
      const match = window.location.hash.match(/^#pahina-(\d+)$/);
      if (match) centerOn(Number(match[1]));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [centerOn]);

  const activeSection =
    active !== null ? sectionForPage(issue, active) : undefined;

  const step = (delta: number) => {
    const next = Math.min(total, Math.max(1, (active ?? 1) + delta));
    centerOn(next);
  };

  const viewerSection =
    viewerPage !== null ? sectionForPage(issue, viewerPage) : undefined;
  const viewerScrollRef = React.useRef<HTMLDivElement>(null);
  const turnViewer = (delta: number) => {
    if (viewerPage === null) return;
    const next = Math.min(total, Math.max(1, viewerPage + delta));
    if (next === viewerPage) return;
    setViewerPage(next);
    viewerScrollRef.current?.scrollTo({ top: 0 });
    // Keep the strip behind the reading view in step, so closing it lands
    // on the page just read.
    centerOn(next);
  };

  return (
    <section
      id="basahin"
      aria-labelledby="publication-reader-heading"
      className="relative scroll-mt-20 overflow-hidden rounded-t-[40px] bg-grove-deep text-grove-foreground sm:rounded-t-[56px]"
    >
      {/* The lamp: a pool of lighter evergreen over the centre of the strip,
         where the page being read sits, with a faint gold warmth at its
         core. Decorative only; the gold stays a barely-there tint. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-40 h-[44rem]"
        style={{
          backgroundImage:
            "radial-gradient(30rem 24rem at 50% 45%, color-mix(in oklch, var(--secondary), transparent 82%), transparent 70%), radial-gradient(46rem 34rem at 50% 45%, color-mix(in oklch, var(--grove-light), transparent 55%), transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-24 size-[24rem] rounded-full border border-secondary/20"
      />

      <div className="relative mx-auto w-full max-w-[88rem] px-4 pt-20 sm:px-6 sm:pt-24 lg:px-4">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="publication-reader-heading"
              className="text-balance font-serif text-[clamp(2.25rem,4.8vw,3.5rem)] leading-[1.08] text-grove-foreground"
            >
              Turn the pages
            </h2>
            <p className="mt-4 max-w-[48ch] text-pretty text-[17px] leading-relaxed text-grove-foreground/80">
              Slide a page under the light, then tap it to read it up close.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <p
              className="min-w-[8.5rem] text-[15px] tabular-nums text-grove-foreground/80"
              aria-live="polite"
            >
              {active !== null ? (
                <>
                  Page{" "}
                  <span className="font-semibold text-secondary">{active}</span>{" "}
                  of {total}
                </>
              ) : (
                `${total} pages`
              )}
            </p>
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={active === 1}
              aria-label="Previous page"
              className={iconButton}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={active === total}
              aria-label="Next page"
              className={iconButton}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        {/* Section chips: plain anchors (work without JS), enhanced to centre
           the strip in place. Current section: filled chip + aria-current,
           so state never rests on colour alone. */}
        <nav aria-label="Sections of the issue" className="mt-10">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            {issue.sections.map((section) => {
              const current = activeSection?.name === section.name;
              return (
                <li key={section.name} className="shrink-0">
                  <a
                    href={`#pahina-${section.firstPage}`}
                    aria-current={current ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      centerOn(section.firstPage);
                      history.replaceState(null, "", `#pahina-${section.firstPage}`);
                    }}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-grove-foreground/80",
                      current
                        ? "border-grove-foreground bg-grove-foreground text-grove-deep"
                        : "border-grove-foreground/25 text-grove-foreground hover:bg-grove-foreground/10",
                    )}
                  >
                    <span lang="fil">{section.name}</span>
                    <span
                      className={cn(
                        "text-[13px] font-normal tabular-nums",
                        current ? "text-grove-deep/75" : "text-grove-foreground/65",
                      )}
                    >
                      {section.firstPage === section.lastPage
                        ? section.firstPage
                        : `${section.firstPage}-${section.lastPage}`}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* The strip. Padding of half the viewport minus half a page lets the
         first and last pages reach the centre too. */}
      <ol
        ref={stripRef}
        tabIndex={0}
        aria-label={`Pages 1 to ${total}. Scroll sideways or use the arrow keys.`}
        className="relative mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[calc(50%-min(36vw,11rem))] pb-10 pt-4 [scrollbar-color:color-mix(in_oklch,var(--grove-foreground),transparent_70%)_transparent] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-grove-foreground/50 sm:gap-10"
      >
        {issue.pages.map((page) => {
          const section = sectionForPage(issue, page.number);
          const lit = active === null || active === page.number;
          return (
            <li
              key={page.number}
              id={`pahina-${page.number}`}
              data-page={page.number}
              className="w-[min(72vw,22rem)] shrink-0 scroll-mt-28 snap-center"
            >
              <figure>
                <button
                  type="button"
                  onClick={() => setViewerPage(page.number)}
                  className="group block w-full rounded-[4px] text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-secondary focus-visible:ring-offset-4 focus-visible:ring-offset-grove-deep"
                >
                  <span className="sr-only">
                    Read page {page.number} up close
                  </span>
                  <span
                    className={cn(
                      "relative block aspect-[2/3] overflow-hidden rounded-[4px] bg-grove-foreground/10 transition-[transform,opacity,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      lit
                        ? "-translate-y-1.5 opacity-100 shadow-[0_34px_60px_-28px_rgba(0,0,0,0.75)]"
                        : "opacity-55 shadow-[0_18px_36px_-24px_rgba(0,0,0,0.6)] group-hover:opacity-80",
                    )}
                  >
                    <Image
                      src={pageImage(issue, page.number)}
                      alt=""
                      fill
                      quality={72}
                      sizes="(max-width: 640px) 72vw, 22rem"
                      priority={page.number <= 2}
                      className="object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-grove-deep/85 text-grove-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <Expand className="size-4" />
                    </span>
                  </span>
                </button>
                <figcaption className="mt-5">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    Page {page.number}
                    {section ? (
                      <span className="sr-only">, {section.gloss}</span>
                    ) : null}
                  </p>
                  <ul lang="fil" className="mt-2 grid gap-1.5">
                    {page.headlines.map((h) => (
                      <li
                        key={h}
                        className="line-clamp-2 text-pretty text-[14px] leading-snug text-grove-foreground/85"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ol>

      {/* Close of the band: the one gold CTA on this evergreen ground. */}
      <div className="relative mx-auto flex w-full max-w-[88rem] flex-col items-start gap-4 px-4 pb-24 pt-6 sm:flex-row sm:items-center sm:gap-6 sm:px-6 lg:px-4">
        <Button
          render={<a href={issue.pdf.href} download />}
          nativeButton={false}
          className="h-12 rounded-full border-transparent bg-secondary px-8 text-base font-semibold text-secondary-foreground shadow-[0_12px_28px_-8px_rgba(0,0,0,0.5)] transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:bg-secondary/90"
        >
          <Download aria-hidden="true" className="size-4" />
          Download the full issue
        </Button>
        <p className="text-[15px] text-grove-foreground/75">
          {issue.pdf.sizeLabel}, all {total} pages, best for printing or
          reading offline.
        </p>
      </div>

      {/* Reading view: the page at full width, scrollable, with its own
         page turns (buttons and arrow keys). */}
      <Dialog
        open={viewerPage !== null}
        onOpenChange={(open) => {
          if (!open) setViewerPage(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") turnViewer(1);
            if (e.key === "ArrowLeft") turnViewer(-1);
          }}
          className="top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none bg-grove-deep p-0 text-grove-foreground ring-0 sm:max-w-none"
        >
          {viewerPage !== null ? (
            <>
              <div className="flex items-center gap-3 border-b border-grove-foreground/15 px-4 py-3 sm:px-6">
                <div className="min-w-0 flex-1">
                  <DialogTitle
                    aria-live="polite"
                    className="font-sans text-base font-semibold text-grove-foreground"
                  >
                    Page {viewerPage} of {total}
                  </DialogTitle>
                  {viewerSection ? (
                    <DialogDescription className="truncate text-sm text-grove-foreground/70">
                      <span lang="fil">{viewerSection.name}</span>,{" "}
                      {viewerSection.gloss.toLowerCase()}
                    </DialogDescription>
                  ) : null}
                </div>
                <a
                  href={pageImage(issue, viewerPage)}
                  target="_blank"
                  rel="noopener"
                  className={cn(iconButton, "hidden sm:inline-flex")}
                  aria-label={`Open page ${viewerPage} image in a new tab`}
                >
                  <ExternalLink aria-hidden="true" className="size-5" />
                </a>
                <button
                  type="button"
                  onClick={() => turnViewer(-1)}
                  disabled={viewerPage === 1}
                  aria-label="Previous page"
                  className={iconButton}
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => turnViewer(1)}
                  disabled={viewerPage === total}
                  aria-label="Next page"
                  className={iconButton}
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
                <DialogClose aria-label="Close reading view" className={iconButton}>
                  <X aria-hidden="true" className="size-5" />
                </DialogClose>
              </div>

              <div
                ref={viewerScrollRef}
                className="flex-1 overflow-y-auto overscroll-contain px-2 py-4 sm:px-6 sm:py-8"
              >
                <Image
                  key={viewerPage}
                  src={pageImage(issue, viewerPage)}
                  alt={`Page ${viewerPage} of Ang Tanglaw. Headlines: ${issue.pages[viewerPage - 1].headlines.join("; ")}`}
                  width={1600}
                  height={2400}
                  quality={75}
                  sizes="(max-width: 1100px) 100vw, 1100px"
                  className="mx-auto h-auto w-full max-w-[1100px] rounded-[4px] bg-grove-foreground/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
                />
                <a
                  href={pageImage(issue, viewerPage)}
                  target="_blank"
                  rel="noopener"
                  className="mx-auto mt-6 flex w-fit min-h-11 items-center gap-2 text-[15px] font-semibold text-grove-foreground underline decoration-secondary/70 underline-offset-[6px] sm:hidden"
                >
                  Open the image to pinch and zoom
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
