# HRLX global localization — phase 2 (development only)

The original public HTML, sitemap and canonical URLs are untouched. The preview builder now renders the homepage plus support, privacy and terms directories for all 22 locales from centralized catalogs and original styles. Original product-specific pages remain available in Arabic or English; this is disclosed to users. The preview does not publish hidden products.

Run `node localization/scripts/build-preview.mjs` then `python3 -m http.server 8000 --directory .localization-preview`. Open `/en/` or `/ar/`. The builder generates 88 locale pages plus a preview landing page. It requires Node with fs.cpSync support. All generated pages are noindex; do not deploy this preview to production.

Add locales to locales.json and complete both home-catalog.json and hub-catalog.json. The build fails for missing keys. Home content includes public text only; unpublished products are explicitly excluded from the preview without changing their original source. Existing product branding, styles, menu and animation source are retained. Locale selection uses accessible native details and ordinary links; seamless client navigation remains future work.

Outstanding: detail pages, guides, actual legal documents in their separate repositories, visual/linguistic QA, real CLI test, route and SEO migration, final approval. No DNS, email, analytics or production changes.

## Phase 3 — product detail pages, batch 1

Japanese and Korean full text drafts for both existing product pages, including accessibility labels and SVG illustration labels, are stored in `product-catalog.json`. The original Arabic and English versions are reused for the preview. The builder creates 8 detail pages; locale menus expose only available product locales, while the other homepage languages still link to the original English detail pages. App guide and legal pages remain in their existing languages. Product pages are preview-only, with no canonical, hreflang header or production structured data until final routing is approved. Next: complete the remaining 18 locale pairs, validate layout/linguistic accuracy and add guides. Expected current count: 96 locale pages, excluding the preview landing page.

## Phase 4a — scope expanded to 44 website locales

The owner's language list defines scope independently of keyboard release status. 33 locales have homepage and hub catalogs, 11 further locales are registered in targetLocales but are not offered until translated. es-ES/es-419, pt-PT/pt-BR, nb (Bokmål), sr-Latn and fil are website-specific choices; the existing sr Cyrillic path is retained. No production changes. Current preview expectation: 140 locale pages, plus landing page. Product detail translations unchanged.

## Phase 4b — all 44 homepage and directory locales

The remaining 11 locales are populated and active in the preview: Russian, Ukrainian, Swedish, Norwegian Bokmål, Danish, Czech, Slovak, Romanian, Serbian Latin, Indonesian and Filipino. Serbian Latin is transliterated from the existing Serbian Cyrillic drafts. All 44 languages now have complete homepage and directory catalog fields. The in-memory rendering test produced 176 pages for these four routes; product previews remain eight pages from the previous phase. Expected total: 184 locale pages plus landing page. No production publication. Full product, guide and legal translations and visual/linguistic/build QA remain open.

## Phase 5a — Chinese product detail localization

Both product detail pages now include Simplified and Traditional Chinese drafts, with localized terminology and SVG text. The six available product locales are ar, en, ja, ko, zh-Hans and zh-Hant. The preview builder has an exact-key guard for product catalogs. Expected total: 188 locale pages plus landing page. No production changes.

## Phase 5b — Iberian and Latin American product locales

Both published app detail pages now have Spanish (Spain, Latin America) and Portuguese (Portugal, Brazil) drafts. Regional variants derive from the full European drafts with terminology adaptation and require linguistic review. Product locale coverage: 10 of 44. Expected preview count: 196 locale pages, excluding landing. No production changes.

## Phase 5c — French and German product locales

Both published app detail pages now have French and German drafts. Product locale coverage: 12 of 44. Expected preview count: 200 locale pages, excluding landing. No production changes.

## Phase 5d — Italian and Dutch product locales

Both published app detail pages now have Italian and Dutch drafts. Product locale coverage: 14 of 44. Expected preview count: 204 locale pages, excluding landing. No production changes.

## Phase 5e — Russian, Ukrainian and Polish product locales

Both published app detail pages now have Russian, Ukrainian and Polish drafts. Product locale coverage: 17 of 44. Expected preview count: 210 locale pages, excluding landing. No production changes.

## Phase 5f — Nordic product locales

Both published app detail pages now have Swedish, Norwegian Bokmål, Danish and Finnish drafts. Product locale coverage: 21 of 44. Expected preview count: 218 locale pages, excluding landing. No production changes.

## Phase 5g — Czech, Slovak, Hungarian and Romanian product locales

Both published app detail pages now have Czech, Slovak, Hungarian and Romanian drafts. Product locale coverage: 25 of 44. Expected preview count: 226 locale pages, excluding landing. No production changes.

## Phase 5h — Greek, Bulgarian, Croatian and Serbian product locales

Both published app detail pages now have Greek, Bulgarian, Croatian and Serbian Cyrillic and Latin drafts. Serbian Latin is transliterated from the Serbian Cyrillic draft. Product locale coverage: 30 of 44. Expected preview count: 236 locale pages, excluding landing. No production changes.

## Phase 5i — Persian, Turkish and Urdu product locales

Both published app detail pages now have Persian, Turkish and Urdu drafts. Persian and Urdu document direction is RTL; visual and bidirectional text QA remain pending. Product locale coverage: 33 of 44. Expected preview count: 242 locale pages, excluding landing. No production changes.

## Phase 5j — Hindi, Bengali, Tamil and Thai product locales

Both published app detail pages now have Hindi, Bengali, Tamil and Thai drafts, including accessibility and SVG illustration labels. Product locale coverage: 37 of 44. The actual Node CLI preview build generated 250 locale pages, excluding the landing page; HTML validation of all 250 pages reported no missing local href/src references, metadata errors or incorrect locale menus. Seven product locales remain: vi, ms, sw, am, af, id and fil. Visual and native-language QA and underlying guide/legal translations remain outstanding. No production changes.

## Phase 5k — final seven product locales

Vietnamese, Indonesian, Malay, Filipino, Afrikaans, Swahili and Amharic product drafts complete the requested 44-locale scope for both existing product detail pages. The original Arabic and English detail templates are reused and the remaining 42 locales have full exact-key catalogs. The actual Node CLI preview build generated 264 locale pages (44 each across home, support, privacy, terms and the two product detail routes), excluding the preview landing page. All 264 pages passed HTML metadata, locale-menu and local-link/asset-reference checks (13,684 references). No production changes. Native-language review, visual/accessibility QA (local browser binary unavailable), guide and underlying legal document localization and final route/SEO approval remain open.
