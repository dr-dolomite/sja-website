// Ang Tanglaw, the school paper. One entry per issue, newest first.
// Assets come from docs/school-paper/build_assets.py; see docs/school-paper/README.md.
//
// Headlines are copied verbatim from the printed pages (Filipino, rendered
// with lang="fil"). They double as each page image's text alternative, so
// keep every headline on the page it appears on.

export type PublicationSection = {
  /** Filipino section name as printed in the paper's folio. */
  name: string;
  /** English gloss for readers who don't read Filipino. */
  gloss: string;
  firstPage: number;
  lastPage: number;
};

export type PublicationPage = {
  number: number;
  /** Printed headlines on this page, verbatim, in reading order. */
  headlines: string[];
};

export type StaffRole = {
  /** Role as printed in the Lupon ng Patnugutan. */
  role: string;
  gloss: string;
  count: number;
};

export type PublicationIssue = {
  slug: string;
  title: string;
  schoolYear: string;
  volume: string;
  number: string;
  period: string;
  pdf: { href: string; sizeLabel: string };
  sections: PublicationSection[];
  pages: PublicationPage[];
  staff: StaffRole[];
  advisers: string[];
};

export const ISSUES: PublicationIssue[] = [
  {
    slug: "2026-2027",
    title: "Ang Tanglaw",
    schoolYear: "2026-2027",
    volume: "Tomo III",
    number: "Bilang I",
    period: "June 2026 to January 2027",
    pdf: {
      href: "/publication/2026-2027/ang-tanglaw-2026-2027.pdf",
      sizeLabel: "PDF, 19.5 MB",
    },
    sections: [
      { name: "Pabalat", gloss: "Front page", firstPage: 1, lastPage: 1 },
      { name: "Balita", gloss: "News", firstPage: 2, lastPage: 5 },
      { name: "Opinyon", gloss: "Opinion", firstPage: 6, lastPage: 9 },
      { name: "Lathalain", gloss: "Features", firstPage: 10, lastPage: 13 },
      { name: "AgTek", gloss: "Science and technology", firstPage: 14, lastPage: 17 },
      { name: "Isports", gloss: "Sports", firstPage: 18, lastPage: 20 },
    ],
    pages: [
      { number: 1, headlines: ["#MataSaLikodNgIskrin: Pang-aapi sa internet at pagiiwan ng bakas sa kabataan, inusisa", "Diocese ng Kalibo, patuloy na tumutol sa Boracay casino"] },
      { number: 2, headlines: ["NIA-ayos: Natenggang proyekto, tinugunan", "Guardians, itinanghal na kampeon sa District Innovation Showdown", "SJA, pinalakas ang kahandaan sa seguridad"] },
      { number: 3, headlines: ["Pampublikong guro, makatatanggap ng MacBook", "CEAP student leaders, nagkaisa para sa adbokasiyang pangkapaligiran", "Kinatawan ng SJA, nanungkulan sa Aklan Provincial Youth Department"] },
      { number: 4, headlines: ["SJA, nagdiwang ng ika-79 taon ng kasaysayan", "₱17.8-B pondo sa child-development centers", "DepEd, tutugon sa karahasan sa mga paaralan"] },
      { number: 5, headlines: ["Kalibo Public Market, kailan matatapos?", "DILG Aklan, nakatanggap ng reklamo sa PBBM scholarship", "Democrats, nangibabaw ang kapangyarihan sa kongreso"] },
      { number: 6, headlines: ["Editoryal: Hindi Sapat ang Matatag, Dapat Handa", "Guro ba agad ang may kasalanan?", "Lupon ng Pamatnugutan, Panuruang Taon 2026-2027"] },
      { number: 7, headlines: ["Editoryal: Sakal ng Artipisyal na Katalinuhan"] },
      { number: 8, headlines: ["Editoryal: Pagkain sa Basurahan, Gutom sa Hapag", "Kolum: Basagin ang Katahimikan"] },
      { number: 9, headlines: ["Kolum: Sa mga Pasiluong Binalot ng Karahasan", "Editoryal: Kapos sa Kita, Lubog sa Gastos"] },
      { number: 10, headlines: ["Butil ng Pag-asa sa Gitna ng Putik: Ang Buhay ng Isang Estudyanteng-Magsasakang Nag-aalaga ng Kalabaw"] },
      { number: 11, headlines: ["GalingAN: Sapagkat Kailangan"] },
      { number: 12, headlines: ["Sa Likod ng Pisara: Ang Yesong Sumusulat ng Kinabukasan"] },
      { number: 13, headlines: ["Patay-Sinding Pag-asa"] },
      { number: 14, headlines: ["Pangamba ng Mamamayan: Hukay ng Kayamanan o Hukay ng Libingan?"] },
      { number: 15, headlines: ["Lagablag ng Kalikasan: Godzilla El Niño, Halimaw sa Kainitan"] },
      { number: 16, headlines: ["Kapag Nanaig ang Kongkreto sa mga Korales"] },
      { number: 17, headlines: ["Agham na may Pakinabang: Mga Tuklas na Nagpabago sa Buhay ng Pamilyang Pilipino", "Yelong Lampas sa Karaniwan: Bagong Tuklas sa Kailaliman ng mga Daigdig"] },
      { number: 18, headlines: ["SJA Dance Sports, pasok sa Western Aklan Athletic Association Meet", "SJA Guardians, Umiskor ng Ikalawang Puwesto sa MILO Champions League", "Lawn Tennis Girls, Nag-uwi ng Ginto sa 2026 District Athletic Meet", "Guardians, Namayagpag sa District Chess; Nag-uwi ng Ginto at Pilak"] },
      { number: 19, headlines: ["Sampung Ginto, Ngunit Nanatiling Nasa Lilim"] },
      { number: 20, headlines: ["Pambansang Isport na Nakalimutan Nating Angkinin", "Guardians, dinomina ang LNHS, 44-25"] },
    ],
    // Student staff are credited by role, not by name: names of minors stay in
    // the printed paper unless the school signs off on publishing them here.
    staff: [
      { role: "Punong Patnugot", gloss: "Editor-in-chief", count: 1 },
      { role: "Katuwang na Patnugot", gloss: "Associate editor", count: 1 },
      { role: "Mga Tagapamahalang Patnugot", gloss: "Managing editors", count: 2 },
      { role: "Mga Patnugot ng Seksiyon", gloss: "Section editors", count: 7 },
      { role: "Mga Manunulat", gloss: "Writers", count: 15 },
      { role: "Mga Litratista", gloss: "Photojournalists", count: 6 },
      { role: "Mga Kartunista at Debuhista", gloss: "Cartoonists and illustrators", count: 10 },
      { role: "Mga Taga Anyo ng Pahina", gloss: "Layout artists", count: 2 },
    ],
    advisers: ["Venus S. Ituriaga", "Nicole Kyrell D. Estrella"],
  },
];

export const CURRENT_ISSUE = ISSUES[0];

export function pageImage(issue: PublicationIssue, page: number) {
  return `/publication/${issue.slug}/page-${String(page).padStart(2, "0")}.webp`;
}

export function sectionForPage(issue: PublicationIssue, page: number) {
  return issue.sections.find((s) => page >= s.firstPage && page <= s.lastPage);
}

export function staffTotal(issue: PublicationIssue) {
  return issue.staff.reduce((sum, r) => sum + r.count, 0);
}
