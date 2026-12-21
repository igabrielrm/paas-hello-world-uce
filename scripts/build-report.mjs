#!/usr/bin/env node
/**
 * Pure Node.js (zero dependencies) report builder.
 * Generates:
 *   docs/paas-technical-report-uce.md
 *   docs/paas-technical-report-uce.html
 *   docs/report-for-word-export.md
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DOCS = path.join(ROOT, "docs");
const SECTIONS = path.join(DOCS, "sections");

const sectionFiles = [
  "00-cover.md",
  "01-introduction.md",
  "02-objectives.md",
  "03-conceptual-framework.md",
  "04-research/01-digitalocean.md",
  "04-research/02-vercel.md",
  "04-research/03-supabase.md",
  "04-research/04-railway.md",
  "04-research/05-netlify.md",
  "04-research/06-heroku.md",
  "04-research/07-aws-elastic-beanstalk.md",
  "04-research/08-aws-amplify.md",
  "05-implementation-and-deployment.md",
  "06-deployment-evidence.md",
  "07-comparative-matrix.md",
  "08-final-project-selection.md",
  "09-conclusions.md",
  "10-recommendations.md",
  "11-references.md",
  "12-annexes.md"
];

const toc = [
  ["1", "Introduction"],
  ["2", "Objectives"],
  ["3", "Conceptual Framework on Platform as a Service (PaaS)"],
  ["4", "Research on the Eight Platforms"],
  ["5", "Implementation and Deployment of Applications"],
  ["6", "Graphical Evidence of the Deployment Process"],
  ["7", "Comparative Matrix"],
  ["8", "Selection and Justification of the Platform for the Final Project"],
  ["9", "Conclusions"],
  ["10", "Recommendations"],
  ["11", "References"],
  ["12", "Annexes"]
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function inline(text) {
  const e = escapeHtml(text);
  return e
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*]+?)\*/g, "$1<em>$2</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>');
}

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "section";
}

function splitRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function isDivider(line) {
  return /^\s*\|(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(line);
}

function markdownToHtml(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let paragraph = [];
  let listType = null;
  let inCode = false;
  let codeLines = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      const joined = paragraph.join(" ").trim();
      if (joined) out.push(`<p>${inline(joined)}</p>`);
      paragraph = [];
    }
  };

  const closeList = () => {
    if (listType) {
      out.push(`</${listType}>`);
      listType = null;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      flushParagraph();
      closeList();
      if (!inCode) {
        inCode = true;
        codeLines = [];
      } else {
        out.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        inCode = false;
      }
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    if (!trimmed) {
      flushParagraph();
      closeList();
      continue;
    }

    if (trimmed.startsWith("<") && trimmed.endsWith(">")) {
      flushParagraph();
      closeList();
      out.push(trimmed);
      continue;
    }

    const heading = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      const text = heading[2];
      const id = slugify(text);
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      continue;
    }

    if (trimmed.startsWith("|") && i + 1 < lines.length && isDivider(lines[i + 1])) {
      flushParagraph();
      closeList();
      const headers = splitRow(trimmed);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      i -= 1;
      const head = headers.map((h) => `<th>${inline(h)}</th>`).join("");
      const body = rows
        .map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join("")}</tr>`)
        .join("");
      out.push(`<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`);
      continue;
    }

    const numbered = trimmed.match(/^\d+\.\s+(.+)$/);
    const bulleted = trimmed.match(/^-\s+(.+)$/);
    if (numbered || bulleted) {
      flushParagraph();
      const wanted = numbered ? "ol" : "ul";
      if (listType !== wanted) {
        closeList();
        out.push(`<${wanted}>`);
        listType = wanted;
      }
      out.push(`<li>${inline((numbered || bulleted)[1])}</li>`);
      continue;
    }

    const blockquote = trimmed.match(/^>\s*(.*)$/);
    if (blockquote) {
      flushParagraph();
      closeList();
      out.push(`<blockquote><p>${inline(blockquote[1])}</p></blockquote>`);
      continue;
    }

    closeList();
    paragraph.push(trimmed);
  }

  flushParagraph();
  closeList();
  return out.join("\n");
}

function buildBody() {
  const chunks = [];
  let insertedFrameworkHeading = false;

  for (const rel of sectionFiles) {
    const full = path.join(SECTIONS, rel);
    if (!fs.existsSync(full)) {
      throw new Error(`Missing section file: docs/sections/${rel}`);
    }
    let content = fs.readFileSync(full, "utf8").trimEnd();

    if (rel === "04-research/01-digitalocean.md" && !insertedFrameworkHeading) {
      chunks.push("## 4. Research on the Eight Platforms");
      insertedFrameworkHeading = true;
    }

    chunks.push(content);
  }

  return chunks.join("\n\n");
}

const body = buildBody();
const title = "Technical Report: Research, Implementation, and Deployment of Web Applications Using Platform as a Service (PaaS)";

const markdown = `# ${title}\n\n${body}\n`;

const htmlBody = markdownToHtml(body)
  .replace(/\[INSERT SCREENSHOT: ([^\]]+)\]/g, '<div class="screenshot-slot">[INSERT SCREENSHOT: $1]</div>')
  .replace(/\[VERIFY OFFICIAL SOURCE\/DATA\]/g, '<span class="verify">[VERIFY OFFICIAL SOURCE/DATA]</span>')
  .replace(/\[VERIFY OFFICIAL CASE\/SOURCE\]/g, '<span class="verify">[VERIFY OFFICIAL CASE/SOURCE]</span>')
  .replace(/\[GROUP_NUMBER\]/g, '<span class="pending">[GROUP_NUMBER]</span>')
  .replace(/\[PENDING\]/g, '<span class="pending">[PENDING]</span>')
  .replace(/\[TO COMPLETE[^]]*\]/g, '<span class="todo">$&</span>');

const tocHtml = toc
  .map(([num, label]) => `<li><a href="#${slugify(`${num}. ${label}`)}">${num}. ${escapeHtml(label)}</a></li>`)
  .join("\n");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <style>
    :root { --navy:#1B365D; --slate:#3B5B84; --ink:#1f2937; --muted:#5b6776; --line:#cbd3dd; --soft:#f1f4f8; --white:#ffffff; }
    * { box-sizing:border-box; }
    body { margin:0 auto; max-width:1080px; padding:32px 40px 60px; font-family:"Segoe UI","Calibri",Arial,sans-serif; font-size:10.5pt; line-height:1.5; color:var(--ink); background:var(--white); }
    h1,h2,h3,h4 { color:var(--navy); line-height:1.25; }
    h1 { font-size:22pt; margin:0 0 20px; }
    h2 { font-size:16pt; margin:32px 0 12px; border-bottom:2px solid var(--slate); padding-bottom:6px; page-break-after:avoid; break-after:avoid; }
    h3 { font-size:13pt; margin:22px 0 8px; color:var(--slate); page-break-after:avoid; break-after:avoid; }
    h4 { font-size:11pt; margin:16px 0 6px; page-break-after:avoid; break-after:avoid; }
    p { margin:6px 0 10px; text-align:justify; }
    a { color:var(--slate); text-decoration:none; }
    code { font-family:Consolas,"Courier New",monospace; font-size:9pt; background:var(--soft); padding:1px 4px; border-radius:3px; }
    pre { background:var(--soft); border:1px solid var(--line); border-radius:6px; padding:12px; overflow:auto; page-break-inside:avoid; break-inside:avoid; }
    pre code { background:transparent; padding:0; }
    ul,ol { margin:6px 0 12px; padding-left:28px; }
    li { margin:3px 0; }
    blockquote { margin:12px 0; padding:8px 14px; border-left:4px solid var(--slate); background:var(--soft); }
    table { width:100%; border-collapse:collapse; margin:12px 0 18px; font-size:8.5pt; page-break-inside:auto; }
    thead { display:table-header-group; }
    tr { page-break-inside:avoid; break-inside:avoid; }
    th { background:var(--navy); color:#fff; font-weight:600; text-align:left; }
    th,td { border:1px solid var(--line); padding:6px 8px; vertical-align:top; }
    tbody tr:nth-child(even) td { background:#f7f9fc; }
    .cover { text-align:center; page-break-after:always; break-after:page; }
    .cover-top { font-size:13pt; font-weight:700; color:var(--navy); margin:70px 0 6px; }
    .cover-faculty { font-size:11pt; color:var(--slate); margin:4px 0; }
    .cover-degree { font-size:10.5pt; color:var(--muted); margin:4px 0 48px; }
    .cover-title { font-size:20pt; line-height:1.35; margin:0 auto 36px; max-width:780px; }
    .cover-group { font-size:12pt; font-weight:700; color:var(--slate); margin:0 0 24px; }
    .cover-meta { max-width:640px; margin:0 auto 28px; font-size:9.5pt; }
    .cover-meta th { width:180px; }
    .cover-members-title { font-size:12pt; margin:20px 0 8px; }
    .cover-members { display:inline-block; text-align:left; margin:0 auto; }
    .toc { page-break-after:always; break-after:page; }
    .screenshot-slot { border:2px dashed var(--slate); background:var(--soft); color:var(--muted); padding:26px; margin:10px 0; text-align:center; font-size:9pt; page-break-inside:avoid; break-inside:avoid; }
    .verify,.pending,.todo { font-weight:700; background:#fff4d6; color:#7a5200; padding:0 3px; border-radius:2px; }
    .apa-ref { margin-left:1.27cm; text-indent:-1.27cm; }
    @page { size:A4; margin:2.5cm; }
    @media print {
      body { max-width:none; padding:0; font-size:10.5pt; }
      h2 { page-break-before:auto; }
      #7-comparative-matrix, #7-comparative-matrix ~ table { page-break-before:always; }
      .no-print { display:none; }
    }
    @media screen {
      .cover { min-height:90vh; display:flex; flex-direction:column; justify-content:center; }
    }
  </style>
</head>
<body>
  <nav class="toc no-print">
    <h2 id="table-of-contents">Table of Contents</h2>
    <ol>${tocHtml}</ol>
    <p style="text-align:center;color:var(--muted);font-size:9pt;">Print or export to PDF from a browser using A4, 2.5 cm margins, background graphics enabled.</p>
  </nav>
  <main>
${htmlBody}
  </main>
</body>
</html>
`;

const wordInstructions = `<!-- INSTRUCTIONS FOR THE AI THAT WILL GENERATE THE WORD DOCUMENT -->
# Technical instruction block: generate a polished Word (.docx) file

You are given a consolidated Markdown source for a university technical report. Produce a professionally formatted Microsoft Word .docx following these rules exactly:

1. Language: 100% English. Keep only the official proper name "Universidad Central del Ecuador" next to "Central University of Ecuador", and keep the proper names of students and the professor exactly as written.
2. Page setup: A4 or Letter, 2.5 cm margins on all sides, white background for print/PDF, legible Calibri or Segoe UI 10.5 pt body text.
3. Visual palette: academic navy #1B365D for main headings, slate blue #3B5B84 for subheadings and accents, neutral gray #C9D1DB for table borders and alternating light-gray table rows (#F2F5F9).
4. Cover page: institutional cover using the supplied UCE logo from docs/assets/uce-logo.png if available. No header and no page number on the cover. Start page numbering at 1 on the page after the cover.
5. From page 2 onward: add a discreet header with the short report title and enable automatic page numbers.
6. Insert an automatic Word Table of Contents (TOC) field covering the 13 report sections. Use Word heading styles so the TOC updates correctly.
7. The report must contain exactly these 13 sections in order: 1. Introduction; 2. Objectives; 3. Conceptual Framework on Platform as a Service (PaaS); 4. Research on the Eight Platforms; 5. Implementation and Deployment of Applications; 6. Graphical Evidence of the Deployment Process; 7. Comparative Matrix; 8. Selection and Justification of the Platform for the Final Project; 9. Conclusions; 10. Recommendations; 11. References; 12. Annexes; plus the institutional cover before section 1. Add logical page breaks before major sections.
8. Tables: repeat header rows (tblHeader) and prevent row splitting (cantSplit). Use dark navy header cells with white text and thin borders.
9. Section 7 (Comparative Matrix, 18 criteria x 8 platforms) must be placed on a landscape-oriented page so the matrix is legible. Restore portrait orientation afterwards.
10. In Section 6, convert every "[INSERT SCREENSHOT: ...]" placeholder into a real empty framed box with a dotted border, large enough to paste a screenshot inside Word. Do not invent screenshots.
11. In Section 11, apply APA 7th edition hanging indent of 1.27 cm to each reference paragraph (class apa-ref).
12. Keep all missing or unverified markers visible and highlighted for manual review: [GROUP_NUMBER], [PENDING], [TO COMPLETE], [VERIFY OFFICIAL SOURCE/DATA], [VERIFY OFFICIAL CASE/SOURCE], and [INSERT SCREENSHOT: ...]. Do not delete, guess, summarize, or replace them with invented data.
13. Do not mention Render anywhere. Heroku uses a paid plan only.
14. Do not add, infer, or include secrets, credentials, tokens, passwords, Account IDs, or API keys.
15. Preserve ALL consolidated content below without omitting, shortening, or summarizing any paragraph, table, list, reference, or placeholder.

<!-- END OF INSTRUCTIONS. BELOW IS THE FULL CONSOLIDATED REPORT CONTENT. -->
`;

fs.writeFileSync(path.join(DOCS, "paas-technical-report-uce.md"), markdown, "utf8");
fs.writeFileSync(path.join(DOCS, "paas-technical-report-uce.html"), html, "utf8");
fs.writeFileSync(path.join(DOCS, "report-for-word-export.md"), `${wordInstructions}\n${markdown}`, "utf8");

console.log("Generated:");
console.log("  docs/paas-technical-report-uce.md");
console.log("  docs/paas-technical-report-uce.html");
console.log("  docs/report-for-word-export.md");
