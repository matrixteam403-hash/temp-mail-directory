/* Persian / English localization — no dependencies, preference saved locally. */
(() => {
  "use strict";
  const EN = {
    "پرش به فهرست":"Skip to directory", "تمپ‌میل کیت":"TempMail Kit", "جستجو در فهرست ایمیل‌های فیک":"Search temporary email services",
    "جستجو… (مثلاً mail یا yop)":"Search… (e.g. mail or yop)", "پاک کردن جستجو":"Clear search", "ناوبری":"Navigation", "گالری":"Directory",
    "· متن‌باز":"· Open source", "باز کردن منو":"Open menu", "دسته‌بندی":"Categories", "پیوندها":"Links", "گالری ایمیل‌های فیک":"Temporary email directory",
    "مخزن گیت‌هاب":"GitHub repository", "سایت ایمیل موقت":"temporary email sites", "ربات تلگرام":"Telegram bots", "مجموع · رایگان":"total · free",
    "همه‌ی ایمیل‌های فیک، یک‌جا!":"Every temporary email service, all in one place!",
    "مجموعه‌ای رایگان و متن‌باز از":"A free, open-source directory of", "سایت‌ها و ربات‌های تلگرامی":"websites and Telegram bots",
    "ساخت ایمیل موقت؛ با جستجوی فوری، کپی سریع آدرس، مرتب‌سازی و پیشنهاد تصادفی — بدون ثبت‌نام.":"for temporary email; with instant search, one-click copy, sorting, and random picks — no sign-up required.",
    "مرور فهرست":"Browse directory", "ایمیل تصادفی":"Random email", "روی هر کارت بزنید تا سایت باز شود؛ آیکون کپی، آدرس را سریع کپی می‌کند.":"Click any card to open the service; use the copy icon to copy its address.",
    "فیلتر دسته‌بندی":"Filter by category", "مرتب‌سازی":"Sort", "مرتب‌سازی: پیش‌فرض":"Sort: default", "نام: A تا Z":"Name: A to Z", "نام: Z تا A":"Name: Z to A",
    "کپی همه‌ی موارد نمایش‌داده‌شده":"Copy all displayed addresses", "کپی همه":"Copy all", "پیشنهاد تصادفی":"Random suggestion",
    "موردی پیدا نشد":"No results found", "عبارت جستجو یا فیلتر دسته‌بندی را تغییر بده.":"Try changing your search or category filter.", "پاک کردن جستجو و فیلتر":"Clear search and filters",
    "نکته‌ی امنیتی مهم":"Important security notice",
    "از ایمیل موقت برای اطلاعات حساس (بانک، حساب‌های مهم، بازیابی رمز عبور) استفاده نکنید؛ صندوق ورودی این سرویس‌ها معمولاً عمومی است و هر کسی با داشتن آدرس می‌تواند پیام‌ها را ببیند. همچنین برخی سایت‌ها ممکن است موقتاً در دسترس نباشند یا دامنه‌شان توسط بعضی سرویس‌ها مسدود شده باشد.":"Never use temporary email for sensitive information such as banking, important accounts, or password recovery. These inboxes are usually public, so anyone with the address can read messages. Some sites may be temporarily unavailable, and some services may block their domains.",
    "صندوق ورودی عمومی = بدون رمز":"Public inbox = no password",
    "فهرست رایگان و متن‌بازِ سایت‌ها و ربات‌های ایمیل فیک (ایمیل موقت) — مناسب دریافت کد تأیید، بدون نیاز به ثبت‌نام. آماده‌ی انتشار روی GitHub Pages.":"A free, open-source directory of temporary email websites and Telegram bots for receiving verification codes without registration. Ready to host on GitHub Pages.",
    "فهرست":"Directory", "همه‌ی موارد":"All services", "سایت‌ها":"Websites", "ربات‌های تلگرام":"Telegram bots", "ایمیل مستعار":"Email aliases", "بازگشت به بالا":"Back to top",
    "TempMail Kit — فهرست ایمیل‌های فیک و موقت · متن‌باز با لایسنس MIT":"TempMail Kit — temporary email directory · Open source under the MIT license",
    "کپی شد":"Copied", "TempMail Kit — صفحه اصلی":"TempMail Kit — home", "باز کردن":"Open", "کپی آدرس":"Copy address", "کپی":"Copy"
  };
  const DYNAMIC = {
    all:["همه","All"], sites:["سایت‌ها","Websites"], bots:["ربات‌ها","Telegram bots"], alias:["ایمیل مستعار","Email aliases"],
    site:["سایت ایمیل موقت","Temporary email site"], aliasSite:["سایت · ایمیل مستعار","Website · Email alias"], bot:["ربات تلگرام","Telegram bot"],
    results:["مورد","results"], search:["جستجو:","Search:"], filter:["پاک کردن فیلتر","Clear filter"], clearAll:["پاک کردن همه","Clear all"],
    open:["باز کردن","Open"], copy:["کپی","Copy"], copied:["کپی شد ✓","Copied ✓"], noVisible:["اول جستجو یا فیلتر را پاک کن","Clear your search or filters first"],
    random:["پیشنهاد تصادفی:","Random suggestion:"], noCopy:["موردی برای کپی نیست","Nothing to copy"], copiedAll:["مورد کپی شد ✓","addresses copied ✓"],
    logo:["لوگوی","Logo of"]
  };
  let lang = "fa";
  try { if (localStorage.getItem("tempmail-language") === "en") lang = "en"; } catch (_) {}
  const originalText = new Map(), originalAttr = new Map();
  const clean = s => s.replace(/\s+/g," ").trim();
  const translateNode = n => {
    if (!originalText.has(n)) originalText.set(n,n.nodeValue);
    const original = originalText.get(n);
    if (lang === "fa") { n.nodeValue = original; return; }
    const text = clean(original);
    if (EN[text]) n.nodeValue = original.replace(text,EN[text]);
  };
  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let n; while ((n = walker.nextNode())) {
      if (!n.parentElement.closest("script,style,svg")) translateNode(n);
    }
    document.querySelectorAll("[placeholder],[title],[aria-label]").forEach(el => {
      if (!originalAttr.has(el)) originalAttr.set(el,{});
      const saved = originalAttr.get(el);
      ["placeholder","title","aria-label"].forEach(a => {
        const value = el.getAttribute(a); if (value === null) return;
        if (!(a in saved)) saved[a] = value;
        el.setAttribute(a,lang === "fa" ? saved[a] : (EN[clean(saved[a])] || saved[a]));
      });
    });
    const button = document.getElementById("lang-toggle");
    if (button) {
      button.querySelector("span").textContent = lang === "fa" ? "EN" : "فا";
      button.setAttribute("aria-label",lang === "fa" ? "Switch to English" : "تغییر زبان به فارسی");
      button.title = lang === "fa" ? "Switch to English" : "تغییر زبان به فارسی";
    }
    document.title = lang === "en" ? "TempMail Kit | Temporary Email Websites & Telegram Bots" : "TempMail Kit | لیست کامل سایت‌ها و ربات‌های ایمیل فیک (موقت)";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = lang === "en" ? "A curated directory of 78 temporary email websites and 15 Telegram bots, with instant search, quick copy, sorting and random picks." : "فهرست کامل ۷۸ سایت ایمیل موقت (ایمیل فیک) و ۱۵ ربات تلگرامی، با جستجوی فوری، کپی سریع، مرتب‌سازی و پیشنهاد تصادفی — رایگان و متن‌باز.";
  }
  window.I18N = {
    get lang() { return lang; },
    t(key) { const value = DYNAMIC[key]; return value ? value[lang === "en" ? 1 : 0] : key; },
    apply,
    toggle() { lang = lang === "fa" ? "en" : "fa"; try { localStorage.setItem("tempmail-language",lang); } catch (_) {} apply(); window.dispatchEvent(new Event("languagechange")); }
  };
  document.addEventListener("DOMContentLoaded",apply);
})();
