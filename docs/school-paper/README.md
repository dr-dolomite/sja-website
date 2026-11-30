# Ang Tanglaw: school paper archive

*Ang Tanglaw* is the official Filipino-language student newspaper of
St. Joseph's Academy of Malinao, Aklan, Inc. One issue per school year
appears on the site at `/publication`.

## Layout

```
docs/school-paper/
  build_assets.py          turns an issue PDF into site assets (see below)
  <school-year>/
    original.pdf           full-resolution Canva export, GITIGNORED (on disk only)
    text.md                extracted text per printed page (committed, searchable)
public/publication/<school-year>/
  page-01.webp ...         one 1600px WebP per printed page (served via next/image)
  ang-tanglaw-<school-year>.pdf   recompressed download copy
lib/publication.ts         issue metadata: sections, page ranges, headlines, staff
```

## Issues on file

| School year | Issue | Pages | Original |
|---|---|---|---|
| 2026-2027 | Tomo III, Bilang I (Hunyo 2026 to Enero 2027) | 20 | `2026-2027/original.pdf` (83 MB, local only) |

The originals are not in git. Keep a backup copy elsewhere (school Drive).

## Adding a new issue

1. Put the Canva PDF at `docs/school-paper/<school-year>/original.pdf`.
2. From the repo root, with Python, PyMuPDF and Pillow installed:
   `python -I docs/school-paper/build_assets.py docs/school-paper/<school-year>/original.pdf <school-year>`
   Canva exports cover alone, then spreads, then back page alone; the script
   splits spreads so page numbers match print.
3. Add the issue to the top of `ISSUES` in `lib/publication.ts` (sections and
   page ranges, one real headline per section, the masthead staff).
   `text.md` is the quickest place to copy headlines from.
4. Check `/publication` locally, then `pnpm lint` and `pnpm build`.

Page images are rendered straight from the school-supplied Canva PDF by `build_assets.py`; no generated or stock imagery.
