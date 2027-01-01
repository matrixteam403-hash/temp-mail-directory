import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const htmlFile = readFileSync(resolve(root, "index.html"), "utf8");
const appFile = readFileSync(resolve(root, "app.js"), "utf8");
const cssFile = readFileSync(resolve(root, "styles.css"), "utf8");

/* Load index.html with app.js inlined, so the real init path runs in jsdom
   without fetching external fonts, images or the stats script. */
async function loadApp(url = "https://matrixteam.cv/temp-mail-directory/", opts = {}) {
  const html = htmlFile
    .replace(/<script defer src="https:\/\/stats\.matrixteam\.cv\/t\.js"><\/script>/, "")
    /* function replacement: app.js contains $& in regex code, which a string replacement would expand */
    .replace('<script src="app.js" defer></script>', () => `<script>${appFile}</script>`);
  const dom = new JSDOM(html, {
    url,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    beforeParse(window) {
      window.matchMedia = window.matchMedia || ((q) => ({
        matches: false, media: q, onchange: null,
        addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {},
        dispatchEvent() { return false; }
      }));
      window.scrollTo = () => {};
      window.Element.prototype.scrollIntoView = function () {};
      if (!window.CSS) window.CSS = {};
      if (!window.CSS.escape) window.CSS.escape = (s) => String(s).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
      Object.defineProperty(window, "isSecureContext", { configurable: true, value: true });
      if (opts.stored) { try { window.localStorage.setItem("tmk-lang", opts.stored); } catch (_) { /* storage unavailable */ } }
      if (opts.layout) {
        /* jsdom has no layout: fake a visible box and a parent offsetParent,
           so the random pick sees the cards as on screen */
        window.Element.prototype.getBoundingClientRect = function () {
          return { x: 0, y: 0, top: 0, left: 0, right: 100, bottom: 100, width: 100, height: 100, toJSON() {} };
        };
        Object.defineProperty(window.HTMLElement.prototype, "offsetParent", {
          configurable: true,
          get() { return this.parentElement; }
        });
      }
      Object.defineProperty(window.navigator, "clipboard", {
        configurable: true,
        value: { writeText: async () => {} }
      });
      /* a test that needs to watch the page before app.js runs stubs it here */
      if (opts.before) opts.before(window);
    }
  });
  const { window } = dom;
  await new Promise((r) => setTimeout(r, 40));
  await waitFor(() => window.document.querySelectorAll("#grid .card").length > 0, 1000);
  return dom;
}

function waitFor(fn, timeout = 1000) {
  return new Promise((resolvePromise, reject) => {
    const start = Date.now();
    const tick = () => {
      if (fn()) return resolvePromise();
      if (Date.now() - start > timeout) return reject(new Error("timeout waiting for condition"));
      setTimeout(tick, 10);
    };
    tick();
  });
}

function search(window, text) {
  const q = window.document.querySelector("#q");
  q.value = text;
  q.dispatchEvent(new window.Event("input", { bubbles: true }));
}

const cards = (window) => window.document.querySelectorAll("#grid .card").length;

/* the directory counts, kept in one place: 169 sites (100 instant, 33
   long-lived, 24 alias, 12 API) + 18 Telegram bots */
const N = { all: 187, sites: 169, instant: 100, long: 33, alias: 24, api: 12, bots: 18 };
const fa = (n) => Number(n).toLocaleString("fa-IR");

test("renders all items and live counters from the data arrays", async () => {
  const dom = await loadApp();
  const d = dom.window.document;
  assert.equal(cards(dom.window), N.all);
  for (const k of Object.keys(N)) assert.equal(d.querySelector("#ft-" + k).textContent, fa(N[k]), k);
  for (const el of d.querySelectorAll(".hero-stats .stat b")) {
    assert.match(el.textContent, /[۰-۹]+/);
  }
  assert.equal(d.querySelectorAll("#cats .cat").length, 6);
  assert.deepEqual([...d.querySelectorAll("#cats .cat")].map((b) => b.dataset.cat), ["all", "instant", "long", "alias", "api", "bots"]);
  dom.window.close();
});

test("separator-only search words do not match every card", async () => {
  const dom = await loadApp();
  const w = dom.window;

  /* "@" appears on bot cards only: it must return the bots, not all items */
  search(w, "@");
  assert.equal(cards(w), N.bots);

  /* "-" must only match names that really contain a hyphen */
  search(w, "-");
  const dashed = cards(w);
  assert.ok(dashed > 0 && dashed < N.all, `expected a subset, got ${dashed}`);

  /* ordinary multi-word and single-word search still work */
  search(w, "drop mail");
  assert.equal(cards(w), 3); /* dropmail.me, maildrop.cc and @DropmailBot */
  search(w, "yop");
  assert.equal(cards(w), 1);

  /* no match: the empty state is shown with the reason */
  search(w, "zzzz");
  assert.equal(cards(w), 0);
  assert.equal(w.document.querySelector("#empty").classList.contains("hidden"), false);
  assert.match(w.document.querySelector("#empty-why").textContent, /zzzz/);
  dom.window.close();
});

test("category filters use the data counts", async () => {
  const dom = await loadApp();
  const w = dom.window;
  for (const k of ["alias", "bots", "instant", "long", "api"]) {
    w.document.querySelector(`#cats .cat[data-cat="${k}"]`).click();
    assert.equal(cards(w), N[k], k);
  }
  /* "sites" has no chip but stays a valid filter for the footer and old links */
  w.document.querySelector('.ft-list [data-cat="sites"]').click();
  assert.equal(cards(w), N.sites);
  dom.window.close();
});

test("copying a card swaps its icon to a check, then restores it", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const btn = w.document.querySelector("#grid .card [data-copy]");
  btn.click();
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(btn.classList.contains("copied"), true);
  assert.equal(btn.closest(".card").classList.contains("copied"), true);
  assert.equal(btn.querySelector("use").getAttribute("href"), "#i-check");
  await waitFor(() => !btn.classList.contains("copied"), 1600);
  assert.equal(btn.querySelector("use").getAttribute("href"), "#i-copy");
  assert.equal(btn.closest(".card").classList.contains("copied"), false);
  dom.window.close();
});

test("copy all swaps its icon and restores the original list icon", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const btn = w.document.querySelector("#copy-all");
  btn.click();
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(btn.classList.contains("copied"), true);
  assert.equal(btn.querySelector("use").getAttribute("href"), "#i-check");
  await waitFor(() => !btn.classList.contains("copied"), 1600);
  assert.equal(btn.querySelector("use").getAttribute("href"), "#i-list");
  dom.window.close();
});

test("copying the same card and Copy all twice still restores the real icons", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const btn = w.document.querySelector("#grid .card [data-copy]");
  btn.click();
  btn.click();
  await new Promise((r) => setTimeout(r, 40));
  assert.equal(btn.querySelector("use").getAttribute("href"), "#i-check");
  assert.equal(btn.querySelector(".quick-t").textContent, "کپی شد");
  await waitFor(() => !btn.classList.contains("copied"), 1600);
  assert.equal(btn.querySelector("use").getAttribute("href"), "#i-copy");
  assert.equal(btn.querySelector(".quick-t").textContent, "کپی");
  /* the label must also come back in English */
  w.document.querySelector('.lang-btn[data-lang="en"]').click();
  const enBtn = w.document.querySelector("#grid .card [data-copy]");
  assert.equal(enBtn.querySelector(".quick-t").textContent, "Copy");
  const all = w.document.querySelector("#copy-all");
  all.click();
  all.click();
  await new Promise((r) => setTimeout(r, 40));
  assert.equal(all.querySelector("use").getAttribute("href"), "#i-check");
  await waitFor(() => !all.classList.contains("copied"), 1600);
  assert.equal(all.querySelector("use").getAttribute("href"), "#i-list");
  dom.window.close();
});

test("an English shared link keeps its language, search and direction", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en&q=mail");
  const w = dom.window;
  const d = w.document;
  assert.equal(d.documentElement.lang, "en");
  assert.equal(d.documentElement.dir, "ltr");
  assert.equal(d.querySelector("#q").value, "mail");
  assert.match(d.title, new RegExp(`${N.sites} disposable email sites & ${N.bots} Telegram bots`));
  assert.ok(cards(w) > 0 && cards(w) < N.all);
  assert.equal(d.querySelector("#copy-all span").textContent, "Copy all");
  dom.window.close();
});

test("Back/Forward to a URL without lang restores and saves Persian", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en&cat=sites");
  const w = dom.window;
  assert.equal(w.localStorage.getItem("tmk-lang"), "en");
  w.history.replaceState(w.history.state, "", "/temp-mail-directory/?cat=sites");
  w.dispatchEvent(new w.PopStateEvent("popstate"));
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(w.document.documentElement.lang, "fa");
  assert.equal(w.document.documentElement.dir, "rtl");
  assert.equal(w.localStorage.getItem("tmk-lang"), "fa");
  /* a reload on this URL would now pick up Persian from storage */
  dom.window.close();
});

test("Back/Forward to a known URL language restores and saves it", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/");
  const w = dom.window;
  assert.equal(w.localStorage.getItem("tmk-lang"), null);
  w.history.replaceState(w.history.state, "", "/temp-mail-directory/?lang=en&q=mail");
  w.dispatchEvent(new w.PopStateEvent("popstate"));
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(w.document.documentElement.lang, "en");
  assert.equal(w.localStorage.getItem("tmk-lang"), "en");
  assert.equal(w.document.querySelector("#q").value, "mail");
  dom.window.close();
});

test("Back/Forward to an unknown lang keeps the saved choice", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en");
  const w = dom.window;
  assert.equal(w.localStorage.getItem("tmk-lang"), "en");
  w.history.replaceState(w.history.state, "", "/temp-mail-directory/?lang=de");
  w.dispatchEvent(new w.PopStateEvent("popstate"));
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(w.document.documentElement.lang, "en");
  assert.equal(w.localStorage.getItem("tmk-lang"), "en");
  dom.window.close();
});

test("Enter on a card focused by the search jump opens its link", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const q = w.document.querySelector("#q");
  q.focus();
  search(w, "yop");
  q.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  const card = w.document.activeElement;
  assert.equal(card.tagName, "ARTICLE");
  assert.equal(card.dataset.name, "yopmail.com");
  const link = card.querySelector(".card-link");
  let clicked = 0;
  link.addEventListener("click", (e) => { clicked++; e.preventDefault(); });
  card.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  assert.equal(clicked, 1);
  assert.equal(new URL(link.href).hostname, "yopmail.com");
  /* a modified Enter or an Enter on an inner button must not open the card */
  card.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", ctrlKey: true, bubbles: true, cancelable: true }));
  assert.equal(clicked, 1);
  dom.window.close();
});

test("modal mobile drawer makes background inert and restores it when closed", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const drawer = w.document.querySelector("#drawer");
  const main = w.document.querySelector("#main");
  const headerContent = w.document.querySelector(".hd-in");

  w.document.querySelector("#burger").click();
  assert.equal(drawer.getAttribute("aria-modal"), "true");
  assert.equal(main.hasAttribute("inert"), true);
  assert.equal(w.document.querySelector(".ft").hasAttribute("inert"), true);
  /* the header sits above the overlay and is not covered by it: its controls
     stay live, so the menu button and the search box keep working */
  assert.equal(headerContent.hasAttribute("inert"), false);
  assert.equal(drawer.classList.contains("hidden"), false);

  w.document.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.equal(main.hasAttribute("inert"), false);
  assert.equal(headerContent.hasAttribute("inert"), false);
  assert.equal(w.document.activeElement.id, "burger");
  await waitFor(() => drawer.classList.contains("hidden"), 500);
  dom.window.close();
});

test("the menu button and the search box keep working while the mobile menu is open", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const drawer = d.querySelector("#drawer");
  const burger = d.querySelector("#burger");
  const q = d.querySelector("#q");
  const hidden = () => drawer.classList.contains("hidden");

  burger.click();
  assert.equal(hidden(), false);
  /* nothing between the header controls and the document is inert */
  assert.equal(q.closest("[inert]"), null);
  assert.equal(burger.closest("[inert]"), null);
  /* the same button closes the menu again (it is not buried under the overlay) */
  burger.click();
  await waitFor(hidden, 600);
  assert.equal(burger.getAttribute("aria-expanded"), "false");
  assert.equal(d.querySelector("#main").hasAttribute("inert"), false);

  /* tapping the search box while the menu is open closes the menu and leaves
     the caret in the box, so one tap is enough to start typing */
  burger.click();
  assert.equal(hidden(), false);
  q.focus();
  await waitFor(hidden, 600);
  assert.equal(d.activeElement, q);
  assert.equal(d.querySelector("#main").hasAttribute("inert"), false);

  /* the button swaps its menu lines for a close X while the menu is open */
  assert.ok(d.querySelector('#burger .burger-menu use[href="#i-menu"]'), "expected the menu icon inside the button");
  assert.ok(d.querySelector('#burger .burger-x use[href="#i-x"]'), "expected a close icon inside the menu button");
  burger.click();
  assert.equal(hidden(), false);
  assert.equal(burger.getAttribute("aria-label"), "بستن منو");
  assert.match(cssFile, /\.hd-burger\[aria-expanded="true"\] \.burger-x\{/);
  dom.window.close();
});

test("sort changes update card order and URL, and history restores the previous sort", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const select = w.document.querySelector("#sort");
  const names = () => [...w.document.querySelectorAll("#grid .card")].map((card) => card.dataset.name);

  select.value = "popular";
  select.dispatchEvent(new w.Event("change", { bubbles: true }));
  assert.deepEqual(names().slice(0, 3), ["mail.tm", "temp-mail.org", "guerrillamail.com"]);
  assert.equal(new URL(w.location.href).searchParams.get("sort"), "popular");

  select.value = "az";
  select.dispatchEvent(new w.Event("change", { bubbles: true }));
  assert.deepEqual(names(), [...names()].sort((a, b) => a.replace(/^@/, "").localeCompare(b.replace(/^@/, ""), "fa")));
  assert.equal(new URL(w.location.href).searchParams.get("sort"), "az");

  select.value = "za";
  select.dispatchEvent(new w.Event("change", { bubbles: true }));
  assert.deepEqual(names(), [...names()].sort((a, b) => b.replace(/^@/, "").localeCompare(a.replace(/^@/, ""), "fa")));
  assert.equal(new URL(w.location.href).searchParams.get("sort"), "za");

  w.history.replaceState(w.history.state, "", "/temp-mail-directory/?sort=popular");
  w.dispatchEvent(new w.PopStateEvent("popstate"));
  assert.equal(select.value, "popular");
  assert.equal(new URL(w.location.href).searchParams.get("sort"), "popular");
  assert.deepEqual(names().slice(0, 3), ["mail.tm", "temp-mail.org", "guerrillamail.com"]);
  dom.window.close();
});

test("a saved English choice is written to the URL and kept on filter and Back", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/", { stored: "en" });
  const w = dom.window;
  const d = w.document;
  assert.equal(d.documentElement.lang, "en");
  /* the saved choice becomes ?lang=en, so the URL never loses English */
  assert.equal(new URL(w.location.href).searchParams.get("lang"), "en");
  const before = w.location.href;
  d.querySelector('#cats .cat[data-cat="instant"]').click();
  const pushed = new URL(w.location.href);
  assert.equal(pushed.searchParams.get("cat"), "instant");
  assert.equal(pushed.searchParams.get("lang"), "en");
  /* Back to the first entry must stay English, not flip to Persian */
  w.history.replaceState(w.history.state, "", before);
  w.dispatchEvent(new w.PopStateEvent("popstate"));
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(d.documentElement.lang, "en");
  assert.equal(cards(w), N.all);
  dom.window.close();
});

test("a category change pops the active chip and Clear all pops All", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  search(w, "mail");
  d.querySelector('#cats .cat[data-cat="bots"]').click();
  const on = d.querySelector("#cats .cat.on");
  assert.equal(on.dataset.cat, "bots");
  assert.equal(on.classList.contains("pop"), true);
  /* Clear all in the results bar returns to the full list and the All chip */
  d.querySelector('#resbar [data-clear="all"]').click();
  assert.equal(cards(w), N.all);
  assert.equal(d.querySelector("#q").value, "");
  const all = d.querySelector("#cats .cat.on");
  assert.equal(all.dataset.cat, "all");
  assert.equal(all.classList.contains("pop"), true);
  dom.window.close();
});

test("Esc clears an active search from anywhere outside another field", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  search(w, "yop");
  assert.equal(cards(w), 1);
  /* after the search jump, focus is on the card, not in the search box */
  const card = d.querySelector("#grid .card");
  card.focus();
  card.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
  assert.equal(d.querySelector("#q").value, "");
  assert.equal(cards(w), N.all);
  assert.equal(d.activeElement, d.querySelector("#q"));
  /* another field keeps its own Esc: the sort select must not clear the search */
  search(w, "yop");
  const sort = d.querySelector("#sort");
  sort.focus();
  sort.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
  assert.equal(d.querySelector("#q").value, "yop");
  assert.equal(cards(w), 1);
  dom.window.close();
});

test("the root clips wide content with overflow-x: clip so sticky headers keep working", () => {
  const rule = cssFile.match(/(?:^|\n)html,body\{([^}]*)\}/);
  assert.ok(rule, "expected an html,body rule in styles.css");
  /* overflow-x: hidden turns body into a scroll container and breaks position: sticky */
  assert.match(rule[1], /(?:^|;)overflow-x:clip(?:;|$)/);
});

test("blurring the search box with stray spaces cleans it without rebuilding the cards", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const q = d.querySelector("#q");
  q.focus();
  search(w, "yop ");
  const card = d.querySelector("#grid .card");
  assert.ok(card);
  q.blur();
  assert.equal(q.value, "yop");
  /* the same card element stays in the DOM, so a click that starts on it is not lost */
  assert.equal(d.querySelector("#grid .card"), card);
  assert.equal(card.isConnected, true);
  assert.equal(cards(w), 1);
  dom.window.close();
});

test("a random pick rolls the dice buttons and clears the roll", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/", { layout: true });
  const w = dom.window;
  const d = w.document;
  const a = d.querySelector("#random"), b = d.querySelector("#random-2");
  b.click();
  assert.equal(a.classList.contains("rolling"), true);
  assert.equal(b.classList.contains("rolling"), true);
  assert.ok(d.activeElement.classList.contains("card"));
  assert.match(cssFile, /@keyframes diceRoll\{/);
  await waitFor(() => !a.classList.contains("rolling") && !b.classList.contains("rolling"), 1200);
  dom.window.close();
});

test("a search deep in the list brings the new results back under the sticky header", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const rect = (top, height) => ({ x: 0, y: top, top, left: 0, right: 345, bottom: top + height, width: 345, height, toJSON() {} });
  let deep = false;
  const calls = [];
  w.Element.prototype.getBoundingClientRect = function () {
    if (this.id === "hd") return rect(0, 73);
    if (this.id === "resbar") return rect(deep ? -1400 : 360, 28);
    if (this.classList && this.classList.contains("gal-bar")) return rect(deep ? -1500 : 300, 68);
    return rect(0, 100);
  };
  w.scrollTo = (opts) => { calls.push(opts); };
  const tick = () => new Promise((r) => setTimeout(r, 20));
  /* the results bar is on screen: typing must not move the page */
  search(w, "mail");
  await tick();
  assert.equal(calls.length, 0);
  /* scrolled deep in a long list: the new results would render above the screen */
  deep = true;
  search(w, "temp");
  await tick();
  assert.equal(calls.length, 1);
  assert.ok(calls[0].top <= -1400, "expected a scroll up to the results, got " + calls[0].top);
  assert.equal(calls[0].behavior, "smooth");
  /* a language switch keeps the reader's place in the list */
  d.querySelector('.lang-btn[data-lang="en"]').click();
  await tick();
  assert.equal(calls.length, 1);
  /* Back/Forward also leaves the scroll position to the browser */
  w.history.replaceState(w.history.state, "", "/temp-mail-directory/?lang=en&q=inbox");
  w.dispatchEvent(new w.PopStateEvent("popstate"));
  await tick();
  assert.equal(calls.length, 1);
  /* another search from deep down brings the toolbar back into view again */
  deep = true;
  search(w, "mail");
  await tick();
  assert.equal(calls.length, 2);
  dom.window.close();
});

test("the mobile menu overlays the page instead of pushing it down", () => {
  const rule = cssFile.match(/(?:^|\n)\.drawer\{([^}]*)\}/);
  assert.ok(rule, "expected a .drawer rule in styles.css");
  assert.match(rule[1], /(?:^|;)position:absolute(?:;|$)/);
  assert.match(rule[1], /(?:^|;)top:100%(?:;|$)/);
  assert.match(rule[1], /(?:^|;)inset-inline:0(?:;|$)/);
});

test("a tap outside the open mobile menu only closes it and runs nothing underneath", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const drawer = d.querySelector("#drawer");
  const burger = d.querySelector("#burger");
  const hidden = () => drawer.classList.contains("hidden");

  /* the menu opens over the list */
  burger.click();
  assert.equal(hidden(), false);

  /* tapping a card link under the overlay must not open the site: the first tap only closes the menu */
  const link = d.querySelector("#grid .card .card-link");
  let opened = 0;
  link.addEventListener("click", (e) => { opened++; e.preventDefault(); });
  link.click();
  assert.equal(opened, 0);
  await waitFor(hidden, 600);
  assert.equal(d.activeElement, burger);

  /* a Copy button under the overlay is not pressed either */
  burger.click();
  assert.equal(hidden(), false);
  const copy = d.querySelector("#grid .card [data-copy]");
  copy.click();
  await waitFor(hidden, 600);
  assert.equal(copy.classList.contains("copied"), false);

  /* with the menu shut, the same tap reaches the card again */
  link.click();
  assert.equal(opened, 1);

  /* opening the search box closes the menu, so the panel never covers the new results */
  burger.click();
  assert.equal(hidden(), false);
  d.querySelector("#q").focus();
  await waitFor(hidden, 600);
  assert.equal(d.activeElement, d.querySelector("#q"));

  /* a tap inside the panel still works: the category applies and the menu closes */
  burger.click();
  d.querySelector('#drawer-cats [data-cat="bots"]').click();
  await waitFor(hidden, 600);
  assert.equal(cards(w), N.bots);
  dom.window.close();
});

test("arrow keys step between cards and pulse the card that took focus", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const key = (el, k) => el.dispatchEvent(new w.KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
  search(w, "mail");
  const q = d.querySelector("#q");
  q.focus();
  key(q, "Enter");
  const list = [...d.querySelectorAll("#grid .card")];
  assert.ok(list.length > 3);
  assert.equal(d.activeElement, list[0]);

  /* Persian is RTL: ArrowLeft moves forward, ArrowRight moves back; at an edge the focus stays */
  key(list[0], "ArrowRight");
  assert.equal(d.activeElement, list[0]);
  key(list[0], "ArrowLeft");
  assert.equal(d.activeElement, list[1]);
  assert.equal(list[1].classList.contains("stepping"), true);
  key(list[1], "ArrowDown");
  assert.equal(d.activeElement, list[2]);
  key(list[2], "ArrowUp");
  assert.equal(d.activeElement, list[1]);
  /* the pulse clears itself */
  await waitFor(() => !list[1].classList.contains("stepping"), 900);
  assert.match(cssFile, /@keyframes cardStep\{/);

  /* English is LTR: ArrowRight moves forward */
  d.querySelector('.lang-btn[data-lang="en"]').click();
  const en = [...d.querySelectorAll("#grid .card")];
  en[0].focus();
  key(en[0], "ArrowRight");
  assert.equal(d.activeElement, en[1]);

  /* Enter still opens the card that took the focus */
  let opened = 0;
  en[1].querySelector(".card-link").addEventListener("click", (e) => { opened++; e.preventDefault(); });
  key(en[1], "Enter");
  assert.equal(opened, 1);

  /* at the last card, ArrowDown leaves the focus alone, and an inner button keeps its own keys */
  const last = en[en.length - 1];
  last.focus();
  key(last, "ArrowDown");
  assert.equal(d.activeElement, last);
  en[0].querySelector("[data-copy]").focus();
  key(d.activeElement, "ArrowDown");
  assert.notEqual(d.activeElement, en[1]);

  /* a next card below the screen scrolls up by the smallest amount that keeps
     it clear of the sticky toolbar, and a card already in view does not scroll */
  const rect = (top, h) => ({ x: 0, y: top, top, left: 0, right: 200, bottom: top + h, width: 200, height: h, toJSON() {} });
  const calls = [];
  w.scrollTo = (opts) => { calls.push(opts); };
  w.Element.prototype.getBoundingClientRect = function () {
    if (this.id === "hd") return rect(0, 73);
    if (this.classList && this.classList.contains("gal-bar")) return rect(82, 68);
    if (this.classList && this.classList.contains("card") && en.includes(this)) {
      return rect(en.indexOf(this) === 0 ? 300 : 820, 260);
    }
    return rect(0, 100);
  };
  en[0].focus();
  key(en[0], "ArrowRight");
  assert.equal(d.activeElement, en[1]);
  assert.equal(calls.length, 1);
  assert.equal(Math.round(calls[0].top), 820 + 260 - 768 + 16);
  assert.equal(calls[0].behavior, "smooth");
  /* back to the first card, which is already on screen: no scroll */
  key(en[1], "ArrowLeft");
  assert.equal(d.activeElement, en[0]);
  assert.equal(calls.length, 1);
  dom.window.close();
});

test("Home and End jump to the first and last card and hold the page still at the edges", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const key = (el, k) => el.dispatchEvent(new w.KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
  search(w, "mail");
  const q = d.querySelector("#q");
  q.focus();
  key(q, "Enter");
  const list = [...d.querySelectorAll("#grid .card")];
  assert.ok(list.length > 3);
  assert.equal(d.activeElement, list[0]);

  /* End lands on the last card with its step pulse; Home goes back to the first */
  assert.equal(key(list[0], "End"), false);
  assert.equal(d.activeElement, list[list.length - 1]);
  assert.equal(list[list.length - 1].classList.contains("stepping"), true);
  assert.equal(key(list[list.length - 1], "Home"), false);
  assert.equal(d.activeElement, list[0]);

  /* these keys stay with the list at the edges too: the page must not scroll
     to its top or bottom while the focus stays on the first or last card */
  assert.equal(key(list[0], "Home"), false);
  assert.equal(d.activeElement, list[0]);
  assert.equal(key(list[0], "ArrowUp"), false);
  assert.equal(d.activeElement, list[0]);
  list[list.length - 1].focus();
  assert.equal(key(list[list.length - 1], "End"), false);
  assert.equal(key(list[list.length - 1], "ArrowDown"), false);
  assert.equal(d.activeElement, list[list.length - 1]);

  /* keys the list does not handle are left to the browser */
  assert.equal(key(list[0], "a"), true);
  /* the last card is a real jump, so it takes the step pulse after the first one faded */
  await waitFor(() => !list[list.length - 1].classList.contains("stepping"), 900);
  dom.window.close();
});

test("unknown category and sort in a shared link fall back to defaults", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?cat=nope&sort=weird");
  const w = dom.window;
  assert.equal(cards(w), N.all);
  assert.equal(w.document.querySelector("#sort").value, "default");
  assert.equal(new URL(w.location.href).searchParams.get("cat"), null);
  assert.equal(new URL(w.location.href).searchParams.get("sort"), null);
  dom.window.close();
});

test("the header logo closes the open mobile menu and keeps focus on the logo", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const drawer = d.querySelector("#drawer");
  const burger = d.querySelector("#burger");
  const logo = d.querySelector("#hd .hd-in .logo");

  burger.click();
  assert.equal(drawer.classList.contains("hidden"), false);
  assert.equal(drawer.contains(d.activeElement), true);

  /* the header is live while the menu is open, so the logo link can be chosen:
     the menu must close instead of staying on top of the page it jumped to,
     and the focus of the panel must not fall to the body */
  logo.click();
  assert.equal(burger.getAttribute("aria-expanded"), "false");
  assert.equal(d.querySelector("#main").hasAttribute("inert"), false);
  await waitFor(() => drawer.classList.contains("hidden"), 600);
  await waitFor(() => d.activeElement === logo, 200);
  assert.equal(d.activeElement, logo);

  /* opening the menu again still moves focus into the panel */
  burger.click();
  assert.equal(drawer.classList.contains("hidden"), false);
  assert.equal(drawer.contains(d.activeElement), true);
  dom.window.close();
});

test("the results bar copies a link to the current view", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  /* the plain list has nothing to share */
  assert.equal(d.querySelector("#resbar [data-share]"), null);
  const copied = [];
  w.navigator.clipboard.writeText = async (v) => { copied.push(v); };

  search(w, "mail");
  d.querySelector('#cats .cat[data-cat="bots"]').click();
  const share = d.querySelector("#resbar [data-share]");
  assert.ok(share, "expected a copy-link button in the results bar");
  assert.match(share.textContent, /کپی لینک/);
  share.click();
  await waitFor(() => copied.length === 1, 400);
  assert.equal(copied[0], w.location.href);
  assert.equal(new URL(copied[0]).searchParams.get("q"), "mail");
  assert.equal(new URL(copied[0]).searchParams.get("cat"), "bots");

  /* a short check flash, then the copy icon and the label come back */
  await waitFor(() => share.classList.contains("copied"), 300);
  assert.equal(share.querySelector("use").getAttribute("href"), "#i-check");
  await waitFor(() => d.querySelector("#toast-text").textContent.length > 0, 400);
  assert.match(d.querySelector("#toast-text").textContent, /لینک کپی شد/);
  await waitFor(() => !share.classList.contains("copied"), 1600);
  assert.equal(share.querySelector("use").getAttribute("href"), "#i-copy");
  assert.match(share.textContent, /کپی لینک/);

  /* the English view says it in English and copies the English link */
  d.querySelector('.lang-btn[data-lang="en"]').click();
  const enShare = d.querySelector("#resbar [data-share]");
  assert.match(enShare.textContent, /Copy link/);
  enShare.click();
  await waitFor(() => copied.length === 2, 400);
  assert.equal(new URL(copied[1]).searchParams.get("lang"), "en");
  assert.equal(new URL(copied[1]).searchParams.get("q"), "mail");
  dom.window.close();
});

test("the mobile menu items settle in one after another", () => {
  assert.match(cssFile, /@keyframes drawerItemIn\{/);
  assert.match(cssFile, /\.drawer:not\(\.closing\) \.drawer-cats button,\n\.drawer:not\(\.closing\) \.drawer-links a\{animation:drawerItemIn/);
  assert.match(cssFile, /\.drawer:not\(\.closing\) \.drawer-cats button:nth-child\(2\)\{animation-delay:/);
  assert.match(cssFile, /\.drawer:not\(\.closing\) \.drawer-links a:nth-child\(3\)\{animation-delay:/);
  /* the stagger is off when the system asks for reduced motion */
  assert.match(cssFile, /@media \(prefers-reduced-motion:reduce\)\{\.drawer:not\(\.closing\) \.drawer-cats button,\.drawer:not\(\.closing\) \.drawer-links a\{animation:none\}\}/);
});

test("a tap right after the mobile menu starts closing reaches the page", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const drawer = d.querySelector("#drawer");
  const burger = d.querySelector("#burger");
  const hidden = () => drawer.classList.contains("hidden");
  const key = (k) => d.body.dispatchEvent(new w.KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));

  /* the close fade must not keep catching taps: the panel lets clicks through */
  assert.match(cssFile, /\.drawer\.closing\{animation:drawerOut \.16s var\(--ease\) forwards;pointer-events:none\}/);

  /* a tap outside starts the close */
  burger.click();
  const link = d.querySelector("#grid .card .card-link");
  let opened = 0;
  link.addEventListener("click", (e) => { opened++; e.preventDefault(); });
  link.click();
  assert.equal(opened, 0);
  assert.equal(drawer.classList.contains("closing"), true);
  await waitFor(hidden, 600);

  /* tap outside, then a quick second tap on a card while the panel fades out:
     the second tap belongs to the page and is not swallowed */
  burger.click();
  link.click();
  assert.equal(drawer.classList.contains("closing"), true);
  link.click();
  assert.equal(opened, 1);

  /* a category chip works during the fade too, and the menu still hides itself */
  d.querySelector('#cats .cat[data-cat="bots"]').click();
  assert.equal(cards(w), N.bots);
  assert.equal(new URL(w.location.href).searchParams.get("cat"), "bots");
  await waitFor(hidden, 600);
  assert.equal(drawer.classList.contains("closing"), false);
  assert.equal(d.querySelector("#main").hasAttribute("inert"), false);

  /* Esc during the fade is the page's Esc: it clears the search and does not
     pull focus back to the menu button */
  search(w, "yop");
  burger.click();
  burger.click();
  assert.equal(drawer.classList.contains("closing"), true);
  key("Escape");
  assert.equal(d.querySelector("#q").value, "");
  assert.equal(d.activeElement, d.querySelector("#q"));
  assert.equal(new URL(w.location.href).searchParams.get("q"), null);
  await waitFor(hidden, 600);

  /* the menu button tapped while the panel slides out opens it again */
  burger.click();
  assert.equal(drawer.classList.contains("hidden"), false);
  burger.click();
  assert.equal(drawer.classList.contains("closing"), true);
  burger.click();
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(drawer.classList.contains("hidden"), false);
  assert.equal(drawer.classList.contains("closing"), false);
  assert.equal(burger.getAttribute("aria-expanded"), "true");
  assert.equal(drawer.contains(d.activeElement), true);
  /* it stays open: the cancelled close timer does not hide it behind the user */
  await new Promise((r) => setTimeout(r, 300));
  assert.equal(drawer.classList.contains("hidden"), false);
  dom.window.close();
});

test("the category counts follow the search and tick when they change", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const faDigits = (s) => Number(String(s).replace(/[۰-۹]/g, (x) => "۰۱۲۳۴۵۶۷۸۹".indexOf(x)));
  const chipNum = (cat) => faDigits(d.querySelector(`#cats .cat[data-cat="${cat}"] em`).textContent);
  const drawerNum = (cat) => faDigits(d.querySelector(`#drawer-cats button[data-cat="${cat}"] em`).textContent);
  const chipCounts = () => [chipNum("all"), chipNum("instant"), chipNum("long"), chipNum("alias"), chipNum("api"), chipNum("bots")];
  const plain = [N.all, N.instant, N.long, N.alias, N.api, N.bots];

  /* with no search the row shows the data counts */
  assert.deepEqual(chipCounts(), plain);

  /* a search narrows every chip to its matches, in the header row and in the menu */
  search(w, "mail");
  const total = cards(w);
  assert.ok(total > 0 && total < N.all);
  assert.equal(chipNum("all"), total);
  assert.equal(chipNum("instant") + chipNum("long") + chipNum("alias") + chipNum("api") + chipNum("bots"), total);
  assert.ok(chipNum("bots") > 0 && chipNum("bots") < N.bots);
  assert.equal(drawerNum("all"), total);
  assert.equal(drawerNum("bots"), chipNum("bots"));
  /* the hero and footer totals still count the whole list */
  assert.equal(d.querySelector("#ft-all").textContent, fa(N.all));
  /* only the number that changed flips, and the flip is off with reduced motion */
  assert.equal(d.querySelector('#cats .cat[data-cat="all"] em').classList.contains("tick"), true);
  assert.match(cssFile, /\.cat em\.tick,\.drawer-cats button em\.tick\{display:inline-block;animation:countTick \.3s var\(--ease\)\}/);
  assert.match(cssFile, /@keyframes countTick\{/);
  assert.match(cssFile, /@media \(prefers-reduced-motion:reduce\)\{\n  \.cat em\.tick,\.drawer-cats button em\.tick\{animation:none\}/);

  /* the number is the real size of that category under the active search */
  d.querySelector('#cats .cat[data-cat="bots"]').click();
  assert.equal(cards(w), chipNum("bots"));

  /* a search with no match shows zero everywhere, and clearing brings the plain counts back */
  search(w, "zzzz");
  assert.deepEqual(chipCounts(), [0, 0, 0, 0, 0, 0]);
  search(w, "");
  assert.deepEqual(chipCounts(), plain);

  /* the same counts show in English, with Latin digits */
  search(w, "mail");
  const faCounts = chipCounts();
  d.querySelector('.lang-btn[data-lang="en"]').click();
  assert.deepEqual(
    ["all", "instant", "long", "alias", "api", "bots"].map((c) => d.querySelector(`#cats .cat[data-cat="${c}"] em`).textContent),
    faCounts.map(String)
  );
  dom.window.close();
});

test("the toast check mark draws itself in for a success", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const toastEl = d.querySelector("#toast");

  /* a hint keeps the info icon and gets no draw animation */
  search(w, "zzzz");
  const q = d.querySelector("#q");
  q.focus();
  q.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  assert.equal(toastEl.classList.contains("info"), true);
  assert.equal(d.querySelector("#toast-ic use").getAttribute("href"), "#i-info");

  /* copying a card shows the check, without the info class, so it draws in */
  search(w, "");
  d.querySelector("#grid .card [data-copy]").click();
  await waitFor(() => !toastEl.classList.contains("info"), 400);
  await waitFor(() => d.querySelector("#toast-text").textContent.length > 0, 400);
  assert.equal(d.querySelector("#toast-ic use").getAttribute("href"), "#i-check");
  assert.equal(toastEl.classList.contains("show"), true);

  /* the sprite path is measured for the dash draw, and the draw is off with reduced motion */
  assert.match(htmlFile, /<symbol id="i-check" viewBox="0 0 24 24"><path pathLength="1"/);
  assert.match(cssFile, /#toast-ic use\{stroke-dasharray:1;stroke-dashoffset:0\}/);
  assert.match(cssFile, /\.toast\.show:not\(\.info\) #toast-ic use\{animation:toastCheck \.5s var\(--ease\) both\}/);
  assert.match(cssFile, /@keyframes toastCheck\{0%\{stroke-dashoffset:1\}55%\{stroke-dashoffset:0\}100%\{stroke-dashoffset:0\}\}/);
  assert.match(cssFile, /\.toast\.show:not\(\.info\) #toast-ic use\{animation:none\}/);
  dom.window.close();
});

test("the default order shows one section per category, with its count", async () => {
  const dom = await loadApp();
  const d = dom.window.document;
  const heads = [...d.querySelectorAll("#grid .grp-h")];
  assert.deepEqual(heads.map((h) => h.dataset.group), ["instant", "long", "alias", "api", "bots"]);
  assert.deepEqual(heads.map((h) => h.querySelector(".grp-n").textContent), [N.instant, N.long, N.alias, N.api, N.bots].map((n) => `${fa(n)} مورد`));
  /* every card sits under the heading of its own group */
  let group = null;
  for (const el of d.querySelectorAll("#grid > *")) {
    if (el.classList.contains("grp-h")) group = el.dataset.group;
    else assert.ok(el.classList.contains("card") && group);
  }
  /* a sorted list is one flat list without headings */
  const select = d.querySelector("#sort");
  select.value = "az";
  select.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
  assert.equal(d.querySelectorAll("#grid .grp-h").length, 0);
  assert.equal(cards(dom.window), N.all);
  dom.window.close();
});

test("feature filters combine with the category, live in the URL and clear from the results bar", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const feat = (f) => d.querySelector(`#feats [data-feat="${f}"]`);
  assert.deepEqual([...d.querySelectorAll("#feats [data-feat]")].map((b) => b.dataset.feat), ["api", "domain", "life", "reply"]);
  const apiCount = Number(feat("api").querySelector("em").textContent.replace(/[۰-۹]/g, (x) => "۰۱۲۳۴۵۶۷۸۹".indexOf(x)));
  feat("api").click();
  assert.equal(feat("api").getAttribute("aria-pressed"), "true");
  assert.equal(cards(w), apiCount);
  assert.equal(new URL(w.location.href).searchParams.get("f"), "api");
  /* every visible card carries the API tag */
  for (const c of d.querySelectorAll("#grid .card")) assert.ok(c.querySelector('.ftag[data-f="api"]'), c.dataset.name);
  /* AND with a second feature and a category */
  feat("domain").click();
  d.querySelector('#cats .cat[data-cat="alias"]').click();
  const u = new URL(w.location.href);
  assert.equal(u.searchParams.get("f"), "api,domain");
  assert.equal(u.searchParams.get("cat"), "alias");
  assert.ok(cards(w) > 0 && cards(w) < N.alias);
  /* the results bar clears one feature */
  d.querySelector('#resbar [data-clear="f:domain"]').click();
  assert.equal(new URL(w.location.href).searchParams.get("f"), "api");
  /* Clear all drops the features too */
  d.querySelector('#resbar [data-clear="all"]').click();
  assert.equal(cards(w), N.all);
  assert.equal(d.querySelectorAll("#feats .feat.on").length, 0);
  dom.window.close();
});

test("a shared link restores features and drops unknown ones", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?f=reply,nope,api");
  const w = dom.window;
  const d = w.document;
  assert.equal(new URL(w.location.href).searchParams.get("f"), "api,reply");
  assert.deepEqual([...d.querySelectorAll("#feats .feat.on")].map((b) => b.dataset.feat), ["api", "reply"]);
  assert.ok(cards(w) > 0);
  for (const c of d.querySelectorAll("#grid .card")) {
    assert.ok(c.querySelector('.ftag[data-f="api"]') && c.querySelector('.ftag[data-f="reply"]'), c.dataset.name);
  }
  dom.window.close();
});

test("top picks show on the plain list only and link to real entries", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  const picks = [...d.querySelectorAll("#picks .pick")];
  assert.equal(picks.length, 8);
  assert.equal(d.querySelector("#picks").hidden, false);
  const names = new Set([...d.querySelectorAll("#grid .card")].map((c) => c.dataset.name.replace(/^@/, "")));
  for (const p of picks) assert.ok(names.has(p.dataset.pick), p.dataset.pick);
  search(w, "mail");
  assert.equal(d.querySelector("#picks").hidden, true);
  search(w, "");
  assert.equal(d.querySelector("#picks").hidden, false);
  d.querySelector('#cats .cat[data-cat="bots"]').click();
  assert.equal(d.querySelector("#picks").hidden, true);
  dom.window.close();
});

test("the stats bar counts every category and filters the list when tapped", async () => {
  const dom = await loadApp();
  const w = dom.window;
  const d = w.document;
  await new Promise((r) => setTimeout(r, 900)); /* let the count-up finish */
  for (const k of ["all", "instant", "long", "alias", "api", "bots"]) {
    assert.equal(d.querySelector("#chip-" + k).textContent, fa(N[k]), k);
  }
  d.querySelector('.stats-bar [data-cat="api"]').click();
  assert.equal(cards(w), N.api);
  assert.equal(d.querySelector("#cats .cat.on").dataset.cat, "api");
  dom.window.close();
});

test("the empty state names the search, the category and the feature filters", async () => {
  /* a feature filter alone is not "this category": the category is All, and the
     feature that hid the list has to be named in the empty state and in the
     announcement for screen readers */
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en");
  const w = dom.window, d = w.document;
  const feat = (f) => d.querySelector(`#feats [data-feat="${f}"]`);
  const why = () => d.querySelector("#empty-why").textContent;
  const said = () => d.querySelector("#announce").textContent;

  /* search + a feature filter, no category: the category is All, so the text
     must not talk about a category */
  search(w, "yop");
  assert.equal(cards(w), 1);
  feat("api").click();
  assert.equal(cards(w), 0);
  assert.equal(why(), "Nothing matches “yop” with API.");
  assert.equal(said(), "Nothing matches “yop” with API.");
  feat("api").click(); /* off again: the card is back */
  assert.equal(cards(w), 1);
  assert.equal(why(), "");
  search(w, "");
  assert.equal(cards(w), N.all);

  /* a category with a feature filter and no search, then a second feature:
     both features are named, in the same order as the chips */
  feat("api").click();
  assert.equal(cards(w), 55);
  d.querySelector('#cats .cat[data-cat="bots"]').click();
  assert.equal(cards(w), 0);
  assert.equal(why(), "Nothing in Bots has API.");
  assert.equal(said(), "Nothing in Bots has API.");
  feat("reply").click();
  assert.equal(why(), "Nothing in Bots has API, Send & reply.");
  feat("reply").click();
  assert.equal(why(), "Nothing in Bots has API.");

  /* search, category and a feature together, then peeling the filters off one
     by one: the reason follows the state */
  search(w, "yop");
  assert.equal(why(), "Nothing matches “yop” in Bots with API.");
  d.querySelector('#resbar [data-clear="f:api"]').click();
  assert.equal(cards(w), 0);
  assert.equal(why(), "Nothing matches “yop” in this category.");
  d.querySelector('#resbar [data-clear="cat"]').click();
  assert.equal(cards(w), 1);
  assert.equal(why(), "");
  dom.window.close();

  /* the same in Persian, from a live search and a feature tap */
  const domFa = await loadApp("https://matrixteam.cv/temp-mail-directory/");
  const wf = domFa.window, df = wf.document;
  const featFa = (f) => df.querySelector(`#feats [data-feat="${f}"]`);
  const whyFa = () => df.querySelector("#empty-why").textContent;
  search(wf, "yop");
  featFa("api").click();
  assert.equal(cards(wf), 0);
  assert.equal(whyFa(), "چیزی برای «yop» با امکانات API پیدا نشد.");
  assert.equal(df.querySelector("#announce").textContent, "چیزی برای «yop» با امکانات API پیدا نشد.");
  featFa("api").click();
  assert.equal(cards(wf), 1);
  assert.equal(whyFa(), "");
  search(wf, "");
  featFa("api").click();
  df.querySelector('#cats .cat[data-cat="bots"]').click();
  assert.equal(whyFa(), "در «ربات‌ها» با امکانات API موردی پیدا نشد.");
  df.querySelector('#resbar [data-clear="all"]').click();
  assert.equal(cards(wf), N.all);
  domFa.window.close();
});

test("the hero stats bar shows which category is the active filter", async () => {
  const base = "https://matrixteam.cv/temp-mail-directory/";
  const dom = await loadApp(base + "?lang=en");
  const w = dom.window, d = w.document;
  const stat = (k) => d.querySelector(`.stats-bar [data-cat="${k}"]`);
  const pressed = () => [...d.querySelectorAll(".stats-bar .stat")].map((b) => b.dataset.cat + ":" + b.getAttribute("aria-pressed") + (b.classList.contains("on") ? "*" : ""));

  /* the HTML already carries the pressed state, before the script runs */
  assert.match(htmlFile, /class="stat stat-all" type="button" data-cat="all" aria-pressed="true"/);
  assert.equal((htmlFile.match(/class="stat" type="button" data-cat="[a-z]+" aria-pressed="false"/g) || []).length, 5);
  /* at start only All is pressed */
  assert.deepEqual(pressed(), ["all:true*", "instant:false", "long:false", "alias:false", "api:false", "bots:false"]);

  /* tapping a stat button presses it and releases All */
  stat("api").click();
  assert.equal(cards(w), N.api);
  assert.deepEqual(pressed(), ["all:false", "instant:false", "long:false", "alias:false", "api:true*", "bots:false"]);

  /* a chip click, a feat tap and Clear all keep the bar in step, with one stat on */
  d.querySelector('#cats .cat[data-cat="bots"]').click();
  assert.equal(stat("bots").getAttribute("aria-pressed"), "true");
  assert.equal(stat("api").classList.contains("on"), false);
  d.querySelector('#feats [data-feat="api"]').click();
  d.querySelector('#resbar [data-clear="all"]').click();
  assert.equal(stat("all").getAttribute("aria-pressed"), "true");
  assert.equal(d.querySelectorAll(".stats-bar .stat.on").length, 1);
  dom.window.close();

  /* a shared category link presses that stat; "sites" has no stat of its own */
  const dom2 = await loadApp(base + "?cat=alias");
  assert.equal(dom2.window.document.querySelector('.stats-bar [data-cat="alias"]').getAttribute("aria-pressed"), "true");
  dom2.window.close();
  const dom3 = await loadApp(base + "?cat=sites");
  assert.equal(dom3.window.document.querySelectorAll(".stats-bar .stat.on").length, 0);
  assert.equal([...dom3.window.document.querySelectorAll(".stats-bar .stat")].every((b) => b.getAttribute("aria-pressed") === "false"), true);
  dom3.window.close();

  /* the accent bar sweeps in when the filter changes, and is off with reduced motion */
  assert.match(cssFile, /\.stats-bar \.stat\.on::after\{animation:statSweep \.36s var\(--ease\) both\}/);
  assert.match(cssFile, /@keyframes statSweep\{from\{transform:scaleX\(0\)\}to\{transform:scaleX\(1\)\}\}/);
  assert.match(cssFile, /@media \(prefers-reduced-motion:reduce\)\{\n  \.stats-bar \.stat\.on::after\{animation:none;transform:scaleX\(1\)\}\n\}/);
});

test("the feature row keeps the active and toggled chip in view on phones", async () => {
  const base = "https://matrixteam.cv/temp-mail-directory/";
  const dom = await loadApp(base + "?lang=en");
  const w = dom.window, d = w.document;
  const box = d.querySelector("#feats");

  /* jsdom has no layout: fake the 390px row (327px wide, 490px of chips) and
     the four chip positions, so the rect math and the scroll are real. The
     geometry lives on the prototype, so rebuilt chips get it too */
  const rect = (left, right) => ({ left, right, width: right - left, top: 0, bottom: 0, height: 0, x: left, y: 0, toJSON() {} });
  const pos = { api: [81, 163], domain: [169, 292], life: [298, 408], reply: [414, 531] };
  /* chip rects move with the scroll, like a real scroller */
  w.Element.prototype.getBoundingClientRect = function () {
    const shifted = (l, r) => rect(l - box.scrollLeft, r - box.scrollLeft);
    if (this.id === "feats") return rect(24, 351);
    if (this.dataset && this.dataset.feat && this.closest && this.closest("#feats")) { const [l, r] = pos[this.dataset.feat]; return shifted(l, r); }
    if (this.classList && this.classList.contains("feats-l")) return shifted(24, 60);
    return rect(0, 0);
  };
  Object.defineProperty(box, "clientWidth", { configurable: true, value: 327 });
  Object.defineProperty(box, "scrollWidth", { configurable: true, value: 490 });
  const calls = [];
  box.scrollBy = (opts) => { calls.push({ left: opts.left, behavior: opts.behavior }); box.scrollLeft = Math.max(0, box.scrollLeft + opts.left); };
  /* the mask cue refreshes on scroll: with the row at its start the fade shows */
  box.dispatchEvent(new w.Event("scroll"));
  assert.equal(box.classList.contains("at-end"), false);

  /* a shared link can carry a feature filter: the reply chip sits past the
     right edge at 390px, so the row scrolls it into view instead of hiding the
     active filter off screen */
  w.history.replaceState(w.history.state, "", "/temp-mail-directory/?lang=en&f=reply");
  w.dispatchEvent(new w.PopStateEvent("popstate"));
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(cards(w), 16);
  assert.equal(d.querySelector("#feats .feat.on").dataset.feat, "reply");
  assert.deepEqual(calls.at(-1), { left: 188, behavior: "smooth" });
  assert.equal(box.scrollLeft, 188);
  /* at the end of the row the fade cue goes away; scrolled back it returns */
  assert.equal(box.classList.contains("at-end"), true);
  box.scrollLeft = 0;
  box.dispatchEvent(new w.Event("scroll"));
  assert.equal(box.classList.contains("at-end"), false);

  /* clearing that chip from the results bar returns focus to the toolbar chip
     and brings the chip into view with it, not to an invisible control */
  const before = calls.length;
  d.querySelector('#resbar [data-clear="f:reply"]').click();
  const replyChip = d.querySelector('#feats [data-feat="reply"]');
  assert.equal(d.activeElement, replyChip);
  assert.equal(d.activeElement.dataset.feat, "reply");
  assert.ok(calls.length > before);
  assert.deepEqual(calls.at(-1), { left: 188, behavior: "smooth" });
  assert.equal(box.scrollLeft, 188);
  /* the focused chip is inside the visible row now */
  const rr = replyChip.getBoundingClientRect();
  assert.ok(rr.left >= 24 && rr.right <= 351);
  replyChip.blur(); /* in a browser the clicked button had the focus, not the chip */

  /* Clear all scrolls the feature row back to its first chip, like the chip row */
  d.querySelector('#cats .cat[data-cat="bots"]').click();
  box.scrollLeft = 150;
  d.querySelector('#resbar [data-clear="all"]').click();
  assert.deepEqual(calls.at(-1), { left: -158, behavior: "smooth" });
  assert.equal(box.scrollLeft, 0);

  /* the fade cue on the row is in the stylesheet, and off at the end */
  assert.match(cssFile, /\.feats\{-webkit-mask-image:linear-gradient\(var\(--fade-dir\),#000 calc\(100% - 44px\),transparent\);mask-image:linear-gradient\(var\(--fade-dir\),#000 calc\(100% - 44px\),transparent\)\}/);
  assert.match(cssFile, /\.feats\.at-end\{-webkit-mask-image:none;mask-image:none\}/);
  dom.window.close();
});

test("the mobile menu filters by feature in step with the toolbar", async () => {
  const base = "https://matrixteam.cv/temp-mail-directory/";
  const dom = await loadApp(base + "?lang=en");
  const w = dom.window, d = w.document;
  const burger = d.querySelector("#burger");
  const drawer = d.querySelector("#drawer");
  const btnF = (f) => d.querySelector(`#drawer-feats [data-feat="${f}"]`);
  const chipF = (f) => d.querySelector(`#feats [data-feat="${f}"]`);
  const hidden = () => drawer.classList.contains("hidden");

  /* the menu shows the same four toggles as the toolbar, with the live counts */
  assert.match(d.querySelector("#drawer-feats").getAttribute("role"), /group/);
  assert.match(d.querySelector("#drawer-feats").getAttribute("aria-label"), /feature/i);
  assert.deepEqual([...d.querySelectorAll("#drawer-feats [data-feat]")].map((b) => b.dataset.feat), ["api", "domain", "life", "reply"]);
  for (const f of ["api", "domain", "life", "reply"]) {
    assert.equal(btnF(f).querySelector("em").textContent, chipF(f).querySelector("em").textContent, f);
    assert.equal(btnF(f).getAttribute("aria-pressed"), "false", f);
  }

  /* picking a feature in the menu filters the list, closes the menu, scrolls
     to the list and leaves focus on the matching toolbar chip */
  burger.click();
  assert.equal(hidden(), false);
  btnF("api").click();
  assert.equal(cards(w), 55);
  assert.equal(new URL(w.location.href).searchParams.get("f"), "api");
  assert.equal(chipF("api").classList.contains("on"), true);
  assert.equal(chipF("api").getAttribute("aria-pressed"), "true");
  assert.ok(chipF("api").querySelector('use[href="#i-check"]'));
  assert.equal(btnF("api").classList.contains("on"), true);
  assert.equal(btnF("api").getAttribute("aria-pressed"), "true");
  assert.ok(d.querySelector('#resbar [data-clear="f:api"]'));
  assert.equal(d.activeElement, chipF("api"));
  await waitFor(hidden, 600);
  assert.equal(d.querySelector("#main").hasAttribute("inert"), false);

  /* the same toggle turns it off again from the menu */
  burger.click();
  btnF("api").click();
  assert.equal(cards(w), N.all);
  assert.equal(new URL(w.location.href).searchParams.get("f"), null);
  assert.equal(chipF("api").getAttribute("aria-pressed"), "false");
  assert.equal(btnF("api").getAttribute("aria-pressed"), "false");
  await waitFor(hidden, 600);

  /* the menu counts follow the search, like the toolbar chips */
  search(w, "yop");
  assert.equal(btnF("api").querySelector("em").textContent, "0");
  assert.equal(btnF("life").querySelector("em").textContent, "1");
  assert.equal(chipF("life").querySelector("em").textContent, "1");
  search(w, "");

  /* and the labels switch language with the rest of the page */
  d.querySelector('.lang-btn[data-lang="fa"]').click();
  assert.deepEqual([...d.querySelectorAll("#drawer-feats [data-feat]")].map((b) => b.childNodes[0].textContent), ["API", "دامنه‌ی شخصی", "ماندگار", "ارسال و پاسخ"]);
  assert.equal(d.querySelector("#drawer-feats").getAttribute("aria-label"), "فیلتر امکانات");
  dom.window.close();
});

test("a feature chip that turns on pops, draws its check and ticks with the search", async () => {
  const base = "https://matrixteam.cv/temp-mail-directory/";
  const dom = await loadApp(base + "?lang=en");
  const w = dom.window, d = w.document;
  const chip = () => d.querySelector('#feats [data-feat="api"]');

  /* turning a feature on: the chip pops, its check mark draws in, and the pop
     clears itself so the chip can pop again next time */
  chip().click();
  assert.equal(chip().classList.contains("pop"), true);
  assert.ok(chip().querySelector('use[href="#i-check"]'));
  await waitFor(() => !chip().classList.contains("pop"), 700);
  /* turning it off is not a pop: the check is gone and the chip stays still */
  chip().click();
  assert.equal(chip().classList.contains("pop"), false);
  assert.equal(chip().querySelector("use"), null);

  /* a search that changes a feature count ticks it, in the toolbar and in the
     mobile menu (before, only the category chips had the tick) */
  search(w, "yop");
  assert.equal(d.querySelector('#feats [data-feat="api"] em').classList.contains("tick"), true);
  assert.equal(d.querySelector('#drawer-feats [data-feat="api"] em').classList.contains("tick"), true);
  search(w, "");

  /* the rules behind the motion, and the reduced-motion switch */
  assert.match(cssFile, /\.feat em\.tick\{display:inline-block;animation:countTick \.3s var\(--ease\)\}/);
  assert.match(cssFile, /\.feat\.pop\{animation:featPop \.32s var\(--ease\)\}/);
  assert.match(cssFile, /@keyframes featPop\{0%\{transform:scale\(\.92\)\}55%\{transform:scale\(1\.06\)\}100%\{transform:none\}\}/);
  assert.match(cssFile, /\.feat svg use\{stroke-dasharray:1;stroke-dashoffset:0\}/);
  assert.match(cssFile, /\.feat\.pop svg use\{animation:featCheck \.34s var\(--ease\) both\}/);
  assert.match(cssFile, /@keyframes featCheck\{0%\{stroke-dashoffset:1\}60%\{stroke-dashoffset:0\}100%\{stroke-dashoffset:0\}\}/);
  assert.match(cssFile, /@media \(prefers-reduced-motion:reduce\)\{\n  \.feat em\.tick\{animation:none\}\n  \.feat\.pop\{animation:none\}\n  \.feat\.pop svg use\{animation:none\}\n\}/);

  /* the All stat no longer keeps a green fill when another category is pressed */
  assert.equal(/\.stats-bar \.stat-all\{background/.test(cssFile), false);
  assert.match(cssFile, /\.stats-bar \.stat\.on\{background:rgba\(34,197,94,\.26\)/);
  dom.window.close();
});

test("a search for the label or the feature tag printed on a card finds its items", async () => {
  const base = "https://matrixteam.cv/temp-mail-directory/";
  const dom = await loadApp(base + "?lang=en");
  const w = dom.window, d = w.document;

  /* the text printed on the cards, typed as it is shown: the category label
     and the feature tags, slash and ampersand included; before this, a search
     for "صندوق فوری", "Alias / forwarding" or "API & testing" found nothing or
     the wrong cards */
  const typed = [
    ["صندوق فوری", N.instant], ["آدرس ماندگار", N.long], ["مستعار / فوروارد", N.alias],
    ["API و تست", N.api], ["ربات تلگرام", N.bots],
    ["Instant inbox", N.instant], ["Long-lived address", N.long], ["Alias / forwarding", N.alias],
    ["API & testing", N.api], ["Telegram bot", N.bots],
    ["دامنه‌ی شخصی", 27], ["ارسال و پاسخ", 16], ["Custom domain", 27], ["Send & reply", 16]
  ];
  for (const [text, want] of typed) {
    search(w, text);
    assert.equal(cards(w), want, text);
  }

  /* only the cards that really show that label come back */
  search(w, "Instant inbox");
  for (const c of d.querySelectorAll("#grid .card")) assert.match(c.querySelector(".card-cat").textContent, /Instant inbox/);
  search(w, "Alias / forwarding");
  for (const c of d.querySelectorAll("#grid .card")) assert.match(c.querySelector(".card-cat").textContent, /Alias \/ forwarding/);

  /* a label word and a name word still combine with AND */
  search(w, "صندوق yop");
  assert.equal(cards(w), 0);
  assert.match(d.querySelector("#empty-why").textContent, /صندوق yop/);

  /* a label adds no common word to every card: "mail" keeps its old reach */
  search(w, "mail");
  const mail = cards(w);
  assert.ok(mail > 0 && mail < N.all);
  search(w, "");
  assert.equal(cards(w), N.all);

  /* the labels are found from either interface language */
  d.querySelector('.lang-btn[data-lang="fa"]').click();
  search(w, "Telegram bot");
  assert.equal(cards(w), N.bots);
  assert.equal(new URL(w.location.href).searchParams.get("q"), "Telegram bot");
  search(w, "صندوق فوری");
  assert.equal(cards(w), N.instant);
  for (const c of d.querySelectorAll("#grid .card")) assert.match(c.querySelector(".card-cat").textContent, /صندوق فوری/);
  dom.window.close();
});

test("a search marks the label and the feature tag it matched on the card", async () => {
  const base = "https://matrixteam.cv/temp-mail-directory/";
  const dom = await loadApp(base + "?lang=en");
  const w = dom.window, d = w.document;
  const marks = (sel) => [...d.querySelectorAll(`#grid .card ${sel} mark`)].map((m) => m.textContent);

  /* a label match: the word is marked in the card label, the name stays plain
     (no site name holds "instant", while "inbox" is also in some names) */
  search(w, "Instant");
  assert.equal(cards(w), N.instant);
  assert.equal(d.querySelector("#grid .card .card-name mark"), null);
  assert.deepEqual(marks(".card-cat").slice(0, 2), ["Instant", "Instant"]);
  /* every card that is back shows the label, so each one marks it */
  assert.equal(d.querySelectorAll("#grid .card .card-cat mark").length, N.instant);

  /* a feature tag match: the whole tag is marked, in both languages */
  search(w, "Send & reply");
  for (const c of d.querySelectorAll("#grid .card")) assert.ok(c.querySelector('.ftag[data-f="reply"] mark'), c.dataset.name);
  assert.equal(d.querySelectorAll("#grid .card .ftag mark").length, cards(w));
  d.querySelector('.lang-btn[data-lang="fa"]').click();
  search(w, "دامنه‌ی شخصی");
  assert.equal(cards(w), 27);
  for (const c of d.querySelectorAll("#grid .card")) {
    assert.equal(c.querySelector('.ftag[data-f="domain"] mark').textContent, "دامنه‌ی شخصی", c.dataset.name);
  }

  /* a name match marks the name only: labels and tags stay plain */
  search(w, "yop");
  assert.equal(cards(w), 1);
  assert.deepEqual(marks(".card-name"), ["yop"]);
  assert.equal(d.querySelectorAll("#grid .card .card-cat mark, #grid .card .ftag mark").length, 0);

  /* clearing the search clears every mark */
  search(w, "");
  assert.equal(d.querySelectorAll("#grid .card mark").length, 0);
  dom.window.close();
});

test("the search highlight wipes in on a filter change and stays still while typing", async () => {
  const base = "https://matrixteam.cv/temp-mail-directory/";
  const dom = await loadApp(base + "?lang=en");
  const w = dom.window, d = w.document;

  /* typing rebuilds the list on every key: the grid carries the typing class,
     so the highlight does not replay on each letter */
  search(w, "Instant");
  assert.equal(d.querySelector("#grid").classList.contains("typing"), true);
  assert.equal(d.querySelector("#grid .card .card-cat mark").tagName, "MARK");
  /* a filter change redraws the list without the typing class: the wipe plays,
     and the label of the cards that stay is still marked */
  d.querySelector('#feats [data-feat="api"]').click();
  assert.equal(d.querySelector("#grid").classList.contains("typing"), false);
  assert.ok(d.querySelector("#grid .card .card-cat mark"), "the label is marked");
  assert.ok(d.querySelector("#grid .card .ftag[data-f=\"api\"]"), "the API tag is still shown");

  /* the rules behind the motion, and the reduced-motion switch */
  assert.match(cssFile, /\.card-cat mark,\.ftag mark\{background:rgba\(34,197,94,\.28\);color:inherit;border-radius:4px;padding:0 1px;box-shadow:0 0 0 1px rgba\(34,197,94,\.35\) inset\}/);
  assert.match(cssFile, /#grid \.card mark\{background:linear-gradient\(rgba\(34,197,94,\.32\),rgba\(34,197,94,\.32\)\) no-repeat 0 0\/100% 100%\}/);
  assert.match(cssFile, /#grid:not\(\.typing\) \.card mark\{animation:markWipe \.42s var\(--ease\) \.06s both\}/);
  assert.match(cssFile, /@keyframes markWipe\{from\{background-size:0% 100%\}to\{background-size:100% 100%\}\}/);
  assert.match(cssFile, /@media \(prefers-reduced-motion:reduce\)\{\n  #grid \.card mark\{animation:none\}\n\}/);
  dom.window.close();
});

test("a search for the New badge finds the newest entries and marks the badge", async () => {
  const base = "https://matrixteam.cv/temp-mail-directory/";
  const dom = await loadApp(base + "?lang=en");
  const w = dom.window, d = w.document;
  const block = appFile.match(/const NEW = \[([\s\S]*?)\]/)[1];
  const fresh = [...block.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const shown = (n) => (n.startsWith("@") ? n.slice(1) : n);

  /* "New" is printed on the newest cards, so typing it finds exactly those
     cards (before this the search found nothing and offered to suggest the
     service on GitHub, although the badge was already on the screen) */
  search(w, "New");
  assert.equal(cards(w), fresh.length);
  assert.deepEqual([...d.querySelectorAll("#grid .card")].map((c) => shown(c.dataset.name)).sort(), [...fresh].sort());
  /* the badge is marked on every card that is back, and nothing else is */
  const marks = [...d.querySelectorAll("#grid .card .card-tags .new mark")];
  assert.equal(marks.length, fresh.length);
  assert.ok(marks.every((m) => m.textContent === "New"));
  assert.equal(d.querySelectorAll("#grid .card mark").length, fresh.length);

  /* the Persian word works from either interface language */
  search(w, "جدید");
  assert.equal(cards(w), fresh.length);
  d.querySelector('.lang-btn[data-lang="fa"]').click();
  search(w, "جدید");
  assert.equal(cards(w), fresh.length);
  assert.equal(d.querySelector("#grid .card .card-tags .new mark").textContent, "جدید");

  /* it combines with AND, and a card without the badge never comes back */
  search(w, "جدید nospam");
  assert.equal(cards(w), 1);
  assert.match(d.querySelector("#grid .card").dataset.name, /nospam\.today/);
  search(w, "New yop");
  assert.equal(cards(w), 0);
  assert.match(d.querySelector("#empty-why").textContent, /New yop/);
  search(w, "");
  assert.equal(cards(w), N.all);
  assert.equal(d.querySelectorAll("#grid .card .card-tags .new").length, fresh.length);
  dom.window.close();
});

test("a search typed while the list is below the fold brings the results up under the header", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en");
  const w = dom.window, d = w.document;
  const rect = (top, height) => ({ x: 0, y: top, top, left: 0, right: 390, bottom: top + height, width: 390, height, toJSON() {} });
  /* the hero fills the first screen, so the list sits below the fold */
  let listTop = 1500;
  const calls = [];
  const bar = d.querySelector(".gal-bar");
  Object.defineProperty(bar, "offsetHeight", { configurable: true, value: 68 });
  w.Element.prototype.getBoundingClientRect = function () {
    if (this.id === "hd") return rect(0, 60);
    if (this.id === "resbar") return rect(listTop, 28);
    return rect(0, 100);
  };
  w.scrollTo = (opts) => { calls.push(opts); listTop -= opts.top; };
  const tick = () => new Promise((r) => setTimeout(r, 20));

  /* typing a search at the top of the page brings the results bar (and the
     toolbar above it) under the sticky header instead of leaving them off screen */
  search(w, "mail");
  await tick();
  assert.equal(calls.length, 1);
  assert.equal(calls[0].top, 1500 - 68);
  assert.equal(calls[0].behavior, "smooth");
  assert.equal(listTop, 68);
  /* the results are on screen now: the next letter must not move the page */
  search(w, "mail t");
  await tick();
  assert.equal(calls.length, 1);

  /* with no search the list stays where it is: clearing the box at the top of
     the page does not jump down to the list */
  listTop = 1500;
  d.querySelector("#q-clear").click();
  await tick();
  assert.equal(calls.length, 1);
  assert.equal(listTop, 1500);
  /* a filter change with no search stays put too */
  search(w, "");
  d.querySelector('#feats [data-feat="api"]').click();
  await tick();
  assert.equal(calls.length, 1);
  dom.window.close();
});

test("the New badges shine in one after another when the list is sorted newest first", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en");
  const w = dom.window, d = w.document;
  const grid = d.querySelector("#grid"), sel = d.querySelector("#sort");

  /* the plain list keeps the badges still: the class only lands on the newest sort */
  assert.equal(grid.classList.contains("newest"), false);
  sel.value = "new";
  sel.dispatchEvent(new w.Event("change", { bubbles: true }));
  assert.equal(grid.classList.contains("newest"), true);
  /* each card carries its place in the stagger as a custom property */
  const all = d.querySelectorAll("#grid .card");
  assert.match(all[0].getAttribute("style"), /--i:0\b/);
  assert.match(all[3].getAttribute("style"), /--i:3\b/);
  /* typing rebuilds the list with the typing class, so the shine does not replay */
  search(w, "mail");
  assert.equal(grid.classList.contains("typing"), true);
  assert.equal(grid.classList.contains("newest"), true);
  /* any other sort takes the class away again */
  sel.value = "az";
  sel.dispatchEvent(new w.Event("change", { bubbles: true }));
  assert.equal(grid.classList.contains("newest"), false);

  /* the rules behind the motion, the RTL sweep direction and the off switch */
  assert.match(cssFile, /\.card-tags \.new mark\{border-radius:4px;padding:0 1px;box-shadow:0 0 0 1px rgba\(168,255,202,\.5\) inset\}/);
  assert.match(cssFile, /\.card-tags \.new\{position:relative;overflow:hidden\}/);
  assert.match(cssFile, /\.card-tags \.new::after\{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;background:linear-gradient\(105deg,transparent 35%,rgba\(200,255,220,\.6\) 50%,transparent 65%\);transform:translateX\(calc\(-130% \* var\(--sheen,1\)\)\)\}/);
  assert.match(cssFile, /#grid\.newest:not\(\.typing\) \.card \.card-tags \.new::after\{opacity:1;animation:newSheen \.62s var\(--ease\) both;animation-delay:calc\(var\(--i,0\) \* 32ms\)\}/);
  assert.match(cssFile, /@keyframes newSheen\{from\{transform:translateX\(calc\(-130% \* var\(--sheen,1\)\)\)\}to\{transform:translateX\(calc\(130% \* var\(--sheen,1\)\)\)\}\}/);
  assert.match(cssFile, /\[dir="rtl"\]\{--sheen:-1\}/);
  assert.match(cssFile, /@media \(prefers-reduced-motion:reduce\)\{\n  #grid \.card \.card-tags \.new::after\{display:none\}\n\}/);
  dom.window.close();
});

test("a shared link with a search opens on the results instead of the hero", async () => {
  const rect = (top, height) => ({ x: 0, y: top, top, left: 0, right: 390, bottom: top + height, width: 390, height, toJSON() {} });
  /* the hero fills the first screen, so the list sits below the fold */
  const calls = [];
  const hook = (w) => {
    w.scrollTo = (opts) => { calls.push(opts); };
    Object.defineProperty(w.HTMLElement.prototype, "offsetHeight", {
      configurable: true,
      get() { return this.classList && this.classList.contains("gal-bar") ? 68 : 0; }
    });
    w.Element.prototype.getBoundingClientRect = function () {
      if (this.id === "hd") return rect(0, 60);
      if (this.id === "resbar") return rect(1440, 28);
      return rect(0, 100);
    };
  };
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en&q=mail", { before: hook });
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(dom.window.document.querySelectorAll("#grid .card").length, 138);
  assert.equal(calls.length, 1, "expected the page to open on the results");
  assert.equal(calls[0].top, 1440 - 68);
  assert.equal(calls[0].behavior, "smooth");
  dom.window.close();

  /* a link with only a filter keeps the top of the page, as before */
  const plain = [];
  const dom2 = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en&cat=bots", {
    before: (w) => { hook(w); w.scrollTo = (opts) => { plain.push(opts); }; }
  });
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(dom2.window.document.querySelectorAll("#grid .card").length, 18);
  assert.equal(plain.length, 0);
  dom2.window.close();
});

test("the result count pops when the number of matches changes", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en");
  const w = dom.window, d = w.document;
  const count = () => d.querySelector("#resbar b");
  /* the first paint sets the number without a pop */
  assert.equal(count().classList.contains("pop"), false);
  search(w, "mail");
  assert.equal(count().classList.contains("pop"), true);
  assert.equal(count().textContent, "138");
  /* switching the language keeps the same number, so it stays still */
  d.querySelector('.lang-btn[data-lang="fa"]').click();
  assert.equal(count().classList.contains("pop"), false);
  assert.equal(count().textContent, fa(138));
  /* a category change changes the number, so it pops once more */
  d.querySelector('#cats .cat[data-cat="long"]').click();
  assert.equal(count().classList.contains("pop"), true);
  assert.equal(count().textContent, fa(d.querySelectorAll("#grid .card").length));
  assert.notEqual(count().textContent, fa(138));
  /* the rule, its keyframes and the off switch */
  assert.match(cssFile, /#resbar b\{display:inline-block\}/);
  assert.match(cssFile, /#resbar b\.pop\{animation:resPop \.3s var\(--ease\)\}/);
  assert.match(cssFile, /@keyframes resPop\{0%\{transform:scale\(\.8\)\}55%\{transform:scale\(1\.16\)\}100%\{transform:scale\(1\)\}\}/);
  assert.match(cssFile, /@media \(prefers-reduced-motion:reduce\)\{\n  #resbar b\.pop\{animation:none\}\n\}/);
  dom.window.close();
});

test("the data has no duplicates and every site has a known group", () => {
  const block = (name) => appFile.match(new RegExp(`const ${name} = (?:new Set\\()?\\[([\\s\\S]*?)\\]`))[1];
  const list = (name) => [...block(name).matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const sites = list("SITES");
  assert.equal(sites.length, N.sites);
  assert.equal(new Set(sites).size, sites.length);
  assert.equal(new Set(sites.map((x) => x.split("/")[0].replace(/^www\./, ""))).size, sites.length, "one entry per host");
  const meta = Object.fromEntries([...appFile.match(/const META = \{([\s\S]*?)\n  \};/)[1].matchAll(/"([^"]+)": "([a-z]+)\|([a-z,]*)"/g)].map((m) => [m[1], m[2]]));
  for (const x of sites) assert.ok(["instant", "long", "alias", "api"].includes(meta[x]), x);
  const alias = list("ALIAS");
  assert.deepEqual(new Set(alias), new Set(sites.filter((x) => meta[x] === "alias")));
  assert.equal(list("BOTS").length, N.bots);
  /* the static fallbacks in the HTML and the manifest match the data */
  assert.match(htmlFile, new RegExp(`${N.sites} temporary email sites and ${N.bots} Telegram bots`));
  assert.match(readFileSync(resolve(root, "manifest.webmanifest"), "utf8"), new RegExp(`${N.sites} temp-mail sites`));
  /* every static counter in the hero matches the data, so the first paint
     (before app.js runs) never shows a stale total */
  const chips = Object.fromEntries([...htmlFile.matchAll(/id="chip-([a-z]+)">([^<]+)</g)].map((m) => [m[1], m[2]]));
  for (const k of ["all", "instant", "long", "alias", "api", "bots"]) assert.equal(chips[k], fa(N[k]), `static #chip-${k}`);
  assert.equal(N.all, N.instant + N.long + N.alias + N.api + N.bots,
    "the total must be the sum of the sections and the bots");
});

test("the latest additions carry a New badge and lead the Newest first sort", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en");
  const w = dom.window, d = w.document;
  const block = appFile.match(/const NEW = \[([\s\S]*?)\]/)[1];
  const fresh = [...block.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(fresh.length >= 10 && fresh.length <= 20, `expected 10-20 new entries, got ${fresh.length}`);
  /* every new name is a real entry, and only those cards show the badge */
  const shown = (n) => (n.startsWith("@") ? n.slice(1) : n);
  const badged = [...d.querySelectorAll("#grid .card")].filter((c) => c.querySelector(".card-tags .new")).map((c) => shown(c.dataset.name));
  assert.deepEqual(new Set(badged), new Set(fresh));
  assert.equal(d.querySelector("#grid .card .card-tags .new").textContent, "New");
  /* the sort puts them first, in the listed order, as one flat list */
  const select = d.querySelector("#sort");
  assert.ok([...select.options].some((o) => o.value === "new"));
  select.value = "new";
  select.dispatchEvent(new w.Event("change", { bubbles: true }));
  const names = [...d.querySelectorAll("#grid .card")].map((c) => shown(c.dataset.name));
  assert.deepEqual(names.slice(0, fresh.length), fresh);
  assert.equal(names.length, N.all);
  assert.equal(d.querySelectorAll("#grid .grp-h").length, 0);
  assert.equal(new URL(w.location.href).searchParams.get("sort"), "new");
  assert.match(select.options[select.selectedIndex].textContent, /Newest first/);
  /* a shared ?sort=new link restores it, and the badge speaks Persian too */
  dom.window.close();
  const dom2 = await loadApp("https://matrixteam.cv/temp-mail-directory/?sort=new");
  assert.equal(dom2.window.document.querySelector("#sort").value, "new");
  assert.equal(shown(dom2.window.document.querySelector("#grid .card").dataset.name), fresh[0]);
  assert.equal(dom2.window.document.querySelector("#grid .card .card-tags .new").textContent, "جدید");
  dom2.window.close();
  /* a soft tint, no border */
  const rule = cssFile.match(/\.card-tags \.new\{([^}]*)\}/);
  assert.ok(rule, "expected a .card-tags .new rule");
  assert.equal(/border:/.test(rule[1]), false);
});

test("an empty search offers a prefilled GitHub suggestion link", async () => {
  const dom = await loadApp("https://matrixteam.cv/temp-mail-directory/?lang=en");
  const w = dom.window, d = w.document;
  const link = d.querySelector("#empty-suggest");
  assert.ok(link, "expected a suggest link in the empty state");
  assert.equal(link.getAttribute("target"), "_blank");
  assert.match(link.getAttribute("rel"), /noopener/);
  search(w, "zzzzmail");
  assert.equal(cards(w), 0);
  assert.equal(d.querySelector("#empty").classList.contains("hidden"), false);
  const u = new URL(link.href);
  assert.equal(u.origin + u.pathname, "https://github.com/matrixteam403-hash/temp-mail-directory/issues/new");
  assert.equal(u.searchParams.get("title"), "Suggest: zzzzmail");
  assert.match(u.searchParams.get("body"), /Service: zzzzmail/);
  assert.equal(link.textContent.trim(), "Missing a service? Suggest it on GitHub");
  /* the label switches language with the page */
  d.querySelector('.lang-btn[data-lang="fa"]').click();
  assert.equal(d.querySelector("#empty-suggest").textContent.trim(), "سرویسی جا افتاده؟ در گیت‌هاب پیشنهاد بده");
  /* the footer has the same way in, for a dead link or a new service */
  assert.ok([...d.querySelectorAll(".ft-list a")].some((a) => a.href.startsWith("https://github.com/matrixteam403-hash/temp-mail-directory/issues/new")));
  dom.window.close();
});

test("POPULAR, PICKS and NEW only name entries that exist, without repeats", () => {
  const block = (name) => appFile.match(new RegExp(`const ${name} = \\[([\\s\\S]*?)\\n  \\];`))[1];
  const known = new Set([...block("SITES").matchAll(/"([^"]+)"/g)].map((m) => m[1]).concat([...block("BOTS").matchAll(/"([^"]+)"/g)].map((m) => m[1])));
  const popular = [...block("POPULAR").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  const picks = [...block("PICKS").matchAll(/name: "([^"]+)"/g)].map((m) => m[1]);
  const fresh = [...block("NEW").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  for (const [label, names] of [["POPULAR", popular], ["PICKS", picks], ["NEW", fresh]]) {
    assert.equal(new Set(names).size, names.length, `${label} has a repeat`);
    for (const n of names) assert.ok(known.has(n), `${label} names an unknown entry: ${n}`);
  }
});

test("page ships a bilingual noscript fallback", () => {
  const m = htmlFile.match(/<noscript>([\s\S]*?)<\/noscript>/);
  assert.ok(m, "expected a noscript block");
  assert.match(m[1], /جاوااسکریپت/);
  assert.match(m[1], /JavaScript/);
});
