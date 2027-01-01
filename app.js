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
    "dropmail.me", "temp-mail.io", "tempmail.plus", "adguard.com/en/adguard-temp-mail/overview.html",
    "internxt.com/temporary-email", "mail.td", "mail.cx", "emailnator.com", "smailpro.com",
    "simplelogin.io", "33mail.com", "burnermail.io", "relay.firefox.com", "addy.io",
    "altmails.com", "erine.email", "spamgourmet.com", "atomicmail.io", "tempail.com",
    "tempr.email", "emailondeck.com", "mohmal.com", "generator.email", "emailfake.com",
    "fakemail.net", "temporarymail.com", "inboxes.com", "mailnesia.com", "tempinbox.xyz",
    "trash-mail.com", "crazymailing.com", "tempmailo.com", "tempmailo.me", "incognitomail.com",
    "tempmail100.com", "tempmail365.com", "byom.de", "tempfastmail.com", "beeinbox.com",
    "temp-mail.app", "tempmail.ing", "tempmailg.com", "mailgw.com", "tememail.org", "temporaryemail.in",
    "tempmailmaster.io", "boomlify.com", "firetempmail.com", "tmpinbox.com", "tempmail.sbs",
    "securetempmail.com", "meowmail.in", "tempmaily.co", "harakirimail.com", "bananainbox.com",
    "tenmin.app", "tmpkit.com", "tempmailportal.com", "tempinbox.dev", "1secmail.cc",
    "temppostal.com", "etempmail.com", "mytemp-mail.com", "tempmail.ninja", "eyepaste.com",
    "haribu.net", "spamdecoy.net", "throwaway.io", "inboxkitten.com", "mailsac.com",
    "mailinator.com", "moakt.com", "maildrop.cc", "10minutemail.net", "tmailor.com",
    "fakemailgenerator.com", "anonbox.net", "tempmail.lol", "fakeinbox.com", "minuteinbox.com", "mailforspam.com",
    "tempm.com", "mintemail.com", "emailtemp.org", "tmail.gg", "spambox.xyz", "tempmail.email",
    "duckduckgo.com/email", "proton.me/pass/aliases", "tempy.email", "poofy.email", "puretempmail.com",
    "mailcatch.com", "linshiyouxiang.net", "24mail.chacuo.net", "tempemail.co",
    "muellmail.com", "spoofmail.de", "tempmail.net", "burner.kiwi", "temporary-mail.net",
    "snapmail.cc", "20minutemail.com", "mail.gw", "temp-mail.now", "mailtemp.net", "tempmails.net",
    "tempmail.co", "trashmail.ws", "temp-mail.us", "emailfake.org", "tempmailer.net",
    "mailgolem.com", "tempinbox.co", "emailtemporaire.com", "fake-mail.net", "lroid.com",
    "tempmail.club", "fakemail.io", "mailtemp.io", "tempmail.monster", "temp-mail.lol",
    "emailtemporalgratis.com", "nowmymail.com", "tempmail.so", "emailtemporario.com.br",
    "smail.pw", "testmail.app", "mailslurp.com", "mailosaur.com", "ethereal.email", "putsbox.com",
    "mailper.com", "minutemail.co", "forwardemail.net", "improvmx.com", "cloaked.com", "spamex.com", "e4ward.com",
    "trashmail.com", "forwardmx.io", "fastmail.com/features/masked-email",
    "mailpoof.com", "mail-temp.com", "anonymmail.net", "tempumail.com", "temporary-email.com", "nospam.today", "emailgenerator.org", "sute.jp", "bccto.cc",
    "sharklasers.com", "temp-mail.gg", "tempmail.pw", "maildax.com", "emailtick.com",
    "mailhole.de", "m.kuku.lu", "mailtrap.io", "mailisk.com", "restmail.net", "startmail.com", "cloudflare.com/products/email-routing", "support.apple.com/en-us/105078"
  ];

  const BOTS = [
    "TempMail_org_bot", "DropmailBot", "TempMailBot", "tmpmailbot", "TapMailBBot",
    "TempMailer_bot", "fakemailbot", "mailtemprobot", "botmail_io_bot", "hidemail_bot",
    "SenthyBot", "e2tgPM_bot", "smtpbot", "etlgr_bot", "telegaemail_bot",
    "TempEmailBot", "TmpMail_bot", "TempMail_Tgbot"
  ];

  /* services that also forward to a real inbox (alias / forwarding) */
  const ALIAS = new Set([
    "adguard.com/en/adguard-temp-mail/overview.html", "simplelogin.io", "33mail.com",
    "burnermail.io", "relay.firefox.com", "addy.io", "altmails.com", "erine.email", "spamgourmet.com",
    "atomicmail.io", "mailgw.com", "duckduckgo.com/email", "proton.me/pass/aliases",
    "forwardemail.net", "improvmx.com", "cloaked.com", "spamex.com", "e4ward.com", "trashmail.com",
    "forwardmx.io", "fastmail.com/features/masked-email",
    "startmail.com", "cloudflare.com/products/email-routing", "support.apple.com/en-us/105078"
  ]);

  /* how each site is used, as "group|features":
     group    instant = a ready inbox in one click, gone after a while
              long    = an address you can keep, name yourself or come back to
              alias   = forwards to your real inbox (same as the ALIAS set)
              api     = built for developers and automated tests
     features api, domain (custom domain), life (long-lived address), reply (send / reply)
     A site missing here counts as "instant" with no features. */
  const META = {
    "mail.tm": "long|api,life",
    "temp-mail.org": "instant|api",
    "guerrillamail.com": "instant|api,reply",
    "10minutemail.com": "instant|",
    "yopmail.com": "long|life",
    "dropmail.me": "instant|api",
    "temp-mail.io": "instant|api",
    "tempmail.plus": "long|life,reply",
    "adguard.com/en/adguard-temp-mail/overview.html": "alias|",
    "internxt.com/temporary-email": "instant|",
    "mail.td": "long|api,domain,life",
    "mail.cx": "long|api,domain",
    "emailnator.com": "long|api,life",
    "smailpro.com": "long|api,life",
    "simplelogin.io": "alias|api,domain,reply,life",
    "33mail.com": "alias|domain,reply,life",
    "burnermail.io": "alias|reply,life",
    "relay.firefox.com": "alias|reply,life",
    "addy.io": "alias|api,domain,reply,life",
    "altmails.com": "alias|life",
    "erine.email": "alias|life",
    "spamgourmet.com": "alias|life",
    "atomicmail.io": "alias|domain,life",
    "tempail.com": "instant|",
    "tempr.email": "long|domain,life,reply",
    "emailondeck.com": "long|life",
    "mohmal.com": "instant|",
    "generator.email": "long|domain,life",
    "emailfake.com": "long|domain,life",
    "fakemail.net": "instant|",
    "temporarymail.com": "instant|",
    "inboxes.com": "instant|api",
    "mailnesia.com": "long|life",
    "tempinbox.xyz": "instant|api",
    "trash-mail.com": "long|life",
    "crazymailing.com": "instant|api",
    "tempmailo.com": "instant|",
    "tempmailo.me": "instant|",
    "incognitomail.com": "instant|",
    "tempmail100.com": "instant|",
    "tempmail365.com": "instant|",
    "byom.de": "long|api,life",
    "tempfastmail.com": "instant|api",
    "beeinbox.com": "instant|",
    "temp-mail.app": "instant|",
    "tempmail.ing": "instant|",
    "tempmailg.com": "long|api,domain,life",
    "mailgw.com": "alias|life",
    "tememail.org": "instant|",
    "temporaryemail.in": "instant|",
    "tempmailmaster.io": "instant|",
    "boomlify.com": "long|api,domain,life",
    "firetempmail.com": "instant|api",
    "tmpinbox.com": "instant|",
    "tempmail.sbs": "instant|",
    "securetempmail.com": "instant|api",
    "meowmail.in": "instant|api",
    "tempmaily.co": "instant|",
    "harakirimail.com": "long|life",
    "bananainbox.com": "instant|api",
    "tenmin.app": "instant|",
    "tmpkit.com": "instant|api",
    "tempmailportal.com": "instant|api",
    "tempinbox.dev": "instant|",
    "1secmail.cc": "instant|api,domain",
    "temppostal.com": "instant|api",
    "etempmail.com": "long|life",
    "mytemp-mail.com": "instant|",
    "tempmail.ninja": "instant|",
    "eyepaste.com": "long|life",
    "haribu.net": "instant|",
    "spamdecoy.net": "instant|",
    "throwaway.io": "instant|",
    "inboxkitten.com": "long|life",
    "mailsac.com": "api|api,domain",
    "mailinator.com": "api|api,domain",
    "moakt.com": "instant|",
    "maildrop.cc": "long|api,life",
    "sharklasers.com": "instant|",
    "temp-mail.gg": "instant|api",
    "tempmail.pw": "instant|",
    "maildax.com": "instant|",
    "emailtick.com": "instant|",
    "10minutemail.net": "instant|",
    "tmailor.com": "long|api,life",
    "fakemailgenerator.com": "instant|",
    "anonbox.net": "instant|",
    "tempmail.lol": "instant|api",
    "fakeinbox.com": "instant|",
    "minuteinbox.com": "instant|",
    "mailforspam.com": "long|life",
    "tempm.com": "instant|domain",
    "mintemail.com": "instant|",
    "emailtemp.org": "instant|",
    "tmail.gg": "instant|api,domain",
    "spambox.xyz": "instant|",
    "tempmail.email": "instant|",
    "duckduckgo.com/email": "alias|life",
    "proton.me/pass/aliases": "alias|domain,reply,life",
    "tempy.email": "instant|api",
    "poofy.email": "instant|api",
    "puretempmail.com": "instant|",
    "mailcatch.com": "long|life",
    "linshiyouxiang.net": "long|api,life",
    "24mail.chacuo.net": "instant|",
    "tempemail.co": "instant|",
    "muellmail.com": "long|life",
    "spoofmail.de": "long|life",
    "tempmail.net": "instant|",
    "burner.kiwi": "instant|api",
    "temporary-mail.net": "long|life",
    "snapmail.cc": "long|life",
    "20minutemail.com": "long|life",
    "mail.gw": "long|api,life",
    "temp-mail.now": "instant|",
    "mailtemp.net": "instant|",
    "tempmails.net": "instant|",
    "tempmail.co": "instant|api",
    "trashmail.ws": "instant|",
    "temp-mail.us": "instant|",
    "emailfake.org": "instant|",
    "tempmailer.net": "instant|",
    "mailgolem.com": "instant|",
    "tempinbox.co": "instant|",
    "emailtemporaire.com": "instant|",
    "fake-mail.net": "instant|",
    "lroid.com": "instant|",
    "tempmail.club": "instant|",
    "fakemail.io": "instant|",
    "mailtemp.io": "instant|",
    "tempmail.monster": "instant|",
    "temp-mail.lol": "instant|api",
    "emailtemporalgratis.com": "instant|",
    "nowmymail.com": "instant|",
    "tempmail.so": "long|api,domain,life",
    "emailtemporario.com.br": "instant|",
    "smail.pw": "instant|",
    "testmail.app": "api|api",
    "mailslurp.com": "api|api,domain,reply",
    "mailosaur.com": "api|api,domain",
    "ethereal.email": "api|api",
    "putsbox.com": "api|api",
    "mailper.com": "api|api",
    "minutemail.co": "api|api",
    "forwardemail.net": "alias|api,domain,reply,life",
    "improvmx.com": "alias|api,domain,life",
    "cloaked.com": "alias|reply,life",
    "spamex.com": "alias|life",
    "e4ward.com": "alias|domain,reply,life",
    "trashmail.com": "alias|reply,life",
    "forwardmx.io": "alias|api,domain,life",
    "fastmail.com/features/masked-email": "alias|api,domain,reply,life",
    "mailpoof.com": "instant|",
    "mail-temp.com": "instant|domain",
    "anonymmail.net": "instant|",
    "tempumail.com": "instant|",
    "temporary-email.com": "instant|",
    "nospam.today": "instant|",
    "emailgenerator.org": "instant|",
    "sute.jp": "instant|",
    "bccto.cc": "instant|",
    "mailhole.de": "instant|",
    "m.kuku.lu": "long|life,reply",
    "mailtrap.io": "api|api",
    "mailisk.com": "api|api",
    "restmail.net": "api|api",
    "startmail.com": "alias|life",
    "cloudflare.com/products/email-routing": "alias|domain,life",
    "support.apple.com/en-us/105078": "alias|life"
  };


  /* ---------- i18n ---------- */
  const LANGS = ["fa", "en"];
  const STORE_KEY = "tmk-lang";
  let lang = "fa";

  /* digits follow the language: ۷۸ in فارسی, 78 in English */
  const nf = (n) => Number(n).toLocaleString(lang === "fa" ? "fa-IR" : "en-US");

  /* plain strings, or functions for values that depend on counts or user input */
  const DICT = {
    fa: {
      "doc.title": (s, b) => `TempMail Kit | فهرست ${nf(s)} سایت ایمیل موقت و ${nf(b)} ربات تلگرام`,
      "doc.desc": (s, b) => `فهرست کامل ${nf(s)} سایت ایمیل موقت (ایمیل فیک) و ${nf(b)} ربات تلگرامی، با جستجوی فوری، کپی سریع، مرتب‌سازی و پیشنهاد تصادفی — رایگان و متن‌باز.`,
      "doc.ogTitle": "TempMail Kit | فهرست کامل ایمیل‌های فیک و موقت",
      "doc.ogDesc": (s, b) => `${nf(s)} سایت ایمیل موقت + ${nf(b)} ربات تلگرامی، یک‌جا با جستجو و کپی سریع.`,
      "skip": "پرش به فهرست",
      "brand.aria": "TempMail Kit — صفحه اصلی",
      "brand.name": "تمپ‌میل کیت",
      "brand.sub": "MATRIX TEAM · TEMP MAIL DIRECTORY",
      "search.label": "جستجو در فهرست ایمیل‌های فیک",
      "search.placeholder": "جستجو… (مثلاً mail یا yop)",
      "search.clear": "پاک کردن جستجو",
      "nav.aria": "ناوبری",
      "nav.gallery": "گالری",
      "gh.open": "· متن‌باز",
      "lang.group": "زبان",
      "menu.open": "باز کردن منو",
      "menu.close": "بستن منو",
      "drawer.aria": "منوی موبایل",
      "drawer.cats": "دسته‌بندی",
      "drawer.feats": "امکانات",
      "drawer.links": "پیوندها",
      "drawer.gallery": "گالری ایمیل‌های فیک",
      "drawer.github": "مخزن گیت‌هاب",
      "drawer.matrix": "سایت Matrix Team",
      "hero.kicker": "رایگان و متن‌باز · بدون ثبت‌نام",
      "hero.title": "ایمیل موقت و فیک، <em>همه در یک جا</em>",
      "hero.text": "فهرست زنده‌ای از <strong>سایت‌ها و ربات‌های تلگرامی</strong> برای ساخت ایمیل موقت. سریع جستجو کن، آدرس را با یک کلیک کپی کن و بدون ثبت‌نام شروع کن.",
      "hero.browse": "مرور فهرست",
      "hero.random": "ایمیل تصادفی",
      "stat.all": "مجموع موارد",
      "stat.sites": "سایت ایمیل موقت",
      "stat.bots": "ربات تلگرام",
      "stat.alias": "مستعار / فوروارد",
      "stat.instant": "صندوق فوری",
      "stat.long": "آدرس ماندگار",
      "stat.api": "API و تست",
      "stat.aria": "آمار فهرست؛ برای فیلتر روی هر عدد بزنید",
      "stat.checked": "بررسی زنده‌بودن: ۱۰ دی ۱۴۰۵",
      "tag.search": "جستجوی فوری",
      "tag.copy": "کپی با یک کلیک",
      "tag.lang": "رابط فارسی و انگلیسی",
      "warn.title": "پیش از استفاده بخوانید",
      "warn.text": "از ایمیل موقت برای اطلاعات حساس (بانک، حساب‌های مهم، بازیابی رمز عبور) استفاده نکنید؛ صندوق ورودی این سرویس‌ها معمولاً عمومی است و هر کسی با داشتن آدرس می‌تواند پیام‌ها را ببیند. برخی سایت‌ها هم ممکن است موقتاً در دسترس نباشند یا دامنه‌شان مسدود شده باشد.",
      "warn.chip": "صندوق ورودی عمومی است؛ اطلاعات حساس نفرستید",
      "intro.aria": "راهنمای استفاده",
      "intro1.t": "دنبال سرویس مناسب بگرد",
      "intro1.d": "نام دامنه یا ربات را در جستجو بنویس یا با دسته‌بندی‌ها فهرست را باریک‌تر کن.",
      "intro2.t": "آدرس را کپی کن",
      "intro2.d": "با یک کلیک آدرس سایت یا نام ربات را کپی کن و مستقیم بازش کن.",
      "intro3.t": "موقت استفاده کن",
      "intro3.d": "برای کد تأیید یا ثبت‌نام‌های کم‌اهمیت استفاده کن و اطلاعات حساس نفرست.",
      "gal.kicker": "کاوش در دایرکتوری",
      "gal.title": "گالری ایمیل‌های فیک",
      "gal.sub": "روی هر کارت بزنید تا سایت باز شود؛ آیکون کپی، آدرس را سریع کپی می‌کند.",
      "gal.hint": "کلید / یا Ctrl+K برای جستجو · Esc برای پاک کردن · روی موبایل کارت را لمس کنید",
      "cats.aria": "فیلتر دسته‌بندی",
      "sort.aria": "مرتب‌سازی",
      "sort.default": "مرتب‌سازی: بر اساس دسته",
      "sort.az": "نام: A تا Z",
      "sort.za": "نام: Z تا A",
      "sort.popular": "محبوب‌ترین‌ها اول",
      "sort.new": "تازه‌اضافه‌شده‌ها اول",
      "card.popular": "پرکاربرد",
      "card.new": "جدید",
      "copyAll.title": "کپی همه‌ی موارد نمایش‌داده‌شده",
      "copyAll.label": "کپی همه",
      "random.label": "پیشنهاد تصادفی",
      "empty.title": "موردی پیدا نشد",
      "empty.text": "عبارت جستجو یا فیلترها را تغییر بده.",
      "empty.suggest": "سرویسی جا افتاده؟ در گیت‌هاب پیشنهاد بده",
      "empty.reset": "پاک کردن جستجو و فیلتر",
      "empty.for": (q) => `چیزی برای «${q}» پیدا نشد.`,
      "empty.forCat": (q) => `در این دسته چیزی برای «${q}» پیدا نشد.`,
      "empty.cat": "در این دسته موردی نیست.",
      "empty.forFeat": (q, f) => `چیزی برای «${q}» با امکانات ${f} پیدا نشد.`,
      "empty.feat": (f) => `با امکانات ${f} موردی پیدا نشد.`,
      "empty.catFeat": (c, f) => `در «${c}» با امکانات ${f} موردی پیدا نشد.`,
      "empty.forCatFeat": (q, c, f) => `برای «${q}» در «${c}» با امکانات ${f} موردی پیدا نشد.`,
      "card.open": "باز کردن",
      "card.copy": "کپی",
      "card.copyTitle": "کپی آدرس",
      "card.openAria": (x) => "باز کردن " + x,
      "card.logoAlt": (x) => "لوگوی " + x,
      "cat.all": "همه",
      "cat.sites": "سایت‌ها",
      "cat.bots": "ربات‌ها",
      "cat.alias": "ایمیل مستعار",
      "cat.instant": "صندوق فوری",
      "cat.long": "آدرس ماندگار",
      "cat.api": "API و تست",
      "feats.aria": "فیلتر امکانات",
      "feats.label": "امکانات:",
      "feat.api": "API",
      "feat.domain": "دامنه‌ی شخصی",
      "feat.life": "ماندگار",
      "feat.reply": "ارسال و پاسخ",
      "grp.instant": "صندوق فوری",
      "grp.instant.d": "با باز کردن سایت یک آدرس آماده است؛ برای کد تأیید و ثبت‌نام یک‌باره.",
      "grp.long": "آدرس ماندگار و نام دلخواه",
      "grp.long.d": "آدرس را خودتان انتخاب می‌کنید یا بعداً به همان صندوق برمی‌گردید.",
      "grp.alias": "مستعار و فوروارد",
      "grp.alias.d": "نامه‌ها را به صندوق واقعی شما می‌فرستند و هر وقت خواستید خاموش می‌شوند.",
      "grp.api": "API و تست توسعه‌دهنده",
      "grp.api.d": "صندوق‌های قابل برنامه‌نویسی برای تست خودکار ثبت‌نام و کد یک‌بارمصرف.",
      "grp.bots": "ربات‌های تلگرام",
      "grp.bots.d": "ایمیل موقت بدون خروج از تلگرام.",
      "grp.count": (n) => `${nf(n)} مورد`,
      "picks.title": "پیشنهادهای برتر",
      "picks.sub": "اگر وقت ندارید، از این‌ها شروع کنید",
      "picks.aria": "پیشنهادهای برتر",
      "item.site": "سایت ایمیل موقت",
      "item.alias": "مستعار / فوروارد",
      "item.instant": "صندوق فوری",
      "item.long": "آدرس ماندگار",
      "item.api": "API و تست",
      "item.bot": "ربات تلگرام",
      "res.count": (n) => `<b>${nf(n)}</b> مورد`,
      "res.search": (q) => `جستجو: «${q}»`,
      "res.clearFilter": "پاک کردن فیلتر",
      "res.clearSort": "پاک کردن مرتب‌سازی",
      "res.clearAll": "پاک کردن همه",
      "res.copyLink": "کپی لینک",
      "toast.copied": "کپی شد",
      "toast.linkCopied": "لینک کپی شد ✓",
      "toast.copiedItem": (x) => "کپی شد ✓ " + x,
      "toast.copiedN": (n) => `${nf(n)} مورد کپی شد ✓`,
      "toast.random": (x) => "پیشنهاد تصادفی: " + x,
      "toast.clearFirst": "اول جستجو یا فیلتر را پاک کن",
      "toast.nothing": "موردی برای کپی نیست",
      "toast.copyFail": "کپی نشد؛ مرورگر دسترسی کلیپ‌بورد را نداد. آدرس را دستی انتخاب کنید.",
      "ft.desc": "فهرست رایگان و متن‌باز سایت‌ها و ربات‌های ایمیل موقت — مناسب دریافت کد تأیید و ثبت‌نام‌های سریع، بدون نیاز به حساب کاربری.",
      "ft.browse": "فهرست",
      "ft.all": "همه‌ی موارد",
      "ft.sites": "سایت‌ها",
      "ft.bots": "ربات‌های تلگرام",
      "ft.alias": "ایمیل مستعار",
      "ft.instant": "صندوق فوری",
      "ft.long": "آدرس ماندگار",
      "ft.api": "API و تست",
      "ft.links": "پیوندها",
      "ft.github": "مخزن گیت‌هاب",
      "ft.matrix": "سایت Matrix Team",
      "ft.top": "بازگشت به بالا",
      "ft.suggest": "پیشنهاد سرویس یا گزارش لینک خراب",
      "ft.copy": "TempMail Kit — فهرست ایمیل‌های فیک و موقت · متن‌باز با لایسنس MIT",
      "fab.top": "بازگشت به بالا",
      "net.offline": "آفلاین هستید؛ شاید لوگوها و فونت‌ها بارگذاری نشوند.",
      "net.online": "دوباره آنلاین شدید.",
      "net.loading": "در حال بارگذاری لوگوها…"
    },
    en: {
      "doc.title": (s, b) => `TempMail Kit | ${nf(s)} disposable email sites & ${nf(b)} Telegram bots`,
      "doc.desc": (s, b) => `Full list of ${nf(s)} temporary (disposable) email sites and ${nf(b)} Telegram bots, with instant search, quick copy, sorting and random picks. Free and open source.`,
      "doc.ogTitle": "TempMail Kit | Disposable and temporary email directory",
      "doc.ogDesc": (s, b) => `${nf(s)} temp-mail sites + ${nf(b)} Telegram bots in one place, with search and quick copy.`,
      "skip": "Skip to the list",
      "brand.aria": "TempMail Kit — home",
      "brand.name": "TempMail Kit",
      "brand.sub": "MATRIX TEAM · TEMP MAIL DIRECTORY",
      "search.label": "Search the disposable email list",
      "search.placeholder": "Search… (e.g. mail or yop)",
      "search.clear": "Clear search",
      "nav.aria": "Main navigation",
      "nav.gallery": "Gallery",
      "gh.open": "· Open source",
      "lang.group": "Language",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "drawer.aria": "Mobile menu",
      "drawer.cats": "Categories",
      "drawer.feats": "Features",
      "drawer.links": "Links",
      "drawer.gallery": "Disposable email gallery",
      "drawer.github": "GitHub repository",
      "drawer.matrix": "Matrix Team website",
      "hero.kicker": "FREE & OPEN SOURCE · NO SIGN-UP",
      "hero.title": "Disposable and temporary email, <em>all in one place</em>",
      "hero.text": "A live directory of <strong>websites and Telegram bots</strong> that create temporary email addresses. Search instantly, copy an address with one click, and start without signing up or installing anything.",
      "hero.browse": "Browse the list",
      "hero.random": "Random pick",
      "stat.all": "All items",
      "stat.sites": "Temp-mail sites",
      "stat.bots": "Telegram bots",
      "stat.alias": "Alias / forwarding",
      "stat.instant": "Instant inbox",
      "stat.long": "Long-lived",
      "stat.api": "API & testing",
      "stat.aria": "Directory stats; tap a number to filter",
      "stat.checked": "Liveness checked: 31 Dec 2026",
      "tag.search": "Instant search",
      "tag.copy": "One-click copy",
      "tag.lang": "Persian & English UI",
      "warn.title": "Read this before you use it",
      "warn.text": "Never use disposable email for sensitive things such as banking, important accounts or password recovery. Inboxes on these services are usually public, so anyone who knows the address can read the messages. Some sites may also be temporarily down, or their domains may be blocked by your network or other services.",
      "warn.chip": "Public inbox: never send sensitive data",
      "intro.aria": "How to use",
      "intro1.t": "Find a service",
      "intro1.d": "Type a domain or bot name in the search box, or narrow the list with the category filters.",
      "intro2.t": "Copy the address",
      "intro2.d": "Copy a site address or bot username with one click, then open it straight away.",
      "intro3.t": "Use it briefly",
      "intro3.d": "Use it for verification codes or low-risk sign-ups. Never send personal or sensitive data.",
      "gal.kicker": "Explore the directory",
      "gal.title": "Disposable email gallery",
      "gal.sub": "Click a card to open the site, or press Copy to copy its address instantly.",
      "gal.hint": "Press / or Ctrl+K to search · Esc clears · on mobile, tap a card",
      "cats.aria": "Filter by category",
      "sort.aria": "Sort",
      "sort.default": "Sort: by category",
      "sort.az": "Name: A to Z",
      "sort.za": "Name: Z to A",
      "sort.popular": "Popular first",
      "sort.new": "Newest first",
      "card.popular": "Popular",
      "card.new": "New",
      "copyAll.title": "Copy all visible items",
      "copyAll.label": "Copy all",
      "random.label": "Random pick",
      "empty.title": "Nothing found",
      "empty.text": "Try a different search term or filter.",
      "empty.suggest": "Missing a service? Suggest it on GitHub",
      "empty.reset": "Clear search and filters",
      "empty.for": (q) => `Nothing matches “${q}”.`,
      "empty.forCat": (q) => `Nothing matches “${q}” in this category.`,
      "empty.cat": "Nothing in this category.",
      "empty.forFeat": (q, f) => `Nothing matches “${q}” with ${f}.`,
      "empty.feat": (f) => `No service has ${f}.`,
      "empty.catFeat": (c, f) => `Nothing in ${c} has ${f}.`,
      "empty.forCatFeat": (q, c, f) => `Nothing matches “${q}” in ${c} with ${f}.`,
      "card.open": "Open",
      "card.copy": "Copy",
      "card.copyTitle": "Copy address",
      "card.openAria": (x) => "Open " + x,
      "card.logoAlt": (x) => x + " logo",
      "cat.all": "All",
      "cat.sites": "Sites",
      "cat.bots": "Bots",
      "cat.alias": "Aliases",
      "cat.instant": "Instant",
      "cat.long": "Long-lived",
      "cat.api": "API & testing",
      "feats.aria": "Filter by feature",
      "feats.label": "Features:",
      "feat.api": "API",
      "feat.domain": "Custom domain",
      "feat.life": "Long-lived",
      "feat.reply": "Send & reply",
      "grp.instant": "Instant inbox",
      "grp.instant.d": "An address is ready as soon as the site opens; for one-off codes and sign-ups.",
      "grp.long": "Long-lived & custom address",
      "grp.long.d": "Pick your own name or come back to the same inbox later.",
      "grp.alias": "Alias & forwarding",
      "grp.alias.d": "Forward mail to your real inbox and switch an address off whenever you like.",
      "grp.api": "API & developer testing",
      "grp.api.d": "Programmable inboxes for automated sign-up and one-time-code tests.",
      "grp.bots": "Telegram bots",
      "grp.bots.d": "Temporary email without leaving Telegram.",
      "grp.count": (n) => `${nf(n)} ${n === 1 ? "item" : "items"}`,
      "picks.title": "Top picks",
      "picks.sub": "Short on time? Start with these",
      "picks.aria": "Top picks",
      "item.site": "Temp-mail site",
      "item.alias": "Alias / forwarding",
      "item.instant": "Instant inbox",
      "item.long": "Long-lived address",
      "item.api": "API & testing",
      "item.bot": "Telegram bot",
      "res.count": (n) => `<b>${nf(n)}</b> ${n === 1 ? "item" : "items"}`,
      "res.search": (q) => `Search: “${q}”`,
      "res.clearFilter": "Clear filter",
      "res.clearSort": "Clear sort",
      "res.clearAll": "Clear all",
      "res.copyLink": "Copy link",
      "toast.copied": "Copied",
      "toast.linkCopied": "Link copied ✓",
      "toast.copiedItem": (x) => "Copied ✓ " + x,
      "toast.copiedN": (n) => `${nf(n)} ${n === 1 ? "item" : "items"} copied ✓`,
      "toast.random": (x) => "Random pick: " + x,
      "toast.clearFirst": "Clear the search or filter first",
      "toast.nothing": "Nothing to copy",
      "toast.copyFail": "Copy failed: the browser blocked the clipboard. Select the address by hand.",
      "ft.desc": "A free, open-source directory of temporary email sites and Telegram bots. Handy for verification codes and quick sign-ups, with no account needed.",
      "ft.browse": "Browse",
      "ft.all": "All items",
      "ft.sites": "Sites",
      "ft.bots": "Telegram bots",
      "ft.alias": "Aliases",
      "ft.instant": "Instant inbox",
      "ft.long": "Long-lived",
      "ft.api": "API & testing",
      "ft.links": "Links",
      "ft.github": "GitHub repository",
      "ft.matrix": "Matrix Team website",
      "ft.top": "Back to top",
      "ft.suggest": "Suggest a service or report a dead link",
      "ft.copy": "TempMail Kit — disposable & temporary email directory · open source under the MIT license",
      "fab.top": "Back to top",
      "net.offline": "You are offline; logos and fonts may not load.",
      "net.online": "You are back online.",
      "net.loading": "Loading logos…"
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
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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
    .replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/ة/g, "ه").replace(/[أإآٱ]/g, "ا").replace(/ؤ/g, "و").replace(/ئ/g, "ی")
    .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
    .replace(/[\u200c\u200d\u200e\u200f\u0640\u00ad]/g, "")
    .replace(/\s+/g, " ").trim();
  const compact = (s) => s.replace(/[\s.\-_@]+/g, "");

  /* ---------- build items ---------- */
  let seq = 0;
  /* extra search words per kind, in both languages */
  const KIND_WORDS = {
    bot: "telegram t.me ربات تلگرام",
    alias: "alias forwarding مستعار فوروارد site website سایت وب‌سایت",
    site: "site website سایت وب‌سایت"
  };
  /* the groups a card can sit in, in the order the sections show them */
  const GROUPS = ["instant", "long", "alias", "api", "bots"];
  const GROUP_WORDS = {
    instant: "instant inbox فوری",
    long: "long-lived custom address ماندگار نام دلخواه",
    alias: "",
    api: "api developer testing توسعه‌دهنده تست",
    bots: ""
  };
  const FEATS = ["api", "domain", "life", "reply"];
  const FEAT_WORDS = {
    api: "api",
    domain: "custom domain دامنه شخصی",
    life: "long-lived ماندگار",
    reply: "send reply ارسال پاسخ"
  };
  const parseMeta = (name) => {
    const [group, feats] = (META[name] || "instant|").split("|");
    return { group, feats: feats ? feats.split(",").filter((f) => FEATS.includes(f)) : [] };
  };
  /* well-known services: they get a small badge and come first in the
     "popular" sort. The list order is the ranking, so it stays stable. */
  const POPULAR = [
    "mail.tm", "temp-mail.org", "guerrillamail.com", "10minutemail.com", "yopmail.com",
    "dropmail.me", "temp-mail.io", "tempmail.plus", "mail.cx", "emailnator.com",
    "maildrop.cc", "mailinator.com", "simplelogin.io", "duckduckgo.com/email", "addy.io",
    "relay.firefox.com", "mailsac.com", "tempmail.lol", "mail.gw", "DropmailBot"
  ];
  /* the top picks row: a short, hand-picked start for people in a hurry */
  const PICKS = [
    { name: "mail.tm", fa: "API رایگان و صندوق با رمز", en: "Free API, password-protected inbox" },
    { name: "temp-mail.org", fa: "شناخته‌شده‌ترین، با اپ موبایل", en: "The best known, with mobile apps" },
    { name: "guerrillamail.com", fa: "ارسال و پاسخ، فعال از ۲۰۰۶", en: "Send and reply, running since 2006" },
    { name: "yopmail.com", fa: "هر نامی، بدون ساختن صندوق", en: "Any name, no inbox to create" },
    { name: "simplelogin.io", fa: "مستعار متن‌باز با پاسخ", en: "Open-source aliases with reply" },
    { name: "duckduckgo.com/email", fa: "فوروارد رایگان و حذف ردیاب", en: "Free forwarding that strips trackers" },
    { name: "mailsac.com", fa: "API و صندوق عمومی برای تست", en: "API and public inboxes for tests" },
    { name: "DropmailBot", fa: "ایمیل موقت داخل تلگرام", en: "Temporary email inside Telegram" }
  ];
  const POP_RANK = new Map(POPULAR.map((n, i) => [n, i]));
  /* entries added in the latest data update: they get a "New" badge and come
     first in the "newest" sort, in this order. Clear the list (or replace it)
     on the next update so the badge keeps meaning "recently added". */
  const NEW = [
    "mailpoof.com", "mail-temp.com", "anonymmail.net", "tempumail.com", "temporary-email.com",
    "nospam.today", "emailgenerator.org", "sute.jp", "bccto.cc", "mailhole.de", "m.kuku.lu",
    "mailtrap.io", "mailisk.com", "restmail.net", "startmail.com",
    "cloudflare.com/products/email-routing", "support.apple.com/en-us/105078",
    "TempEmailBot", "TmpMail_bot", "TempMail_Tgbot"
  ];
  const NEW_RANK = new Map(NEW.map((n, i) => [n, i]));
  /* the sort options, in the order of the select (also the slide direction) */
  const SORTS = ["default", "new", "popular", "az", "za"];
  /* the words of a card's own label and feature tags, in both languages, as
     whole words. A search for the text printed on a card ("صندوق فوری",
     "Alias / forwarding", "Send & reply") then finds its items, while a
     common word inside a longer label ("mail" in "Temp-mail site") does not
     spread to every card */
  const labelTokens = (keys) => new Set(
    normalize(keys.map((k) => [DICT.fa[k], DICT.en[k]]).flat().filter((v) => typeof v === "string").join(" "))
      .split(" ").filter((w) => /[\p{L}\p{N}]/u.test(w))
  );
  /* the kind word is in the search text but not shown, so a match on it
     gets no highlight (there is nothing on the card to mark) */
  const makeItem = (o) => {
    const kind = o.type === "bot" ? "bot" : o.alias ? "alias" : "site";
    const meta = o.type === "bot" ? { group: "bots", feats: [] } : parseMeta(o.name);
    /* the ALIAS set decides the alias group, so the two can never disagree */
    const group = o.type === "bot" ? "bots" : o.alias ? "alias" : meta.group === "alias" ? "instant" : meta.group;
    /* the words a card actually shows; the label is translated at use time,
       so a language switch keeps this correct */
    const shown = o.name + " " + o.display + " " + (kind === "bot" ? "t.me " : "") + o.host;
    const hay = normalize(shown + " " + KIND_WORDS[kind] + " " + GROUP_WORDS[group] + " " + meta.feats.map((f) => FEAT_WORDS[f]).join(" "));
    const labelKey = kind === "bot" ? "item.bot" : "item." + group;
    const fresh = NEW_RANK.has(o.name) ? NEW_RANK.get(o.name) : Infinity;
    /* the "New" badge is printed on the card too, so a search for it returns
       only the cards that show that badge */
    const tokens = labelTokens([labelKey, ...meta.feats.map((f) => "feat." + f), ...(fresh !== Infinity ? ["card.new"] : [])]);
    return Object.assign(o, { hay, hayC: compact(hay), tokens, shown: normalize(shown), labelKey, kind, group, feats: meta.feats, pop: POP_RANK.has(o.name) ? POP_RANK.get(o.name) : Infinity, fresh });
  };
  /* true when the word is part of the text on the card, so it can be marked */
  const shownHas = (it, w) => (it.shown + " " + normalize(t(it.labelKey))).includes(w);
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

  /* the chip row: every group gets a chip. "sites" (every website) stays a
     valid filter for links and the footer, without a chip of its own */
  const CATS = [
    { key: "all",     icon: "i-layers" },
    { key: "instant", icon: "i-bolt"   },
    { key: "long",    icon: "i-key"    },
    { key: "alias",   icon: "i-mail"   },
    { key: "api",     icon: "i-code"   },
    { key: "bots",    icon: "i-bot"    }
  ];
  const CAT_KEYS = ["all", "sites", "instant", "long", "alias", "api", "bots"];
  const GROUP_ICON = { instant: "i-bolt", long: "i-key", alias: "i-mail", api: "i-code", bots: "i-bot" };

  const itemLabel = (it) => t(it.labelKey);

  const inCat = (it, cat) =>
    cat === "all" ? true :
    cat === "sites" ? it.type === "site" :
    cat === "bots" ? it.type === "bot" :
    cat === "alias" ? it.alias :
    it.group === cat;
  /* every chosen feature must be on the item (AND) */
  const hasFeats = (it, feats) => feats.every((f) => it.feats.includes(f));

  /* ---------- state ---------- */
  const state = { q: "", raw: "", cat: "all", sort: "default", feats: [] };

  /* ---------- card template ---------- */
  /* wrap the typed words in <mark>, so people see why a card matched.
     Escapes every piece, and only marks literal runs of the raw query. */
  function markText(text, words) {
    if (!words.length) return esc(text);
    /* match on the plain text, then escape each piece: never mark inside an entity.
       Only use the normalized text when its length is unchanged, so offsets stay valid */
    const norm = normalize(text);
    const hay = norm.length === text.length ? norm : text.toLowerCase();
    const re = new RegExp("(" + words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
    let out = "", last = 0, m;
    while ((m = re.exec(hay))) {
      out += esc(text.slice(last, m.index)) + "<mark>" + esc(text.slice(m.index, m.index + m[0].length)) + "</mark>";
      last = m.index + m[0].length;
      if (m.index === re.lastIndex) re.lastIndex++;
    }
    return out + esc(text.slice(last));
  }
  function markMatch(text, it) {
    const raw = state.raw;
    if (!raw) return esc(text);
    /* use the same normalized words as the search (ي→ی, ك→ک, digits), so a card
       that matched also shows why; one-letter words still mark a hit, and a
       word that only matched the hidden kind text is skipped */
    const words = normalize(raw).split(" ").filter((w) => w.length > 0 && (!it || shownHas(it, w)));
    return markText(text, words);
  }
  /* the typed words as the search sees them, for the card label and tags */
  const rawWords = () => (state.raw ? normalize(state.raw).split(" ").filter(Boolean) : []);
  /* a card can match on its category label ("صندوق فوری", "Alias /
     forwarding") instead of its name: mark the word where it is shown, or
     the match looks random */
  function markLabel(text) {
    const norm = normalize(text);
    const words = rawWords().filter((w) => norm.includes(w));
    return words.length ? markText(text, words) : esc(text);
  }
  /* a feature tag is one or two words: mark the whole tag when the search
     names it, which also covers a ZWNJ label like "دامنه‌ی شخصی" */
  function markTag(f) {
    const text = t("feat." + f);
    return rawWords().some((w) => normalize(text).includes(w)) ? `<mark>${esc(text)}</mark>` : esc(text);
  }

  function cardHTML(it, i) {
    const open = t("card.open");
    const figure = it.type === "bot"
      ? `<svg class="bot-ic" aria-hidden="true"><use href="#i-bot"/></svg>`
      : `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(it.host)}&sz=128" alt="${esc(t("card.logoAlt", it.host))}" loading="lazy" decoding="async" data-letter="${esc(it.host[0].toUpperCase())}">`;
    return `<article class="card" data-id="${it.id}" data-name="${esc(it.display)}" tabindex="-1" style="animation-delay:${Math.min(i * 12, 360)}ms;--i:${Math.min(i, 12)}">
      <a class="card-link" href="${it.href}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("card.openAria", it.display))}"></a>
      <div class="tile ld">${figure}</div>
      <div class="quick">
        <a href="${it.href}" target="_blank" rel="noopener noreferrer" title="${esc(open)}" aria-label="${esc(t("card.openAria", it.display))}">${icon("i-open")}<span class="quick-t">${esc(open)}</span></a>
        <button type="button" data-copy="${esc(it.display)}" title="${esc(t("card.copyTitle"))}" aria-label="${esc(t("card.copyTitle"))}">${icon("i-copy")}<span class="quick-t">${esc(t("card.copy"))}</span></button>
      </div>
      <div class="card-meta">
        <span class="card-name" title="${esc(it.display)}">${markMatch(it.display, it)}</span>
        <span class="card-cat">${it.type === "bot" ? '<span class="v">🤖</span> ' : ""}${markLabel(itemLabel(it))}${it.pop !== Infinity ? `<span class="pop" title="${esc(t("card.popular"))}">★</span>` : ""}</span>
        ${it.feats.length || it.fresh !== Infinity ? `<span class="card-tags">${it.fresh !== Infinity ? `<span class="new">${markLabel(t("card.new"))}</span>` : ""}${it.feats.map((f) => `<i class="ftag${state.feats.includes(f) ? " on" : ""}" data-f="${f}">${markTag(f)}</i>`).join("")}</span>` : ""}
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
  /* every typed word must match (AND): "guerrilla mail" finds guerrillamail.com,
     and each word may match in the plain text or in the compact form ("drop mail" -> dropmail) */
  const queryWords = () => state.q.split(" ").filter(Boolean);
  /* a word with a letter or a digit searches the text; a symbol-only word
     ("@", "-", "/", "&") only says what symbol the card shows */
  const WORD_CHAR = /[\p{L}\p{N}]/u;
  const matchesWords = (it, words) => {
    /* next to real words a lone symbol is ignored, so a label copied from a
       card ("Alias / forwarding", "API & testing") still finds its items;
       on its own it has to match, so "@" finds the bots and "-" the
       hyphenated names */
    const real = words.filter((w) => WORD_CHAR.test(w));
    return (real.length ? real : words).every((w) => {
      /* a word made only of separators ("@", ".", "-") compacts to an empty
         string, which every hayC includes: guard it, or such a query matches all */
      const cw = compact(w);
      return it.hay.includes(w) || it.tokens.has(w) || (cw !== "" && it.hayC.includes(cw));
    });
  };
  /* how many items each category holds for the current search; with no search
     these are the plain data counts */
  /* feats: the feature filters to apply (the plain totals pass none) */
  function catCounts(words, feats = state.feats) {
    const n = (cat) => ITEMS.filter((it) => inCat(it, cat) && hasFeats(it, feats) && matchesWords(it, words)).length;
    const out = {};
    CAT_KEYS.forEach((k) => { out[k] = n(k); });
    return out;
  }
  /* how many items each feature chip would leave, on top of the search,
     the category and the features already chosen */
  function featCounts() {
    const words = queryWords();
    const out = {};
    FEATS.forEach((f) => {
      const fs = state.feats.includes(f) ? state.feats : [...state.feats, f];
      out[f] = ITEMS.filter((it) => inCat(it, state.cat) && hasFeats(it, fs) && matchesWords(it, words)).length;
    });
    return out;
  }
  /* the default order is the sectioned view: groups in a fixed order, and the
     data order inside each group */
  const sectioned = () => state.sort === "default";
  function visibleItems() {
    const words = queryWords();
    let list = ITEMS.filter((it) => inCat(it, state.cat) && hasFeats(it, state.feats) && matchesWords(it, words));
    if (sectioned()) list = [...list].sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.id - b.id);
    /* sort with the page language, so digits and letters order the same way in both UI languages */
    if (state.sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name, lang));
    if (state.sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name, lang));
    if (state.sort === "popular") list = [...list].sort((a, b) => a.pop - b.pop || a.name.localeCompare(b.name, lang));
    /* newest first: the latest additions in their listed order, then the rest by category */
    if (state.sort === "new") list = [...list].sort((a, b) => a.fresh - b.fresh || GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.id - b.id);
    return list;
  }

  /* fade edge only where more chips are hidden (works in both directions) */
  function updateCatsMask() {
    const cats = $("#cats");
    if (!cats) return;
    const atEnd = Math.abs(cats.scrollLeft) + cats.clientWidth >= cats.scrollWidth - 8;
    cats.classList.toggle("at-end", atEnd || cats.scrollWidth <= cats.clientWidth);
  }

  /* the same fade for the feature row: on phones the row scrolls sideways, so
     the cut edge has to look like there is more to the side */
  function updateFeatsMask() {
    const feats = $("#feats");
    if (!feats) return;
    const atEnd = Math.abs(feats.scrollLeft) + feats.clientWidth >= feats.scrollWidth - 8;
    feats.classList.toggle("at-end", atEnd || feats.scrollWidth <= feats.clientWidth);
  }

  /* keep the active category chip visible inside its horizontal scroller
     (phones), without moving the page. Uses rect deltas so it works in RTL too. */
  function revealActiveCat() {
    const cats = $("#cats");
    const chip = cats && cats.querySelector(".cat.on");
    if (!cats || !chip) return;
    const r = cats.getBoundingClientRect(), c = chip.getBoundingClientRect();
    if (r.width === 0) return;
    const delta = c.left < r.left ? c.left - r.left - 8 : c.right > r.right ? c.right - r.right + 8 : 0;
    if (!delta) return;
    if (typeof cats.scrollBy === "function") {
      cats.scrollBy({ left: delta, behavior: reducedMotion ? "auto" : "smooth" });
    } else {
      cats.scrollLeft += delta;
    }
  }

  /* keep a feature chip visible inside its horizontal scroller (phones),
     without moving the page. Uses rect deltas so it works in RTL too. */
  function revealFeatChip(chip) {
    const feats = $("#feats");
    if (!feats || !chip) return;
    const r = feats.getBoundingClientRect(), c = chip.getBoundingClientRect();
    if (r.width === 0) return;
    const delta = c.left < r.left ? c.left - r.left - 8 : c.right > r.right ? c.right - r.right + 8 : 0;
    if (!delta) return;
    if (typeof feats.scrollBy === "function") {
      feats.scrollBy({ left: delta, behavior: reducedMotion ? "auto" : "smooth" });
    } else {
      feats.scrollLeft += delta;
    }
    updateFeatsMask();
  }

  /* a short pop on the feature chip that just turned on, so the new filter is
     easy to see; off with reduced motion */
  function popActiveFeat(f) {
    if (reducedMotion) return;
    const chip = $(`#feats [data-feat="${f}"]`);
    if (!chip) return;
    chip.classList.remove("pop");
    void chip.offsetWidth;
    chip.classList.add("pop");
    clearTimeout(chip._popTimer);
    chip._popTimer = setTimeout(() => chip.classList.remove("pop"), 360);
  }

  /* a short pop on the active chip, so a category change is easy to see */
  function popActiveCat() {
    if (reducedMotion) return;
    const chip = $("#cats .cat.on");
    if (!chip) return;
    chip.classList.remove("pop");
    void chip.offsetWidth;
    chip.classList.add("pop");
    clearTimeout(chip._popTimer);
    chip._popTimer = setTimeout(() => chip.classList.remove("pop"), 320);
  }

  /* a short step pulse on a card that took focus with the arrow keys */
  function flashStep(card) {
    if (!card) return;
    card.classList.remove("stepping");
    void card.offsetWidth;
    card.classList.add("stepping");
    clearTimeout(card._stepTimer);
    card._stepTimer = setTimeout(() => card.classList.remove("stepping"), 380);
  }

  function renderCats() {
    /* the hero and footer numbers always count the whole list; the chip numbers
       count the matches for the current search (kept in step by updateCatCounts) */
    const totals = catCounts([], []);
    const counts = catCounts(queryWords());
    /* rebuilding the chips drops keyboard focus: remember which one had it */
    const focusEl = document.activeElement;
    const focusCat = focusEl && focusEl.closest ? focusEl.closest("#cats .cat, #drawer-cats button") : null;
    const focusKey = focusCat ? focusCat.dataset.cat : null;
    const focusDrawer = !!(focusCat && focusCat.closest("#drawer-cats"));
    $("#cats").innerHTML = CATS.map((c) => `
      <button class="cat${state.cat === c.key ? " on" : ""}" data-cat="${c.key}"
              aria-pressed="${state.cat === c.key}" type="button">
        ${icon(c.icon)}${t("cat." + c.key)}<em>${nf(counts[c.key])}</em>
      </button>`).join("");
    $("#drawer-cats").innerHTML = CATS.map((c) => `
      <button class="${state.cat === c.key ? "on" : ""}" data-cat="${c.key}" aria-pressed="${state.cat === c.key}" type="button">
        ${t("cat." + c.key)}<em>${nf(counts[c.key])}</em>
      </button>`).join("");
    renderFeats();
    if (focusKey) {
      const again = (focusDrawer ? $("#drawer-cats") : $("#cats"))?.querySelector(`[data-cat="${focusKey}"]`);
      if (again) again.focus({ preventScroll: true });
    }
    /* hero / footer counters: always filled from the live data arrays */
    const setText = (sel, v) => { const el = $(sel); if (el) el.textContent = v; };
    /* the hero numbers count up once on first load, then set directly */
    if (!statsCounted) {
      statsCounted = true;
      CAT_KEYS.forEach((k) => countUp($("#chip-" + k), totals[k]));
    } else {
      CAT_KEYS.forEach((k) => setText("#chip-" + k, nf(totals[k])));
    }
    CAT_KEYS.forEach((k) => setText("#ft-" + k, nf(totals[k])));
  }

  /* the feature chips: toggles that narrow any category (AND), each with the
     number of items it would leave. The mobile menu shows the same toggles, so
     the filters stay in reach on a phone where the toolbar scrolls away. */
  function renderFeats() {
    const box = $("#feats");
    if (!box) return;
    const focusEl = document.activeElement;
    const focusBtn = focusEl && focusEl.closest && focusEl.closest("#feats [data-feat], #drawer-feats [data-feat]");
    const focusF = focusBtn ? focusBtn.dataset.feat : null;
    const focusDrawer = !!(focusBtn && focusBtn.closest("#drawer-feats"));
    const counts = featCounts();
    box.innerHTML = `<span class="feats-l" aria-hidden="true">${esc(t("feats.label"))}</span>` + FEATS.map((f) => {
      const on = state.feats.includes(f);
      return `<button class="feat${on ? " on" : ""}" type="button" data-feat="${f}" aria-pressed="${on}">${on ? icon("i-check") : ""}${esc(t("feat." + f))}<em>${nf(counts[f])}</em></button>`;
    }).join("");
    const drawerBox = $("#drawer-feats");
    if (drawerBox) {
      drawerBox.innerHTML = FEATS.map((f) => {
        const on = state.feats.includes(f);
        return `<button class="${on ? "on" : ""}" type="button" data-feat="${f}" aria-pressed="${on}">${esc(t("feat." + f))}<em>${nf(counts[f])}</em></button>`;
      }).join("");
    }
    if (focusF) {
      const again = (focusDrawer ? drawerBox : box)?.querySelector(`[data-feat="${focusF}"]`);
      if (again) {
        again.focus({ preventScroll: true });
        if (!focusDrawer) revealFeatChip(again);
      }
    }
    updateFeatsMask();
  }

  /* the top picks row: only on the plain list, where a newcomer starts */
  function renderPicks() {
    const box = $("#picks");
    if (!box) return;
    const show = !state.raw && state.cat === "all" && !state.feats.length && state.sort === "default";
    box.hidden = !show;
    if (!show || box.dataset.lang === lang) return;
    box.dataset.lang = lang;
    const byName = new Map(ITEMS.map((it) => [it.name, it]));
    $("#picks-row").innerHTML = PICKS.map((p, i) => {
      const it = byName.get(p.name);
      if (!it) return "";
      const fig = it.type === "bot"
        ? `<svg class="bot-ic" aria-hidden="true"><use href="#i-bot"/></svg>`
        : `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(it.host)}&sz=64" alt="" loading="lazy" decoding="async" data-letter="${esc(it.host[0].toUpperCase())}">`;
      return `<a class="pick" href="${it.href}" target="_blank" rel="noopener noreferrer" data-pick="${esc(it.name)}">
        <span class="pick-n" aria-hidden="true">${nf(i + 1)}</span>
        <span class="pick-ic tile">${fig}</span>
        <span class="pick-t"><b>${esc(it.display)}</b><small>${esc(lang === "fa" ? p.fa : p.en)}</small></span>
      </a>`;
    }).join("");
  }

  /* keep the chip numbers in step with the search: a typed word narrows every
     category count, so the row says how many matches each filter still holds.
     Only a number that really changed gets the short tick (see styles.css). */
  function updateCatCounts() {
    const counts = catCounts(queryWords());
    const fcounts = featCounts();
    $$("#cats .cat, #drawer-cats button, #feats [data-feat], #drawer-feats [data-feat]").forEach((b) => {
      const em = b.querySelector("em");
      if (!em) return;
      const next = nf(b.dataset.feat ? fcounts[b.dataset.feat] : counts[b.dataset.cat]);
      if (em.textContent === next) return;
      em.textContent = next;
      em.classList.remove("tick");
      void em.offsetWidth;
      em.classList.add("tick");
    });
    updateFeatsMask();
  }

  let statsCounted = false;
  function countUp(el, target) {
    if (!el) return;
    if (reducedMotion || target <= 0) { el.textContent = nf(target); return; }
    const t0 = performance.now(), dur = 700;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = nf(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* the names of the active feature filters, for the empty state */
  const featNames = () => state.feats.map((f) => t("feat." + f)).join(lang === "fa" ? "، " : ", ");

  /* why the list is empty: the search term, the category, the feature filters,
     or any mix of them. A feature filter alone used to blame "this category"
     even when the category was All, and the feature names never showed. */
  function emptyWhy() {
    const q = state.raw, hasCat = state.cat !== "all", hasFeat = state.feats.length > 0;
    const cat = hasCat ? t("cat." + state.cat) : "";
    const feat = hasFeat ? featNames() : "";
    if (q && hasCat && hasFeat) return t("empty.forCatFeat", q, cat, feat);
    if (q && hasFeat) return t("empty.forFeat", q, feat);
    if (q && hasCat) return t("empty.forCat", q);
    if (q) return t("empty.for", q);
    if (hasCat && hasFeat) return t("empty.catFeat", cat, feat);
    if (hasFeat) return t("empty.feat", feat);
    if (hasCat) return t("empty.cat");
    return "";
  }

  /* the live region only changes when the result set changes,
     so typing does not re-announce on every key */
  let lastAnnounce = "";
  /* the count the results bar showed last: its number pops only when the
     number of matches really changes (a language switch keeps it still) */
  let lastCount = null;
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
    state.feats.forEach((f) => {
      parts.push(`<span class="fchip">${esc(t("feat." + f))}
        <button type="button" data-clear="f:${f}" aria-label="${esc(t("res.clearFilter"))}">${icon("i-x")}</button></span>`);
    });
    if (state.sort !== "default") {
      parts.push(`<span class="fchip">${esc(t("sort." + state.sort))}
        <button type="button" data-clear="sort" aria-label="${esc(t("res.clearSort"))}">${icon("i-x")}</button></span>`);
    }
    /* a filtered view has a deep link (?q=, ?cat=, ?sort=, ?lang=): let people
       copy it in one click instead of editing the address bar by hand */
    if (state.raw || state.cat !== "all" || state.sort !== "default" || state.feats.length) {
      parts.push(`<button class="reslink" type="button" data-share="1">${icon("i-copy")}<span>${t("res.copyLink")}</span></button>`);
      parts.push(`<button class="linkish" type="button" data-clear="all">${t("res.clearAll")}</button>`);
    }
    /* rebuilding the bar drops focus: remember which clear button had it */
    const resFocus = document.activeElement && document.activeElement.closest && document.activeElement.closest("#resbar [data-clear]") ? document.activeElement.dataset.clear : null;
    $("#resbar").innerHTML = parts.join(" ");
    const countEl = $("#resbar b");
    if (countEl && lastCount !== null && lastCount !== n) countEl.classList.add("pop");
    lastCount = n;
    if (resFocus) { const again = $(`#resbar [data-clear="${resFocus}"]`); if (again) again.focus({ preventScroll: true }); }
    const sig = n + "|" + state.raw + "|" + state.cat + "|" + state.feats.join(",") + "|" + state.sort + "|" + lang;
    if (sig !== lastAnnounce) {
      lastAnnounce = sig;
      $("#announce").textContent = n === 0 ? emptyWhy() || t("empty.title") : t("res.count", n).replace(/<[^>]+>/g, "") + (state.raw ? " · " + t("res.search", state.raw) : "") + (state.cat !== "all" ? " · " + t("cat." + state.cat) : "") + state.feats.map((f) => " · " + t("feat." + f)).join("") + (state.sort !== "default" ? " · " + t("sort." + state.sort) : "");
    }
  }

  /* When the list changes while the user is scrolled far past its top (for
     example typing in the sticky search box at the end of a long list), the
     new results render above the screen and can be missed completely. The
     other way round, a search typed at the top of the page leaves the list
     below the hero, off screen. In both cases bring the toolbar and the top
     of the new list under the sticky header. */
  let keepTimer = 0;
  function keepResultsInView() {
    const resbar = $("#resbar"), bar = $(".gal-bar"), hd = $("#hd");
    if (!resbar || !bar || !hd) return;
    /* out of sight above (behind the sticky header), or, with a search active,
       still below the fold (the hero fills the screen) */
    const offScreen = () => {
      const top = resbar.getBoundingClientRect().top;
      return top < hd.getBoundingClientRect().bottom || (state.raw !== "" && top > window.innerHeight);
    };
    if (!offScreen()) return;
    /* scroll on the next tick: a keystroke's own caret handling runs right after
       the input event and would cancel a smooth scroll started inside it */
    clearTimeout(keepTimer);
    keepTimer = setTimeout(() => {
      if (!offScreen()) return;
      /* the toolbar is sticky on desktop, so its own rect shows the stuck box
         instead of its place in the list; work back from the results bar,
         which is not sticky, to the top of the toolbar */
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const gap = parseFloat(getComputedStyle(resbar).marginTop) || 0;
      const top = resbar.getBoundingClientRect().top + window.scrollY
        - bar.offsetHeight - gap - pad;
      window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
    }, 0);
  }

  let sortDir = 0;
  /* set by the input listener, read by render: a trailing space changes
     the input but not the trimmed query, so comparing state.raw alone
     would replay the list fade mid-typing */
  let pendingTyped = false;
  /* opts.holdScroll: a language switch or Back/Forward keeps the scroll position */
  function render(opts) {
    const list = visibleItems();
    const grid = $("#grid");
    /* keep keyboard focus on the same card when the list is redrawn,
       and on the same control inside it (copy button vs card link) */
    const focused = document.activeElement && document.activeElement.closest && document.activeElement.closest("#grid .card");
    const focusId = focused ? focused.dataset.id : null;
    const focusCopy = focused && document.activeElement.hasAttribute && document.activeElement.hasAttribute("data-copy")
      ? document.activeElement.dataset.copy : null;
    const focusOpen = !!(focused && document.activeElement.matches && document.activeElement.matches(".quick a"));
    /* the stretched card link covers the whole card: remember it too, so a
       redraw returns focus to the link, not just to the card */
    const focusLink = !!(focused && document.activeElement.matches && document.activeElement.matches(".card-link"));
    /* the list fades in on a filter change; while typing it must stay still */
    const typing = pendingTyped;
    pendingTyped = false;
    /* the default order shows a heading over each group, with its count */
    let html = "", prev = null;
    const groupN = {};
    if (sectioned()) list.forEach((it) => { groupN[it.group] = (groupN[it.group] || 0) + 1; });
    list.forEach((it, i) => {
      if (sectioned() && it.group !== prev) {
        prev = it.group;
        html += `<div class="grp-h" role="heading" aria-level="3" data-group="${it.group}">
          <span class="grp-ic" aria-hidden="true">${icon(GROUP_ICON[it.group])}</span>
          <span class="grp-t"><b>${esc(t("grp." + it.group))}</b><small>${esc(t("grp." + it.group + ".d"))}</small></span>
          <em class="grp-n">${esc(t("grp.count", groupN[it.group]))}</em>
        </div>`;
      }
      html += cardHTML(it, i);
    });
    grid.innerHTML = html;
    grid.classList.toggle("sectioned", sectioned());
    grid.classList.toggle("newest", state.sort === "new");
    renderPicks();
    /* while typing, the rebuilt cards must not replay their entrance, or the list jumps on every key */
    grid.classList.toggle("typing", typing);
    grid.classList.remove("refreshed", "from-up", "from-down");
    if (!typing) void grid.offsetWidth; /* restart the short fade so a new list does not pop in */
    if (!typing) grid.classList.add("refreshed");
    /* a new sort order slides in from the side it moved toward */
    if (sortDir) grid.classList.add(sortDir === 1 ? "from-down" : "from-up");
    sortDir = 0;
    /* a redraw drops any random-pick pulse from the previous list */
    grid.querySelectorAll(".card.hl").forEach((c) => c.classList.remove("hl"));
    if (focusId) {
      const again = grid.querySelector(`.card[data-id="${focusId}"]`);
      const target = focusCopy && again ? again.querySelector(`[data-copy="${CSS.escape(focusCopy)}"]`)
        : focusOpen && again ? again.querySelector(".quick a")
        : focusLink && again ? again.querySelector(".card-link") : again;
      if (target) target.focus({ preventScroll: true });
      else if (document.activeElement === document.body) $("#q").focus({ preventScroll: true });
    }
    renderResbar(list.length);
    updateCatCounts();
    $("#empty").classList.toggle("hidden", list.length !== 0);
    /* say why the list is empty: the search term, the category, both, or nothing */
    $("#empty-why").textContent = list.length ? "" : emptyWhy();
    /* a search that finds nothing may be a service we are missing: the
       suggest link opens a GitHub issue with the search already in the title */
    if (!list.length) $("#empty-suggest").href = suggestUrl(state.raw);
    updateCatsMask();
    if (!(opts && opts.holdScroll)) keepResultsInView();
  }

  /* a new GitHub issue, prefilled: "Suggest: <name>" for a missing service,
     or a plain suggestion / dead-link report when there is no search */
  const REPO_ISSUES = "https://github.com/matrixteam403-hash/temp-mail-directory/issues/new";
  function suggestUrl(q) {
    const u = new URL(REPO_ISSUES);
    u.searchParams.set("title", q ? "Suggest: " + q : "Suggest a service / report a dead link");
    u.searchParams.set("body", q
      ? "Service: " + q + "\nLink: \nType (site / Telegram bot / alias / API): \n"
      : "Service or entry: \nLink: \nWhat to change (add / remove / fix): \n");
    return u.toString();
  }

  /* ---------- toast ---------- */
  let toastTimer, toastRaf;
  /* kind: "ok" (default, check icon) or "info" (for messages that are not a success) */
  function toast(msg, kind) {
    /* clear first, so a repeated message (same text) is announced again */
    const textEl = $("#toast-text");
    textEl.textContent = "";
    /* a second toast in the same frame must win: cancel the pending one */
    cancelAnimationFrame(toastRaf);
    toastRaf = requestAnimationFrame(() => { textEl.textContent = msg; });
    const ic = $("#toast-ic use");
    if (ic) ic.setAttribute("href", kind === "info" ? "#i-info" : "#i-check");
    const tEl = $("#toast");
    /* a success toast draws its check mark in; the info icon stays still */
    tEl.classList.toggle("info", kind === "info");
    /* restart the pop even when a second message arrives before the first one fades */
    tEl.classList.remove("show");
    void tEl.offsetWidth;
    tEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => tEl.classList.remove("show"), 1900);
  }

  /* ---------- clipboard ---------- */
  /* resolves to true only when the text really reached the clipboard,
     so the toast never says "copied" when nothing was copied */
  function copyText(v) {
    const fallback = () => {
      try {
        const ta = document.createElement("textarea");
        ta.value = v;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        try { ta.setSelectionRange(0, ta.value.length); } catch (_) { /* older browsers: select() is enough */ }
        const ok = document.execCommand("copy");
        ta.remove();
        return ok;
      } catch (_) { return false; }
    };
    return (navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(v).then(() => true) : Promise.resolve(false))
      .catch(() => false)
      .then((ok) => (ok ? true : fallback()));
  }

  /* swap a copy button's icon for a check mark for a moment, then restore it;
     the card copy button also says "Copied" for that moment */
  function flashCopied(btn, card = null) {
    if (!btn) return;
    const use = btn.querySelector("use");
    const label = btn.querySelector(".quick-t");
    /* remember the first icon and label: a second copy before the timer ends
       must still restore the real copy icon, not the check mark it swapped in */
    if (use && !btn._copiedHref) btn._copiedHref = use.getAttribute("href");
    if (label && !btn._copiedLabel) btn._copiedLabel = label.textContent;
    btn.classList.add("copied");
    if (card) card.classList.add("copied");
    if (use) use.setAttribute("href", "#i-check");
    if (label) label.textContent = t("toast.copied");
    clearTimeout(btn._copiedTimer);
    if (card) clearTimeout(card._copiedTimer);
    btn._copiedTimer = setTimeout(() => {
      btn.classList.remove("copied");
      if (card) card.classList.remove("copied");
      if (use && btn._copiedHref) use.setAttribute("href", btn._copiedHref);
      if (label && btn._copiedLabel) label.textContent = btn._copiedLabel;
      btn._copiedHref = null;
      btn._copiedLabel = null;
    }, 1200);
    if (card) card._copiedTimer = btn._copiedTimer;
  }

  /* ---------- events ---------- */
  /* the hero stats bar are filter buttons too: the chosen one is pressed and
     underlined, so the active category is visible at the top of the page and
     a screen reader hears which stat is on (the chips already do this) */
  function syncStatBar() {
    $$(".stats-bar .stat").forEach((b) => {
      const on = b.dataset.cat === state.cat;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function setCat(cat) {
    if (!CAT_KEYS.includes(cat)) return;
    /* clicking the active chip again would only replay the list fade,
       but still bring the chip back into view if the row was scrolled */
    if (state.cat === cat) { revealActiveCat(); return; }
    state.cat = cat;
    syncStatBar();
    $$("#cats .cat, #drawer-cats button").forEach((b) => {
      const on = b.dataset.cat === cat;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    render();
    revealActiveCat();
    popActiveCat();
    syncUrl("push");
  }

  /* turn one feature filter on or off; features combine with AND */
  function setFeat(f, on) {
    if (!FEATS.includes(f)) return;
    const has = state.feats.includes(f);
    const next = on === undefined ? !has : on;
    if (next === has) return;
    /* keep the fixed FEATS order, so the URL and the chips read the same way */
    state.feats = FEATS.filter((x) => (x === f ? next : state.feats.includes(x)));
    renderFeats();
    render();
    /* a chip that just turned on pops and draws its check mark, and the row
       scrolls to keep the toggled chip in view on a phone */
    if (next) popActiveFeat(f);
    revealFeatChip($(`#feats [data-feat="${f}"]`));
    syncUrl("push");
  }

  function setSort(v) {
    if (!SORTS.includes(v)) return;
    if (state.sort === v) { $("#sort").value = v; return; }
    const order = SORTS;
    const from = order.indexOf(state.sort), to = order.indexOf(v);
    sortDir = to > from ? 1 : to < from ? -1 : 0;
    state.sort = v;
    $("#sort").value = v;
    render();
    syncUrl("push");
  }

  /* clear search, category and sort in one render and one history step,
     instead of three renders and two pushes */
  function clearAll() {
    pendingTyped = false;
    state.raw = ""; state.q = ""; state.cat = "all"; state.sort = "default"; state.feats = [];
    syncStatBar();
    renderFeats();
    $("#q").value = "";
    $("#hd-search").classList.remove("has-value");
    $("#q-clear").hidden = true;
    $$("#cats .cat, #drawer-cats button").forEach((b) => {
      const on = b.dataset.cat === "all";
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    $("#sort").value = "default";
    render();
    /* on a phone the chip row may sit scrolled away from All: bring it back,
       and scroll the feature row back to its first chip the same way */
    revealActiveCat();
    revealFeatChip($("#feats .feats-l") || $("#feats [data-feat]"));
    popActiveCat();
    syncUrl("push");
  }

  function setQuery(q, mode) {
    state.raw = q.trim();
    /* normalize the trimmed text, so the search words match state.raw exactly */
    state.q = normalize(state.raw);
    /* a silent set (back/forward, shared link) is not typing: clear the flag
       so the list fade plays instead of staying still */
    if (mode === "silent") pendingTyped = false;
    /* keep the input in sync when setQuery is called without the input event */
    if (document.activeElement !== $("#q") && $("#q").value !== q) $("#q").value = q;
    /* a lone space is not a search: judge by the trimmed text, not the raw input */
    $("#hd-search").classList.toggle("has-value", state.raw.length > 0);
    $("#q-clear").hidden = state.raw.length === 0;
    /* a silent set (first load, Back/Forward) leaves the scroll position to the browser */
    render(mode === "silent" ? { holdScroll: true } : undefined);
    if (mode !== "silent") syncUrl();
  }

  /* keep the search, filter and sort in the URL, so reload,
     back/forward and a shared link all restore the same view */
  function syncUrl(mode) {
    try {
      const u = new URL(location.href);
      if (state.raw) u.searchParams.set("q", state.raw); else u.searchParams.delete("q");
      if (state.cat !== "all") u.searchParams.set("cat", state.cat); else u.searchParams.delete("cat");
      if (state.feats.length) u.searchParams.set("f", state.feats.join(",")); else u.searchParams.delete("f");
      if (state.sort !== "default") u.searchParams.set("sort", state.sort); else u.searchParams.delete("sort");
      const next = u.pathname + u.search + u.hash;
      if (next === location.pathname + location.search + location.hash) return;
      /* a filter change is a step worth remembering; typing just updates the current entry */
      if (mode === "push") history.pushState(history.state, "", u);
      else history.replaceState(history.state, "", u);
    } catch (_) { /* history unavailable */ }
  }

  /* apply the state stored in the current URL (used at start and on back/forward) */
  function applyUrlState() {
    const p = new URLSearchParams(location.search);
    const cat = p.get("cat"), sort = p.get("sort"), q = p.get("q") || "";
    state.cat = CAT_KEYS.includes(cat) ? cat : "all";
    /* features: a comma list, unknown names dropped, kept in the fixed order */
    const fRaw = p.get("f");
    const fWant = (fRaw || "").split(",").map((x) => x.trim());
    state.feats = FEATS.filter((x) => fWant.includes(x));
    const fClean = fRaw !== null && fRaw !== state.feats.join(",");
    renderFeats();
    /* Back/forward also slides the list, in the direction of the new order */
    const order = SORTS;
    const nextSort = SORTS.includes(sort) ? sort : "default";
    sortDir = order.indexOf(nextSort) > order.indexOf(state.sort) ? 1 : order.indexOf(nextSort) < order.indexOf(state.sort) ? -1 : 0;
    state.sort = nextSort;
    $("#sort").value = state.sort;
    /* always write the URL value, even while the box has focus: back/forward
       must win over a half-typed query; trim first, so a spaces-only link
       does not leave stray spaces in the box */
    $("#q").value = q.trim().slice(0, 120);
    setQuery($("#q").value, "silent");
    /* a shared link longer than the input limit, with only spaces, or with
       an unknown category or sort is cleaned in the URL too; the default
       Persian needs no lang parameter, just like persistLang writes it */
    if (q.length > 120 || q.trim() !== q || !CAT_KEYS.includes(cat) || !SORTS.includes(sort) || fClean) syncUrl();
    if (p.get("lang") === "fa") {
      try { const u = new URL(location.href); u.searchParams.delete("lang"); history.replaceState(history.state, "", u); } catch (_) { /* history unavailable */ }
    }
    /* a saved English choice (or an unknown lang that fell back to it) must
       live in the URL too: a filter push and a shared link then keep English,
       and Back to a Persian URL still means Persian, because Persian URLs
       never carry a lang parameter */
    if (lang === "en" && p.get("lang") !== "en") {
      try { const u = new URL(location.href); u.searchParams.set("lang", "en"); history.replaceState(history.state, "", u); } catch (_) { /* history unavailable */ }
    }
    /* remember the URL language for next visit, so reload keeps it;
       an unknown lang parameter falls back to the saved choice instead */
    if (LANGS.includes(p.get("lang")) || p.get("lang") === "fa") {
      try { localStorage.setItem(STORE_KEY, lang); } catch (_) { /* storage unavailable */ }
    }
    $$("#cats .cat, #drawer-cats button").forEach((b) => {
      const on = b.dataset.cat === state.cat;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    syncStatBar();
    revealActiveCat();
    /* a shared link can carry a feature filter: keep its chip in view on a phone */
    const featOn = $("#feats .feat.on");
    if (featOn) revealFeatChip(featOn);
    /* setQuery above already rendered once; a second render here only doubled the work */
  }

  /* ---------- drawer ---------- */
  let drawerTimer;
  let drawerInertState = null;
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
  /* the page behind the open menu is inert, so the menu really is the only
     thing a keyboard or a screen reader can reach. The header stays live: it
     sits above the overlay and is not covered by it, so the menu button
     (which closes the menu) and the search box (which closes it on focus)
     must keep working. Inerting the header swallowed those taps: the menu
     stayed open and the search box could not be focused. */
  function setDrawerBackgroundInert(inert) {
    if (inert) {
      if (drawerInertState) return;
      const header = $("#hd");
      const targets = [...document.body.children].filter((el) => el !== header);
      drawerInertState = new Map(targets.map((el) => [el, el.hasAttribute("inert")]));
      targets.forEach((el) => el.setAttribute("inert", ""));
      return;
    }
    if (!drawerInertState) return;
    drawerInertState.forEach((wasInert, el) => {
      if (!wasInert) el.removeAttribute("inert");
    });
    drawerInertState = null;
  }
  /* the panel counts as open only while it is shown and not sliding out: a menu
     that is closing is already gone for the user, so its last frames must not
     swallow taps, trap Tab, take focus back or answer Esc */
  const drawerIsOpen = () => {
    const drawer = $("#drawer");
    return !drawer.classList.contains("hidden") && !drawer.classList.contains("closing");
  };
  function setDrawer(open) {
    const drawer = $("#drawer");
    const burger = $("#burger");
    /* the panel is already in the asked state (or already closing): do not
       restart the close animation or cancel its timer */
    if (open ? drawerIsOpen() : !drawerIsOpen()) {
      burger.setAttribute("aria-expanded", String(drawerIsOpen()));
      burger.setAttribute("aria-label", t(drawerIsOpen() ? "menu.close" : "menu.open"));
      return;
    }
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
    clearTimeout(drawerTimer);
    if (open) {
      setDrawerBackgroundInert(true);
      drawer.classList.remove("hidden");
      drawer.classList.remove("closing");
      /* move focus into the panel, so Tab starts inside it */
      const first = drawer.querySelector(FOCUSABLE);
      if (first) first.focus({ preventScroll: true });
    } else {
      setDrawerBackgroundInert(false);
      /* focus inside the panel would fall to the body when it hides:
         return it to the burger now, with or without the animation */
      if (drawer.contains(document.activeElement)) burger.focus({ preventScroll: true });
      if (!reducedMotion) {
        /* play the short close animation, then hide */
        drawer.classList.add("closing");
        drawerTimer = setTimeout(() => { drawer.classList.add("hidden"); drawer.classList.remove("closing"); }, 160);
      } else {
        drawer.classList.add("hidden");
        drawer.classList.remove("closing");
      }
    }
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

  function applyLang(next, persist, renderList = true) {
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
    /* only refresh the burger state here: setDrawer(true) would steal the
       focus from the language button back into the open drawer */
    const drawerOpen = drawerIsOpen();
    const burger = $("#burger");
    burger.setAttribute("aria-expanded", String(drawerOpen));
    burger.setAttribute("aria-label", t(drawerOpen ? "menu.close" : "menu.open"));

    if (persist) persistLang();

    renderCats();
    /* on first load applyUrlState renders right after, so do not render twice;
       a language switch keeps the reader's place in the list */
    if (renderList) render({ holdScroll: true });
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
    $("#q").addEventListener("input", (e) => { pendingTyped = true; setQuery(e.target.value); });
    /* leaving the box with stray spaces cleans them up in place, without
       rebuilding the list: a click that is starting on a card or its buttons
       must find the same element on mouseup, or the click is lost */
    $("#q").addEventListener("blur", () => {
      const v = $("#q").value, trimmed = v.trim();
      if (trimmed === v) return;
      $("#q").value = trimmed;
      /* typing already searched the trimmed text; only resync when the state
         differs (for example a browser autofill that skipped input events) */
      if (trimmed !== state.raw) setQuery(trimmed);
    });
    /* Enter (or an arrow key) jumps to the first result, so typing a name
       and pressing Enter lands on the card instead of doing nothing */
    $("#q").addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      /* ArrowUp lands on the last card, ArrowDown and Enter on the first */
      const cards = $$("#grid .card");
      const target = e.key === "ArrowUp" ? cards[cards.length - 1] : cards[0];
      if (!target) { toast(t("empty.title"), "info"); return; }
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    });
    $("#q-clear").addEventListener("click", () => { $("#q").value = ""; setQuery(""); $("#q").focus({ preventScroll: true }); });
    /* focusing the search box closes the open menu: the panel is an overlay
       and would cover the results while the query is typed */
    $("#q").addEventListener("focus", () => {
      if (drawerIsOpen()) setDrawer(false);
    });
    /* Enter on a focused card (from a search jump or a random pick) opens it,
       like its Open link; inner links and buttons keep their own Enter.
       The arrow keys step from card to card in the reading direction of the
       page, so a keyboard user can walk the results without going back to the
       search box. A card only answers when it has the focus itself. */
    $("#grid").addEventListener("keydown", (e) => {
      const card = e.target.closest && e.target.closest("#grid .card");
      if (!card || e.target !== card) return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === "Enter") {
        const link = card.querySelector(".card-link");
        if (!link) return;
        e.preventDefault();
        link.click();
        return;
      }
      const rtl = document.documentElement.dir === "rtl";
      const step = e.key === "ArrowDown" ? 1
        : e.key === "ArrowUp" ? -1
        : e.key === "ArrowRight" ? (rtl ? -1 : 1)
        : e.key === "ArrowLeft" ? (rtl ? 1 : -1) : 0;
      /* Home and End jump straight to the first and last card, so a long
         result list does not have to be walked key by key */
      const jump = e.key === "Home" ? 0 : e.key === "End" ? -1 : -2;
      if (!step && jump === -2) return;
      const list = $$("#grid .card");
      const next = step ? list[list.indexOf(card) + step] : list[jump < 0 ? list.length + jump : jump];
      /* these keys belong to the list, also at the first or last card: keep the
         page still there instead of letting the browser scroll it away */
      e.preventDefault();
      /* at the first or last card the focus stays put */
      if (!next || next === card) return;
      next.focus({ preventScroll: true });
      /* keep the new card clear of the sticky header and toolbar: scroll only
         when it is off screen or hidden under them. The target is computed
         from document positions, so quick key presses retarget the same smooth
         scroll instead of stacking up on a rect that is still moving. */
      const r = next.getBoundingClientRect();
      if (r.width) {
        const hd = $("#hd"), bar = $(".gal-bar");
        let topLimit = hd ? hd.getBoundingClientRect().bottom : 0;
        if (bar && getComputedStyle(bar).position === "sticky") {
          const br = bar.getBoundingClientRect();
          if (br.top <= topLimit + 12) topLimit = br.bottom;
        }
        const absTop = r.top + window.scrollY, absBottom = r.bottom + window.scrollY;
        let to = window.scrollY;
        if (absTop < window.scrollY + topLimit + 4) to = absTop - topLimit - 16;
        else if (absBottom > window.scrollY + window.innerHeight - 4) to = absBottom - window.innerHeight + 16;
        if (to !== window.scrollY) {
          window.scrollTo({ top: Math.max(0, to), behavior: reducedMotion ? "auto" : "smooth" });
        }
      }
      flashStep(next);
    });
    document.addEventListener("keydown", (e) => {
      const typing = /^(input|textarea|select)$/i.test(document.activeElement.tagName);
      /* e.code, not e.key: on a Persian layout the K key produces a different letter */
      if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.code === "KeyK")) {
        e.preventDefault();
        /* with the drawer open, close it first, so a keyboard user is
           never stuck inside the menu when they ask for the search box */
        if (drawerIsOpen()) setDrawer(false);
        $("#q").focus();
        $("#q").select();
      }
      /* R: jump to a random service, unless a field or the drawer has the key.
         e.code, not e.key: on a Persian layout the R key produces a different letter */
      if (e.code === "KeyR" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        /* close the drawer first, so R works from inside the menu too */
        if (drawerIsOpen()) setDrawer(false);
        randomPick(false);
      }
      /* keep Tab inside the open drawer panel */
      if (e.key === "Tab" && drawerIsOpen()) {
        const items = $$(FOCUSABLE, $("#drawer")).filter((el) => el.offsetParent !== null);
        if (items.length) {
          const first = items[0], last = items[items.length - 1];
          if (e.shiftKey && (document.activeElement === first || !$("#drawer").contains(document.activeElement))) {
            e.preventDefault(); last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault(); first.focus();
          }
        }
      }
      if (e.key === "Escape") {
        if (drawerIsOpen()) {
          setDrawer(false);
          $("#burger").focus();
          return;
        }
        if (document.activeElement === $("#q")) {
          if ($("#q").value) { $("#q").value = ""; setQuery(""); }
          else $("#q").blur();
        } else if (!typing && $("#q").value) {
          /* outside the search box, Esc still clears an active search, unless
             another field (the sort select) has the key */
          $("#q").value = "";
          setQuery("");
          $("#q").focus({ preventScroll: true });
        }
      }
    });

    /* category chips (header scroller + drawer + footer links) */
    document.addEventListener("click", (e) => {
      /* A link in the header bar (the logo) navigates the page: close the open
         menu first, so it does not stay on top of the page the link jumped to.
         The other header controls keep their own job (the search box closes
         the menu on focus, the language switch leaves it open). The tap
         already dropped the focus of the panel, so put it on the chosen link
         instead of leaving it on the body. */
      const hdLink = e.target.closest && e.target.closest("#hd .hd-in a[href]");
      if (hdLink && drawerIsOpen()) {
        setDrawer(false);
        /* the logo link jumps to #top, and that hash navigation moves focus to
           the target, so put focus on the link right after the jump has run */
        setTimeout(() => { if (hdLink.isConnected) hdLink.focus({ preventScroll: true }); }, 0);
      }
      if (e.target.closest('.drawer-links a[href="#top"], .drawer-links a[href="#logos"]')) {
        setDrawer(false);
        const logos = $("#logos");
        if (logos) logos.focus({ preventScroll: true });
      }
      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        /* footer links point at #logos: keep the click in JS, so the history
           gets one entry from setCat, not a second one from the hash jump */
        if (catBtn.closest(".ft-list")) e.preventDefault();
        setCat(catBtn.dataset.cat);
        setDrawer(false);
        if (catBtn.closest(".ft-list") || catBtn.closest(".drawer") || catBtn.closest(".stats-bar")) {
          $("#logos").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
          const chip = $(`#cats .cat[data-cat="${catBtn.dataset.cat}"]`);
          if (chip) chip.focus({ preventScroll: true });
        }
      }
      const featBtn = e.target.closest("[data-feat]");
      if (featBtn) {
        const f = featBtn.dataset.feat;
        /* a feature picked in the mobile menu takes the reader to the list,
           like a category chip there, and lands on its chip in the toolbar */
        const inDrawer = !!featBtn.closest(".drawer");
        setFeat(f);
        if (inDrawer) {
          setDrawer(false);
          $("#logos").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
          const chip = $(`#feats [data-feat="${f}"]`);
          if (chip) { chip.focus({ preventScroll: true }); revealFeatChip(chip); }
        }
      }
      const clear = e.target.closest("[data-clear]");
      if (clear && clear.dataset.clear.startsWith("f:")) {
        setFeat(clear.dataset.clear.slice(2), false);
        const chip = $(`#feats [data-feat="${clear.dataset.clear.slice(2)}"]`);
        /* the chip can sit off screen on a phone: bring it in with the focus */
        if (chip) { chip.focus({ preventScroll: true }); revealFeatChip(chip); }
      } else if (clear) {
        const what = clear.dataset.clear;
        if (what === "all") clearAll();
        else if (what === "q") { $("#q").value = ""; setQuery(""); }
        else if (what === "cat") setCat("all");
        else if (what === "sort") setSort("default");
        /* the chip that had focus is gone after render: move focus to a stable control */
        if (what === "cat") {
          const chip = $("#cats .cat.on");
          if (chip) chip.focus({ preventScroll: true });
        } else if (what === "sort") {
          $("#sort").focus({ preventScroll: true });
        } else {
          $("#q").focus({ preventScroll: true });
        }
      }
      const shareBtn = e.target.closest("[data-share]");
      if (shareBtn) {
        copyText(location.href).then((ok) => {
          if (!ok) { toast(t("toast.copyFail"), "info"); return; }
          toast(t("toast.linkCopied"));
          flashCopied(shareBtn);
        });
      }
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.dataset.copy).then((ok) => {
          if (!ok) { toast(t("toast.copyFail"), "info"); return; }
          toast(t("toast.copiedItem", copyBtn.dataset.copy));
          /* a short flash on the button and on its card, so the copy is easy to see */
          const card = copyBtn.closest(".card");
          flashCopied(copyBtn, card);
        });
      }
    });

    /* sort */
    $("#sort").addEventListener("change", (e) => setSort(e.target.value));

    /* back/forward restores the search, filter, sort and language:
       the language switch only replaceStates, so without this the URL
       would show ?lang=en while the page stayed in Persian */
    window.addEventListener("popstate", () => {
      /* a missing lang means Persian; an unknown one falls back to the saved
         choice (like initialLang), so it never overwrites it */
      const l = new URLSearchParams(location.search).get("lang");
      const next = LANGS.includes(l) ? l : l === null ? "fa" : initialLang();
      /* applyUrlState renders right after, so do not render twice */
      if (next !== lang) applyLang(next, false, false);
      /* remember the restored language too, so a reload after Back/Forward
         keeps the language the page is showing (including default Persian) */
      try { localStorage.setItem(STORE_KEY, next); } catch (_) { /* storage unavailable */ }
      applyUrlState();
    });

    /* random pick from the items that are really on screen,
       so it never jumps to a card that a filter hid.
       scroll: false when the key R ran it and the page must not move */
    let lastPickId = null;
    const randomPick = (scroll = true) => {
      /* a stale timer must not cut the fresh pulse short */
      $$(".card.hl").forEach((c) => { clearTimeout(c._hlTimer); c.classList.remove("hl"); });
      const cards = $$("#grid .card").filter((c) => c.offsetParent !== null && c.getBoundingClientRect().width > 0);
      if (!cards.length) { toast(t("toast.clearFirst"), "info"); return; }
      /* never pick the same card twice in a row when there is a choice;
         if the last pick is gone (filter changed), use the whole list */
      const filtered = cards.filter((c) => c.dataset.id !== String(lastPickId));
      const pool = cards.length > 1 && filtered.length ? filtered : cards;
      const card = pool[Math.floor(Math.random() * pool.length)];
      lastPickId = card.dataset.id;
      /* roll the dice on the random buttons for a moment */
      if (!reducedMotion) {
        [$("#random"), $("#random-2")].forEach((b) => {
          if (!b) return;
          b.classList.remove("rolling");
          void b.offsetWidth;
          b.classList.add("rolling");
          clearTimeout(b._rollTimer);
          b._rollTimer = setTimeout(() => b.classList.remove("rolling"), 460);
        });
      }
      card.focus({ preventScroll: true });
      /* restart the pulse even when the same card is picked twice */
      card.classList.remove("hl");
      void card.offsetWidth;
      card.classList.add("hl");
      if (scroll) {
        card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
      } else {
        /* R must not move the page, but the focused card must be visible */
        const r = card.getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) card.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest" });
      }
      toast(t("toast.random", card.dataset.name));
      clearTimeout(card._hlTimer);
      card._hlTimer = setTimeout(() => card.classList.remove("hl"), 3400);
    };
    $("#random").addEventListener("click", () => randomPick());
    $("#random-2").addEventListener("click", () => randomPick());

    /* copy all visible */
    $("#copy-all").addEventListener("click", () => {
      const names = $$("#grid .card").map((c) => c.dataset.name);
      if (!names.length) { toast(t("toast.nothing"), "info"); return; }
      copyText(names.join("\n")).then((ok) => {
        toast(ok ? t("toast.copiedN", names.length) : t("toast.copyFail"), ok ? "ok" : "info");
        /* a short flash on the button, like a single-card copy */
        if (ok) flashCopied($("#copy-all"));
      });
    });

    /* empty-state reset */
    /* clear everything: search, category and sort, back to the first view */
    $("#empty-reset").addEventListener("click", () => { clearAll(); $("#q").focus({ preventScroll: true }); });

    /* burger drawer */
    $("#burger").addEventListener("click", () => {
      /* a tap while the panel is still sliding out opens it again */
      setDrawer(!drawerIsOpen());
    });
    /* a tap outside the open menu only closes it, as people expect on a phone.
       Catch the click before it reaches the page under the overlay: otherwise
       the card link or the Copy button under the finger would run too, and the
       tap would open a site or copy an address by accident. Clicks inside the
       header (search, language, burger) keep their own job, or tapping the
       search box would jump focus back to the burger, and clicks inside the
       panel belong to it (the chip handler moves focus itself). */
    document.addEventListener("click", (e) => {
      /* a closing menu is already on its way out: the tap belongs to the page */
      if (!drawerIsOpen()) return;
      const el = e.target && e.target.closest ? e.target : null;
      if (el && el.closest("#hd, #drawer")) return;
      e.preventDefault();
      e.stopPropagation();
      setDrawer(false);
      $("#burger").focus({ preventScroll: true });
    }, true);

    /* language switch (FA / EN) */
    $(".lang").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-lang]");
      if (!btn) return;
      if (btn.dataset.lang === lang) persistLang();   /* already active: just remember it */
      else applyLang(btn.dataset.lang, true);
    });

    /* connection state: a clear message instead of a silent half-loaded page */
    window.addEventListener("offline", () => toast(t("net.offline")));
    window.addEventListener("online", () => toast(t("net.online")));
    if (!navigator.onLine) setTimeout(() => toast(t("net.offline")), 600);

    /* category and feature scroller fade */
    $("#cats").addEventListener("scroll", updateCatsMask, { passive: true });
    $("#feats").addEventListener("scroll", updateFeatsMask, { passive: true });
    window.addEventListener("resize", updateCatsMask, { passive: true });
    window.addEventListener("resize", updateFeatsMask, { passive: true });
    /* above 900px the header shows the full nav and the burger is gone:
       an open drawer would float over the page, so close it */
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && drawerIsOpen()) {
        const inside = $("#drawer").contains(document.activeElement);
        setDrawer(false);
        /* above 900px the burger is display:none, so focusing it would put
           focus on an invisible control: use the first visible nav link */
        if (inside) { const nav = $(".hd-nav a"); if (nav) nav.focus({ preventScroll: true }); }
      }
    }, { passive: true });
    /* chip widths change when the web font arrives: refresh the fade then */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { updateCatsMask(); revealActiveCat(); const featOn = $("#feats .feat.on"); if (featOn) revealFeatChip(featOn); }).catch(() => {});

    /* header shadow + back-to-top fab */
    const hd = $("#hd"), fab = $("#to-top"), ring = $(".fab-ring circle");
    const onScroll = () => {
      hd.classList.toggle("scrolled", window.scrollY > 8);
      fab.hidden = window.scrollY < 600;
      /* if the button hides while it has focus, do not leave focus on an invisible control */
      if (fab.hidden && document.activeElement === fab) fab.blur();
      /* the ring shows how far down the page you are */
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ring) ring.style.strokeDashoffset = String(100 - (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    /* a resize (phone rotation) changes the page height, so the progress
       ring and the button must refresh even when the page does not scroll */
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    fab.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
      /* the button hides at the top: move focus to the search box instead of the body */
      $("#q").focus({ preventScroll: true });
      $("#q").select();
    });

    applyLang(initialLang(), false, false);

    /* a shared link can carry the search, filter and sort: ?q=mail&cat=sites */
    applyUrlState();
    /* a shared link with a search (?q=) opens on the results, the same way a
       search typed at the top of the page brings them up, instead of leaving
       the list below the hero; a filter-only link still opens at the top */
    if (state.raw) keepResultsInView();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
