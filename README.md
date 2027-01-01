<p align="center"><img src="screenshot.png" alt="TempMail Kit website screenshot" width="100%"></p>

**English** · [فارسی](#فارسی)

# ✉️ TempMail Kit — Disposable Email Directory

[![Live site](https://img.shields.io/badge/Live-site-0f766e?style=flat-square&logo=githubpages&logoColor=white)](https://matrixteam.cv/temp-mail-directory/) [![Telegram](https://img.shields.io/badge/Telegram-matrixteam403-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/matrixteam403) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

A fast, single-page, fully responsive directory of **169 temporary (disposable) email sites** and **18 Telegram bots**, arranged in five sections (100 instant inboxes, 33 long-lived / custom addresses, 24 alias / forwarding services, 12 API & testing services, 18 Telegram bots), with a charcoal dark design in the Matrix Team style: a locally hosted Vazirmatn font, a gradient hero with tilted icon cards, an amber security note and a FA / EN switch.

- Zero build step, zero framework, zero external CDN. It is plain HTML, CSS and JavaScript.
- All counts come from the data arrays, so adding an entry updates every number.
- Works from 320px phones up to wide desktops, in RTL and LTR.

🔗 **Live site:** https://matrixteam.cv/temp-mail-directory/ · GitHub Pages: https://matrixteam403-hash.github.io/temp-mail-directory/

🌐 The interface is available in **Persian** (default) and **English**. Use the **FA / EN** switch in the header, or open the page with `?lang=en`.

🔗 Deep links: `?q=mail` opens the page with a search already applied, and the URL keeps the search as you type. Bots also match `telegram` and `t.me`, aliases match `alias` and `forwarding`, in both languages.

## English

### ✨ Features

- 🔍 **Instant search** in the header (press `/` or `Ctrl+K` to jump to it, `Esc` clears it), matching the name, the domain, the card label (`Instant inbox`, `Alias / forwarding`, …), the feature tags (`Send & reply`, `Custom domain`, …) and the New badge (`New`, `جدید`) of every entry in both languages, so any text printed on a card can be typed exactly as it is shown (a lone `/` or `&` next to real words is ignored, while `@` alone still finds the bots and `-` the hyphenated names); the matching text is highlighted on the card name, label, badge and tags
- ⌨️ **Keyboard card walk**: `Enter` or `↓` in the search box lands on the first result, and the arrow keys then step from card to card in the reading direction of the page (left and right swap in Persian or English), scrolling only when the new card is off screen or under the sticky header or toolbar. The card that takes focus gives a short step pulse, and `Home` / `End` jump to the first or last card
- 🎯 **Results stay in view**: if you are far down a long list and type in the sticky search box or change a filter or sort, the toolbar and the top of the new results scroll back under the sticky header, so the filtered list is never left off screen. The other way round, a search typed at the top of the page brings the results bar and the list up under the header, instead of leaving them below the hero; a shared link that carries a search (`?q=`) opens straight on the results the same way, while a link with only a filter or sort still opens at the top; clearing the search box or changing a filter without a search leaves the page where it is
- 🧱 **Sections by category**: in the default order the list is split into five sections — **Instant inbox**, **Long-lived & custom address**, **Alias & forwarding**, **API & developer testing** and **Telegram bots** — each with a heading, a one-line description and its item count. Picking an A–Z, Z–A or popular sort turns the list into one flat list
- 🏷 **Feature filters**: a second toolbar row toggles **API**, **Custom domain**, **Long-lived** and **Send & reply** (they combine with AND and with the category, show how many items each would leave, and are kept in the URL as `?f=api,domain`). Every card shows its feature tags. The mobile menu shows the same four toggles in step with the toolbar (pressed state, counts and language), so they stay in reach on a phone where the toolbar scrolls away; on phones the row fades at the cut edge and scrolls the active or toggled chip into view
- ⭐ **Top picks**: a row of eight hand-picked services (with a one-line reason in both languages) sits above the plain list; it hides as soon as you search, filter or sort. On phones it swipes sideways, edge to edge
- 📊 **Compact stats bar** in the hero: total, instant, long-lived, alias, API and bot counts, each one a button that filters the list, plus the date of the last liveness check. The stat of the active category is pressed (`aria-pressed`), filled and underlined with an accent bar, and it is the only filled stat, so the top of the page shows the current filter; the bar sweeps in when the filter changes
- 🗂 **Category filters**: All, Instant, Long-lived, Aliases, API & testing, Bots (`?cat=sites` still works for every website, from the footer or old links), plus **sorting** (by category, newest first, A–Z, Z–A, popular first) with a ★ badge on well-known services. The number on each chip counts the matches of the current search in that category (the plain data counts when the search is empty), so the row shows where the matches are before you tap
- 📌 **Active chip stays in view**: choosing a category from the menu, the footer or a shared link scrolls the phone chip row to show the active chip; the chosen chip gives a short pop, and **Clear all** scrolls the row back to All. The feature row does the same: a shared `?f=` link, a tap in the mobile menu or a cleared feature chip in the results bar scrolls that chip into view (so keyboard focus never lands on an off-screen chip), and **Clear all** scrolls the feature row back to its first chip
- 🆕 **New badge and Newest first sort**: entries added in the latest data update carry a small **New** badge, and the **Newest first** sort (`?sort=new`) lists them at the top, followed by the rest in category order. The badge text is searchable (`New` / `جدید`), so typing it lists only the newest entries, and the badge is marked where the search matched it
- 💡 **Suggest a missing service**: when a search finds nothing, the empty state offers a **Suggest it on GitHub** link that opens a new issue with the search already in the title; the footer has a **Suggest a service or report a dead link** link too
- 📋 **One-click copy** for every entry, and **copy all** for the currently visible list
- 🔗 **Copy link to this view**: whenever a search, category or sort is active, the results bar shows a **Copy link** button that copies the current address (`?q=`, `?cat=`, `?sort=` and `?lang=` included) and flashes a check, so a filtered list can be shared as a deep link without editing the address bar
- ✅ **Clear copy feedback**: the copied card and button flash green, the copy icon turns into a check mark and the card button label says “Copied” for a moment, and a toast confirms it
- 🎲 **Random pick** with a highlight, smooth scrolling, focus that moves to the picked card and a short dice roll on the random buttons
- 🖼 **Real site logos** (favicons) with a letter fallback
- 🌐 **Persian (RTL) and English (LTR)** interface, with your choice remembered and `?lang=en` support
- 🔢 **Live counters** for every category and the total, filled from the data arrays (no hard-coded zeros); the hero numbers count up once on first load, the result count in the results bar pops when the number of matches changes, and the static counter values in `index.html` match the data, so the first paint never shows a stale total (the tests check every one)
- 🟡 **Amber security note**, 3-step intro cards and a gradient hero with tilted icon cards, a Matrix Team eyebrow chip and live stats
- 🧭 **Sticky header and toolbar**: the header (with the search box) stays at the top on every screen, and the desktop toolbar keeps the filters, sort, copy-all and random buttons in reach while you scroll the list. On phones the menu opens as an overlay layer below the header, so the page does not jump when it opens or closes. A tap on the page outside the open menu only closes the menu and does not run the card or button under the finger, and focusing the search box closes the menu too, so the panel never covers the new results. The header stays live while the menu is open: the menu button closes it and turns into a close X, the search box and language switch keep working, and choosing the logo closes the menu before the page jumps to the top (focus stays on the logo)
- ✨ **Polished cards**: hover/focus lift and glow, a top light line, a pulsing highlight for random picks and tabular numbers
- 🔤 **Local Vazirmatn** variable font in two smaller subsets (Arabic script + Latin, OFL) — no external font CDN
- 📱 **Fully responsive**: phones, tablets and desktops, including notched screens and 320px widths, with no horizontal overflow from 320 to 1440
- ♿ **Accessible**: skip link, ARIA labels, a strong focus ring on every control, `aria-pressed` filters, a polite live region for results and `prefers-reduced-motion` support
- 📦 **PWA-ready**: web manifest, PNG/SVG icons and an Open Graph image
- 🔎 **SEO**: canonical URL, Open Graph and Twitter tags, `WebSite` JSON-LD with a search action, and a bilingual title and description
- 🎞 **Smooth motion**: floating hero art, slow orbit rings, card entrances, drawer open/close with the menu items settling in one after another, toast pops with the check mark drawing itself in, the small flip on a chip number that the search changes, the step pulse on card focus, the menu button twisting into a close X, the accent bar sweeping in on the hero stat of the active category, the pop and the check mark drawing in on a feature chip that turns on, the tick on a feature count that the search changes, the fade on the overflowing feature row, the highlighter wipe on a matched word (name, label, badge or tag) when a search or filter redraws the list, the light that sweeps across the New badges one card after another when the list is sorted newest first, the pop on the result count in the results bar when the number of matches changes, and the dice roll on a random pick, all switched off with `prefers-reduced-motion`
- 🈶 **Friendly search**: matching ignores case, Arabic/Persian letter variants (ي/ی, ك/ک), ZWNJ and spaces, so `drop mail` finds `dropmail.me`. Every word must match (AND), and each word is highlighted separately, so `guerrilla mail` finds `guerrillamail.com`. A card label, its feature tags and the New badge match as whole words, so `صندوق فوری`, `Send & reply` or `New` finds its cards without widening short searches like `mail`; the label, the tag or the badge that matched is marked on the card too

### 📁 Files

| File | Description |
|---|---|
| `index.html` | Main page |
| `styles.css` | All styles (design, responsive layout, LTR/RTL) |
| `app.js` | Data (169 sites + 18 bots, with each site's group and features in `META`), translations, search, filters, sections, copy and random pick |
| `package.json`, `package-lock.json` | Dev-only test and check scripts — the live site does not need them |
| `tests/app.test.mjs` | DOM tests for counts, search, filters, shared links and copy feedback (jsdom) |
| `scripts/check.mjs` | Static build check: JS syntax, local assets, manifest icons and CSS braces |
| `404.html` | Not-found page (same theme, local font) |
| `fonts/vazirmatn-arabic-wght-normal.woff2`, `fonts/vazirmatn-latin-wght-normal.woff2`, `fonts/OFL.txt` | Local Vazirmatn variable font subsets and its OFL license |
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

Add the domain to the `SITES` array in `app.js`, or add a bot username (without `@`) to `BOTS`. Give the site a line in `META` as `"group|features"`: the group is `instant`, `long`, `alias` or `api`, and the features are any of `api`, `domain`, `life`, `reply` (for example `"mail.tm": "long|api,life"`). An alias / forwarding service also goes in the `ALIAS` set (the tests check that the two agree). Counts, sections, filters and search update automatically; then update the counts in `N` at the top of `tests/app.test.mjs` and the static numbers in `index.html` and `manifest.webmanifest`. To show the **New** badge and lead the **Newest first** sort, list the entry in `NEW` in `app.js` (replace that list on the next update).

### 🌍 Adding or changing a language

All interface strings are in the `DICT` object in `app.js`, one table per language (`fa`, `en`). A missing English key falls back to Persian. Values can be plain strings or functions, for text that depends on counts or user input.

### 🧪 Local preview, tests and build

To view the site, a static server is enough:

```bash
python3 -m http.server 8000   # or: npx serve .
```

Then open http://localhost:8000. No install or build is needed to view or deploy the site.

The repository also has a small dev-only test and check setup. It needs Node.js 20 or newer:

```bash
npm ci          # installs jsdom, used only by the tests
npm test        # runs tests/app.test.mjs (Node test runner + jsdom)
npm run build   # runs scripts/check.mjs (static checks, no bundle)
```

- `npm test` loads `index.html` and `app.js` in jsdom and checks the item counts (kept in one `N` object), the five category sections and their counts, the feature filters (AND, URL `?f=`, clearing from the results bar and from a shared link), the top picks row, the stats bar buttons, data integrity (no duplicate hosts, every site in a known group, `ALIAS` matching the alias group, static counts in `index.html` and the manifest), search normalization, separator-only queries, category filters, shared links, a saved English choice in the URL, Back/Forward language restore, Enter on a focused card, the category chip pop, repeated copy restore, Esc clearing the search from anywhere, the sticky-safe root overflow rule, the stray-space blur cleanup without a redraw, bringing the new results back into view when a search runs deep in the list, the mobile menu overlay rule, a tap outside the open menu (it only closes the menu and runs nothing under the finger), arrow-key card stepping with its step pulse, Home and End card jumps, the menu button and the search box staying live while the menu is open with the close X on the button, the header logo closing the open menu with focus kept on the logo, the Copy link button in the results bar (the copied URL and its flash), the staggered menu item entrance, the tap right after the menu starts closing (it reaches the page, and the menu button reopens a closing menu), the category counts following the search with their tick, the check mark drawn on a success toast, the dice roll and the copy feedback, the hero stats bar pressing the active category with its sweep bar, the empty state naming the search, the category and the feature filters (also in the live region), the feature row keeping the active, toggled and focused chip in view on phones with its fade cue, a search for the text printed on a card (its label and feature tags, slash and ampersand included, in both languages) finding its items without widening `mail`, the mark on the matched label and the matched tag, the highlighter wipe staying still while typing and off with reduced motion, the mobile menu's feature toggles staying in step with the toolbar (pressed state, counts, language) and closing the menu onto the matching chip, the feature chip pop/check draw with the feature count tick, the pressed stat being the only filled stat, a search for the New badge finding only the newest cards and marking the badge, a search typed at the top of the page bringing the results up from below the fold, and the New-badge shine on the newest sort with its stagger, RTL sweep and off switch, the static hero counters matching the data, a shared `?q=` link opening on the results while a filter-only link stays at the top, and the result count popping only when the number changes.
- `npm run build` checks the `app.js` syntax, local asset links in `index.html` and `404.html`, the manifest icons, CSS brace balance and local `url()` files. It is a check, not a bundler: the site still deploys straight from the repository root.
- A GitHub Pages deploy only needs the committed static files. `node_modules/`, `.npm/` and build output are ignored.

### 📐 Layout checks

The page is checked in headless Chromium at **320, 375, 768, 1024, 1280 and 1440px** widths (with screenshots at 375 and 1280), in Persian (RTL) and English (LTR). At each width the document scroll width stays inside the viewport, so the page has no horizontal overflow. The header stays stuck to the top at every width, the desktop toolbar stays stuck under it while the list scrolls, and category chips scroll inside their own row on phones (the toolbar turns static on small screens). The root clips wide content with `overflow-x: clip` (with a `hidden` fallback for older browsers), so the sticky header and toolbar are not broken by a scroll container on `body`. The mobile menu is an overlay below the sticky header (absolutely positioned inside it), so opening it does not change the page height, and choosing a category or Gallery from the menu lands on the gallery heading at the same scroll position as the footer link. When the list changes while you are scrolled past it (for example typing in the sticky search box at the end of a long list), the toolbar and the top of the new results come back under the sticky header; the next tick starts the scroll, after the keystroke's own caret handling, so it is not cancelled. A language switch and Back/Forward keep the scroll position. A shared link that carries a search (`?q=`) opens on the results, scrolled under the sticky header; a link with only a filter or sort opens at the top of the page.

### 🤝 Contributing

1. Add or edit entries in `app.js` (`SITES`, `BOTS`, `ALIAS`).
2. Run `npm test` and `npm run build`.
3. Open an issue or a pull request. Keep the site plain HTML, CSS and JavaScript: no framework, no build step and no external CDN.

### 🩺 Troubleshooting

- **A logo shows a letter instead of the site icon:** the favicon request to Google's icon service failed or the connection is offline. The card falls back to a letter tile, and an offline toast appears when the browser reports it.
- **Copy shows an error toast:** the browser blocked clipboard access. The page tries the older copy fallback; select the address by hand if that also fails.
- **The interface language looks wrong:** open the page with `?lang=en` or `?lang=fa`, or click **FA / EN** in the header. The choice is saved in `localStorage` under `tmk-lang`.

### ⌨️ Shortcuts

| Key | Action |
| --- | --- |
| `/` or `Ctrl+K` (`Cmd+K`) | Jump to the search box (closes the mobile menu first) |
| `R` | Jump to a random service (the page does not scroll; works on any keyboard layout; closes the mobile menu first; never the same card twice in a row) |
| `Esc` | Clear the search from anywhere (also closes the menu) |
| `Tab` | Move through cards and buttons |
| `Enter` / `↓` | In the search box, jump to the first result; elsewhere, open the focused card or press the focused button |
| `↑` | In the search box, jump to the last result |
| `Home` / `End` | On a focused card, jump to the first or last card |
| Arrow keys | On a focused card, move to the next or previous card; left and right follow the page direction |

The search, category, features, sort and language are kept in the URL (`?q=`, `?cat=`, `?f=`, `?sort=`, `?lang=`), so a link opens the same view and Back returns the earlier one, language included.

Toast messages use a check icon for a success (copied, picked) and an info icon for a hint or a failure (nothing to copy, clipboard blocked).

### ♿ Accessibility notes

- The search box opens with `/` or `Ctrl+K` (also `Cmd+K`, on any keyboard layout), and `Esc` clears it. Pressing `Esc` outside the search box also clears an active search and moves focus to the search box without moving the page, except while the sort select has focus. In the search box, `ArrowDown` and `Enter` land on the first result, `ArrowUp` on the last. The search box and the random-pick buttons declare their shortcuts with `aria-keyshortcuts`.
- Keyboard focus stays on the same card and the same control inside it (the Copy button, the Open link, or the whole-card link) when the list is redrawn by a filter or a new search, and on the same category chip when the language changes, and on the same clear chip in the results bar. Clicking the active category chip again does not replay the list fade. The active chip gives a short pop when the filter changes, and Clear all scrolls the chip row back to All on phones; the pop is off with reduced motion. The feature toggles follow the same rules: a chip that turns on pops and draws its check mark, its count ticks when a search changes it, the row fades where more chips are hidden, and the active, toggled or focused chip is scrolled into view on phones (from a shared link, the menu or the results bar); from the mobile menu a feature tap closes the menu, scrolls to the list and leaves focus on the matching toolbar chip. A random pick never repeats the last card when there is a choice, and it rolls the dice buttons for a moment (off with reduced motion).
- The list fades in on a filter or sort change, but stays still while you type: cards do not re-animate on every key, including a trailing space, so the text does not jump. A search, filter or sort change made while the list top is hidden above the sticky header scrolls the toolbar and the new results back into view, so a typed search never leaves the reader looking at the footer; a language switch and Back/Forward keep the scroll position instead. A search typed at the top of the page, while the list is still below the hero, brings the results bar and the list up under the header; clearing the search box or changing a filter without a search leaves the page where it is.
- Search normalizes Arabic letter variants (`ؤ` and `ئ` included), so a Persian word typed on an Arabic keyboard still matches. A card label, its feature tags and the New badge are searchable as they are printed and are marked where they match, so every result shows why it is back: the marks wipe in with a short highlighter animation when a filter, sort or search redraws the list, and stay still while typing (off with reduced motion).
- The search words are normalized from the trimmed text, so a trailing space never changes the result set, and shared links keep a clean `q` in the URL. Leaving the search box cleans stray spaces in place without rebuilding the list, so a click that is starting on a card or its buttons still finds the same element and is not lost. Back and forward also restore the language, including the default Persian (no `lang` in the URL, even when a link carries `?lang=fa`). A shared link also remembers its language for the next visit; an unknown `lang` value falls back to the saved choice instead of overwriting it. Back and forward save the restored language too, so a reload keeps the language the page is showing, including default Persian. A saved English choice is written into the URL as `?lang=en` on load, so a category filter keeps English in the copied link and Back never flips an English page to Persian; an unknown `lang` that falls back to saved English is rewritten the same way. A shared link with an unknown category or sort is cleaned in the URL too, and unknown category and sort values are ignored. A spaces-only link also leaves the search box empty, not filled with spaces. A random pick's highlight always runs its full pulse, never cut short by a previous pick.
- Sorting uses the page language, so A to Z and Z to A order the same way in both languages.
- Pressing `Enter` in the search box with no results shows a short hint instead of doing nothing. Pressing `Enter` again on a card focused by the search jump or a random pick opens its link; inner links and buttons keep their own `Enter`. After the jump, the arrow keys step from card to card (`↑`/`↓`, and `←`/`→` following the page direction; at the first or last card the focus stays). The page scrolls only when the new card is off screen or under the sticky header or toolbar, and the card that takes focus gives a short step pulse, which is off with reduced motion. `Home` and `End` jump to the first and last card. The arrow keys, `Home` and `End` stay with the list at the first or last card: they do not scroll the page while the focus stays put.
- Clearing everything (the empty-state reset, or Clear all in the results bar) also returns the sort to the default order, in one render and one history step. Back and forward render once, not twice.
- The `R` shortcut focuses a random card and scrolls only when the card is off screen, so the page stays put when it is already visible.
- A skip link jumps straight to the list.
- Every control has a visible focus ring, and filters expose `aria-pressed`.
- The search box has a proper accessible name, and each card's Open button names the card, so screen readers say which service it opens.
- The back-to-top button gives up focus when it hides, instead of leaving focus on an invisible control, and moves focus to the search box (selecting its text) when clicked. Back and forward always restore the search box value from the URL, even while it has focus.
- Widening the window past the mobile layout closes an open menu and moves focus to the first visible nav link, not the hidden menu button.
- A toast repeats its message to screen readers even when the same message appears twice in a row, and the latest message always wins. The success toast draws its check mark in (the sprite path is measured for the draw); the info icon is not animated. The draw is off with reduced motion.
- The category chips in the toolbar and in the mobile menu count the matches of the current search inside each category, while the hero and footer counters always count the whole list. A number that a search changes gives a short flip (off with reduced motion).
- Result changes are announced in a polite live region, but only when the result set changes. The announcement names the active search term, category and sort order. The results bar shows a chip for each active filter, including the sort, so any of them can be cleared in one click. When a filter is active, the results bar also has a Copy link button: it copies the current view address, shows the check flash and confirms with a toast (or the clipboard error toast when the browser blocks the clipboard). When the list is empty, the empty state (and the announcement) says why: the search term, the category, the feature filters (by name), or any mix of them.
- The mobile menu opens as an overlay below the sticky header, so the page does not jump down and back up when it opens and closes, and a category or Gallery picked from it scrolls to the same spot as the footer link. It has a dialog role, a name, and closes with `Esc` (focus returns to the button). While the menu is open, a tap on the page outside it only closes the menu: the click is caught before it reaches the page, so the card link or Copy button under the finger does not run. Focusing the search box closes the menu too, so the panel never sits over the new results. While the menu is open the page behind it is inert, and the header stays live: the menu button closes the menu and shows a close X (a short twist, off with reduced motion), and the search box and language switch keep working, so a tap on them is never swallowed. Tapping a category inside the menu keeps focus on that chip, and closing the menu returns focus to the button before the panel hides, with reduced motion too. The menu items slide in with a small stagger when the panel opens (off with reduced motion). Choosing the logo in the header bar closes the open menu before the page jumps to the top, and focus moves to the logo, so the menu never stays on top of the page it just navigated to and focus never falls to the body. A menu that is sliding out counts as closed: its last frames let taps through (the panel is `pointer-events:none`), do not trap `Tab`, do not answer `Esc` and do not pull focus back to the menu button, and a tap on the menu button during the fade opens it again. Copying all visible services flashes the button, like a single-card copy. Copying the same card twice within the flash still restores the real copy icon and label, and copying all twice keeps the list icon, so a check mark never gets stuck on the button.
- All animation is disabled when the system asks for reduced motion.
- Text colors keep at least 4.5:1 contrast on the dark background.

### ⚠️ Warning

Don't use disposable email for sensitive things such as banking, important accounts or password recovery. Inboxes on these services are usually public.

### 📄 License

MIT. See [`LICENSE`](LICENSE).

---

<div dir="rtl">

## فارسی

یک صفحه‌ی تک‌فایلی، سریع و کاملاً ریسپانسیو شامل **۱۶۹ سایت ایمیل موقت** و **۱۸ ربات تلگرامی** در پنج بخش (۱۰۰ صندوق فوری، ۳۳ آدرس ماندگار/نام دلخواه، ۲۴ سرویس مستعار/فوروارد، ۱۲ سرویس API و تست، ۱۸ ربات تلگرام)، با طراحی ذغالی تیره به سبک **Matrix Team**: فونت محلی وزیرمتن، هیرو گرادیانی با کارت‌های کج آیکون، باکس هشدار کهربایی، هدر چسبان با جستجو، چیپ دسته‌بندی و کارت‌های tile لوگو.

## ✨ امکانات

- 🔍 **جستجوی فوری** در هدر (با کلید میان‌بر `/` یا `Ctrl+K`، و پاک کردن با `Esc`) روی نام، دامنه، برچسب کارت (`صندوق فوری`، `مستعار / فوروارد`، …)، برچسب‌های امکانات (`ارسال و پاسخ`، `دامنه‌ی شخصی`، …) و نشان «جدید» (`New`) هر مورد در هر دو زبان؛ پس هر نوشته‌ای که روی کارت می‌بینید را می‌توانید همان‌طور تایپ کنید (علامت تنها مثل `/` یا `&` کنار کلمه‌های واقعی نادیده گرفته می‌شود، ولی `@` تنها هنوز ربات‌ها را و `-` نام‌های خط‌تیره‌دار را پیدا می‌کند)؛ عبارت پیدا‌شده روی نام، برچسب، نشان و تگ‌های کارت هایلایت می‌شود
- ⌨️ **حرکت با کیبورد بین کارت‌ها**: `Enter` یا `↓` در جعبه‌ی جستجو روی اولین نتیجه می‌نشیند و بعد کلیدهای جهت در جهت خواندن صفحه از کارتی به کارت دیگر می‌روند (چپ و راست در فارسی و انگلیسی جابه‌جا می‌شوند)؛ صفحه فقط وقتی اسکرول می‌شود که کارت تازه بیرون از صفحه یا پشت هدر یا نوار ابزار باشد. کارتی که فوکوس می‌گیرد یک پالس کوتاه حرکت می‌زند و `Home` و `End` به اولین یا آخرین کارت می‌پرند
- 🧱 **بخش‌بندی بر اساس دسته**: در ترتیب پیش‌فرض فهرست به پنج بخش تقسیم می‌شود — **صندوق فوری**، **آدرس ماندگار و نام دلخواه**، **مستعار و فوروارد**، **API و تست توسعه‌دهنده** و **ربات‌های تلگرام** — هر بخش با عنوان، توضیح یک‌خطی و تعداد موارد. با مرتب‌سازی A–Z، Z–A یا محبوب‌ترین‌ها فهرست یکپارچه می‌شود
- 🏷 **فیلتر امکانات**: ردیف دوم نوار ابزار **API**، **دامنه‌ی شخصی**، **ماندگار** و **ارسال و پاسخ** را روشن/خاموش می‌کند (با هم و با دسته به‌صورت «و» ترکیب می‌شوند، تعداد نتیجه‌ی هر کدام را نشان می‌دهند و در آدرس به شکل `?f=api,domain` می‌مانند). هر کارت برچسب امکاناتش را نشان می‌دهد. منوی موبایل هم همین چهار کلید را هم‌گام با نوار ابزار نشان می‌دهد (وضعیت فشرده، شمارش و زبان)، پس در موبایل که نوار ابزار با اسکرول از دید می‌رود، فیلترها در دسترس می‌مانند؛ ردیف امکانات در موبایل لبه‌ی بریده را محو می‌کند و چیپ فعال یا انتخاب‌شده را به دید می‌آورد
- ⭐ **پیشنهادهای برتر**: ردیفی از هشت سرویس منتخب (با دلیل یک‌خطی به دو زبان) بالای فهرست ساده؛ با جستجو، فیلتر یا مرتب‌سازی پنهان می‌شود و در موبایل لبه‌به‌لبه کشیده می‌شود
- 📊 **نوار آمار فشرده** در هیرو: مجموع، فوری، ماندگار، مستعار، API و ربات‌ها؛ هر عدد دکمه‌ای است که فهرست را فیلتر می‌کند، همراه با تاریخ آخرین بررسی زنده‌بودن. دکمه‌ی دسته‌ی فعال (با `aria-pressed`) همراه با پرشدگی و خط اکسنت زیر آن نشان داده می‌شود و تنها دکمه‌ی پرشده است، تا فیلتر فعلی در بالای صفحه دیده شود؛ این خط با عوض شدن فیلتر کشیده می‌شود
- 🗂 **چیپ دسته‌بندی**: همه / صندوق فوری / آدرس ماندگار / ایمیل مستعار / API و تست / ربات‌ها (`?cat=sites` برای همه‌ی سایت‌ها از فوتر و لینک‌های قدیمی هنوز کار می‌کند) + **مرتب‌سازی** (بر اساس دسته، تازه‌اضافه‌شده‌ها اول، A–Z، Z–A، محبوب‌ترین‌ها اول) با نشان ★ روی سرویس‌های پرکاربرد — عدد هر چیپ تعداد نتیجه‌های جستجوی فعلی در همان دسته را می‌گوید (بدون جستجو همان شمارش کل داده‌هاست)، پس پیش از انتخاب می‌بینید نتیجه‌ها کجا هستند
- 📌 **چیپ فعال در دید می‌ماند**: انتخاب دسته از منو، فوتر یا لینک اشتراکی، ردیف چیپ‌ها را در موبایل اسکرول می‌کند تا چیپ فعال دیده شود؛ چیپ انتخاب‌شده یک پاپ کوتاه می‌زند و «پاک کردن همه» ردیف را به «همه» برمی‌گرداند. ردیف امکانات هم همین کار را می‌کند: لینک اشتراکی با `?f=`، لمس در منوی موبایل یا پاک کردن چیپ امکانات در نوار نتایج، آن چیپ را به دید می‌آورد (تا فوکوس کیبورد روی چیپِ بیرون از دید ننشیند) و «پاک کردن همه» ردیف امکانات را به اولین چیپ برمی‌گرداند
- 🎯 **نتیجه‌ها در دید می‌مانند**: اگر پایین یک فهرست طولانی هستید و در جعبه‌ی جستجوی چسبان تایپ کنید یا فیلتر یا مرتب‌سازی را عوض کنید، نوار ابزار و بالای نتیجه‌های تازه زیر هدر چسبان برمی‌گردند تا فهرست فیلتر‌شده بیرون از صفحه جا نماند؛ برعکسش هم: اگر در بالای صفحه و پایین هیرو تایپ کنید، نوار نتایج و فهرست زیر هدر بالا می‌آیند تا نتیجه‌ها پایین هیرو جا نمانند. لینک اشتراکی که جستجو دارد (`?q=`) هم مستقیم روی نتیجه‌ها باز می‌شود و لینک فقط-فیلتر همچنان از بالای صفحه؛ پاک کردن جعبه‌ی جستجو یا عوض کردن فیلتر بدون جستجو، صفحه را جابه‌جا نمی‌کند
- 📋 **کپی سریع** هر مورد با یک کلیک + **کپی کل لیست** (فقط موارد فیلتر‌شده)
- 🆕 **نشان «جدید» و مرتب‌سازی «تازه‌اضافه‌شده‌ها اول»**: موردهایی که در آخرین به‌روزرسانی داده‌ها اضافه شده‌اند نشان کوچک **جدید** دارند و مرتب‌سازی **تازه‌اضافه‌شده‌ها اول** (`?sort=new`) آن‌ها را بالای فهرست می‌آورد و بقیه را به ترتیب دسته نشان می‌دهد؛ متن نشان هم قابل جستجو است (`جدید` / `New`)، پس با تایپ آن فقط موردهای تازه می‌آیند و نشان روی کارت‌ها هایلایت می‌شود
- 💡 **پیشنهاد سرویس جاافتاده**: وقتی جستجو نتیجه‌ای ندارد، حالت خالی پیوند **در گیت‌هاب پیشنهاد بده** را نشان می‌دهد که یک issue تازه با همان عبارت جستجو در عنوان باز می‌کند؛ فوتر هم پیوند **پیشنهاد سرویس یا گزارش لینک خراب** را دارد
- 🔗 **کپی لینک نما**: وقتی جستجو، دسته یا مرتب‌سازی فعال است، نوار نتایج دکمه‌ی **کپی لینک** را نشان می‌دهد که آدرس همین نما را (همراه با `?q=`، `?cat=`، `?sort=` و `?lang=`) کپی می‌کند و یک تیک کوتاه می‌زند؛ این‌طوری لینک فهرست فیلتر‌شده بدون دست‌کاری نوار آدرس به‌اشتراک گذاشته می‌شود
- ✅ **بازخورد واضح کپی**: کارت و دکمه‌ی کپی موقتاً سبز می‌شوند، آیکون کپی لحظه‌ای به تیک تبدیل می‌شود و برچسب دکمه‌ی کارت موقتاً «کپی شد» می‌شود و توست هم کپی را تأیید می‌کند
- 🎲 **پیشنهاد تصادفی** با هایلایت، اسکرول نرم، فوکوس روی کارت انتخاب‌شده و چرخش کوتاه تاس روی دکمه‌های تصادفی
- 🖼 **لوگوی واقعی سایت‌ها** (favicon) با fallback حرف اول
- 📱 **کاملاً ریسپانسیو** (موبایل، تبلت، دسکتاپ) + safe-area برای ناچ
- ♿ دسترسی‌پذیری: skip-link، `aria` labels، `focus-visible`، پشتیبانی `prefers-reduced-motion`
- 🌙 تم ذغالی تیره با اکسنت سبز و هدر «MATRIX TEAM · TEMP MAIL DIRECTORY»
- 🎯 هیرو گرادیانی با کارت‌های کج آیکون، آمار زنده از داده‌ها و ۳ کارت راهنمای استفاده
- 🟡 باکس هشدار کهربایی پیش از فهرست
- 🎨 ظاهر تازه‌تر: بالا آمدن نرم و گلو‌ی کارت‌ها هنگام هاور، نور بالای کارت‌ها، هدر چسبان در همه‌ی اندازه‌ها و نوار ابزار چسبان در دسکتاپ (فیلترها، مرتب‌سازی، کپی همه و تصادفی هنگام اسکرول در دسترس می‌مانند)، منوی موبایل به‌صورت لایه‌ی روی صفحه زیر هدر (صفحه با باز و بسته شدن آن بالا و پایین نمی‌پرد؛ لمس بیرون منوی باز فقط آن را می‌بندد و کارت یا دکمه‌ی زیر انگشت را اجرا نمی‌کند؛ فوکوس روی جعبه‌ی جستجو هم منو را می‌بندد تا پنل روی نتیجه‌های تازه نماند؛ هدر هنگام باز بودن منو زنده می‌ماند: دکمه‌ی منو آن را می‌بندد و به X تبدیل می‌شود، جعبه‌ی جستجو و سوییچ زبان کار می‌کنند و انتخاب لوگو منوی باز را پیش از رفتن صفحه به بالا می‌بندد (فوکوس روی لوگو می‌ماند))، چیپ «MATRIX TEAM» در هیرو و ریتم یکدست بخش‌ها
- 🔤 فونت **وزیرمتن محلی** در دو زیرمجموعه‌ی سبک‌تر (خط فارسی + لاتین، با لایسنس OFL) — بدون CDN خارجی
- 🌐 **زبان**: فارسی (RTL) و انگلیسی (LTR)؛ با دکمه‌ی **FA / EN** در هدر عوض می‌شود (انتخاب شما ذخیره می‌شود، و `?lang=en` هم مستقیم انگلیسی را باز می‌کند)
- 🔢 شمارنده‌ها (همه‌ی دسته‌ها و مجموع) در هیرو و فوتر از داده‌های زنده پر می‌شوند؛ عددهای هیرو فقط در بارگذاری اول شمارش می‌شوند، عدد نتیجه‌ها در نوار نتایج با عوض شدن تعداد نتیجه‌ها یک پاپ کوتاه می‌زند، و عددهای ثابت هیرو در `index.html` با داده‌ها یکی هستند تا اولین رنگ صفحه هیچ‌وقت عدد کهنه نشان ندهد (تست‌ها همه را بررسی می‌کنند)
- 📦 PWA-ready: `manifest.webmanifest` + آیکون‌های PNG/SVG + تصویر OG
- 🔎 **سئو**: آدرس canonical، تگ‌های Open Graph و Twitter، داده‌ی ساخت‌یافته‌ی `WebSite` با اکشن جستجو، و عنوان و توضیح دوزبانه
- 🎞 **انیمیشن نرم**: شنا کردن کارت‌های هیرو، چرخش آهسته‌ی مدارها، ورود کارت‌ها، باز و بسته شدن دراور با ورود پلکانی گزینه‌های منوی موبایل، ظاهر شدن توست همراه با کشیده شدن تیک روی توست موفقیت، پرش کوتاه عدد چیپی که با جستجو عوض می‌شود، پالس حرکت روی کارت فوکوس‌شده، تبدیل دکمه‌ی منو به X، کشیده شدن خط اکسنت زیر دکمه‌ی دسته‌ی فعال در نوار آمار، پاپ و کشیده شدن تیک چیپ امکاناتی که روشن می‌شود، پرش عدد امکاناتی که با جستجو عوض می‌شود، محو شدن لبه‌ی ردیف امکانات که سرریز دارد، کشیده شدن هایلایت روی کلمه‌ی پیدا‌شده (نام، برچسب، نشان یا تگ) وقتی جستجو یا فیلتر فهرست را دوباره می‌سازد، تابیدن یک نور باریک روی نشان‌های «جدید» یکی پس از دیگری وقتی فهرست بر اساس «تازه‌اضافه‌شده‌ها اول» مرتب می‌شود، پاپ عدد نتیجه‌ها در نوار نتایج با عوض شدن تعداد نتیجه‌ها و چرخش تاس پیشنهاد تصادفی — همه با `prefers-reduced-motion` خاموش می‌شوند
- 🈶 **جستجوی دوست‌دار**: تفاوت حروف بزرگ/کوچک، شکل‌های عربی/فارسی حروف (ي/ی، ك/ک)، نیم‌فاصله و فاصله‌ها نادیده گرفته می‌شوند؛ مثلاً «drop mail» سرویس `dropmail.me` را پیدا می‌کند. همه‌ی کلمه‌ها باید تطبیق داشته باشند و هر کلمه جدا هایلایت می‌شود؛ مثلاً «guerrilla mail» سرویس `guerrillamail.com` را پیدا می‌کند. برچسب کارت، تگ‌های امکانات و نشان «جدید» هم به‌صورت کلمه‌ی کامل تطبیق می‌شوند، پس «صندوق فوری» یا «جدید» کارت‌های خودش را می‌آورد بی‌آن‌که جستجوی کوتاهی مثل `mail` را پهن کند، و همان برچسب، تگ یا نشان روی کارت هایلایت می‌شود
- 🔗 **لینک جستجو**: با `?q=mail` صفحه با جستجوی آماده باز می‌شود و در حین تایپ آدرس به‌روز می‌ماند

## 📁 ساختار فایل‌ها

| فایل | توضیح |
|---|---|
| `index.html` | صفحه‌ی اصلی |
| `styles.css` | تمام استایل‌ها (طراحی + ریسپانسیو) |
| `app.js` | داده‌ها (۱۶۹ سایت + ۱۸ ربات، با دسته و امکانات هر سایت در `META`)، ترجمه‌ی فارسی/انگلیسی و منطق جستجو/فیلتر/بخش‌ها/کپی/تصادفی |
| `package.json` و `package-lock.json` | اسکریپت‌های تست و بررسی فقط برای توسعه — سایت زنده به آن‌ها نیاز ندارد |
| `tests/app.test.mjs` | تست‌های DOM برای شمارنده‌ها، جستجو، فیلترها، لینک‌های اشتراکی و بازخورد کپی (با jsdom) |
| `scripts/check.mjs` | بررسی ثابت بیلد: سینتکس JS، فایل‌های محلی، آیکون‌های مانیفست و آکولادهای CSS |
| `404.html` | صفحه‌ی ۴۰۴ هم‌شکل با تم و فونت محلی |
| `fonts/vazirmatn-arabic-wght-normal.woff2` و `fonts/vazirmatn-latin-wght-normal.woff2` و `fonts/OFL.txt` | زیرمجموعه‌های فونت محلی وزیرمتن و لایسنس OFL |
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

در فایل `app.js` آدرس را به آرایه‌ی `SITES` (یا نام ربات را بدون `@` به `BOTS`) اضافه کنید و برای سایت یک خط در `META` به شکل `"group|features"` بنویسید: گروه یکی از `instant`، `long`، `alias` یا `api` است و امکانات هر کدام از `api`، `domain`، `life` و `reply` (مثلاً `"mail.tm": "long|api,life"`). سرویس مستعار/فوروارد را به مجموعه‌ی `ALIAS` هم اضافه کنید (تست‌ها یکی بودن این دو را بررسی می‌کنند). شمارنده‌ها، بخش‌ها، فیلترها و جستجو خودکار به‌روز می‌شوند؛ بعد شمارش‌های `N` در بالای `tests/app.test.mjs` و عددهای ثابت `index.html` و `manifest.webmanifest` را به‌روز کنید. برای نشان **جدید** و آمدن در بالای مرتب‌سازی **تازه‌اضافه‌شده‌ها اول**، نام مورد را در فهرست `NEW` در `app.js` بنویسید (در به‌روزرسانی بعدی این فهرست را عوض کنید).

## 🌍 تغییر یا افزودن زبان

همه‌ی نوشته‌های رابط در شیء `DICT` در `app.js` هستند، یک جدول برای هر زبان (`fa`، `en`). کلید انگلیسی گم‌شده به فارسی برمی‌گردد. هر مقدار می‌تواند یک رشته یا یک تابع باشد (برای متن‌هایی که به تعداد یا ورودی کاربر بستگی دارند).

## 🧪 نمایش محلی، تست و بیلد

برای دیدن سایت، یک سرور ساده‌ی فایل کافی است:

```bash
python3 -m http.server 8000   # یا: npx serve .
```

سپس http://localhost:8000 را باز کنید. برای دیدن یا انتشار سایت، نصب یا بیلد لازم نیست.

مخزن یک مجموعه‌ی کوچک تست و بررسی هم دارد که فقط برای توسعه است و به Node.js نسخه‌ی ۲۰ یا بالاتر نیاز دارد:

```bash
npm ci          # نصب jsdom که فقط تست‌ها از آن استفاده می‌کنند
npm test        # اجرای tests/app.test.mjs (تست‌رانر Node + jsdom)
npm run build   # اجرای scripts/check.mjs (بررسی ثابت، بدون باندل)
```

- `npm test` فایل‌های `index.html` و `app.js` را در jsdom بارگذاری می‌کند و بخش‌های پنج‌گانه و شمارش‌شان، فیلتر امکانات (ترکیب «و»، پارامتر `?f=`، پاک کردن از نوار نتایج و لینک اشتراکی)، ردیف پیشنهادهای برتر، دکمه‌های نوار آمار و سلامت داده‌ها (نبود دامنه‌ی تکراری، دسته‌ی معتبر برای هر سایت، یکی بودن `ALIAS` با دسته‌ی مستعار و عددهای ثابت `index.html` و manifest) را هم بررسی می‌کند؛ همچنین شمارنده‌ها، نرمال‌سازی جستجو، جستجوی فقط با علامت‌ها، فیلتر دسته‌بندی، لینک‌های اشتراکی، ثبت انتخاب انگلیسی ذخیره‌شده در URL، برگشت زبان با دکمه‌های جلو/عقب، باز شدن کارت با `Enter`، پاپ چیپ دسته، بازگردانی آیکون پس از کپی دوباره، پاک کردن جستجو با Esc از هر جای صفحه، قاعده‌ی سرریز افقی که هدر چسبان را سالم نگه می‌دارد، تمیز شدن فاصله‌های اضافی هنگام ترک جستجو بدون بازسازی فهرست، بازگرداندن نتیجه‌های تازه به دید وقتی جستجو پایین فهرست انجام می‌شود، بالا آوردن فهرست وقتی جستجو در بالای صفحه و پایین هیرو تایپ می‌شود، قاعده‌ی لایه‌بودن منوی موبایل، لمس بیرون منوی باز (فقط منو بسته می‌شود و چیزی زیر انگشت اجرا نمی‌شود)، حرکت با کلیدهای جهت بین کارت‌ها همراه پالس حرکت، پرش با Home و End، زنده ماندن دکمه‌ی منو و جعبه‌ی جستجو هنگام باز بودن منو همراه X روی دکمه، بسته شدن منوی باز با لوگوی هدر و ماندن فوکوس روی لوگو، دکمه‌ی کپی لینک نوار نتایج (آدرس کپی‌شده و تیک آن)، ورود پلکانی گزینه‌های منو، لمس بعد از شروع بسته شدن منو (که به صفحه می‌رسد و دکمه‌ی منو منوی در حال بسته شدن را دوباره باز می‌کند)، عدد چیپ‌های دسته با جستجو و پرش آن، کشیده شدن تیک روی توست موفقیت، چرخش تاس پیشنهاد تصادفی و بازخورد کپی، فشرده شدن دکمه‌ی دسته‌ی فعال در نوار آمار همراه خط کشیده‌شونده‌ی آن، نام‌بردن عبارت جستجو، دسته و فیلترهای امکانات در حالت خالی (و ناحیه‌ی زنده)، نگه داشتن چیپ فعال، انتخاب‌شده و فوکوس‌شده‌ی امکانات در دید روی موبایل همراه محو لبه‌ی ردیف، هم‌گامی کلیدهای امکانات منوی موبایل با نوار ابزار (وضعیت فشرده، شمارش و زبان) و بسته شدن منو روی چیپ هم‌نام، پاپ و کشیده شدن تیک چیپ امکانات همراه پرش شمارش آن، تابیدن نور روی نشان‌های «جدید» در مرتب‌سازی تازه‌ترین‌ها با تأخیر پلکانی و خاموشی با کاهش حرکت، پیدا شدن کارت با جستجوی نوشته‌ی روی کارت (برچسب، تگ‌های امکانات و نشان «جدید»، همراه `/` و `&` و در هر دو زبان)، هایلایت شدن برچسب و نشان و تگی که تطبیق داده و ثابت ماندن هایلایت هنگام تایپ، پرشده بودن تنها دکمه‌ی فعال نوار آمار، یکی بودن عددهای ثابت هیرو با داده‌ها، باز شدن لینک اشتراکی `?q=` روی نتیجه‌ها (و ماندن لینک فقط-فیلتر در بالای صفحه) و پاپ عدد نتیجه‌ها فقط وقتی تعداد عوض می‌شود را بررسی می‌کند.
- `npm run build` سینتکس `app.js`، پیوندهای فایل‌های محلی در `index.html` و `404.html`، آیکون‌های مانیفست، توازن آکولادهای CSS و فایل‌های `url()` محلی را بررسی می‌کند. این یک بررسی است، نه باندلر: سایت همچنان مستقیم از ریشه‌ی مخزن منتشر می‌شود.
- انتشار روی GitHub Pages فقط به فایل‌های ثابت مخزن نیاز دارد. پوشه‌های `node_modules/`، `.npm/` و خروجی بیلد نادیده گرفته می‌شوند.

## 📐 بررسی چیدمان

صفحه در Chromium بدون رابط در عرض‌های **۳۲۰، ۳۷۵، ۷۶۸، ۱۰۲۴، ۱۲۸۰ و ۱۴۴۰ پیکسل** (با اسکرین‌شات در ۳۷۵ و ۱۲۸۰) و در هر دو زبان فارسی (RTL) و انگلیسی (LTR) بررسی می‌شود. در هر عرض، عرض اسکرول سند داخل صفحه‌ی نمایش می‌ماند و سرریز افقی وجود ندارد. هدر در همه‌ی عرض‌ها بالای صفحه می‌ماند، نوار ابزار دسکتاپ زیر آن هنگام اسکرول فهرست چسبان می‌ماند و چیپ‌های دسته‌بندی در موبایل داخل ردیف خودشان اسکرول می‌شوند (نوار ابزار در صفحه‌های کوچک ثابت نمی‌ماند). ریشه‌ی صفحه محتوای عریض را با `overflow-x: clip` (و `hidden` به‌عنوان جایگزین برای مرورگرهای قدیمی‌تر) می‌بُرد، تا هدر و نوار ابزار چسبان با اسکرول‌کانتینر شدن `body` از کار نیفتند. منوی موبایل یک لایه‌ی مطلق زیر هدر چسبان است، پس باز کردنش ارتفاع صفحه را عوض نمی‌کند و انتخاب دسته یا گالری از آن دقیقاً همان‌جای لینک فوتر می‌نشیند. اگر فهرست عوض شود و بالای آن بالاتر از هدر چسبان پنهان باشد (مثلاً تایپ در جعبه‌ی جستجو در انتهای یک فهرست طولانی)، نوار ابزار و بالای نتیجه‌های تازه زیر هدر برمی‌گردند؛ اسکرول در تیک بعدی شروع می‌شود تا با جابه‌جایی مکان‌نما لغو نشود. اگر جستجو در بالای صفحه و پایین هیرو تایپ شود، نوار نتایج و فهرست زیر هدر بالا می‌آیند؛ پاک کردن جستجو یا عوض کردن فیلتر بدون جستجو صفحه را جابه‌جا نمی‌کند. تغییر زبان و دکمه‌های جلو و عقب جای اسکرول را نگه می‌دارند. لینک اشتراکی که جستجو دارد (`?q=`) روی نتیجه‌ها و زیر هدر چسبان باز می‌شود و لینک فقط با فیلتر یا مرتب‌سازی از بالای صفحه.

## 🤝 مشارکت

1. مورد جدید را در `app.js` (`SITES`، `BOTS`، `ALIAS`) اضافه یا ویرایش کنید.
2. `npm test` و `npm run build` را اجرا کنید.
3. یک issue یا pull request باز کنید. سایت را ساده نگه دارید: HTML، CSS و JavaScript خالص، بدون فریم‌ورک، بدون مرحله‌ی بیلد و بدون CDN خارجی.

## 🩺 رفع اشکال

- **به‌جای لوگوی سایت یک حرف نمایش داده می‌شود:** درخواست favicon از سرویس آیکون گوگل رد شده یا اتصال آفلاین است. کارت به کاشی حرف اول برمی‌گردد و اگر مرورگر آفلاین بودن را گزارش کند، توست آفلاین نشان داده می‌شود.
- **توست خطا هنگام کپی:** مرورگر دسترسی کلیپ‌بورد را بسته است. صفحه روش جایگزین کپی را امتحان می‌کند؛ اگر آن هم کار نکرد، آدرس را دستی انتخاب کنید.
- **زبان رابط درست نیست:** صفحه را با `?lang=en` یا `?lang=fa` باز کنید یا در هدر روی **FA / EN** بزنید. انتخاب شما در `localStorage` با کلید `tmk-lang` ذخیره می‌شود.

## ⌨️ میان‌برها

| کلید | کار |
| --- | --- |
| `/` یا `Ctrl+K` (`Cmd+K`) | رفتن به جعبه‌ی جستجو (اول منوی موبایل بسته می‌شود) |
| `R` | رفتن به یک سرویس تصادفی (صفحه جابه‌جا نمی‌شود؛ روی هر چیدمان کیبوردی، حتی فارسی، کار می‌کند؛ اول منوی موبایل بسته می‌شود؛ هرگز دو بار پشت سر هم همان کارت نیست) |
| `Esc` | پاک کردن جستجو از هر جای صفحه (و بستن منو) |
| `Tab` | جابه‌جایی بین کارت‌ها و دکمه‌ها |
| `Enter` / `↓` | در جعبه‌ی جستجو رفتن به اولین نتیجه؛ در جای دیگر، باز کردن کارت یا فشردن دکمه‌ی فوکوس‌شده |
| `↑` | در جعبه‌ی جستجو رفتن به آخرین نتیجه |
| `Home` / `End` | روی کارت فوکوس‌شده، پریدن به اولین یا آخرین کارت |
| کلیدهای جهت | روی کارت فوکوس‌شده، رفتن به کارت بعدی یا قبلی؛ چپ و راست از جهت صفحه پیروی می‌کنند |

جستجو، دسته، مرتب‌سازی و زبان در آدرس می‌مانند (`?q=`، `?cat=`، `?sort=`، `?lang=`)، پس یک لینک همان نما را باز می‌کند و دکمه‌ی برگشت به حالت قبلی می‌رود، زبان هم شامل آن است.

پیام‌های توست برای موفقیت (کپی، پیشنهاد) آیکون تیک و برای راهنما یا خطا (چیزی برای کپی نیست، کلیپ‌بورد بسته است) آیکون اطلاعات دارند.

## ♿ نکات دسترس‌پذیری

- جعبه‌ی جستجو با `/` یا `Ctrl+K` (و `Cmd+K`، روی هر چیدمان صفحه‌کلید) باز می‌شود و `Esc` آن را پاک می‌کند. فشردن `Esc` بیرون از جعبه‌ی جستجو هم جستجوی فعال را پاک می‌کند و بدون جابه‌جا کردن صفحه، فوکوس را به جعبه‌ی جستجو می‌برد، به‌جز وقتی که انتخابگر مرتب‌سازی فوکوس دارد. در جعبه‌ی جستجو، `ArrowDown` و `Enter` به اولین نتیجه و `ArrowUp` به آخرین نتیجه می‌روند. جعبه‌ی جستجو و دکمه‌های پیشنهاد تصادفی، میان‌برهایشان را با `aria-keyshortcuts` اعلام می‌کنند.
- وقتی فیلتر یا جستجوی تازه فهرست را دوباره می‌سازد، فوکوس کیبورد روی همان کارت و همان کنترل داخل آن (دکمه‌ی کپی، لینک باز کردن، یا لینک کل کارت) می‌ماند، هنگام تغییر زبان روی همان چیپ دسته و در نوار نتایج روی همان چیپ پاک کردن می‌ماند. کلیک دوباره روی چیپ فعال، انیمیشن فهرست را تکرار نمی‌کند. چیپ فعال با تغییر فیلتر یک پاپ کوتاه می‌زند و «پاک کردن همه» ردیف چیپ‌ها را در موبایل به «همه» برمی‌گرداند؛ پاپ با reduced motion خاموش است. کلیدهای امکانات هم همین قاعده را دارند: چیپی که روشن می‌شود پاپ می‌زند و تیکش کشیده می‌شود، عددش با تغییر جستجو یک پرش کوتاه می‌خورد، لبه‌ی ردیف جایی که چیپ پنهان است محو می‌شود و چیپ فعال، انتخاب‌شده یا فوکوس‌شده در موبایل (از لینک اشتراکی، منو یا نوار نتایج) به دید می‌آید؛ لمس امکانات در منوی موبایل منو را می‌بندد، صفحه را به فهرست می‌برد و فوکوس را روی چیپ هم‌نام در نوار ابزار می‌گذارد. انتخاب تصادفی وقتی انتخاب دیگری هست، کارت قبلی را تکرار نمی‌کند.
- فهرست با تغییر فیلتر یا مرتب‌سازی نرم ظاهر می‌شود، اما هنگام تایپ ثابت می‌ماند: کارت‌ها با هر کلید، حتی فاصله‌ی انتهایی، دوباره انیمیشن نمی‌خورند تا متن نپرد. اگر جستجو، فیلتر یا مرتب‌سازی وقتی عوض شود که بالای فهرست پشت هدر چسبان پنهان است، نوار ابزار و نتیجه‌های تازه به دید برمی‌گردند تا جستجو خواننده را پای فوتر جا نگذارد؛ تغییر زبان و جلو/عقب جای اسکرول را نگه می‌دارند.
- جستجو حروف عربیِ متفاوت را یکسان می‌کند (از جمله `ؤ` و `ئ`) تا واژه‌ی فارسی با صفحه‌کلید عربی هم پیدا شود.
- واژه‌های جستجو از متن trim‌شده نرمال می‌شوند تا فاصله‌ی انتهایی مجموعه‌ی نتیجه را عوض نکند و لینک‌های اشتراکی `q` تمیزی در URL داشته باشند. ترک جعبه‌ی جستجو فاصله‌های اضافی را در همان جا و بدون بازسازی فهرست تمیز می‌کند، تا کلیکی که روی کارت یا دکمه‌هایش شروع شده از دست نرود و دکمه‌های جلو و عقب، زبان را هم برمی‌گردانند، از جمله فارسی پیش‌فرض (بدون `lang` در URL، حتی وقتی لینک `?lang=fa` دارد). لینک اشتراکی زبانش را برای بازدید بعد هم به خاطر می‌سپارد؛ مقدار ناشناخته‌ی `lang` به جای آن، انتخاب ذخیره‌شده را برمی‌گرداند و آن را عوض نمی‌کند. دکمه‌های جلو و عقب زبانِ برگردانده‌شده را هم ذخیره می‌کنند تا بارگذاری دوباره همان زبان صفحه را نشان دهد، از جمله فارسی پیش‌فرض. انتخاب انگلیسی ذخیره‌شده هنگام بارگذاری به‌صورت `?lang=en` در URL نوشته می‌شود تا فیلتر دسته در لینک کپی‌شده انگلیسی بماند و دکمه‌ی برگشت صفحه‌ی انگلیسی را به فارسی برنگرداند؛ مقدار ناشناخته‌ی `lang` که به انگلیسی ذخیره‌شده برمی‌گردد هم همین‌طور بازنویسی می‌شود. لینک اشتراکی با دسته یا مرتب‌سازی ناشناخته هم در URL تمیز می‌شود و مقادیر ناشناخته‌ی دسته و مرتب‌سازی نادیده گرفته می‌شوند. لینک فقط‌فاصله هم جعبه‌ی جستجو را خالی می‌گذارد، نه پر از فاصله. هایلایت انتخاب تصادفی همیشه کامل پخش می‌شود و تایمر انتخاب قبلی آن را کوتاه نمی‌کند. دکمه‌های تصادفی هم هنگام انتخاب یک چرخش کوتاه تاس می‌زنند (با کاهش حرکت خاموش است).
- مرتب‌سازی با زبان صفحه انجام می‌شود تا ترتیب A تا Z و Z تا A در هر دو زبان یکسان باشد.
- فشردن `Enter` در جعبه‌ی جستجو وقتی نتیجه‌ای نیست، یک پیام کوتاه نشان می‌دهد، نه سکوت. فشردن دوباره‌ی `Enter` روی کارتی که با جستجو یا انتخاب تصادفی فوکوس گرفته، لینک آن را باز می‌کند؛ لینک‌ها و دکمه‌های داخل کارت `Enter` خودشان را نگه می‌دارند. بعد از پرش، کلیدهای جهت از کارتی به کارت دیگر می‌روند (`↑`/`↓` و `←`/`→` در جهت صفحه؛ روی کارت اول یا آخر فوکوس همان‌جا می‌ماند). صفحه فقط وقتی اسکرول می‌شود که کارت تازه بیرون از صفحه یا پشت هدر یا نوار ابزار چسبان باشد و کارتی که فوکوس می‌گیرد یک پالس کوتاه حرکت می‌زند که با کاهش حرکت خاموش است. `Home` و `End` به اولین و آخرین کارت می‌پرند. کلیدهای جهت و `Home` و `End` روی کارت اول یا آخر با فهرست می‌مانند: وقتی فوکوس همان‌جا می‌ماند، صفحه اسکرول نمی‌شود.
- پاک کردن همه‌چیز (دکمه‌ی حالت خالی، یا «پاک کردن همه» در نوار نتایج) مرتب‌سازی را هم به حالت پیش‌فرض برمی‌گرداند، در یک بازسازی و یک گام تاریخچه. دکمه‌های جلو و عقب هم یک بار بازسازی می‌کنند، نه دو بار.
- کلید میان‌بر `R` یک کارت تصادفی را فوکوس می‌کند و فقط وقتی کارت بیرون از صفحه است اسکرول می‌کند؛ اگر کارت دیده می‌شود، صفحه ثابت می‌ماند.
- لینک پرش (skip link) مستقیم به فهرست می‌رود.
- همه‌ی کنترل‌ها حلقه‌ی فوکوس واضح دارند و فیلترها `aria-pressed` را نشان می‌دهند.
- جعبه‌ی جستجو نام صوتیِ درست دارد و دکمه‌ی «باز کردن» هر کارت، نام آن کارت را هم می‌گوید تا اسکرین‌ریدر بداند کدام سرویس باز می‌شود.
- دکمه‌ی بازگشت به بالا، وقتی پنهان می‌شود فوکوس را رها می‌کند تا فوکوس روی یک کنترل نامرئی نماند و با کلیک، فوکوس را به جعبه‌ی جستجو می‌برد و متن آن را انتخاب می‌کند. دکمه‌های جلو و عقب همیشه مقدار جعبه‌ی جستجو را از URL برمی‌گردانند، حتی وقتی جعبه فوکوس دارد.
- بزرگ کردن پنجره از چیدمان موبایل، منوی باز را می‌بندد و فوکوس را به اولین پیوند قابل‌مشاهده‌ی ناوبری می‌برد، نه دکمه‌ی پنهان منو.
- توست، حتی وقتی پیام یکسانی پشت سر هم تکرار می‌شود، آن را دوباره برای اسکرین‌ریدر اعلام می‌کند و آخرین پیام همیشه برنده است. توست موفقیت تیکش را کم‌کم می‌کشد (مسیر آیکون در اسپرایت برای این کشیدن اندازه‌گیری شده است)؛ آیکون اطلاعات انیمیشن ندارد. این کشیدن با کاهش حرکت خاموش است.
- عدد چیپ‌های دسته در نوار ابزار و منوی موبایل تعداد نتیجه‌های جستجوی فعلی در هر دسته را می‌گوید، در حالی که شمارنده‌های هیرو و فوتر همیشه کل فهرست را می‌شمارند. عددی که جستجو عوضش کند یک پرش کوتاه می‌زند (با کاهش حرکت خاموش است).
- تغییر نتیجه در یک ناحیه‌ی زنده (live region) خوانده می‌شود، فقط وقتی مجموعه‌ی نتیجه عوض شود. اعلام، عبارت جستجو، دسته‌ی فعال و ترتیب مرتب‌سازی را هم می‌گوید. نوار نتایج برای هر فیلتر فعال، از جمله مرتب‌سازی، یک چیپ نشان می‌دهد تا با یک کلیک پاک شود. وقتی فیلتری فعال است، نوار نتایج دکمه‌ی «کپی لینک» هم دارد: آدرس همین نما را کپی می‌کند، تیک کوتاه می‌زند و با توست تأیید می‌کند (یا اگر مرورگر کلیپ‌بورد را بسته باشد، توست خطای کپی را نشان می‌دهد). وقتی فهرست خالی است، حالت خالی (و اعلام) دلیلش را می‌گوید: عبارت جستجو، دسته، فیلترهای امکانات (با نام)، یا هر ترکیبی از آن‌ها.
- منوی موبایل لایه‌ای روی صفحه زیر هدر چسبان است، پس صفحه با باز و بسته شدنش بالا و پایین نمی‌پرد و انتخاب دسته یا گالری از آن دقیقاً همان‌جای لینک فوتر می‌رسد. منو نقش dialog و نام دارد و با `Esc` بسته می‌شود (فوکوس به دکمه برمی‌گردد). وقتی منو باز است، لمس بیرون آن فقط منو را می‌بندد: کلیک پیش از رسیدن به صفحه‌ی زیر لایه گرفته می‌شود، پس لینک کارت یا دکمه‌ی کپی زیر انگشت اجرا نمی‌شود. فوکوس روی جعبه‌ی جستجو هم منو را می‌بندد تا پنل روی نتیجه‌های تازه نماند. وقتی منو باز است، صفحه‌ی پشت آن inert است و هدر زنده می‌ماند: دکمه‌ی منو آن را می‌بندد و X نشان می‌دهد (چرخش کوتاه، با کاهش حرکت خاموش) و جعبه‌ی جستجو و سوییچ زبان هم کار می‌کنند، پس لمس آن‌ها گرفته نمی‌شود. لمس دسته داخل منو فوکوس را روی همان چیپ نگه می‌دارد و بستن منو قبل از پنهان شدن پنل، فوکوس را به دکمه برمی‌گرداند، حتی با کاهش حرکت. گزینه‌های منو هنگام باز شدن با کمی فاصله‌ی زمانی پشت سر هم می‌آیند (با کاهش حرکت خاموش است). انتخاب لوگو در نوار هدر، منوی باز را پیش از رفتن صفحه به بالا می‌بندد و فوکوس روی لوگو می‌ماند، پس منو روی صفحه‌ای که به آن رفته‌ایم نمی‌ماند و فوکوس به بدنه نمی‌افتد. منویی که در حال بسته شدن است بسته حساب می‌شود: فریم‌های آخرش لمس را رد می‌کند (پنل `pointer-events:none` دارد)، `Tab` را نگه نمی‌دارد، به `Esc` جواب نمی‌دهد و فوکوس را به دکمه‌ی منو برنمی‌گرداند؛ و لمس دکمه‌ی منو در حین محو شدن، منو را دوباره باز می‌کند. کپی همه‌ی موارد نمایش‌داده‌شده هم دکمه را مثل کپی یک کارت چشمک می‌زند. کپی دوباره‌ی همان کارت پیش از پایان چشمک، آیکون و برچسب واقعی کپی را برمی‌گرداند و کپی دوباره‌ی همه هم آیکون لیست را نگه می‌دارد؛ تیک روی دکمه جا نمی‌ماند.
- همه‌ی انیمیشن‌ها با درخواست کاهش حرکت سیستم خاموش می‌شوند.
- حقوق متن‌ها روی پس‌زمینه‌ی تیره حداقل کنتراست 4.5:1 دارند.

## ⚠️ هشدار

ایمیل موقت برای اطلاعات حساس (بانک، حساب مهم، بازیابی رمز) استفاده نشود؛ صندوق ورودی این سرویس‌ها اغلب عمومی است.

## 📄 لایسنس

MIT — فایل `LICENSE` را ببینید.

</div>
