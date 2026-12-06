/**
 * Build: produces the two things Salla (and the static preview) need.
 *
 *   public/app.css, public/app.js   what the theme serves in a real store
 *   preview/app.css, preview/app.js what the design preview page loads
 *
 * CSS is copied, not compiled: the stylesheet is plain CSS on purpose, so what
 * was reviewed is byte-for-byte what ships. JS is bundled by esbuild only to
 * minify it and keep it a single request.
 */
import { build } from "esbuild";
import { cp, mkdir, copyFile, readdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";

const minify = process.argv.includes("--minify");

await rm("public", { recursive: true, force: true });
await mkdir("public/images", { recursive: true });
await mkdir("preview", { recursive: true });

await copyFile("src/assets/styles/app.css", "public/app.css");
await copyFile("src/assets/styles/app.css", "preview/app.css");

await build({
  entryPoints: ["src/assets/js/app.js"],
  outfile: "public/app.js",
  bundle: true,
  format: "iife",
  target: ["es2020"],
  minify,
  sourcemap: false,
});

await copyFile("public/app.js", "preview/app.js");

if (existsSync("src/assets/images")) {
  for (const file of await readdir("src/assets/images")) {
    await cp(`src/assets/images/${file}`, `public/images/${file}`);
    await cp(`src/assets/images/${file}`, `preview/images/${file}`).catch(() => {});
  }
}

await copyFile("preview-src/index.html", "preview/index.html");

console.log("built public/ (theme assets) and preview/ (static design preview)");
