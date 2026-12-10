"""Build backend/team_comms_guide.pdf from docs/team_comms_guide.md.

Edit the Markdown, then run from the repo root:
    backend/.venv/bin/pip install fpdf2
    backend/.venv/bin/python scripts/build_guide_pdf.py

Supports the small Markdown subset the guide uses: # and ## headings, paragraphs,
"-" bullets (one level of nesting), "1." numbered lists and pipe tables.
"""

import re
from pathlib import Path

from fpdf import FPDF
from fpdf.fonts import FontFace

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs" / "team_comms_guide.md"
OUT = ROOT / "backend" / "team_comms_guide.pdf"

INK = (30, 30, 30)
ACCENT = (20, 70, 140)


class Guide(FPDF):
    def footer(self):
        self.set_y(-12)
        self.set_font("helvetica", size=8)
        self.set_text_color(120, 120, 120)
        self.cell(0, 8, f"Meridian Pay Engineering - Team Communication Guide - page {self.page_no()}", align="C")


def table_rows(lines: list[str]) -> list[list[str]]:
    rows = []
    for line in lines:
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if all(re.fullmatch(r"-+", c) for c in cells):
            continue  # the |---|---| separator
        rows.append(cells)
    return rows


def build() -> None:
    pdf = Guide(format="A4")
    pdf.set_margins(18, 18, 18)
    pdf.set_auto_page_break(auto=True, margin=18)
    pdf.add_page()
    pdf.set_text_color(*INK)

    lines = SRC.read_text(encoding="utf-8").splitlines()
    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        if stripped.startswith("|"):
            block = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                block.append(lines[i])
                i += 1
            rows = table_rows(block)
            pdf.set_font("helvetica", size=9)
            with pdf.table(
                line_height=5,
                headings_style=FontFace(emphasis="BOLD", fill_color=(230, 236, 245)),
                text_align="LEFT",
                padding=1.5,
            ) as table:
                for row in rows:
                    r = table.row()
                    for cell in row:
                        r.cell(cell)
            pdf.ln(4)
            continue

        if stripped.startswith("# "):
            pdf.set_font("helvetica", "B", 18)
            pdf.set_text_color(*ACCENT)
            pdf.multi_cell(0, 8, stripped[2:], new_x="LMARGIN", new_y="NEXT")
            pdf.set_text_color(*INK)
            pdf.ln(2)
        elif stripped.startswith("## "):
            pdf.ln(2)
            pdf.set_font("helvetica", "B", 13)
            pdf.set_text_color(*ACCENT)
            pdf.multi_cell(0, 7, stripped[3:], new_x="LMARGIN", new_y="NEXT")
            pdf.set_text_color(*INK)
            pdf.ln(1)
        elif m := re.match(r"^(\s*)(- |\d+\. )(.*)$", line):
            indent, marker, text = m.groups()
            level = 1 if len(indent) >= 2 else 0
            bullet = "-" if marker.startswith("-") else marker.strip()
            pdf.set_font("helvetica", size=10)
            left = pdf.l_margin + 4 + level * 6
            pdf.set_x(left)
            pdf.cell(6, 5.2, bullet)
            # Indent wrapped lines under the text, not under the bullet.
            margin = pdf.l_margin
            pdf.set_left_margin(left + 6)
            pdf.multi_cell(0, 5.2, text, new_x="LMARGIN", new_y="NEXT")
            pdf.set_left_margin(margin)
            pdf.set_x(margin)
        else:
            pdf.set_font("helvetica", size=10)
            pdf.multi_cell(0, 5.2, stripped, new_x="LMARGIN", new_y="NEXT")
            pdf.ln(1.5)
        i += 1

    pdf.output(str(OUT))
    print(f"Wrote {OUT.relative_to(ROOT)} ({pdf.page_no()} pages)")


if __name__ == "__main__":
    build()
