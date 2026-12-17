# HRLX global localization — development phase 1

This is a preview-only implementation. The original site, canonical URLs and sitemap are unchanged. Do not merge or publish this branch until the complete site is localized and reviewed.

- `locales.json`: single extensible registry (22 locales; Arabic and Urdu RTL).
- `hub-catalog.json`: 17 strings per locale for the existing support, privacy and terms directory pages. These are directory pages, not translations of the underlying app-specific legal documents.
- `scripts/build-preview.mjs`: derives static HTML from the existing hub templates and preserves their styles and links; language navigation works as ordinary links without JavaScript. The preview is marked noindex and excluded from the production sitemap.
- Run `node localization/scripts/build-preview.mjs` from the repository root; serve `.localization-preview` locally, e.g. `python3 -m http.server 8000 --directory .localization-preview`; open `/en/support/`. Do not use this preview output as a production deployment.
- To add a language, append its BCP 47 tag, label, direction and lowercase route in the registry; supply all keys in the catalog. The build refuses incomplete catalogs.
- The linked app-specific pages remain the existing Arabic/English pages. The UI explicitly discloses this.
- Future work: homepage and app pages, guides, legal texts, common route manifest, visual and linguistic QA, production URL/SEO mapping and progressive navigation. No production switch, analytics, DNS or email changes in this phase.

Review the evidence file for the current test scope; automated rendering is not a native-language or visual review.
