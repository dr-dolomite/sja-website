import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PublicationIntro } from "@/components/publication/publication-intro";
import { PublicationContents } from "@/components/publication/publication-contents";
import { PublicationReader } from "@/components/publication/publication-reader";
import { PublicationStaff } from "@/components/publication/publication-staff";
import { CURRENT_ISSUE } from "@/lib/publication";

export const metadata: Metadata = {
  title: "Ang Tanglaw, the School Paper",
  description:
    "Read Ang Tanglaw, the official Filipino-language student newspaper of St. Joseph's Academy of Malinao, page by page. News, opinion, features, science and technology, and sports, made by Guardians.",
};

export default function PublicationPage() {
  const issue = CURRENT_ISSUE;
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:rounded-md focus-visible:bg-background focus-visible:px-4 focus-visible:py-2 focus-visible:text-foreground focus-visible:shadow-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" className="flex flex-1 flex-col">
        <PublicationIntro issue={issue} />
        <PublicationContents issue={issue} />
        <PublicationReader issue={issue} />
        <PublicationStaff issue={issue} />
      </main>
      <SiteFooter />
    </>
  );
}
