/* ============================================================
   TempMail Kit — app logic (vanilla JS, no dependencies)
   data · i18n (فارسی / English) · gallery render · search
   · category filter · sort · copy · random pick · drawer
   · toast · fab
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
    "tempmail365.com", "byom.de", "tempfastmail.com", "beeinbox.com", "temp-mail.app",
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


  /* ---------- i18n ---------- */
  const LANGS = ["fa", "en"];
  const STORE_KEY = "tmk-lang";
  let lang = "fa";

  /* digits follow the language: ۷۸ in فارسی, 78 in English */
  const nf = (n) => Number(n).toLocaleString(lang === "fa" ? "fa-IR" : "en-US");

  /* plain strings, or functions for values that depend on counts or user input */
  const DICT = {
    fa: {
      "doc.title": "TempMail Kit | لیست کامل سایت‌ها و ربات‌های ایمیل فیک (موقت)",
      "doc.desc": (s, b) => `فهرست کامل ${nf(s)} سایت ایمیل موقت (ایمیل فیک) و ${nf(b)} ربات تلگرامی، با جستجوی فوری، کپی سریع، مرتب‌سازی و پیشنهاد تصادفی — رایگان و متن‌باز.`,
      "doc.ogTitle": "TempMail Kit | لیست کامل ایمیل‌های فیک",
      "doc.ogDesc": (s, b) => `${nf(s)} سایت ایمیل موقت + ${nf(b)} ربات تلگرامی، یک‌جا با جستجو و کپی سریع.`,
      "skip": "پرش به فهرست",
      "brand.aria": "TempMail Kit — صفحه اصلی",
      "brand.name": "تمپ‌میل کیت",
      "brand.sub": "TEMPMAIL KIT · DIRECTORY",
      "search.label": "جستجو در فهرست ایمیل‌های فیک",
      "search.placeholder": "جستجو… (مثلاً mail یا yop)",
      "search.clear": "پاک کردن جستجو",
      "nav.aria": "ناوبری",
      "nav.gallery": "گالری",
      "gh.open": "· متن‌باز",
      "lang.group": "زبان",
      "menu.open": "باز کردن منو",
      "menu.close": "بستن منو",
      "drawer.cats": "دسته‌بندی",
      "drawer.links": "پیوندها",
      "drawer.gallery": "گالری ایمیل‌های فیک",
      "drawer.github": "مخزن گیت‌هاب",
      "chip.sites": "سایت ایمیل موقت",
      "chip.bots": "ربات تلگرام",
      "chip.all": "مجموع · رایگان",
      "hero.title": "همه‌ی ایمیل‌های فیک، یک‌جا!",
      "hero.text": "مجموعه‌ای رایگان و متن‌باز از <strong>سایت‌ها و ربات‌های تلگرامی</strong> ساخت ایمیل موقت؛ با جستجوی فوری، کپی سریع آدرس، مرتب‌سازی و پیشنهاد تصادفی — بدون ثبت‌نام.",
      "hero.browse": "مرور فهرست",
      "hero.random": "ایمیل تصادفی",
      "gal.title": "گالری ایمیل‌های فیک",
      "gal.sub": "روی هر کارت بزنید تا سایت باز شود؛ آیکون کپی، آدرس را سریع کپی می‌کند.",
      "cats.aria": "فیلتر دسته‌بندی",
      "sort.aria": "مرتب‌سازی",
      "sort.default": "مرتب‌سازی: پیش‌فرض",
      "sort.az": "نام: A تا Z",
      "sort.za": "نام: Z تا A",
      "copyAll.title": "کپی همه‌ی موارد نمایش‌داده‌شده",
      "copyAll.label": "کپی همه",
      "random.label": "پیشنهاد تصادفی",
      "empty.title": "موردی پیدا نشد",
      "empty.text": "عبارت جستجو یا فیلتر دسته‌بندی را تغییر بده.",
      "empty.reset": "پاک کردن جستجو و فیلتر",
      "card.open": "باز کردن",
      "card.copy": "کپی",
      "card.copyTitle": "کپی آدرس",
      "card.openAria": (x) => "باز کردن " + x,
      "card.logoAlt": (x) => "لوگوی " + x,
      "cat.all": "همه",
      "cat.sites": "سایت‌ها",
      "cat.bots": "ربات‌ها",
      "cat.alias": "ایمیل مستعار",
      "item.site": "سایت ایمیل موقت",
      "item.alias": "سایت · ایمیل مستعار",
      "item.bot": "ربات تلگرام",
      "res.count": (n) => `<b>${nf(n)}</b> مورد`,
      "res.search": (q) => `جستجو: «${q}»`,
      "res.clearFilter": "پاک کردن فیلتر",
      "res.clearAll": "پاک کردن همه",
      "toast.copied": "کپی شد",
      "toast.copiedItem": (x) => "کپی شد ✓ " + x,
      "toast.copiedN": (n) => `${nf(n)} مورد کپی شد ✓`,
      "toast.random": (x) => "پیشنهاد تصادفی: " + x,
      "toast.clearFirst": "اول جستجو یا فیلتر را پاک کن",
      "toast.nothing": "موردی برای کپی نیست",
      "warn.title": "نکته‌ی امنیتی مهم",
      "warn.text": "از ایمیل موقت برای اطلاعات حساس (بانک، حساب‌های مهم، بازیابی رمز عبور) استفاده نکنید؛ صندوق ورودی این سرویس‌ها معمولاً عمومی است و هر کسی با داشتن آدرس می‌تواند پیام‌ها را ببیند. همچنین برخی سایت‌ها ممکن است موقتاً در دسترس نباشند یا دامنه‌شان توسط بعضی سرویس‌ها مسدود شده باشد.",
      "warn.chip": "صندوق ورودی عمومی = بدون رمز",
      "ft.desc": "فهرست رایگان و متن‌بازِ سایت‌ها و ربات‌های ایمیل فیک (ایمیل موقت) — مناسب دریافت کد تأیید، بدون نیاز به ثبت‌نام. آماده‌ی انتشار روی GitHub Pages.",
      "ft.browse": "فهرست",
      "ft.all": "همه‌ی موارد",
      "ft.sites": "سایت‌ها",
      "ft.bots": "ربات‌های تلگرام",
      "ft.alias": "ایمیل مستعار",
      "ft.links": "پیوندها",
      "ft.github": "مخزن گیت‌هاب",
      "ft.top": "بازگشت به بالا",
      "ft.copy": "TempMail Kit — فهرست ایمیل‌های فیک و موقت · متن‌باز با لایسنس MIT",
      "fab.top": "بازگشت به بالا"
    },
    en: {
      "doc.title": (s, b) => `TempMail Kit | Disposable email directory: ${nf(s)} sites & ${nf(b)} Telegram bots`,
      "doc.desc": (s, b) => `Full list of ${nf(s)} temporary (disposable) email sites and ${nf(b)} Telegram bots, with instant search, quick copy, sorting and random picks. Free and open source.`,
      "doc.ogTitle": "TempMail Kit | Full list of disposable emails",
      "doc.ogDesc": (s, b) => `${nf(s)} temp-mail sites + ${nf(b)} Telegram bots in one place, with search and quick copy.`,
      "skip": "Skip to the list",
      "brand.aria": "TempMail Kit — home",
      "brand.name": "TempMail Kit",
      "brand.sub": "TEMP EMAIL DIRECTORY",
      "search.label": "Search the disposable email list",
      "search.placeholder": "Search… (e.g. mail or yop)",
      "search.clear": "Clear search",
      "nav.aria": "Main navigation",
      "nav.gallery": "Gallery",
      "gh.open": "· Open source",
      "lang.group": "Language",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "drawer.cats": "Categories",
      "drawer.links": "Links",
      "drawer.gallery": "Disposable email gallery",
      "drawer.github": "GitHub repository",
      "chip.sites": "temp-mail sites",
      "chip.bots": "Telegram bots",
      "chip.all": "total · free",
      "hero.title": "All disposable emails, in one place!",
      "hero.text": "A free, open-source collection of <strong>websites and Telegram bots</strong> that create temporary email addresses. Instant search, one-click copy, sorting and random picks, with no sign-up needed.",
      "hero.browse": "Browse the list",
      "hero.random": "Random pick",
      "gal.title": "Disposable email gallery",
      "gal.sub": "Click a card to open the site, or press Copy to copy its address instantly.",
      "cats.aria": "Filter by category",
      "sort.aria": "Sort",
      "sort.default": "Sort: default",
      "sort.az": "Name: A to Z",
      "sort.za": "Name: Z to A",
      "copyAll.title": "Copy all visible items",
      "copyAll.label": "Copy all",
      "random.label": "Random pick",
      "empty.title": "Nothing found",
      "empty.text": "Try a different search term or category filter.",
      "empty.reset": "Clear search and filters",
      "card.open": "Open",
      "card.copy": "Copy",
      "card.copyTitle": "Copy address",
      "card.openAria": (x) => "Open " + x,
      "card.logoAlt": (x) => x + " logo",
      "cat.all": "All",
      "cat.sites": "Sites",
      "cat.bots": "Bots",
      "cat.alias": "Aliases",
      "item.site": "Temp-mail site",
      "item.alias": "Site · alias / forwarding",
      "item.bot": "Telegram bot",
      "res.count": (n) => `<b>${nf(n)}</b> ${n === 1 ? "item" : "items"}`,
      "res.search": (q) => `Search: “${q}”`,
      "res.clearFilter": "Clear filter",
      "res.clearAll": "Clear all",
      "toast.copied": "Copied",
      "toast.copiedItem": (x) => "Copied ✓ " + x,
      "toast.copiedN": (n) => `${nf(n)} ${n === 1 ? "item" : "items"} copied ✓`,
      "toast.random": (x) => "Random pick: " + x,
      "toast.clearFirst": "Clear the search or filter first",
      "toast.nothing": "Nothing to copy",
      "warn.title": "Important security note",
      "warn.text": "Don't use disposable email for sensitive things such as banking, important accounts or password recovery. Inboxes on these services are usually public: anyone who knows the address can read the messages. Some sites may be temporarily unavailable, or their domains may be blocked by certain services.",
      "warn.chip": "Public inbox = no password",
      "ft.desc": "A free, open-source directory of disposable (temporary) email sites and Telegram bots, handy for receiving verification codes without signing up. Ready to publish on GitHub Pages.",
      "ft.browse": "Browse",
      "ft.all": "All items",
      "ft.sites": "Sites",
      "ft.bots": "Telegram bots",
      "ft.alias": "Aliases",
      "ft.links": "Links",
      "ft.github": "GitHub repository",
      "ft.top": "Back to top",
      "ft.copy": "TempMail Kit — disposable & temporary email directory · open source under the MIT license",
      "fab.top": "Back to top"
    }
  };

  /* translate a key; functions receive their arguments */
  const t = (key, ...args) => {
    const table = DICT[lang] || DICT.fa;
    const v = table[key] !== undefined ? table[key] : DICT.fa[key];
    if (typeof v === "function") return v(...args);
    return v !== undefined ? v : key;
  };

  /* ---------- helpers ---------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- search normalization ----------
     Lowercase, map Arabic letters and digits to Persian/Latin ones,
     drop ZWNJ / direction marks / tatweel, and collapse whitespace.
     "compact" also ignores spaces, dots, hyphens, underscores and "@",
     so "drop mail", "DropmailBot" and "@dropmailbot" all match. */
  const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
  const normalize = (s) => String(s).normalize("NFKC").toLowerCase()
    .replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/ة/g, "ه").replace(/[أإآٱ]/g, "ا")
    .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
    .replace(/[\u200c\u200d\u200e\u200f\u0640\u00ad]/g, "")
    .replace(/\s+/g, " ").trim();
  const compact = (s) => s.replace(/[\s.\-_@]+/g, "");

  /* ---------- build items ---------- */
  let seq = 0;
  const makeItem = (o) => {
    const hay = normalize(o.name + " " + o.display);
    return Object.assign(o, { hay, hayC: compact(hay) });
  };
  const ITEMS = [
    ...SITES.map((s) => makeItem({
      id: seq++, name: s, display: s, href: "https://" + s,
      type: "site", alias: ALIAS.has(s), host: s.split("/")[0]
    })),
    ...BOTS.map((b) => makeItem({
      id: seq++, name: b, display: "@" + b, href: "https://t.me/" + b,
      type: "bot", alias: false, host: "t.me"
    }))
  ];

  const CATS = [
    { key: "all",   icon: "i-layers" },
    { key: "sites", icon: "i-globe"  },
    { key: "bots",  icon: "i-bot"    },
    { key: "alias", icon: "i-mail"   }
  ];

  const itemLabel = (it) =>
    it.type === "bot" ? t("item.bot") : it.alias ? t("item.alias") : t("item.site");

  const inCat = (it, cat) =>
    cat === "all" ? true :
    cat === "sites" ? it.type === "site" :
    cat === "bots" ? it.type === "bot" :
    it.alias;

  /* ---------- state ---------- */
  const state = { q: "", qc: "", raw: "", cat: "all", sort: "default" };

  /* ---------- card template ---------- */
  function cardHTML(it, i) {
    const open = t("card.open");
    const figure = it.type === "bot"
      ? `<svg class="bot-ic" aria-hidden="true"><use href="#i-bot"/></svg>`
      : `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(it.host)}&sz=128" alt="${esc(t("card.logoAlt", it.host))}" loading="lazy" decoding="async" data-letter="${esc(it.host[0].toUpperCase())}">`;
    return `<article class="card" data-id="${it.id}" data-name="${esc(it.display)}" data-k="${esc(it.name.toLowerCase())}" style="animation-delay:${Math.min(i * 12, 360)}ms">
      <a class="card-link" href="${it.href}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("card.openAria", it.display))}"></a>
      <div class="tile ld">${figure}</div>
      <div class="quick">
        <a href="${it.href}" target="_blank" rel="noopener noreferrer" title="${esc(open)}">${icon("i-open")} ${esc(open)}</a>
        <button type="button" data-copy="${esc(it.display)}" title="${esc(t("card.copyTitle"))}">${icon("i-copy")} ${esc(t("card.copy"))}</button>
      </div>
      <div class="card-meta">
        <span class="card-name" title="${esc(it.display)}">${esc(it.display)}</span>
        <span class="card-cat">${it.type === "bot" ? '<span class="v">🤖</span> ' : ""}${esc(itemLabel(it))}</span>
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
    const q = state.q, qc = state.qc;
    let list = ITEMS.filter((it) => inCat(it, state.cat) &&
      (!q || it.hay.includes(q) || (qc && it.hayC.includes(qc))));
    if (state.sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (state.sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }

  /* fade edge only where more chips are hidden (works in both directions) */
  function updateCatsMask() {
    const cats = $("#cats");
    if (!cats) return;
    const atEnd = Math.abs(cats.scrollLeft) + cats.clientWidth >= cats.scrollWidth - 8;
    cats.classList.toggle("at-end", atEnd || cats.scrollWidth <= cats.clientWidth);
  }

  function renderCats() {
    const counts = {
      all: ITEMS.length,
      sites: ITEMS.filter((i) => i.type === "site").length,
      bots: ITEMS.filter((i) => i.type === "bot").length,
      alias: ITEMS.filter((i) => i.alias).length
    };
    $("#cats").innerHTML = CATS.map((c) => `
      <button class="cat${state.cat === c.key ? " on" : ""}" data-cat="${c.key}"
              aria-pressed="${state.cat === c.key}" type="button">
        ${icon(c.icon)}${t("cat." + c.key)}<em>${nf(counts[c.key])}</em>
      </button>`).join("");
    $("#drawer-cats").innerHTML = CATS.map((c) => `
      <button class="${state.cat === c.key ? "on" : ""}" data-cat="${c.key}" aria-pressed="${state.cat === c.key}" type="button">
        ${t("cat." + c.key)}<em>${nf(counts[c.key])}</em>
      </button>`).join("");
    /* header / footer counters */
    $("#chip-sites").textContent = nf(counts.sites);
    $("#chip-bots").textContent = nf(counts.bots);
    $("#chip-all").textContent = nf(counts.all);
    $("#ft-all").textContent = nf(counts.all);
    $("#ft-sites").textContent = nf(counts.sites);
    $("#ft-bots").textContent = nf(counts.bots);
    $("#ft-alias").textContent = nf(counts.alias);
  }

  function renderResbar(n) {
    const parts = [t("res.count", n)];
    if (state.raw) {
      parts.push(`<span class="fchip">${t("res.search", esc(state.raw))}
        <button type="button" data-clear="q" aria-label="${esc(t("search.clear"))}">${icon("i-x")}</button></span>`);
    }
    if (state.cat !== "all") {
      parts.push(`<span class="fchip">${esc(t("cat." + state.cat))}
        <button type="button" data-clear="cat" aria-label="${esc(t("res.clearFilter"))}">${icon("i-x")}</button></span>`);
    }
    if (state.raw || state.cat !== "all") parts.push(`<button class="linkish" type="button" data-clear="all">${t("res.clearAll")}</button>`);
    $("#resbar").innerHTML = parts.join(" ");
  }

  function render() {
    const list = visibleItems();
    $("#grid").innerHTML = list.map((it, i) => cardHTML(it, i)).join("");
    renderResbar(list.length);
    $("#empty").classList.toggle("hidden", list.length !== 0);
    updateCatsMask();
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    $("#toast-text").textContent = msg;
    const tEl = $("#toast");
    tEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => tEl.classList.remove("show"), 1900);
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
      b.setAttribute("aria-pressed", String(on));
    });
    render();
  }

  function setQuery(q) {
    state.raw = q.trim();
    state.q = normalize(q);
    state.qc = compact(state.q);
    $("#hd-search").classList.toggle("has-value", q.length > 0);
    $("#q-clear").hidden = q.length === 0;
    render();
  }

  /* ---------- drawer ---------- */
  function setDrawer(open) {
    $("#drawer").classList.toggle("hidden", !open);
    const burger = $("#burger");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
  }

  /* ---------- language ---------- */
  function setMeta(sel, value) {
    const el = $(sel);
    if (el) el.setAttribute("content", value);
  }

  /* remember the choice (storage) and mirror it in the URL (?lang=en) */
  function persistLang() {
    try { localStorage.setItem(STORE_KEY, lang); } catch (_) { /* storage unavailable */ }
    try {
      const u = new URL(location.href);
      if (lang === "en") u.searchParams.set("lang", "en");
      else u.searchParams.delete("lang");
      history.replaceState(history.state, "", u);
    } catch (_) { /* history unavailable */ }
  }

  function applyLang(next, persist) {
    lang = LANGS.includes(next) ? next : "fa";
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "fa" ? "rtl" : "ltr";

    /* static text and attributes */
    $$("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split("=").map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });

    /* document + social metadata */
    document.title = t("doc.title", SITES.length, BOTS.length);
    setMeta('meta[name="description"]', t("doc.desc", SITES.length, BOTS.length));
    setMeta('meta[property="og:title"]', t("doc.ogTitle"));
    setMeta('meta[property="og:description"]', t("doc.ogDesc", SITES.length, BOTS.length));
    setMeta('meta[property="og:locale"]', lang === "fa" ? "fa_IR" : "en_US");

    $$(".lang-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    setDrawer(!$("#drawer").classList.contains("hidden"));

    if (persist) persistLang();

    renderCats();
    render();
  }

  /* ?lang=en wins, then the saved choice, then Persian */
  function initialLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (_) { /* storage unavailable */ }
    return "fa";
  }

  /* ---------- init ---------- */
  function init() {
    /* search */
    $("#q").addEventListener("input", (e) => setQuery(e.target.value));
    $("#q-clear").addEventListener("click", () => { $("#q").value = ""; setQuery(""); $("#q").focus(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/^(input|textarea|select)$/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        $("#q").focus();
      }
      if (e.key === "Escape") {
        if (!$("#drawer").classList.contains("hidden")) {
          setDrawer(false);
          $("#burger").focus();
          return;
        }
        if (document.activeElement === $("#q")) {
          if ($("#q").value) { $("#q").value = ""; setQuery(""); }
          else $("#q").blur();
        }
      }
    });

    /* category chips (header scroller + drawer + footer links) */
    document.addEventListener("click", (e) => {
      if (e.target.closest('.drawer-links a[href="#top"], .drawer-links a[href="#logos"]')) {
        setDrawer(false);
        const logos = $("#logos");
        if (logos) logos.focus({ preventScroll: true });
      }
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        setCat(catBtn.dataset.cat);
        setDrawer(false);
        if (catBtn.closest(".ft-list") || catBtn.closest(".drawer")) {
          $("#logos").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
          const chip = $(`#cats .cat[data-cat="${catBtn.dataset.cat}"]`);
          if (chip) chip.focus({ preventScroll: true });
        }
      }
      const clear = e.target.closest("[data-clear]");
      if (clear) {
        const what = clear.dataset.clear;
        if (what === "q" || what === "all") { $("#q").value = ""; setQuery(""); }
        if (what === "cat" || what === "all") setCat("all");
        /* the chip that had focus is gone after render: move focus to a stable control */
        if (what === "cat") {
          const chip = $("#cats .cat.on");
          if (chip) chip.focus({ preventScroll: true });
        } else {
          $("#q").focus({ preventScroll: true });
        }
      }
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.dataset.copy).then(() => {
          toast(t("toast.copiedItem", copyBtn.dataset.copy));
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
      if (!visible.length) { toast(t("toast.clearFirst")); return; }
      const card = visible[Math.floor(Math.random() * visible.length)];
      card.classList.add("hl");
      card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      toast(t("toast.random", card.dataset.name));
      setTimeout(() => card.classList.remove("hl"), 3200);
    };
    $("#random").addEventListener("click", randomPick);
    $("#random-2").addEventListener("click", randomPick);

    /* copy all visible */
    $("#copy-all").addEventListener("click", () => {
      const names = $$("#grid .card").map((c) => c.dataset.name);
      if (!names.length) { toast(t("toast.nothing")); return; }
      copyText(names.join("\n")).then(() => toast(t("toast.copiedN", names.length)));
    });

    /* empty-state reset */
    $("#empty-reset").addEventListener("click", () => { $("#q").value = ""; setQuery(""); setCat("all"); $("#q").focus({ preventScroll: true }); });

    /* burger drawer */
    $("#burger").addEventListener("click", () => {
      setDrawer($("#drawer").classList.contains("hidden"));
    });

    /* language switch (FA / EN) */
    $(".lang").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (!btn) return;
      if (btn.dataset.lang === lang) persistLang();   /* already active: just remember it */
      else applyLang(btn.dataset.lang, true);
    });

    /* category scroller fade */
    $("#cats").addEventListener("scroll", updateCatsMask, { passive: true });
    window.addEventListener("resize", updateCatsMask, { passive: true });

    /* header shadow + back-to-top fab */
    const hd = $("#hd"), fab = $("#to-top");
    const onScroll = () => {
      hd.classList.toggle("scrolled", window.scrollY > 8);
      fab.hidden = window.scrollY < 600;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    fab.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

    applyLang(initialLang(), false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
