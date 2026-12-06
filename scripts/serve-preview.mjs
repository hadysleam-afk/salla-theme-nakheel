/** Tiny static server for the design preview: `npm run preview` → :4321 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const PORT = Number(process.env.PORT ?? 4321);
const ROOT = normalize("preview");
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };

createServer(async (request, response) => {
  const path = normalize(join(ROOT, decodeURIComponent(new URL(request.url, "http://x").pathname)));
  const file = path.endsWith("/") || path === ROOT ? join(ROOT, "index.html") : path;
  try {
    const body = await readFile(file.startsWith(ROOT) ? file : join(ROOT, "index.html"));
    response.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("not found");
  }
}).listen(PORT, () => console.log(`preview on http://localhost:${PORT}`));
