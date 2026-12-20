<p align="center"><img src="screenshot.png" alt="TempMail Kit website screenshot" width="100%"></p>

**English** · [فارسی](#فارسی)

# ✉️ TempMail Kit — Disposable Email Directory

A fast, single-page, fully responsive directory of **78 temporary (disposable) email sites** and **15 Telegram bots**, with a charcoal dark design in the Matrix Team style: local Vazirmatn font, gradient hero with tilted icon cards, amber security note and a FA / EN switch.

🔗 **Live site:** https://matrixteam.cv/temp-mail-directory/ · GitHub Pages: https://matrixteam403-hash.github.io/temp-mail-directory/

🌐 The interface is available in **Persian** (default) and **English**. Use the **FA / EN** switch in the header, or open the page with `?lang=en`.

🔗 Deep links: `?q=mail` opens the page with a search already applied. Bots also match `telegram` and `t.me`, aliases match `alias` and `forwarding`, in both languages.

## English

### ✨ Features

- 🔍 **Instant search** in the header (press `/` to jump to it), matching site domains and bot names
- 🗂 **Category filters**: All, Sites, Bots, Aliases, plus **sorting** (default, A–Z, Z–A)
- 📋 **One-click copy** for every entry, and **copy all** for the currently visible list
- 🎲 **Random pick** with a highlight and smooth scrolling
- 🖼 **Real site logos** (favicons) with a letter fallback
- 🌐 **Persian (RTL) and English (LTR)** interface, with your choice remembered and `?lang=en` support
- 🔢 **Live counters** for sites, bots, aliases and the total, filled from the data arrays (no hard-coded zeros)
- 🟡 **Amber security note**, 3-step intro cards and a gradient hero with tilted icon cards, a Matrix Team eyebrow chip and live stats
- 🧭 **Sticky toolbar** on desktop, so the filters and sort stay in reach while you scroll the list
- ✨ **Polished cards**: hover/focus glow, a top light line, a pulsing highlight for random picks and tabular numbers
- 🔤 **Local Vazirmatn** variable font (`fonts/Vazirmatn-VF.woff2`, OFL) — no external font CDN
- 📱 **Fully responsive**: phones, tablets and desktops, including notched screens and 320px widths, with no horizontal overflow from 320 to 1440
- ♿ **Accessible**: skip link, ARIA labels, a strong focus ring on every control, `aria-pressed` filters, a polite live region for results and `prefers-reduced-motion` support
- 📦 **PWA-ready**: web manifest, PNG/SVG icons and an Open Graph image

### 📁 Files

| File | Description |
|---|---|
| `index.html` | Main page |
| `styles.css` | All styles (design, responsive layout, LTR/RTL) |
| `app.js` | Data (78 sites + 15 bots), translations, search, copy and random pick |
| `404.html` | Not-found page (same theme, local font) |
| `fonts/Vazirmatn-VF.woff2`, `fonts/OFL.txt` | Local Vazirmatn variable font and its OFL license |
| `icon.svg`, `icon-*.png`, `apple-touch-icon.png` | App icons |
| `manifest.webmanifest` | PWA manifest |
| `og-image.png` | Social sharing image (1200×630) |
| `.nojekyll` | Tells GitHub Pages not to run Jekyll |

### 🚀 Publish on GitHub Pages

1. Create a new repository on GitHub, for example `temp-mail-directory`.
2. Push these files:

   ```bash
   git init
   git add -A
   git commit -m "TempMail Kit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```

3. In the repository, go to **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. After a few minutes the site is live at `https://USERNAME.github.io/REPO/`.

### ✏️ Adding an entry

Add the domain to the `SITES` array in `app.js`, or add a bot username (without `@`) to `BOTS`. Numbering, counts and search update automatically.

### ⚠️ Warning

Don't use disposable email for sensitive things such as banking, important accounts or password recovery. Inboxes on these services are usually public.

### 📄 License

MIT. See [`LICENSE`](LICENSE).

---

<div dir="rtl">

## فارسی

یک صفحه‌ی تک‌فایلی، سریع و کاملاً ریسپانسیو شامل **۷۸ سایت ایمیل موقت** و **۱۵ ربات تلگرامی**، با طراحی ذغالی تیره به سبک **Matrix Team**: فونت محلی وزیرمتن، هیرو گرادیانی با کارت‌های کج آیکون، باکس هشدار کهربایی، هدر چسبان با جستجو، چیپ دسته‌بندی و کارت‌های tile لوگو.

## ✨ امکانات

- 🔍 **جستجوی فوری** در هدر (با کلید میان‌بر `/`) در دامنه‌ی سایت‌ها و نام ربات‌ها
- 🗂 **چیپ دسته‌بندی**: همه / سایت‌ها / ربات‌ها / ایمیل مستعار + **مرتب‌سازی** (پیش‌فرض، A–Z، Z–A)
- 📋 **کپی سریع** هر مورد با یک کلیک + **کپی کل لیست** (فقط موارد فیلترشده)
- 🎲 **پیشنهاد تصادفی** با هایلایت و اسکرول نرم
- 🖼 **لوگوی واقعی سایت‌ها** (favicon) با fallback حرف اول
- 📱 **کاملاً ریسپانسیو** (موبایل، تبلت، دسکتاپ) + safe-area برای ناچ
- ♿ دسترسی‌پذیری: skip-link، `aria` labels، `focus-visible`، پشتیبانی `prefers-reduced-motion`
- 🌙 تم ذغالی تیره با اکسنت سبز و هدر «MATRIX TEAM · TEMP MAIL DIRECTORY»
- 🎯 هیرو گرادیانی با کارت‌های کج آیکون، آمار زنده از داده‌ها و ۳ کارت راهنمای استفاده
- 🟡 باکس هشدار کهربایی پیش از فهرست
- 🎨 ظاهر تازه‌تر: گلو و نور بالای کارت‌ها، نوار ابزار چسبان در دسکتاپ، چیپ «MATRIX TEAM» در هیرو و ریتم یکدست بخش‌ها
- 🔤 فونت **وزیرمتن محلی** (`fonts/Vazirmatn-VF.woff2` با لایسنس OFL) — بدون CDN خارجی
- 🌐 **زبان**: فارسی (RTL) و انگلیسی (LTR)؛ با دکمه‌ی **FA / EN** در هدر عوض می‌شود (انتخاب شما ذخیره می‌شود، و `?lang=en` هم مستقیم انگلیسی را باز می‌کند)
- 🔢 شمارنده‌ها (سایت‌ها، ربات‌ها، مستعار و مجموع) در هیرو و فوتر از داده‌های زنده پر می‌شوند
- 📦 PWA-ready: `manifest.webmanifest` + آیکون‌های PNG/SVG + تصویر OG

## 📁 ساختار فایل‌ها

| فایل | توضیح |
|---|---|
| `index.html` | صفحه‌ی اصلی |
| `styles.css` | تمام استایل‌ها (طراحی + ریسپانسیو) |
| `app.js` | داده‌ها (۷۸ سایت + ۱۵ ربات)، ترجمه‌ی فارسی/انگلیسی و منطق جستجو/کپی/تصادفی |
| `404.html` | صفحه‌ی ۴۰۴ هم‌شکل با تم و فونت محلی |
| `fonts/Vazirmatn-VF.woff2` و `fonts/OFL.txt` | فونت محلی وزیرمتن و لایسنس OFL |
| `icon.svg` / `icon-192.png` / `icon-512.png` / `icon-512-maskable.png` / `apple-touch-icon.png` | آیکون‌ها |
| `manifest.webmanifest` | مانیفست PWA |
| `og-image.png` | تصویر اشتراک‌گذاری (1200×630) |
| `.nojekyll` | رد کردن پردازش Jekyll توسط GitHub Pages |

## 🚀 انتشار روی GitHub Pages

1. در GitHub یک مخزن جدید بسازید (مثلاً `tempmail-kit`، یا `USERNAME.github.io` برای آدرس روت).
2. این فایل‌ها را push کنید:

   ```bash
   git init
   git add -A
   git commit -m "TempMail Kit — fake/temp email directory"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO.git
   git push -u origin main
   ```

3. در مخزن: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. پس از چند دقیقه سایت روی آدرس زیر در دسترس است:
   - مخزن معمولی: `https://USERNAME.github.io/REPO/`
   - مخزن `USERNAME.github.io`: `https://USERNAME.github.io/`

نسخهٔ آنلاین: https://matrixteam.cv/temp-mail-directory/ · GitHub Pages: https://matrixteam403-hash.github.io/temp-mail-directory/

## ✏️ افزودن مورد جدید

در فایل `app.js` آدرس را به آرایه‌ی `SITES` (یا نام ربات را بدون `@` به `BOTS`) اضافه کنید — شماره‌گذاری، آمار و جستجو خودکار به‌روز می‌شوند.

## ⚠️ هشدار

ایمیل موقت برای اطلاعات حساس (بانک، حساب مهم، بازیابی رمز) استفاده نشود؛ صندوق ورودی این سرویس‌ها اغلب عمومی است.

## 📄 لایسنس

MIT — فایل `LICENSE` را ببینید.

</div>
