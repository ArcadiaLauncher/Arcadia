// The page works without this file. It adds the themes, the right browser's steps and the newest version's number.
const page = document.documentElement, all = (q) => [...document.querySelectorAll(q)], one = (q) => document.querySelector(q);
page.classList.add("js");
const file = (path) => path;  // tools/pack.mjs puts the published names in here

function dress(theme) {
  page.dataset.theme = theme;
  one('meta[name="theme-color"]').content = getComputedStyle(page).getPropertyValue("--bg").trim();
}

// ---- the front page: the page and the picture change together
const shot = one("[data-shot]");
if (shot) {
  const from = (t) => `${file(`/img/home-${t}-800.webp`)} 800w, ${file(`/img/home-${t}.webp`)} 1400w`;
  let wanted = "palm-beach";
  const wear = (theme, keep = true) => {
    if (!one(`[data-set="${theme}"]`)) return;
    wanted = theme;
    all("[data-set]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.set === theme));
    const next = new Image();
    next.className = "coming"; next.alt = ""; next.sizes = shot.sizes; next.srcset = from(theme); next.src = file(`/img/home-${theme}.webp`);
    next.decode().catch(() => {}).then(() => {
      if (wanted !== theme) return;
      dress(theme);
      all(".logo").forEach((l) => { l.src = file(`/img/logo-${theme}.png`); });
      shot.after(next);
      requestAnimationFrame(() => requestAnimationFrame(() => next.classList.add("here")));
      setTimeout(() => { shot.srcset = next.srcset; shot.src = next.src; shot.decode().catch(() => {}).then(() => next.remove()); }, 400);
    });
    if (keep) try { sessionStorage.setItem("theme", theme); } catch { /* private window */ }
  };
  one("[data-themes]").hidden = false;
  all("[data-set]").forEach((b) => b.addEventListener("click", () => wear(b.dataset.set)));
  try { const t = sessionStorage.getItem("theme"); if (t && t !== wanted) wear(t, false); } catch { /* private window */ }
}

// ---- the page with every theme: it wears the one you click, and takes it off again
all("[data-wear]").forEach((b) => b.addEventListener("click", () => {
  const off = b.getAttribute("aria-pressed") === "true";
  all("[data-wear]").forEach((o) => o.setAttribute("aria-pressed", o === b && !off));
  dress(off ? "palm-beach" : b.dataset.wear);
}));

// ---- the steps for the browser this is
const agent = navigator.userAgent;
const browser = /OPR\//.test(agent) ? "opera" : /Edg\//.test(agent) ? "edge" : /Firefox\//.test(agent) ? "firefox" : /Chrome\//.test(agent) ? "chrome" : "edge";
function tab(name) {
  all("[data-tab]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tab === name));
  all("[data-panel]").forEach((p) => { p.hidden = p.dataset.panel !== name; });
}
if (one("[data-tabs]")) one("[data-tabs]").hidden = false;
all("[data-tab]").forEach((b) => b.addEventListener("click", () => tab(b.dataset.tab)));
tab(browser);

// ---- not a Windows PC: offer to send the link there
if (!/Windows NT/.test(agent) && one("[data-elsewhere]")) {
  one("[data-elsewhere]").hidden = false;
  one("[data-share]").addEventListener("click", async () => {
    const link = location.origin + "/";
    try {
      if (navigator.share) await navigator.share({ title: "Arcadia for Windows", url: link });
      else { await navigator.clipboard.writeText(link); one("[data-shared]").textContent = "Link copied."; }
    } catch (e) { if (e.name !== "AbortError") one("[data-shared]").textContent = link; }
  });
}

// ---- the newest version, from GitHub. If GitHub doesn't answer, the text that's there stays.
const list = one("[data-versions]"), day = (r) => new Date(r.published_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const tag = (name, text) => { const e = document.createElement(name); e.textContent = text; return e; };
function version(r) {  // one that came out after this page was made
  const article = document.createElement("article"), head = document.createElement("header"), body = document.createElement("div");
  article.id = r.tag_name; head.append(tag("h2", r.tag_name.slice(1)), tag("time", day(r))); article.append(head, body);
  let ul = null;
  for (const line of r.body.split(/\r?\n/).map((l) => l.trim())) {
    if (!line || /^(Co-Authored-By|Arcadia \d)/.test(line)) continue;
    if (!line.startsWith("- ")) { ul = null; body.append(tag("h3", line)); continue; }
    if (!ul) body.append(ul = document.createElement("ul"));
    ul.append(tag("li", line.slice(2)));
  }
  return article;
}
fetch("https://api.github.com/repos/ArcadiaLauncher/Arcadia/releases?per_page=20").then((r) => r.ok ? r.json() : Promise.reject()).then((all_) => {
  const out = all_.filter((r) => !r.prerelease && !r.draft), r = out[0], exe = r && r.assets.find((a) => a.name === "Arcadia.exe");
  if (!exe) return;
  const mb = `${Math.round(exe.size / 1048576)} MB`;
  all("[data-facts]").forEach((p) => { p.textContent = `Version ${r.tag_name.replace(/^v/, "")} for Windows 10 and 11, ${mb}. Released ${day(r)}.`; });
  all("[data-size]").forEach((p) => { p.textContent = mb; });
  if (!list) return;
  const newest = list.firstElementChild.dataset.version, fresh = out.slice(0, Math.max(0, out.findIndex((x) => x.tag_name === newest)));
  list.prepend(...fresh.map(version));
}).catch(() => {});
