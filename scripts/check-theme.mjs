/**
 * Theme checker — the closest thing to "run the theme" without a Salla store.
 *
 * A Salla theme cannot be rendered locally (the Twig templates call store data
 * and platform web components that only exist inside a merchant store), so this
 * script verifies the things that *can* be verified statically, and that are
 * exactly what breaks a theme install:
 *
 *   1. twilight.json is valid and complete (settings, components, features).
 *   2. Every component registered in twilight.json points at a real template.
 *   3. Every {% extends %}, {% include %} and {% component %} in every template
 *      resolves to a file that exists.
 *   4. Block / if / for tags are balanced (an unclosed block is a white screen).
 *   5. Every |asset reference points at something the build produces.
 *   6. No template hardcodes the merchant's store URL, and no http:// asset.
 *
 * Exit code 1 on any failure, so it can run in CI.
 */
import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";

const failures = [];
const notes = [];

function fail(message) {
  failures.push(message);
}
function ok(message) {
  notes.push(message);
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else out.push(path);
  }
  return out;
}

/* ------------------------------------------------------------ 1. twilight.json */

const raw = await readFile("twilight.json", "utf8");
let theme;
try {
  theme = JSON.parse(raw);
  ok("twilight.json parses");
} catch (error) {
  fail(`twilight.json is not valid JSON: ${error.message}`);
}

if (theme) {
  if (!theme.name?.ar || !theme.name?.en) fail("twilight.json: name.ar and name.en are required");
  else ok("theme has Arabic and English names");

  if (!Array.isArray(theme.features) || theme.features.length === 0) fail("twilight.json: features[] is empty");
  else ok(`${theme.features.length} features declared`);

  if (!Array.isArray(theme.settings) || theme.settings.length === 0) fail("twilight.json: settings[] is empty");

  const ids = new Set();
  for (const setting of theme.settings ?? []) {
    if (!setting.id) fail("twilight.json: a setting has no id");
    else if (ids.has(setting.id)) fail(`twilight.json: duplicate setting id "${setting.id}"`);
    else ids.add(setting.id);
    if (!setting.type) fail(`twilight.json: setting "${setting.id}" has no type`);
    if (!setting.format) fail(`twilight.json: setting "${setting.id}" has no format`);
  }
  ok(`${ids.size} settings, all with a type and a format`);

  if (!Array.isArray(theme.components) || theme.components.length === 0) {
    fail("twilight.json: components[] is empty");
  }

  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  for (const component of theme.components ?? []) {
    if (!component.key) fail("twilight.json: a component has no key");
    else if (!uuid.test(component.key)) fail(`twilight.json: component key "${component.key}" is not a UUID`);
    if (!component.path) {
      fail("twilight.json: a component has no path");
      continue;
    }
    const file = `src/views/components/${component.path.replace(/\./g, "/")}.twig`;
    try {
      await stat(file);
      ok(`component ${component.path} -> ${file}`);
    } catch {
      fail(`twilight.json: component "${component.path}" points at a missing template (${file})`);
    }
    if (!component.title?.ar || !component.title?.en) fail(`twilight.json: component "${component.path}" needs title.ar and title.en`);
    for (const field of component.fields ?? []) {
      if (!field.id || !field.type) fail(`twilight.json: component "${component.path}" has a field without id/type`);
    }
  }
}

/* ------------------------------------------------------- 2. template references */

const templates = (await walk("src/views")).filter((path) => path.endsWith(".twig"));
if (!templates.length) fail("no templates found under src/views");

function resolveTemplate(name) {
  return `src/views/${name.replace(/\./g, "/")}.twig`;
}

const assetRefs = new Set();

for (const template of templates) {
  const source = await readFile(template, "utf8");

  for (const match of source.matchAll(/\{%-?\s*extends\s+["']([^"']+)["']/g)) {
    const target = resolveTemplate(match[1]);
    try {
      await stat(target);
    } catch {
      fail(`${template}: extends "${match[1]}" -> missing ${target}`);
    }
  }

  for (const match of source.matchAll(/\{%-?\s*include\s+["']([^"']+)["']/g)) {
    const target = resolveTemplate(match[1]);
    try {
      await stat(target);
    } catch {
      fail(`${template}: include "${match[1]}" -> missing ${target}`);
    }
  }

  for (const match of source.matchAll(/\{%-?\s*component\s+["']([^"']+)["']/g)) {
    const target = resolveTemplate(`components.${match[1]}`);
    try {
      await stat(target);
    } catch {
      fail(`${template}: component "${match[1]}" -> missing ${target}`);
    }
  }

  for (const match of source.matchAll(/["']([\w./-]+\.(?:js|css))["']\s*\|\s*asset/g)) {
    assetRefs.add(match[1]);
  }

  /* balanced tags: the classic cause of a blank storefront.
     Twig comments are stripped first — a template that *documents* a block in a
     {# #} comment must not be counted as opening one. */
  const code = source.replace(/\{#[\s\S]*?#\}/g, "");
  const pairs = [
    ["block", "endblock"],
    ["if", "endif"],
    ["for", "endfor"],
  ];
  for (const [open, close] of pairs) {
    const opened = (code.match(new RegExp(`\\{%-?\\s*${open}[\\s%]`, "g")) ?? []).length;
    const closed = (code.match(new RegExp(`\\{%-?\\s*${close}\\s*-?%\\}`, "g")) ?? []).length;
    if (opened !== closed) fail(`${template}: ${opened} "${open}" vs ${closed} "${close}"`);
  }

  if (/src=["']http:\/\//.test(source)) fail(`${template}: insecure http:// asset`);
  if (/store\.url\s*\}\}\/(?!$)/.test(source)) fail(`${template}: hardcoded store URL fragment`);
  if (/TODO|FIXME/.test(source)) fail(`${template}: leftover TODO/FIXME`);
}

ok(`${templates.length} templates: extends/include/component references resolve, tags balanced`);

/* --------------------------------------------------------- 3. asset references */

const produced = new Set(["app.js", "app.css"]);
for (const reference of assetRefs) {
  if (!produced.has(reference)) fail(`template references "${reference}" | asset, but the build only produces ${[...produced].join(", ")}`);
}
if (assetRefs.size) ok(`asset references: ${[...assetRefs].join(", ")}`);

/* ------------------------------------------------------------------- report */

for (const note of notes) console.log(`  ok   ${note}`);
for (const failure of failures) console.error(`  FAIL ${failure}`);
console.log(`\n${failures.length ? "FAILED" : "PASSED"}: ${notes.length} checks ok, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
