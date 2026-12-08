/**
 * Renders the static design preview: one HTML file per page, written into the
 * output directory the build passes in. Each page module exports `html`, which
 * is the full document from ui.mjs's layout(), so the pages share one head,
 * one header, one footer and one stylesheet.
 */
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

const PAGES = [
  ["index.html", "./pages/home.mjs"],
  ["shop.html", "./pages/shop.mjs"],
  ["product.html", "./pages/product.mjs"],
  ["cart.html", "./pages/cart.mjs"],
  ["checkout.html", "./pages/checkout.mjs"],
  ["thanks.html", "./pages/thanks.mjs"],
];

export async function renderPreview(outDir) {
  const written = [];
  for (const [file, modulePath] of PAGES) {
    const mod = await import(modulePath);
    await writeFile(join(outDir, file), mod.html, "utf8");
    written.push(file);
  }
  return written;
}
