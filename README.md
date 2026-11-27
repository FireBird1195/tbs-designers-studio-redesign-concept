# TBS Designers Studio — independent redesign concept

This is a speculative two-page concept. **It is not the official TBS Designers Studio website**, and the studio has not commissioned or endorsed it.

- `index.html`: homepage
- `projects/featured-residence/index.html`: case-study structure, with placeholders until TBS supplies material
- `assets/`: one stylesheet, one small script (menu and demo form) and one illustrative SVG
- `docs/`: private notes (audit and redirect note, verification list, QA report, outreach drafts). **Do not deploy them.**

## Stack
Plain static HTML, CSS and JS. There is no build step and nothing to install: no dependencies, no web fonts, no trackers and no third-party requests. Two demo pages need nothing more. The site loads fast, is simple to hand over and has no link to the current WordPress site. If the engagement goes ahead, the content data can move into a CMS or Astro later.

## Run locally
    python3 -m http.server 8080    # open http://localhost:8080
The links use root-relative paths, so serve the site from its root. Opening the files directly with `file://` will not work.

## Deploy to Cloudflare Pages (preview only)
1. Copy `index.html`, `404.html`, `projects/`, `assets/`, `_headers` and `robots.txt` into a `public/` folder. Leave `docs/` and `delivery/` out.
2. Run `wrangler pages deploy public`, or connect the repo with no build command and set the output directory to `public`.
3. Use the `*.pages.dev` URL. Never point the TBS domain at it.
4. Each page has a `noindex` meta tag. On Cloudflare, `_headers` also sends `X-Robots-Tag: noindex` and a strict CSP, and `robots.txt` disallows all crawlers.

This version includes TBS's logo, website images, client logos, client photos and testimonials. The project owner confirmed permission to use them. Keep the preview private (on a `*.pages.dev` URL with noindex) until TBS has seen it.

## Typography
- **Gambetta** (headings) and **Switzer** (body text and interface) are from Fontshare, by the Indian Type Foundry, under the ITF Free Font License. Licence files are in `assets/fonts/`.
- **IBM Plex Mono** (small labels) is under the SIL Open Font License.
- **Before launch:** the ITF licence doesn't allow self-hosting without ITF's written consent. Either get that consent, or replace the Gambetta and Switzer `@font-face` rules in `assets/styles.css` with Fontshare's stylesheet. The URL is in the comment at the top of that file. If you use the stylesheet, add `https://api.fontshare.com` and `https://cdn.fontshare.com` to the CSP in `_headers`.
