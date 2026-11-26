# Forestree Wilderness Holidays: website

A fast, static, hand-built site for **forestree.in**. No CMS and no framework.
One small Node script turns the content file into plain HTML pages.

```
src/data.mjs      ← ALL the words, facts, prices, reviews, photos. Edit this.
src/render.mjs    ← page templates (HTML + generated SVG illustrations)
src/logo.mjs      ← the Forestree logo (tree, palm, flowers, butterfly) + favicon
build.mjs         ← run it to rebuild the site
site/             ← the finished website. Upload THIS folder.
  assets/css/main.css   (design; main.min.css is generated from it)
  assets/js/main.js     (motion, booking forms, lightbox, sound)
```

## Editing content

1. Open `src/data.mjs` in any text editor (VS Code, Notepad++).
2. Change the text you need. Anything that is `null` or contains `TBC` is left
   off the public site, so missing facts are never invented. Build with
   `TBC=1 node build.mjs` to see every gap as an **amber "TBC" chip**.
   [PLACEHOLDERS.md](PLACEHOLDERS.md) lists every one of them.
3. Rebuild:

   ```
   node build.mjs
   ```

   (Needs Node.js 18 or newer from nodejs.org. Nothing else to install.)
4. Upload the `site/` folder.

### Common edits

| You want to… | Where in `src/data.mjs` |
|---|---|
| Change phone / WhatsApp / email | `SITE` at the top |
| Add a price to a stay | `STAYS → price: 4500` (number, in ₹) |
| Add an Airbnb link | `STAYS → airbnb: 'https://www.airbnb.co.in/rooms/…'` |
| Add photos to a stay | add the photo to `PHOTOS`, then list its key in that stay's `photos: [...]` (the first one is the hero) |
| Add a guest review | `REVIEWS`: paste the review **word for word**, with name, source, date and stars |
| Update Google rating | `SITE.google` |
| Add Instagram / YouTube | `SITE.social` |
| Owner story | `SITE.owner = { name: '…', story: '…' }` |
| FAQ answers | `FAQ`: replace each `{{TBC: …}}` with the real answer |
| Food menu & prices | `MENU` |
| Phone-sized hero photo for a stay | `STAYS → heroMobile: 'photoKey'` (a portrait photo) |

### Photos

Two sources, both your own photos:

* The nine from your current site, served from Wix's image CDN
  (`static.wixstatic.com`), which crops and compresses them per device.
* About 30 from your own Airbnb listings (the Wildebeest, Peaking Jungle,
  Woods Away, the pool, pond, tower and menu), served from Airbnb's image CDN
  (`a0.muscache.com`). In `PHOTOS` these have an `air:` path and an `r:` ratio.
  If you delete or replace a photo on Airbnb, it disappears here too, so
  self-hosting them is the safer long-term option.

To add a new photo:

* **Easiest:** upload it to your Wix Media Manager, copy its file id
  (`f7796f_…~mv2.jpg`) and add an entry to `PHOTOS` with its width, height and a
  descriptive `alt` text.
* **Or self-host:** put the file in `site/assets/img/` and adapt `imgUrl()` in
  `src/render.mjs`. Ask your developer; it's a small change.

> **Before you cancel Wix**, download your original photos. The site loads them
> from Wix's CDN, so they would stop loading once the media is deleted.

## Hosting

Wix can't host a hand-built site. Use a free static host and point
`forestree.in` at it:

* **Netlify** or **Cloudflare Pages**: drag-and-drop the `site/` folder, then add
  your domain in their dashboard and update DNS at your registrar.
* **GitHub Pages / Vercel** work the same way.

`site/404.html`, `sitemap.xml`, `robots.txt` and `manifest.webmanifest` are already
generated. After going live, submit `https://www.forestree.in/sitemap.xml` in
Google Search Console, and keep your Google Business Profile pointing to the new site.

## Preview locally

```
python -m http.server 5173 --directory site
```

Then open http://localhost:5173.

## What's built in

* **Booking:** every "Book" button opens WhatsApp with a pre-filled message
  (`Hi Forestree, I'd like to book [stay] for [dates]…`). The enquiry form builds
  the same message with name, dates, guests and notes. Plus click-to-call, Airbnb
  links, a floating WhatsApp button and a phone booking bar.
* **SEO:** unique titles and descriptions, `LodgingBusiness`, `Accommodation`,
  `FAQPage` and breadcrumb structured data, Open Graph, and a sitemap.
* **Accessibility:** keyboard navigation everywhere (menu focus trap, lightbox
  keys, pinned section follows focus), skip link, alt text, visible focus, and
  `prefers-reduced-motion` turns all motion off. Works fully without JavaScript.
* **Performance:**
  * Responsive AVIF images, with a portrait crop of the hero for phones.
  * Below-the-fold sections skip rendering until idle.
  * Web fonts load after first paint.
  * Animations are wired up in idle time, and headings are split just before they scroll in.
  * Phones skip the GPU-heavy extras (film grain, fog drift, backdrop blur).
* **Footer scene:** an elephant and calf walk through the tree-line, a deer
  grazes, a stag keeps watch and fireflies blink. It's pure CSS, it only
  animates while the footer is on screen, and it stays still for reduced-motion users.
* **Sound:** an optional forest ambience (off by default), synthesised live in
  the browser, so there are no audio files.
