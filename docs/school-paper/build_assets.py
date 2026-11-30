"""Turn an Ang Tanglaw issue PDF (Canva export) into web assets for /publication.

Usage (from the repo root, Python 3.10+ with PyMuPDF and Pillow):

    python -I docs/school-paper/build_assets.py <issue.pdf> <issue-slug>

    e.g. python -I docs/school-paper/build_assets.py \
           docs/school-paper/2026-2027/original.pdf 2026-2027

What it writes:
  public/publication/<slug>/page-NN.webp   one image per printed page (1600px wide, WebP q78)
  public/publication/<slug>/ang-tanglaw-<slug>.pdf   recompressed download copy
  docs/school-paper/<slug>/text.md          extracted text per printed page, for later tasks

Canva exports the issue as sheets: the cover alone, then two-page spreads,
then the back page alone. Any sheet wider than it is tall is split down the
middle into its left and right printed pages, so page numbers match print.
"""

import io
import sys
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image

PAGE_WIDTH_PX = 1600
WEBP_QUALITY = 78


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src = Path(sys.argv[1])
    slug = sys.argv[2]
    root = Path.cwd()
    out_img = root / "public" / "publication" / slug
    out_doc = root / "docs" / "school-paper" / slug
    out_img.mkdir(parents=True, exist_ok=True)
    out_doc.mkdir(parents=True, exist_ok=True)

    doc = fitz.open(src)
    page_no = 0
    text_parts: list[str] = []

    for sheet in doc:
        r = sheet.rect
        halves = (
            [fitz.Rect(r.x0, r.y0, r.x0 + r.width / 2, r.y1),
             fitz.Rect(r.x0 + r.width / 2, r.y0, r.x1, r.y1)]
            if r.width > r.height
            else [r]
        )
        for clip in halves:
            page_no += 1
            zoom = PAGE_WIDTH_PX / clip.width
            pix = sheet.get_pixmap(matrix=fitz.Matrix(zoom, zoom), clip=clip, alpha=False)
            img = Image.open(io.BytesIO(pix.tobytes("png")))
            dest = out_img / f"page-{page_no:02d}.webp"
            img.save(dest, "WEBP", quality=WEBP_QUALITY, method=6)
            text = sheet.get_text(clip=clip).replace("﻿", "").strip()
            text_parts.append(f"## Page {page_no}\n\n{text}\n")
            print(f"page {page_no:02d}: {img.width}x{img.height} {dest.stat().st_size // 1024} KB")

    (out_doc / "text.md").write_text(
        f"# Ang Tanglaw {slug}: extracted text\n\n"
        "Raw text pulled from the PDF, one section per printed page. Column order "
        "can be jumbled; check the page image before quoting.\n\n" + "\n".join(text_parts),
        encoding="utf-8",
    )

    # Recompressed download copy: downsample embedded photos to ~150 dpi JPEG.
    doc.rewrite_images(dpi_threshold=160, dpi_target=150, quality=72)
    pdf_dest = out_img / f"ang-tanglaw-{slug}.pdf"
    doc.save(pdf_dest, garbage=4, deflate=True, clean=True)
    print(f"pdf: {pdf_dest.stat().st_size / 1e6:.1f} MB, {page_no} printed pages")


if __name__ == "__main__":
    main()
