# Selector Verification Guide

This source is not production-ready until selectors are validated from current pages that you are allowed to inspect.

## Manual workflow

1. Open the target page in a normal browser.
2. Save the HTML page locally.
3. Replace one of the files in `fixtures/mangago.me/`.
4. Add parser tests against the fixture.
5. Update `sources/mangago.me.yaml` selector candidates.
6. Run:

```bash
npm run validate
npm test
```

## What to verify

Search page:

- Result item container
- Title text
- Detail URL
- Thumbnail URL
- Optional summary/genre/status

Title/detail page:

- Canonical title
- Cover image
- Description
- Author
- Genre
- Status
- Chapter list container

Reader page:

- Ordered image list
- Lazy-loaded image attributes
- Placeholder image filtering
- Duplicate image filtering
- Relative URL resolution

## Anti-bot/access-control behavior

Kairo must not include logic to bypass Cloudflare, captchas, login walls, paywalls, or access controls. If the site responds with a protection page, surface it clearly in admin diagnostics.
