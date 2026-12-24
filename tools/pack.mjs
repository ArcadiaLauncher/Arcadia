// Packs site/ into out/, which is what Vercel publishes. A visit then takes a few requests instead of 26 to 44.
// The stylesheets become one file, the scripts too. Files get a name with their fingerprint, so browsers keep them for a year.
// Needs nothing but Node: node tools/pack.mjs
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync } from "node:zlib";

const root = fileURLToPath(new URL("..", import.meta.url)), from = join(root, "site"), to = join(root, "out");
const PAGES = ["index.html", "themes.html", "whats-new.html", "404.html"];
const STYLES = ["themes.css", "site.css"], SCRIPTS = ["scenes.js", "scene.js", "site.js"];
// Search engines and link previews know these by name. A new one also has to be let in by the first rule in vercel.json.
const KEPT = ["/favicon.ico", "/og.jpg", "/robots.txt", "/sitemap.xml", "/img/icon-180.png"];
const ALSO = ["/img/home-palm-beach.webp", "/img/big.webp"]; // named in the front page's data for Google; the page itself uses the packed ones

rmSync(to, { recursive: true, force: true });
mkdirSync(join(to, "a"), { recursive: true });

const read = (name) => readFileSync(join(from, name), "utf8").replaceAll("\r\n", "\n");
/** Publish a file under a name that changes with its content. */
function publish(name, content) {
  const end = extname(name), print = createHash("sha256").update(content).digest("hex").slice(0, 10);
  const place = `/a/${basename(name, end)}.${print}${end}`;
  writeFileSync(join(to, place), content);
  return place;
}
const picture = (path) => KEPT.includes(path) ? path : publish(path, readFileSync(join(from, path)));
const pack = (text) => text.replace(/(?<![\w.])\/img\/[\w/-]+\.(?:webp|png)/g, picture); // not the ones with https://… in front
function swap(text, old, next, what) {
  if (text.split(old).length !== 2) throw new Error(`${what}: "${old}" should be there once.`);
  return text.replace(old, () => next);
}

// The pictures that site.js asks for by a theme's name
const themes = [...read("index.html").matchAll(/data-set="([\w-]+)"/g)].map((m) => m[1]);
if (!themes.length) throw new Error("The front page has no themes to try on any more.");
const names = Object.fromEntries(themes.flatMap((t) => [`/img/home-${t}-800.webp`, `/img/home-${t}.webp`, `/img/logo-${t}.png`]).map((path) => [path, picture(path)]));
const script = swap(SCRIPTS.map(read).join("\n"), "const file = (path) => path;", `const file = (path) => (${JSON.stringify(names)})[path];`, "site.js");
const css = publish("site.css", pack(STYLES.map(read).join("\n"))), js = publish("site.js", script);

for (const name of PAGES) {
  let page = read(name);
  for (const s of STYLES) page = swap(page, `<link rel="stylesheet" href="/${s}">`, s === STYLES[0] ? `<link rel="stylesheet" href="${css}">` : "", name);
  page = page.replace(/<script src="\/[\w-]+\.js" defer><\/script>\n?/g, "").replace("</head>", `<script src="${js}" defer></script>\n</head>`);
  writeFileSync(join(to, name), pack(page));
}
for (const path of [...KEPT, ...ALSO]) { mkdirSync(dirname(join(to, path)), { recursive: true }); cpSync(join(from, path), join(to, path)); }
for (const name of readdirSync(from)) if (/^google[0-9a-f]+\.html$/.test(name)) cpSync(join(from, name), join(to, name)); // Google Search Console's proof

for (const name of [...PAGES, css, js]) {
  const content = readFileSync(join(to, name));
  for (const [path] of content.toString().matchAll(/(?<![\w.])\/a\/[\w.-]+/g)) if (!existsSync(join(to, path))) throw new Error(`${name} asks for ${path}, which isn't there.`);
  console.log(`${name}: ${content.length} bytes, ${brotliCompressSync(content).length} compressed`);
}
