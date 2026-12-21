#!/usr/bin/env python3
"""Optional local fallback generator for the consolidated PaaS technical report.

Requires: pip install python-docx
Usage: python scripts/build-docx.py
"""

from __future__ import annotations

import html
import io
import os
import re
import sys
from pathlib import Path

try:
    from PIL import Image as PILImage
except ImportError:
    PILImage = None

try:
    from docx import Document
    from docx.enum.section import WD_ORIENT, WD_SECTION
    from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT, WD_TABLE_ALIGNMENT
    from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Cm, Pt, RGBColor
except ImportError as exc:
    print("python-docx is not installed.")
    print("Install it with: pip install python-docx")
    raise SystemExit(1) from exc

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
SOURCE = DOCS / "report-for-word-export.md"
OUTPUT = DOCS / "paas-technical-report-uce.docx"
LOGO = DOCS / "assets" / "uce-logo.png"

NAVY = RGBColor(0x1B, 0x36, 0x5D)
SLATE = RGBColor(0x3B, 0x5B, 0x84)
INK = RGBColor(0x1F, 0x29, 0x37)
MUTED = RGBColor(0x5B, 0x67, 0x76)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)

MARKERS = [
    "[PENDING]",
    "[VERIFY OFFICIAL SOURCE/DATA]",
    "[VERIFY OFFICIAL CASE/SOURCE]",
]
TODO_RE = re.compile(r"\[TO COMPLETE[^\]]*\]")
SCREENSHOT_RE = re.compile(r"\[INSERT SCREENSHOT: ([^\]]+)\]")
IMAGE_RE = re.compile(r"!\[([^\]]*)\]\(([^)]+)\)")


def set_cell_shading(cell, fill: str) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_margins(cell, top=80, start=90, bottom=80, end=90) -> None:
    tc = cell._tc
    tc_pr = tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for margin, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{margin}"))
        if node is None:
            node = OxmlElement(f"w:{margin}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def set_repeat_table_header(row) -> None:
    tr_pr = row._tr.get_or_add_trPr()
    tbl_header = OxmlElement("w:tblHeader")
    tbl_header.set(qn("w:val"), "true")
    tr_pr.append(tbl_header)


def set_cant_split(row) -> None:
    tr_pr = row._tr.get_or_add_trPr()
    cant_split = OxmlElement("w:cantSplit")
    tr_pr.append(cant_split)


def set_cell_borders(cell, color="C9D1DB", size="6") -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    borders = tc_pr.first_child_found_in("w:tcBorders")
    if borders is None:
        borders = OxmlElement("w:tcBorders")
        tc_pr.append(borders)
    for edge in ("top", "left", "bottom", "right", "insideH", "insideV"):
        tag = f"w:{edge}"
        element = borders.find(qn(tag))
        if element is None:
            element = OxmlElement(tag)
            borders.append(element)
        element.set(qn("w:val"), "single")
        element.set(qn("w:sz"), size)
        element.set(qn("w:color"), color)


def add_field(paragraph, instruction: str) -> None:
    run = paragraph.add_run()
    begin = OxmlElement("w:fldChar")
    begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = instruction
    separate = OxmlElement("w:fldChar")
    separate.set(qn("w:fldCharType"), "separate")
    text = OxmlElement("w:t")
    text.text = "Update field in Word"
    end = OxmlElement("w:fldChar")
    end.set(qn("w:fldCharType"), "end")
    run._r.extend([begin, instr, separate, text, end])


def add_page_number(paragraph) -> None:
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    run = paragraph.add_run("Page ")
    run.font.size = Pt(8)
    run.font.color.rgb = MUTED
    add_field(paragraph, " PAGE ")


def configure_section(section, *, first_page: bool = False) -> None:
    section.page_width = Cm(21.0)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2.5)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)
    section.header_distance = Cm(1.2)
    section.footer_distance = Cm(1.2)
    if not first_page:
        header = section.header
        hp = header.paragraphs[0] if header.paragraphs else header.add_paragraph()
        hp.text = "Technical Report: Research, Implementation, and Deployment of Web Applications Using PaaS"
        hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        for run in hp.runs:
            run.font.size = Pt(8)
            run.font.color.rgb = MUTED
        add_page_number(section.footer.paragraphs[0])


def strip_tags(value: str) -> str:
    value = value.replace("<br />", " ").replace("<br>", " ").replace("<br/>", " ")
    value = re.sub(r"</?(?:em|strong|code|a)[^>]*>", "", value)
    return html.unescape(value).strip()


def clean_inline(value: str) -> str:
    return strip_tags(value.replace("**", "").replace("`", ""))


def format_marker_runs(paragraph, text: str) -> None:
    positions: list[tuple[int, int]] = []
    for marker in MARKERS:
        start = 0
        while True:
            idx = text.find(marker, start)
            if idx == -1:
                break
            positions.append((idx, idx + len(marker)))
            start = idx + len(marker)
    for match in TODO_RE.finditer(text):
        positions.append((match.span()))
    for match in SCREENSHOT_RE.finditer(text):
        positions.append((match.span()))

    positions = sorted(set(positions))
    cursor = 0
    for start, end in positions:
        if start > cursor:
            paragraph.add_run(text[cursor:start])
        run = paragraph.add_run(text[start:end])
        run.font.highlight_color = 7
        run.font.color.rgb = RGBColor(0x7A, 0x52, 0x00)
        run.bold = True
        cursor = end
    if cursor < len(text):
        paragraph.add_run(text[cursor:])


def add_picture_safe(run, img_path: Path, width) -> None:
    try:
        run.add_picture(str(img_path), width=width)
    except Exception:
        if PILImage is None:
            raise
        buf = io.BytesIO()
        with PILImage.open(img_path) as im:
            im.convert("RGB").save(buf, format="PNG")
        buf.seek(0)
        run.add_picture(buf, width=width)


def add_table(doc, lines: list[str]) -> None:
    rows = []
    for line in lines:
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if all(re.fullmatch(r":?-{3,}:?", cell.replace(" ", "")) for cell in cells):
            continue
        rows.append(cells)
    if not rows:
        return

    width = max(len(row) for row in rows)
    rows = [row + [""] * (width - len(row)) for row in rows]

    table = doc.add_table(rows=len(rows), cols=width)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = True
    table.style = "Table Grid"

    for r_index, row in enumerate(rows):
        t_row = table.rows[r_index]
        set_repeat_table_header(t_row)
        set_cant_split(t_row)
        for c_index, cell_text in enumerate(row):
            cell = t_row.cells[c_index]
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
            set_cell_borders(cell)
            set_cell_margins(cell)
            para = cell.paragraphs[0]
            para.paragraph_format.space_after = Pt(0)
            imgs = list(IMAGE_RE.finditer(cell_text))
            if imgs:
                para.alignment = WD_ALIGN_PARAGRAPH.CENTER
                for idx_img, m in enumerate(imgs):
                    img_path = DOCS / m.group(2).strip()
                    if img_path.exists():
                        if idx_img > 0:
                            para.add_run("\n")
                        add_picture_safe(para.add_run(), img_path, width=Cm(2.1))
                    else:
                        para.add_run(f"[Missing image: {m.group(2)}]")
            else:
                format_marker_runs(para, clean_inline(cell_text))
            for run in para.runs:
                run.font.size = Pt(8)
                run.font.name = "Calibri"
            if r_index == 0:
                set_cell_shading(cell, "1B365D")
                for run in para.runs:
                    run.font.bold = True
                    run.font.color.rgb = WHITE
            elif r_index % 2 == 0:
                set_cell_shading(cell, "F2F5F9")

    doc.add_paragraph()


def add_screenshot_box(doc, label: str) -> None:
    table = doc.add_table(rows=1, cols=1)
    table.style = "Table Grid"
    cell = table.cell(0, 0)
    cell.height = Cm(6)
    tc_pr = cell._tc.get_or_add_tcPr()
    borders = OxmlElement("w:tcBorders")
    for edge in ("top", "left", "bottom", "right"):
        element = OxmlElement(f"w:{edge}")
        element.set(qn("w:val"), "dashed")
        element.set(qn("w:sz"), "12")
        element.set(qn("w:color"), "3B5B84")
        borders.append(element)
    tc_pr.append(borders)
    para = cell.paragraphs[0]
    para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = para.add_run(f"[INSERT SCREENSHOT: {label}]\n\nPaste the real capture here.")
    run.font.size = Pt(9)
    run.font.color.rgb = MUTED
    doc.add_paragraph()


def add_reference(doc, text: str) -> None:
    para = doc.add_paragraph(style="Normal")
    para.paragraph_format.left_indent = Cm(1.27)
    para.paragraph_format.first_line_indent = Cm(-1.27)
    para.paragraph_format.space_after = Pt(4)
    format_marker_runs(para, clean_inline(text))


def add_cover(doc) -> None:
    if LOGO.exists():
        picture = doc.add_picture(str(LOGO), width=Cm(4.2))
        picture.alignment = WD_ALIGN_PARAGRAPH.CENTER

    for text, size, color, bold, space_before in (
        ("Central University of Ecuador (Universidad Central del Ecuador)", 14, NAVY, True, 18),
        ("Faculty of Engineering and Applied Sciences", 11, SLATE, False, 4),
        ("Degree in Information Systems Engineering", 10.5, MUTED, False, 28),
    ):
        para = doc.add_paragraph()
        para.alignment = WD_ALIGN_PARAGRAPH.CENTER
        para.paragraph_format.space_before = Pt(space_before)
        run = para.add_run(text)
        run.font.size = Pt(size)
        run.font.color.rgb = color
        run.bold = bold

    title = doc.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title.paragraph_format.space_before = Pt(28)
    run = title.add_run(
        "Technical Report: Research, Implementation, and Deployment of Web Applications Using Platform as a Service (PaaS)"
    )
    run.font.size = Pt(20)
    run.bold = True
    run.font.color.rgb = NAVY

    group = doc.add_paragraph()
    group.alignment = WD_ALIGN_PARAGRAPH.CENTER
    group.paragraph_format.space_before = Pt(20)
    format_marker_runs(group, "Group: 5")
    for r in group.runs:
        r.font.size = Pt(12)
        r.font.color.rgb = SLATE

    cover_rows = [
        ("Subject", "Web Programming"),
        ("Semester", "Seventh"),
        ("Course", "SI7-001"),
        ("Academic Period", "2026-2027"),
        ("Professor", "Eng. Juan Pablo Guevara Gordillo, MSc."),
        ("Delivery", "Monday, December 21, 2026 (16:00 ECT)"),
        ("Location", "Quito, Ecuador"),
    ]
    table = doc.add_table(rows=len(cover_rows), cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.style = "Table Grid"
    for idx, (label, value) in enumerate(cover_rows):
        for cidx, text in enumerate((label, value)):
            cell = table.cell(idx, cidx)
            cell.text = ""
            set_cell_borders(cell)
            para = cell.paragraphs[0]
            run = para.add_run(text)
            run.font.size = Pt(9.5)
            if cidx == 0:
                run.bold = True
                run.font.color.rgb = NAVY

    members_title = doc.add_paragraph()
    members_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    members_title.paragraph_format.space_before = Pt(18)
    run = members_title.add_run("Group Members")
    run.bold = True
    run.font.color.rgb = SLATE

    members = [
        "Sebastián Ismael Escuntar Magno",
        "Ioshua Gabriel Rosero Montaño",
        "Brayann Rodrigo Sango Pilapaña",
        "Jhostin Anderson Molina Panchi",
        "Fernando Santiago Lincango Callatasig",
    ]
    for member in members:
        para = doc.add_paragraph(style="List Number")
        para.alignment = WD_ALIGN_PARAGRAPH.LEFT
        para.add_run(member)


def main() -> None:
    if not SOURCE.exists():
        print(f"Missing generated source: {SOURCE}. Run node scripts/build-report.mjs first.")
        raise SystemExit(1)

    doc = Document()
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = INK

    for style_name, size, color in (
        ("Title", 20, NAVY),
        ("Heading 1", 16, NAVY),
        ("Heading 2", 13, SLATE),
        ("Heading 3", 11, SLATE),
    ):
        style = doc.styles[style_name]
        style.font.name = "Calibri"
        style.font.size = Pt(size)
        style.font.color.rgb = color
        style.font.bold = True

    first = doc.sections[0]
    configure_section(first, first_page=True)
    add_cover(doc)

    doc.add_page_break()
    toc_heading = doc.add_paragraph("Table of Contents", style="Heading 1")
    toc_heading.paragraph_format.space_after = Pt(10)
    toc_para = doc.add_paragraph()
    add_field(toc_para, ' TOC \\o "1-3" \\h \\z \\u ')

    lines = SOURCE.read_text(encoding="utf-8").splitlines()
    start = next(
        (i + 1 for i, line in enumerate(lines) if line.startswith("<!-- END OF INSTRUCTIONS")),
        0,
    )
    content_lines = lines[start:]

    i = 0
    while i < len(content_lines):
        raw = content_lines[i]
        line = raw.strip()

        if not line or line.startswith("<!--"):
            i += 1
            continue

        if line.startswith("# "):
            i += 1
            continue

        if line.startswith("## 7."):
            landscape = doc.add_section(WD_SECTION.NEW_PAGE)
            landscape.orientation = WD_ORIENT.LANDSCAPE
            landscape.page_width = Cm(29.7)
            landscape.page_height = Cm(21.0)
            configure_section(landscape)
            section_start = True
        elif re.match(r"^##\s+\d+\.", line):
            doc.add_page_break()
            section_start = True
        else:
            section_start = False

        if line.startswith("|"):
            table_lines = []
            while i < len(content_lines) and content_lines[i].strip().startswith("|"):
                table_lines.append(content_lines[i])
                i += 1
            add_table(doc, table_lines)
            continue

        if line.startswith("```"):
            i += 1
            code_lines = []
            while i < len(content_lines) and not content_lines[i].strip().startswith("```"):
                code_lines.append(content_lines[i])
                i += 1
            para = doc.add_paragraph()
            para.paragraph_format.left_indent = Cm(0.5)
            run = para.add_run("\n".join(code_lines))
            run.font.name = "Consolas"
            run.font.size = Pt(8.5)
            i += 1
            continue

        heading = re.match(r"^(#{1,4})\s+(.+)$", line)
        if heading:
            level = min(len(heading.group(1)), 3)
            text = strip_tags(heading.group(2))
            para = doc.add_paragraph(style=f"Heading {level}")
            if level == 2:
                para.paragraph_format.space_before = Pt(6 if section_start else 14)
            format_marker_runs(para, text)
            i += 1
            continue

        if re.match(r"^\d+\.\s+", line) or line.startswith("- "):
            style = "List Number" if re.match(r"^\d+\.\s+", line) else "List Bullet"
            text = re.sub(r"^\d+\.\s+|^-\s+", "", line)
            para = doc.add_paragraph(style=style)
            format_marker_runs(para, clean_inline(text))
            i += 1
            continue

        if line.startswith(">"):
            para = doc.add_paragraph()
            para.paragraph_format.left_indent = Cm(0.7)
            format_marker_runs(para, clean_inline(line.lstrip("> ")))
            i += 1
            continue

        img_match = IMAGE_RE.fullmatch(line)
        if img_match:
            alt_text, rel_path = img_match.group(1).strip(), img_match.group(2).strip()
            img_path = DOCS / rel_path
            if img_path.exists():
                img_para = doc.add_paragraph()
                img_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
                img_para.paragraph_format.space_before = Pt(6)
                img_para.paragraph_format.space_after = Pt(2)
                add_picture_safe(img_para.add_run(), img_path, width=Cm(15.2))
                if alt_text:
                    cap = doc.add_paragraph()
                    cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
                    cap.paragraph_format.space_after = Pt(8)
                    crun = cap.add_run(alt_text)
                    crun.italic = True
                    crun.font.size = Pt(8.5)
                    crun.font.color.rgb = MUTED
            else:
                add_screenshot_box(doc, f"Missing image: {rel_path}")
            i += 1
            continue

        screenshot = SCREENSHOT_RE.search(line)
        if screenshot and len(line) < 110:
            add_screenshot_box(doc, screenshot.group(1))
            i += 1
            continue

        if line.startswith("<p class=\"apa-ref\">"):
            value = re.sub(r"^<p class=\"apa-ref\">|</p>$", "", line)
            add_reference(doc, value)
            i += 1
            continue

        if line.startswith("<") and line.endswith(">"):
            i += 1
            continue

        para = doc.add_paragraph()
        para.paragraph_format.space_after = Pt(6)
        para.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        format_marker_runs(para, clean_inline(line))
        i += 1

    after_matrix = doc.add_section(WD_SECTION.NEW_PAGE)
    configure_section(after_matrix)
    doc.save(OUTPUT)
    print(f"Generated: {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
