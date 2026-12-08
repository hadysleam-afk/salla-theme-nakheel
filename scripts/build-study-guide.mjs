/**
 * Renders docs/STUDY-GUIDE.md to docs/STUDY-GUIDE.pdf.
 *
 * A small markdown reader (headings, lists, fenced code, bold, inline code)
 * plus Chrome's print engine, which shapes Arabic properly. Run:
 *   node scripts/build-study-guide.mjs
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import puppeteer from "puppeteer-core";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const mdPath = join(root, "docs", "STUDY-GUIDE.md");
const pdfPath = join(root, "docs", "STUDY-GUIDE.pdf");

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const inline = (s) =>
  esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

function toHtml(md) {
  const lines = md.replace(/\r/g, "").split("\n");
  const out = [];
  let i = 0;
  let list = null; // "ul" | "ol"

  const closeList = () => {
    if (list) { out.push(`</${list}>`); list = null; }
  };

  while (i < lines.length) {
    const line = lines[i];

    if (/^```/.test(line)) {
      closeList();
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(buf.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      out.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      i++;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      closeList();
      out.push("<hr>");
      i++;
      continue;
    }

    const ul = line.match(/^\s*-\s+(.*)$/);
    if (ul) {
      if (list !== "ul") { closeList(); out.push("<ul>"); list = "ul"; }
      out.push(`<li>${inline(ul[1])}</li>`);
      i++;
      continue;
    }

    const ol = line.match(/^\s*\d+\.\s+(.*)$/);
    if (ol) {
      if (list !== "ol") { closeList(); out.push("<ol>"); list = "ol"; }
      out.push(`<li>${inline(ol[1])}</li>`);
      i++;
      continue;
    }

    if (!line.trim()) { closeList(); i++; continue; }

    closeList();
    out.push(`<p>${inline(line)}</p>`);
    i++;
  }
  closeList();
  return out.join("\n");
}

const md = await readFile(mdPath, "utf8");
const body = toHtml(md);

const fontDir = join(root, "src", "assets", "fonts");
const face = (weight, script) => `
@font-face {
  font-family: 'IBM Plex Sans Arabic';
  font-weight: ${weight};
  font-display: swap;
  src: url('${pathToFileURL(join(fontDir, `plex-arabic-${script}-${weight}.woff2`)).href}') format('woff2');
}`;
const faces = [400, 500, 600, 700].flatMap((w) => [face(w, "arabic"), face(w, "latin")]).join("\n");

const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>STUDY-GUIDE — دار نخيل</title>
<style>
${faces}
@page { size: A4; margin: 18mm 16mm 20mm; }
* { box-sizing: border-box; }
body {
  font-family: 'IBM Plex Sans Arabic', system-ui, sans-serif;
  font-size: 10.5pt;
  line-height: 1.85;
  color: #16211d;
  margin: 0;
}
h1 {
  font-size: 22pt;
  line-height: 1.35;
  color: #14523f;
  margin: 0 0 10px;
  padding-block-end: 12px;
  border-block-end: 2px solid #14523f;
}
h2 {
  font-size: 15pt;
  color: #14523f;
  margin: 26px 0 10px;
  padding-block-start: 6px;
  border-block-start: 1px solid #e7dfd2;
  break-after: avoid;
}
h3 { font-size: 12pt; margin: 18px 0 8px; break-after: avoid; }
h4 { font-size: 11pt; margin: 14px 0 6px; break-after: avoid; }
p { margin: 0 0 9px; }
ul, ol { margin: 0 0 12px; padding-inline-start: 20px; }
li { margin-block-end: 4px; }
strong { font-weight: 700; color: #0d3a2c; }
code {
  font-family: 'IBM Plex Mono', ui-monospace, monospace;
  direction: ltr;
  unicode-bidi: isolate;
  font-size: 9pt;
  background: #f2ede3;
  border-radius: 4px;
  padding: 1px 5px;
}
pre {
  direction: ltr;
  text-align: left;
  background: #f7f1e8;
  border: 1px solid #e7dfd2;
  border-radius: 8px;
  padding: 10px 12px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  break-inside: avoid;
  margin: 0 0 12px;
}
pre code { background: none; padding: 0; font-size: 8.8pt; line-height: 1.6; }
hr { border: 0; border-block-start: 1px solid #e7dfd2; margin: 18px 0; }
</style>
</head>
<body>
${body}
</body>
</html>`;

const tmpHtml = join(tmpdir(), "STUDY-GUIDE.html");
await writeFile(tmpHtml, html, "utf8");

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--font-render-hinting=none"],
});
const page = await browser.newPage();
await page.goto(pathToFileURL(tmpHtml).href, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: pdfPath,
  format: "A4",
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: "<div></div>",
  footerTemplate:
    '<div style="width:100%;font-size:8pt;color:#8a938e;font-family:sans-serif;padding:0 16mm;display:flex;justify-content:space-between;"><span>دار نخيل — STUDY-GUIDE</span><span class="pageNumber"></span></div>',
  margin: { top: "18mm", bottom: "20mm", left: "16mm", right: "16mm" },
});
await browser.close();
console.log("wrote", pdfPath, existsSync(pdfPath) ? "" : "(missing!)");
