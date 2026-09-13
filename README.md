# SysDesign_guide

A static system design guide. Plain HTML, one stylesheet, no build step.

## Layout

```
index.html              landing page
assets/css/main.css     all styling + design tokens
assets/js/nav.js        site structure — the only file you edit to add a page
assets/js/app.js        builds the header, sidebar, search, TOC, prev/next
foundations/            concepts and measuring tools
components/             building blocks (LB, cache, queue, CDN …)
data/                   databases, replication, sharding, transactions
apis/                   protocols and communication styles
patterns/               scaling, resilience, architecture, ops
case-studies/           full worked designs
interview/              how to run the 45 minutes
```

Seven content folders, one per sidebar section. Nothing nested deeper.

## Adding a page

1. Copy any existing page in the section folder, change the `<article class="prose">` content.
2. Add one line to the section's `pages` array in `assets/js/nav.js`:
   `["my-topic.html", "My topic"],`

The sidebar, search index, prev/next links and the landing page card count all update from that.

Headings you want in the "On this page" rail need an `id`, e.g. `<h2 id="trade-offs">`.

## Useful classes

- `<p class="lede">` — subtitle under the h1
- `<div class="note"><p><b>Title.</b> …</p></div>` — callout
- `<p class="slot">` — dashed placeholder for notes you have not written yet
- tables, `<pre><code>` and blockquotes are already styled

## Deploying

Push to GitHub, then Settings → Pages → deploy from branch `main`, folder `/ (root)`.
`.nojekyll` is included so Jekyll does not touch the files.

Set `repo` in `assets/js/nav.js` to your repository URL so the GitHub icon points somewhere real.

## Changing the colours

Everything comes from the CSS custom properties at the top of `main.css` —
`--iris` (primary), `--rose` (accent), plus the neutrals. Dark mode overrides
the same names under `html[data-theme="dark"]`.
