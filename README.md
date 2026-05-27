# Kairo Source Repo: Mangago

This is a **Kairo declarative source repository scaffold** for `https://mangago.me/`.

It is built for a Kairo-style web extension system where sources are loaded from a repo `index.json` or `index.min.json`, then each source definition is fetched from `sources/*.yaml` or `sources/*.json`.

## Important status

This repo is intentionally shipped as a **safe verification scaffold** rather than a blind scraper dump.

Why:

- The live `mangago.me` pages and `robots.txt` were not directly reachable during generation.
- Selectors must be verified against current HTML before you mark the source as production-ready.
- The source includes strict rate limits and no Cloudflare/paywall/login/captcha bypass logic.
- Do not use this to mass-download, mirror, or redistribute copyrighted content.

## Repo endpoints

After pushing this folder to GitHub and enabling GitHub Pages or using raw files, Kairo should consume one of these:

```txt
https://raw.githubusercontent.com/<YOUR_USERNAME>/kairo-mangago-source-repo/main/index.min.json
```

or, if hosted through GitHub Pages:

```txt
https://<YOUR_USERNAME>.github.io/kairo-mangago-source-repo/index.min.json
```

## Files

```txt
repo.json                         Repo metadata
index.json                        Human-readable source index
index.min.json                    Minified source index for Kairo
sources/mangago.me.yaml           Main declarative source definition
sources/mangago.me.json           JSON-normalized version of the source definition
schemas/kairo-source.schema.json  Minimal validation schema
scripts/build-index.mjs           Rebuilds index.json and index.min.json
scripts/validate.mjs              Validates repo/source shape
scripts/normalize-source.mjs      Converts the YAML definition into JSON
fixtures/mangago.me/*.html        Local fixtures for selector testing
tests/mangago.definition.test.mjs  Node test against local fixtures
```

## Install locally

```bash
npm install
npm run validate
npm test
npm run build
```

## Recommended Kairo behavior

When Kairo imports this repo:

1. Fetch `index.min.json`.
2. Validate `schemaVersion`.
3. Show the source if `enabled: true` and `capabilities` are present.
4. Fetch `sources/mangago.me.yaml` or `sources/mangago.me.json`.
5. Respect `rateLimit`, `robotsPolicy`, and `blockedBehaviors`.
6. Never bypass captcha, Cloudflare, login walls, paywalls, or access controls.
7. Use fixtures first before touching the live site.

## Source verification checklist

Before production use, verify these from live HTML that you are allowed to access:

- Search URL pattern
- Search result card selector
- Title/detail page selector
- Chapter row selector
- Reader page image selector
- Pagination selector
- Relative URL normalization
- Lazy-loaded image attributes such as `data-src`, `data-original`, `srcset`, or `src`

## Suggested Kairo importer rule

If Kairo currently hides Mangago during extension discovery, make sure your importer does not reject sources just because:

- The source file is YAML instead of JSON
- `adultContent: true`
- `verificationStatus: needs-live-selector-verification`
- `status: experimental`
- `baseUrl` has anti-bot protection

Instead, show it as **Experimental / Needs verification**, then let the admin test it from the source detail page.
