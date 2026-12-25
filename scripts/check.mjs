/* Static project check (no bundle step): JS syntax, local asset links,
   manifest icons and CSS brace balance. Exits non-zero on any problem. */
import { readFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const fail = (msg) => errors.push(msg);

/* 1. JS syntax */
for (const file of ["app.js"]) {
  const r = spawnSync(process.execPath, ["--check", file], { cwd: root, encoding: "utf8" });
  if (r.status !== 0) fail(`${file}: syntax error\n${r.stderr}`);
}

/* 2. Local asset links in the HTML pages */
const localPath = (ref) => ref.split(/[?#]/)[0];
for (const page of ["index.html", "404.html"]) {
  const file = resolve(root, page);
  if (!existsSync(file)) { fail(`missing ${page}`); continue; }
  const html = readFileSync(file, "utf8");
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(?:https?:)?\/\//.test(ref) || /^(?:#|mailto:|data:|javascript:)/.test(ref)) continue;
    const path = localPath(ref);
    if (!path || path.startsWith("/")) continue; /* root-absolute links depend on the host */
    if (!existsSync(resolve(root, path))) fail(`${page}: missing local asset ${ref}`);
  }
  if (!/<html[^>]+lang=/.test(html)) fail(`${page}: missing html lang attribute`);
  if (!/<meta name="viewport"/.test(html)) fail(`${page}: missing viewport meta`);
}

/* 3. CSS brace balance and local url() references */
const cssFile = resolve(root, "styles.css");
if (!existsSync(cssFile)) fail("missing styles.css");
else {
  const css = readFileSync(cssFile, "utf8");
  let depth = 0;
  for (const ch of css) {
    if (ch === "{") depth++;
    else if (ch === "}") depth--;
    if (depth < 0) break;
  }
  if (depth !== 0) fail(`styles.css: unbalanced braces (${depth})`);
  for (const m of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    const ref = m[1];
    if (/^(?:data:|https?:|\/\/)/.test(ref)) continue;
    if (!existsSync(resolve(root, localPath(ref)))) fail(`styles.css: missing asset ${ref}`);
  }
}

/* 4. PWA manifest icons */
const manifestFile = resolve(root, "manifest.webmanifest");
if (!existsSync(manifestFile)) fail("missing manifest.webmanifest");
else {
  try {
    const manifest = JSON.parse(readFileSync(manifestFile, "utf8"));
    for (const icon of manifest.icons || []) {
      if (!existsSync(resolve(root, icon.src))) fail(`manifest: missing icon ${icon.src}`);
    }
    if (!manifest.name || !manifest.start_url) fail("manifest: missing name or start_url");
  } catch (e) {
    fail(`manifest.webmanifest: invalid JSON (${e.message})`);
  }
}

if (errors.length) {
  console.error("Build check failed:");
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log("Build checks passed: app.js syntax, local assets, manifest and CSS are valid.");
