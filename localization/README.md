# HRLX global localization — phase 2 (development only)

The original public HTML, sitemap and canonical URLs are untouched. The preview builder now renders the homepage plus support, privacy and terms directories for all 22 locales from centralized catalogs and original styles. Original product-specific pages remain available in Arabic or English; this is disclosed to users. The preview does not publish hidden products.

Run `node localization/scripts/build-preview.mjs` then `python3 -m http.server 8000 --directory .localization-preview`. Open `/en/` or `/ar/`. The builder generates 88 locale pages plus a preview landing page. It requires Node with fs.cpSync support. All generated pages are noindex; do not deploy this preview to production.

Add locales to locales.json and complete both home-catalog.json and hub-catalog.json. The build fails for missing keys. Home content includes public text only; unpublished products are explicitly excluded from the preview without changing their original source. Existing product branding, styles, menu and animation source are retained. Locale selection uses accessible native details and ordinary links; seamless client navigation remains future work.

Outstanding: detail pages, guides, actual legal documents in their separate repositories, visual/linguistic QA, real CLI test, route and SEO migration, final approval. No DNS, email, analytics or production changes.

## Phase 3 — product detail pages, batch 1

Japanese and Korean full text drafts for both existing product pages, including accessibility labels and SVG illustration labels, are stored in `product-catalog.json`. The original Arabic and English versions are reused for the preview. The builder creates 8 detail pages; locale menus expose only available product locales, while the other homepage languages still link to the original English detail pages. App guide and legal pages remain in their existing languages. Product pages are preview-only, with no canonical, hreflang header or production structured data until final routing is approved. Next: complete the remaining 18 locale pairs, validate layout/linguistic accuracy and add guides. Expected current count: 96 locale pages, excluding the preview landing page.
