/* ============================================================
   TempMail Kit — app logic
   data + render + search/filter + copy + random pick
   ============================================================ */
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

const ALIAS = new Set([
  "simplelogin.io", "33mail.com", "burnermail.io",
  "spamgourmet.com", "atomicmail.io",
  "adguard.com/en/adguard-temp-mail/overview.html"
]);

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const faNum = (n) => Number(n).toLocaleString("fa-IR");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ico = (id) => `<svg class="ic" aria-hidden="true"><use href="#${id}"/></svg>`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/* ---------- card template ---------- */
function cardHTML(label, href, i, isBot) {
  const host = label.split("/")[0];
  const tag = isBot ? "" : (ALIAS.has(label) ? "ایمیل مستعار / فوروارد" : "");
  const display = (isBot ? "@" : "") + label;
  const figure = isBot
    ? ico("i-bot")
    : `<img src="https://www.google.com/s2/favicons?domain=${host}&sz=64" alt="" loading="lazy"
         onerror="this.outerHTML='${host[0].toUpperCase()}'">`;
  return `<article class="card${isBot ? " bot" : ""}" data-k="${esc(label.toLowerCase())}" data-name="${esc(display)}" style="animation-delay:${Math.min(i * 12, 320)}ms">
    <span class="card-num">${i + 1}</span>
    <span class="card-ico">${figure}</span>
    <div class="card-info">
      <a class="card-name" href="${href}" target="_blank" rel="noopener noreferrer">${esc(display)}</a>
      ${tag ? `<span class="card-tag">${tag}</span>` : ""}
    </div>
    <div class="card-acts">
      <button class="act copy" type="button" data-copy="${esc(display)}" title="کپی" aria-label="کپی ${esc(display)}">${ico("i-copy")}</button>
      <a class="act" href="${href}" target="_blank" rel="noopener noreferrer" title="باز کردن" aria-label="باز کردن ${esc(display)}">${ico("i-open")}</a>
    </div>
  </article>`;
}

/* ---------- render ---------- */
function render() {
  $("#grid-sites").innerHTML = SITES
    .map((s, i) => cardHTML(s, "https://" + s, i, false)).join("");
  $("#grid-bots").innerHTML = BOTS
    .map((b, i) => cardHTML(b, "https://t.me/" + b, i, true)).join("");

  $("#n-sites-head").textContent = faNum(SITES.length) + " سایت";
  $("#n-bots-head").textContent = faNum(BOTS.length) + " ربات";
  countUp($("#c-sites"), SITES.length);
  countUp($("#c-bots"), BOTS.length);
  countUp($("#c-all"), SITES.length + BOTS.length);
}

function countUp(el, target) {
  if (reducedMotion) { el.textContent = faNum(target); return; }
  const t0 = performance.now(), dur = 900;
  (function tick(t) {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = faNum(Math.round(target * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}

/* ---------- search / filter ---------- */
let filter = "all";

function apply() {
  const q = $("#q").value.trim().toLowerCase();
  $(".search").classList.toggle("has-value", q.length > 0);
  let total = 0;

  [["sites", "#sec-sites", "#n-sites-chip"],
   ["bots",  "#sec-bots",  "#n-bots-chip"]].forEach(([key, sec, chip]) => {
    const showSec = filter === "all" || filter === key;
    let c = 0;
    document.querySelectorAll(sec + " .card").forEach((el) => {
      const ok = showSec && (!q || el.dataset.k.includes(q));
      el.hidden = !ok;
      if (ok) c++;
    });
    $(sec).hidden = c === 0;
    $(chip).textContent = faNum(c) + " مورد";
    total += c;
  });

  $("#empty").hidden = total !== 0;
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  $("#toast-text").textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ---------- copy ---------- */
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

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;
  copyText(btn.dataset.copy).then(() => {
    toast("کپی شد ✓ " + btn.dataset.copy);
    btn.classList.add("copied");
    setTimeout(() => btn.classList.remove("copied"), 1200);
  });
});

/* ---------- events ---------- */
function init() {
  render();

  $("#q").addEventListener("input", apply);
  $("#q-clear").addEventListener("click", () => {
    $("#q").value = "";
    apply();
    $("#q").focus();
  });

  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab");
    if (!b) return;
    document.querySelectorAll(".tab").forEach((t) =>
      t.setAttribute("aria-selected", String(t === b)));
    filter = b.dataset.f;
    apply();
  });

  /* random pick — from whatever is currently visible */
  $("#random").addEventListener("click", () => {
    document.querySelectorAll(".card.hl").forEach((c) => c.classList.remove("hl"));
    const visible = [...document.querySelectorAll(".card:not([hidden])")];
    if (!visible.length) { toast("اول جستجو را پاک کن"); return; }
    const card = visible[Math.floor(Math.random() * visible.length)];
    card.classList.add("hl");
    card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    toast("پیشنهاد تصادفی: " + card.dataset.name);
    setTimeout(() => card.classList.remove("hl"), 3200);
  });

  /* copy everything currently visible */
  $("#copy-all").addEventListener("click", () => {
    const list = [...document.querySelectorAll(".card:not([hidden])")]
      .map((c) => c.dataset.name);
    if (!list.length) { toast("موردی برای کپی نیست"); return; }
    copyText(list.join("\n")).then(() =>
      toast(faNum(list.length) + " مورد کپی شد ✓"));
  });

  /* empty-state reset */
  $("#empty-reset").addEventListener("click", () => {
    $("#q").value = "";
    document.querySelector('.tab[data-f="all"]').click();
  });

  /* back to top */
  const top = $("#to-top");
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      top.classList.toggle("show", window.scrollY > 620);
      ticking = false;
    });
  }, { passive: true });
  top.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));

  apply();
}

document.readyState === "loading"
  ? document.addEventListener("DOMContentLoaded", init)
  : init();
