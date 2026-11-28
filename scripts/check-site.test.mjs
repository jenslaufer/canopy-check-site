// Tests for check-site.mjs. Run: node --test scripts/*.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { checkSite } from "./check-site.mjs";

const ORIGIN = "https://obliquedata.com";

function page({ canonical, robots = "", body = "<h1>T</h1>", ld = "", head = "" }) {
  return `<!doctype html><html lang="en"><head><title>T</title>
<meta name="description" content="D">
${robots ? `<meta name="robots" content="${robots}">` : ""}
${canonical ? `<link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}">` : ""}
${ld ? `<script type="application/ld+json">${ld}</script>` : ""}
<link rel="stylesheet" href="/assets/site.css">${head}
</head><body>${body}</body></html>`;
}

function site(files) {
  const dir = mkdtempSync(join(tmpdir(), "site-"));
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), content);
  }
  return dir;
}

function sitemap(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls
    .map((u) => `<url><loc>${u}</loc></url>`)
    .join("")}</urlset>`;
}

const HOME_LD = JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "Organization", name: "O" }] });
const WEEKLY_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Product", name: "P", offers: [{ "@type": "Offer", price: "49.00", priceCurrency: "EUR" }] },
    { "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What does it cost?", acceptedAnswer: { "@type": "Answer", text: "49 €." } }] },
  ],
});
const HOME_BODY = '<h1>T</h1><a href="/weekly/">W</a><a href="/legal/">L</a><a href="mailto:hello@obliquedata.com">M</a>';
const WEEKLY_BODY = '<h1>W</h1><a href="/">Home</a><a href="#pricing">P</a><details><summary>What does it cost?</summary><p>49 €.</p></details>';
const ROBOTS = `User-agent: ${["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Bingbot", "Googlebot"].join("\nUser-agent: ")}\nAllow: /\n\nUser-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`;

function good(extra = {}) {
  return {
    "index.html": page({ canonical: `${ORIGIN}/`, body: HOME_BODY, ld: HOME_LD }),
    "index.md": "# T\n",
    "assets/site.css": '@font-face { src: url("/fonts/a.woff2") format("woff2"); }\n',
    "llms.txt": "# Oblique Data\n\n> Summary.\n\n## Pages\n\n- [Home](https://obliquedata.com/index.md)\n",
    "legal/index.html": page({ robots: "noindex" }),
    "404.html": page({ robots: "noindex" }),
    "weekly/index.html": page({ canonical: `${ORIGIN}/weekly/`, body: WEEKLY_BODY, ld: WEEKLY_LD }),
    "research/index.html": page({ canonical: `${ORIGIN}/research/`, body: '<h1>R</h1><a href="/research/a/">A</a>' }),
    "research/a/index.html": page({ canonical: `${ORIGIN}/research/a/`, body: '<h1>A</h1><a href="/">Home</a><a href="#x">x</a><a href="https://example.org/y">y</a>', ld: '{"@type":"Article"}' }),
    "robots.txt": ROBOTS,
    "sitemap.xml": sitemap([`${ORIGIN}/`, `${ORIGIN}/weekly/`, `${ORIGIN}/research/`, `${ORIGIN}/research/a/`]),
    ...extra,
  };
}

test("a clean site passes", () => {
  assert.deepEqual(checkSite(site(good())), []);
});

test("internal link without trailing slash fails (GitHub Pages answers 301)", () => {
  const errs = checkSite(site(good({ "research/index.html": page({ canonical: `${ORIGIN}/research/`, body: '<h1>R</h1><a href="/research/a">A</a>' }) })));
  assert.ok(errs.some((e) => e.includes("/research/a") && e.includes("redirect")), errs.join("\n"));
});

test("internal link to a missing page fails", () => {
  const errs = checkSite(site(good({ "research/index.html": page({ canonical: `${ORIGIN}/research/`, body: '<h1>R</h1><a href="/research/b/">B</a>' }) })));
  assert.ok(errs.some((e) => e.includes("/research/b/")), errs.join("\n"));
});

test("canonical that differs from the sitemap URL fails", () => {
  const errs = checkSite(site(good({ "research/a/index.html": page({ canonical: `${ORIGIN}/research/a`, body: "<h1>A</h1>" }) })));
  assert.ok(errs.some((e) => e.includes("canonical")), errs.join("\n"));
});

test("noindex on a sitemap page fails", () => {
  const errs = checkSite(site(good({ "research/a/index.html": page({ canonical: `${ORIGIN}/research/a/`, robots: "noindex", body: "<h1>A</h1>" }) })));
  assert.ok(errs.some((e) => e.includes("noindex")), errs.join("\n"));
});

test("page neither in sitemap nor noindex fails", () => {
  const errs = checkSite(site(good({ "research/b/index.html": page({ canonical: `${ORIGIN}/research/b/`, body: "<h1>B</h1>" }) })));
  assert.ok(errs.some((e) => e.includes("research/b/index.html") && e.includes("sitemap")), errs.join("\n"));
});

test("sitemap URL without a file fails", () => {
  const errs = checkSite(site(good({ "sitemap.xml": sitemap([`${ORIGIN}/`, `${ORIGIN}/weekly/`, `${ORIGIN}/research/`, `${ORIGIN}/research/a/`, `${ORIGIN}/research/z/`]) })));
  assert.ok(errs.some((e) => e.includes("/research/z/")), errs.join("\n"));
});

test("sitemap URL without trailing slash fails", () => {
  const errs = checkSite(site(good({ "sitemap.xml": sitemap([`${ORIGIN}/`, `${ORIGIN}/weekly/`, `${ORIGIN}/research/`, `${ORIGIN}/research/a`]) })));
  assert.ok(errs.some((e) => e.includes("research/a") && e.includes("redirect")), errs.join("\n"));
});

test("404.html without noindex fails", () => {
  const errs = checkSite(site(good({ "404.html": page({}) })));
  assert.ok(errs.some((e) => e.includes("404.html")), errs.join("\n"));
});

test("robots.txt without sitemap line fails", () => {
  const errs = checkSite(site(good({ "robots.txt": "User-agent: *\nAllow: /\n" })));
  assert.ok(errs.some((e) => e.includes("robots.txt")), errs.join("\n"));
});

test("absolute link to www or http fails", () => {
  const errs = checkSite(site(good({ "research/a/index.html": page({ canonical: `${ORIGIN}/research/a/`, body: '<h1>A</h1><a href="http://obliquedata.com/">x</a><a href="https://www.obliquedata.com/">y</a>' }) })));
  assert.equal(errs.filter((e) => e.includes("obliquedata.com/")).length, 2, errs.join("\n"));
});

test("invalid JSON-LD fails", () => {
  const errs = checkSite(site(good({ "research/a/index.html": page({ canonical: `${ORIGIN}/research/a/`, body: "<h1>A</h1>", ld: "{oops" }) })));
  assert.ok(errs.some((e) => e.includes("JSON-LD")), errs.join("\n"));
});

test("sitemap page needs an h1, a title and a description", () => {
  const errs = checkSite(site(good({ "research/a/index.html": `<html><head><link rel="canonical" href="${ORIGIN}/research/a/"><meta property="og:url" content="${ORIGIN}/research/a/"></head><body><p>A</p></body></html>` })));
  for (const word of ["h1", "title", "description"]) assert.ok(errs.some((e) => e.includes(word)), `${word}: ${errs.join("\n")}`);
});

test("robots.txt without an explicit block for AI search crawlers fails", () => {
  const errs = checkSite(site(good({ "robots.txt": `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n` })));
  assert.ok(errs.some((e) => e.includes("robots.txt") && e.includes("OAI-SearchBot")), errs.join("\n"));
});

test("missing llms.txt fails", () => {
  const files = good();
  delete files["llms.txt"];
  const errs = checkSite(site(files));
  assert.ok(errs.some((e) => e.includes("llms.txt")), errs.join("\n"));
});

test("llms.txt without H1 or summary blockquote fails", () => {
  const errs = checkSite(site(good({ "llms.txt": "- [Home](https://obliquedata.com/index.md)\n" })));
  assert.ok(errs.some((e) => e.includes("llms.txt") && e.includes("H1")), errs.join("\n"));
  assert.ok(errs.some((e) => e.includes("llms.txt") && e.includes("blockquote")), errs.join("\n"));
});

test("llms.txt link to a missing Markdown file fails", () => {
  const errs = checkSite(site(good({ "llms.txt": "# O\n\n> S.\n\n- [X](https://obliquedata.com/research/x/index.md)\n" })));
  assert.ok(errs.some((e) => e.includes("llms.txt") && e.includes("/research/x/index.md")), errs.join("\n"));
});

test("homepage without Organization JSON-LD fails", () => {
  const errs = checkSite(site(good({ "index.html": page({ canonical: `${ORIGIN}/`, body: HOME_BODY }) })));
  assert.ok(errs.some((e) => e.includes("index.html") && e.includes("Organization")), errs.join("\n"));
});

test("product page without an Offer with price and currency fails", () => {
  const ld = JSON.stringify({ "@type": "Product", name: "P", offers: { "@type": "Offer", price: "49.00" } });
  const errs = checkSite(site(good({ "weekly/index.html": page({ canonical: `${ORIGIN}/weekly/`, body: "<h1>W</h1>", ld }) })));
  assert.ok(errs.some((e) => e.includes("weekly/index.html") && e.includes("Offer")), errs.join("\n"));
});

test("FAQPage question that is not on the page fails", () => {
  const body = WEEKLY_BODY.replace("What does it cost?</summary>", "How much?</summary>");
  const errs = checkSite(site(good({ "weekly/index.html": page({ canonical: `${ORIGIN}/weekly/`, body, ld: WEEKLY_LD }) })));
  assert.ok(errs.some((e) => e.includes("FAQPage") && e.includes("What does it cost?")), errs.join("\n"));
});

test("third-party requests fail (GDPR: no CDNs, no Google Fonts, no analytics)", () => {
  const head = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=X"><script src="https://cdn.example.com/a.js"></script>';
  const errs = checkSite(site(good({ "research/a/index.html": page({ canonical: `${ORIGIN}/research/a/`, head, body: '<h1>A</h1><img src="//img.example.com/x.png" alt="">' }) })));
  assert.equal(errs.filter((e) => e.includes("third-party")).length, 3, errs.join("\n"));
});

test("third-party url() in a stylesheet fails", () => {
  const errs = checkSite(site(good({ "assets/site.css": '@import url("https://fonts.googleapis.com/css2?family=X");\n' })));
  assert.ok(errs.some((e) => e.includes("assets/site.css") && e.includes("third-party")), errs.join("\n"));
});

test("outbound links and the canonical do not count as third-party requests", () => {
  const head = `<link rel="alternate" type="text/markdown" href="/index.md">`;
  const errs = checkSite(site(good({ "index.html": page({ canonical: `${ORIGIN}/`, head, body: `${HOME_BODY}<a href="https://www.banque-france.fr/x.pdf">BdF</a>`, ld: HOME_LD }) })));
  assert.deepEqual(errs, []);
});
