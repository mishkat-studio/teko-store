# Teko Store — تيكو ستور

A bilingual (Arabic / English) one-page store site: products, prices, sizes and a WhatsApp order flow. Built as a static site and published with GitHub Pages.

## Structure

```
index.html          Arabic page (default, RTL)
en/index.html       English page (LTR)
assets/style.css    Shared styles
assets/app.js       Filters, size picker, WhatsApp order links
assets/img/         Product images (placeholders for now)
robots.txt          Crawler rules + sitemap location
sitemap.xml         Sitemap with hreflang alternates
404.html            Not-found page
```

## What to edit

- **WhatsApp number**: `WA_NUMBER` at the top of `assets/app.js`, and the `wa.me` links in `index.html` / `en/index.html`.
- **Products**: each product is one `<article class="card">` block in `index.html` (and the English copy in `en/index.html`), plus its `Product` entry in the JSON-LD block in `<head>`.
- **Store details** (address, hours, Instagram): the `ClothingStore` JSON-LD block and the contact section.

## Notes

- Prices are in EGP and are placeholders.
- Product images are illustration placeholders until real photos arrive.
