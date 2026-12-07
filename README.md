## English

A free, open-source, responsive directory of **78 temporary email websites** and **15 Telegram bots**, with instant search, category filters, sorting, one-click copy, copy-all, and random suggestions. Use **EN / فا** on the website to switch between English and Persian; the language preference is saved locally.

Built with dependency-free HTML, CSS, and JavaScript. No build step, backend, account, or API key is required. Temporary inboxes are often public: never use them for banking, important accounts, or password recovery. Service names and logos belong to their respective owners.

[Live website](https://matrixteam403-hash.github.io/temp-mail-directory/) · Licensed under MIT.

---

<div dir="rtl">

# ✉️ TempMail Kit — لیست کامل ایمیل‌های فیک (موقت)

یک صفحه‌ی استاتیک و دوزبانه، سریع و کاملاً ریسپانسیو شامل **۷۸ سایت ایمیل موقت** و **۱۵ ربات تلگرامی**، با طراحی دارک به سبک **iran-logo-kit** (هدر چسبان با جستجو، بنر گرادیانی سبز با کارت‌های شناور لوگو، چیپ دسته‌بندی، کارت‌های tile لوگو با اکشن سریع) — آماده‌ی انتشار روی **GitHub Pages**.


## ✨ امکانات

- 🌐 **دوزبانه فارسی / English** با تغییر جهت صفحه و ذخیره‌ی زبان انتخابی
- 🔍 **جستجوی فوری** در هدر (با کلید میان‌بر `/`) در دامنه‌ی سایت‌ها و نام ربات‌ها
- 🗂 **چیپ دسته‌بندی**: همه / سایت‌ها / ربات‌ها / ایمیل مستعار + **مرتب‌سازی** (پیش‌فرض، A–Z، Z–A)
- 📋 **کپی سریع** هر مورد با یک کلیک + **کپی کل لیست** (فقط موارد فیلترشده)
- 🎲 **پیشنهاد تصادفی** با هایلایت و اسکرول نرم
- 🖼 **لوگوی واقعی سایت‌ها** (favicon) با fallback حرف اول
- 📱 **کاملاً ریسپانسیو** (موبایل، تبلت، دسکتاپ) + safe-area برای ناچ
- ♿ دسترسی‌پذیری: skip-link، `aria` labels، `focus-visible`، پشتیبانی `prefers-reduced-motion`
- 🌙 تم دارک (#111214) با اکسنت سبز به‌سبک iran-logo-kit: بنر گرادیانی با کارت‌های شناور favicon، گالری tile لوگو با اکشن سریع — کاملاً ریسپانسیو
- 📦 PWA-ready: `manifest.webmanifest` + آیکون‌های PNG/SVG + تصویر OG

## 📁 ساختار فایل‌ها

| فایل | توضیح |
|---|---|
| `index.html` | صفحه‌ی اصلی |
| `styles.css` | تمام استایل‌ها (طراحی + ریسپانسیو) |
| `app.js` | داده‌ها (۷۸ سایت + ۱۵ ربات) و منطق جستجو/کپی/تصادفی |
| `404.html` | صفحه‌ی ۴۰۴ هم‌شکل با تم |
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

نسخهٔ آنلاین: https://matrixteam403-hash.github.io/temp-mail-directory/

## ✏️ افزودن مورد جدید

در فایل `app.js` آدرس را به آرایه‌ی `SITES` (یا نام ربات را بدون `@` به `BOTS`) اضافه کنید — شماره‌گذاری، آمار و جستجو خودکار به‌روز می‌شوند.

## ⚠️ هشدار

ایمیل موقت برای اطلاعات حساس (بانک، حساب مهم، بازیابی رمز) استفاده نشود؛ صندوق ورودی این سرویس‌ها اغلب عمومی است.

## 📄 لایسنس

MIT — فایل `LICENSE` را ببینید.

</div>
