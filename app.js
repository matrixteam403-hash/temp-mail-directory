/* ============================================================
   TempMail Kit — app logic (vanilla JS, no dependencies)
   data + gallery render + search / category filter + sort
   + copy + random pick + header drawer + toast + fab
   ============================================================ */
(() => {
  "use strict";

  /* ---------- data ---------- */
  const SITES = [
    "mail.tm", "temp-mail.org", "guerrillamail.com", "10minutemail.com", "yopmail.com",
    "dropmail.me", "temp-mail.io", "tempmail.plus",
    "adguard.com/en/adguard-temp-mail/overview.html", "internxt.com/temporary-email",
    "mail.td", "mail.cx", "emailnator.com", "smailpro.com",
    "simplelogin.io", "33mail.com", "burnermail.io", "altmails.com", "erine.email",
    "spamgourmet.com", "atomicmail.io", "tempail.com", "tempr.email",
    "emailondeck.com", "mohmal.com", "generator.email", "emailfake.com", "fakemail.net",
    "temporarymail.com", "inboxes.com", "mailpoof.com",
    "mailnesia.com", "tempinbox.xyz", "trash-mail.com", "crazymailing.com", "tempmailo.com",
    "tempmailo.me", "incognitomail.com", "tempmail100.com",
    "tempmail365.com", "byom.de", "tempfastmail.com", "beeinbox.com", "temporarymail.app",
    "tempmailbox.net", "tempmail.ing", "tempmail.rip",
    "tempmailg.com", "mailgw.com", "tememail.org", "temporaryemail.in", "tempmailmaster.io",
    "boomlify.com", "firetempmail.com", "tmpinbox.com",
    "tempmail.sbs", "securetempmail.com", "meowmail.in", "mytempmail.pro", "tempmaily.co",
    "harakirimail.com", "bananainbox.com", "tenmin.app",
    "tmpkit.com", "tempmailportal.com", "tempinbox.dev", "1secmail.cc", "temppostal.com",
    "etempmail.com", "mytemp-mail.com", "tempmail.ninja",
    "eyepaste.com", "haribu.net", "spamdecoy.net", "throwaway.io", "inboxkitten.com",
    "mailsac.com", "mailinator.com"
  ];

  const BOTS = [
    "TempMail_org_bot", "DropmailBot", "TempMailBot", "tmpmailbot", "TapMailBBot",
    "TempMailer_bot", "fakemailbot", "mailtemprobot", "botmail_io_bot", "hidemail_bot",
    "SenthyBot", "e2tgPM_bot", "smtpbot", "etlgr_bot", "telegaemail_bot"
  ];

  /* services that also forward to a real inbox (alias / forwarding) */
  const ALIAS = new Set([
    "simplelogin.io", "33mail.com", "burnermail.io",
    "spamgourmet.com", "atomicmail.io",
    "adguard.com/en/adguard-temp-mail/overview.html"
  ]);

  /* ---------- build items ---------- */
  let seq = 0;
  const ITEMS = [
    ...SITES.map((s) => ({
      id: seq++, name: s, display: s, href: "https://" + s,
      type: "site", alias: ALIAS.has(s), host: s.split("/")[0],
      catLabel: ALIAS.has(s) ? "سایت · ایمیل مستعار" : "سایت ایمیل موقت"
    })),
    ...BOTS.map((b) => ({
      id: seq++, name: b, display: "@" + b, href: "https://t.me/" + b,
      type: "bot", alias: false, host: "t.me",
      catLabel: "ربات تلگرام"
    }))
  ];

  const CATS = [
    { key: "all",   label: "همه",          icon: "i-layers" },
    { key: "sites", label: "سایت‌ها",      icon: "i-globe"  },
    { key: "bots",  label: "ربات‌ها",      icon: "i-bot"    },
    { key: "alias", label: "ایمیل مستعار", icon: "i-mail"   }
  ];

  /* ---------- helpers ---------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const t = (key) => window.I18N.t(key);
  const faNum = (n) => Number(n).toLocaleString(window.I18N.lang === "en" ? "en-US" : "fa-IR");
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const inCat = (it, cat) =>
    cat === "all" ? true :
    cat === "sites" ? it.type === "site" :
    cat === "bots" ? it.type === "bot" :
    it.alias;

  /* ---------- state ---------- */
  const state = { q: "", cat: "all", sort: "default" };

  /* ---------- card template ---------- */
  function cardHTML(it, i) {
    const figure = it.type === "bot"
      ? `<svg class="bot-ic" aria-hidden="true"><use href="#i-bot"/></svg>`
      : `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(it.host)}&sz=128" alt="${t("logo")} ${esc(it.host)}" loading="lazy" decoding="async" data-letter="${esc(it.host[0].toUpperCase())}">`;
    return `<article class="card" data-id="${it.id}" data-name="${esc(it.display)}" data-k="${esc(it.name.toLowerCase())}" style="animation-delay:${Math.min(i * 12, 360)}ms">
      <a class="card-link" href="${it.href}" target="_blank" rel="noopener noreferrer" aria-label="${t("open")} ${esc(it.display)}"></a>
      <div class="tile ld">${figure}</div>
      <div class="quick">
        <a href="${it.href}" target="_blank" rel="noopener noreferrer" title="${t("open")}">${icon("i-open")} ${t("open")}</a>
        <button type="button" data-copy="${esc(it.display)}" title="${t("copy")}">${icon("i-copy")} ${t("copy")}</button>
      </div>
      <div class="card-meta">
        <span class="card-name">${esc(it.display)}</span>
        <span class="card-cat">${it.type === "bot" ? '<span class="v">🤖</span> ' : ""}${esc(t(it.type === "bot" ? "bot" : (it.alias ? "aliasSite" : "site")))}</span>
      </div>
    </article>`;
  }

  /* favicon fallback: google s2 -> letter placeholder */
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.letter) return;
    img.closest(".tile")?.classList.remove("ld");
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.textContent = img.dataset.letter;
    img.replaceWith(ph);
  }, true);
  document.addEventListener("load", (e) => {
    if (e.target instanceof HTMLImageElement) e.target.closest(".tile")?.classList.remove("ld");
  }, true);

  /* ---------- render ---------- */
  function visibleItems() {
    let list = ITEMS.filter((it) => inCat(it, state.cat) &&
      (!state.q || it.name.toLowerCase().includes(state.q)));
    if (state.sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (state.sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }

  function renderCats() {
    const counts = {
      all: ITEMS.length,
      sites: ITEMS.filter((i) => i.type === "site").length,
      bots: ITEMS.filter((i) => i.type === "bot").length,
      alias: ITEMS.filter((i) => i.alias).length
    };
    $("#cats").innerHTML = CATS.map((c) => `
      <button class="cat${state.cat === c.key ? " on" : ""}" role="tab" data-cat="${c.key}"
              aria-selected="${state.cat === c.key}" type="button">
        ${icon(c.icon)}${t(c.key)}<em>${faNum(counts[c.key])}</em>
      </button>`).join("");
    $("#drawer-cats").innerHTML = CATS.map((c) => `
      <button class="${state.cat === c.key ? "on" : ""}" data-cat="${c.key}" type="button">
        ${t(c.key)}<em>${faNum(counts[c.key])}</em>
      </button>`).join("");
    /* header / footer counters */
    $("#chip-sites").textContent = faNum(counts.sites);
    $("#chip-bots").textContent = faNum(counts.bots);
    $("#chip-all").textContent = faNum(counts.all);
    $("#ft-all").textContent = faNum(counts.all);
    $("#ft-sites").textContent = faNum(counts.sites);
    $("#ft-bots").textContent = faNum(counts.bots);
    $("#ft-alias").textContent = faNum(counts.alias);
  }

  function renderResbar(n) {
    const parts = [`<b>${faNum(n)}</b> ${t("results")}`];
    if (state.q) {
      parts.push(`<span class="fchip">${t("search")} «${esc(state.q)}»
        <button type="button" data-clear="q" aria-label="${window.I18N.lang === "en" ? "Clear search" : "پاک کردن جستجو"}">${icon("i-x")}</button></span>`);
    }
    if (state.cat !== "all") {
      const c = CATS.find((c) => c.key === state.cat);
      parts.push(`<span class="fchip">${t(c.key)}
        <button type="button" data-clear="cat" aria-label="${t("filter")}">${icon("i-x")}</button></span>`);
    }
    if (state.q || state.cat !== "all") parts.push(`<button class="linkish" type="button" data-clear="all">${t("clearAll")}</button>`);
    $("#resbar").innerHTML = parts.join(" ");
  }

  function render() {
    const list = visibleItems();
    $("#grid").innerHTML = list.map((it, i) => cardHTML(it, i)).join("");
    renderResbar(list.length);
    $("#empty").classList.toggle("hidden", list.length !== 0);
    /* cats mask: hide edge fade when scrolled to the end */
    const cats = $("#cats");
    const atEnd = cats.scrollLeft + cats.clientWidth >= cats.scrollWidth - 8;
    cats.classList.toggle("at-end", atEnd || cats.scrollWidth <= cats.clientWidth);
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    $("#toast-text").textContent = msg;
    const t = $("#toast");
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 1900);
  }

  /* ---------- clipboard ---------- */
  function copyText(v) {
    return (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject())
      .catch(() => {
        try {
          const ta = document.createElement("textarea");
          ta.value = v;
          ta.style.cssText = "position:fixed;opacity:0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        } catch (_) { /* clipboard unavailable */ }
      });
  }

  /* ---------- events ---------- */
  function setCat(cat) {
    state.cat = cat;
    $$("#cats .cat, #drawer-cats button").forEach((b) => {
      const on = b.dataset.cat === cat;
      b.classList.toggle("on", on);
      if (b.getAttribute("role") === "tab") b.setAttribute("aria-selected", String(on));
    });
    render();
  }

  function setQuery(q) {
    state.q = q.trim().toLowerCase();
    $("#hd-search").classList.toggle("has-value", q.length > 0);
    $("#q-clear").hidden = q.length === 0;
    render();
  }

  function init() {
    window.I18N.apply();
    document.getElementById("lang-toggle").addEventListener("click", () => window.I18N.toggle());
    window.addEventListener("languagechange", () => { renderCats(); render(); });
    renderCats();
    render();

    /* search */
    $("#q").addEventListener("input", (e) => setQuery(e.target.value));
    $("#q-clear").addEventListener("click", () => { $("#q").value = ""; setQuery(""); $("#q").focus(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/^(input|textarea|select)$/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        $("#q").focus();
      }
      if (e.key === "Escape" && document.activeElement === $("#q")) {
        $("#q").value = ""; setQuery(""); $("#q").blur();
      }
    });

    /* category chips (header scroller + drawer + footer links) */
    document.addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-cat], [data-cat-link]");
      if (catBtn) {
        setCat(catBtn.dataset.cat || catBtn.dataset.catLink);
        $("#drawer").classList.add("hidden");
        $("#burger").setAttribute("aria-expanded", "false");
        if (catBtn.closest(".ft-list") || catBtn.closest(".drawer")) $("#logos").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
      const clear = e.target.closest("[data-clear]");
      if (clear) {
        const what = clear.dataset.clear;
        if (what === "q" || what === "all") { $("#q").value = ""; setQuery(""); }
        if (what === "cat" || what === "all") setCat("all");
      }
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.dataset.copy).then(() => {
          toast(t("copied") + " " + copyBtn.dataset.copy);
          copyBtn.classList.add("copied");
          setTimeout(() => copyBtn.classList.remove("copied"), 1200);
        });
      }
    });

    /* sort */
    $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });

    /* random pick from currently visible cards */
    const randomPick = () => {
      $$(".card.hl").forEach((c) => c.classList.remove("hl"));
      const visible = $$("#grid .card");
      if (!visible.length) { toast(t("noVisible")); return; }
      const card = visible[Math.floor(Math.random() * visible.length)];
      card.classList.add("hl");
      card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      toast(t("random") + " " + card.dataset.name);
      setTimeout(() => card.classList.remove("hl"), 3200);
    };
    $("#random").addEventListener("click", randomPick);
    $("#random-2").addEventListener("click", randomPick);

    /* copy all visible */
    $("#copy-all").addEventListener("click", () => {
      const names = $$("#grid .card").map((c) => c.dataset.name);
      if (!names.length) { toast(t("noCopy")); return; }
      copyText(names.join("\n")).then(() => toast(faNum(names.length) + " " + t("copiedAll")));
    });

    /* empty-state reset */
    $("#empty-reset").addEventListener("click", () => { $("#q").value = ""; setQuery(""); setCat("all"); });

    /* burger drawer */
    $("#burger").addEventListener("click", () => {
      const d = $("#drawer");
      const open = d.classList.toggle("hidden");
      $("#burger").setAttribute("aria-expanded", String(!open));
    });

    /* cats scroll mask */
    $("#cats").addEventListener("scroll", () => {
      const cats = $("#cats");
      const atEnd = cats.scrollLeft + cats.clientWidth >= cats.scrollWidth - 8;
      cats.classList.toggle("at-end", atEnd || cats.scrollWidth <= cats.clientWidth);
    }, { passive: true });

    /* header shadow + back-to-top fab */
    const hd = $("#hd"), fab = $("#to-top");
    const onScroll = () => {
      hd.classList.toggle("scrolled", window.scrollY > 8);
      fab.hidden = window.scrollY < 600;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    fab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
