# Oblique Data Site

Company site for Oblique Data: satellite measurements turned into documented data series, the Oblique Weekly product, research notes and careers.

Live at [obliquedata.com](https://obliquedata.com). Static HTML, no build step, served by GitHub Pages. Operator: Singapore company (headquarters), office in Zug, Switzerland.

- Copy comes from `canopy-check` `marketing/copy.md` (private repo). Edit the copy there first, then the page here. The site carries no placeholders (removed 2026-11-28); open values live in the copy's open points. This repo is public: no internal research or business data.
- `index.html`: homepage. The hero graphic is an inline SVG of a tile seen from orbit under low sun; the amber line measures the longest shadow. Organization JSON-LD.
- `weekly/index.html`: Oblique Weekly product page. Launches with the NO2 index only; gas flaring and vessel counts sit in an "In development" block without source credits (their sources need commercial licences). Free public index (Offer price 0) and FAQPage JSON-LD; the FAQPage text mirrors the visible FAQ. The sample chart is a labelled illustration; the sample-issue sign-up is disabled until the first issue. The lead offer is custom data programmes, contact by email.
- `research/` index plus one page per study (`china-no2/`, `redd-forest-check/`, `port-congestion-radar/`). Every study shows its status label; no results until the pipeline has produced them.
- `careers/` and `careers/geospatial-ml-engineer/`. No JobPosting JSON-LD until salary and start date are real (TODO comment in the page).
- `legal/` (legal notice / Impressum) and `privacy/`: noindex, not in the sitemap.
- `assets/site.css`: one shared stylesheet for every page. Palette "Raking Light" (`canopy-check` `design/palette.md`), light theme first, dark theme via `prefers-color-scheme`. Amber is the only call-to-action colour.
- `fonts/`: self-hosted Schibsted Grotesk, IBM Plex Sans and IBM Plex Mono (SIL OFL 1.1, see `fonts/OFL.txt`). The site makes no third-party requests: no CDNs, no analytics, no cookies, no JavaScript.
- Pages live at `<dir>/index.html`. Link and list them with a trailing slash (`/research/china-no2/`): GitHub Pages answers the slashless form with a 301. Use root-relative paths (`/assets/site.css`).
- `sitemap.xml`, `robots.txt`, `404.html` (noindex), `CNAME`, `.nojekyll`, `favicon.svg`. Add every new indexable page to `sitemap.xml`.
- AI visibility: `robots.txt` allows AI search and training crawlers explicitly. `llms.txt` links to Markdown copies of the indexable pages (`index.md` next to each `index.html`); edit the `.md` when you edit its page, and add new pages to `llms.txt`.
- `node scripts/check-site.mjs` checks sitemap, canonical, og:url, noindex, internal links, the AI crawler block in robots.txt, llms.txt links, the homepage Organization JSON-LD, the Offer with price on `/weekly/`, FAQPage questions against the visible FAQ, and fails on any third-party request in HTML or CSS. `node --test scripts/*.test.mjs` tests it. CI runs both on every PR.
- Local preview: `python3 -m http.server` in the repo root, then open http://localhost:8000 (root-relative paths need a server, not `file://`).
