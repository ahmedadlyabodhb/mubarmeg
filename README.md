# Mubarmeg site

Static site for Mubarmeg, served by GitHub Pages at
https://ahmedadlyabodhb.github.io/mubarmeg/ . Pages serves the repository root from the
`/mubarmeg/` subpath, so every absolute URL in the generated HTML starts with `/mubarmeg/`.

## Build

```bash
cd gen && python3 build.py
```

Writes the pages to the repository root and clears its own previous output through
`.build-manifest`. Do not edit the root HTML by hand: the next build overwrites it.

## Layout

| Path | What is in it |
| --- | --- |
| `gen/common.py` | Page shell: head tags, JSON-LD, header and footer, spacing and type tokens, `V` cache stamp |
| `gen/pages_a.py` | Home, services index, the four service pages |
| `gen/pages_b.py` | Work, about, technologies, process, FAQ, contact, privacy, terms, 404 |
| `gen/pages_insights.py` | Insights index and the three articles |
| `gen/audit.py` | Static audit (see Checks) |
| `assets/` | `site.css`, `site.js`, `fonts.css`, `fonts/`, logo and icons, `og.png` (1200x630 share image) |

## Rules the build depends on

- **Palette.** Blue `#2E7BF6` is the action colour. Violet `#7C5CF5` is light only: a soft glow
  behind the hero and the second stop inside gradients. Never on text, never on a primary button.
- **Claims.** No prices or currency figures, and no invented offices, cities, client counts,
  awards or years of experience. Only what is true of the studio.
- **Arabic.** Real RTL pages under `/ar/`, Egyptian colloquial, line-height 1.9, letter-spacing 0.
- **Degradation.** The page is fully visible with JavaScript off. Grain, pointer glow, card glow
  and the marquee switch off under 900px or on a coarse pointer; no blend modes and no
  `backdrop-filter` there.
- **Caching.** Bump `V` in `gen/common.py` whenever `site.css`, `site.js` or `fonts.css` change.

## Fonts

The woff2 subsets in `assets/fonts/` come from `gen/subset_fonts.py` (needs the `brotli` package)
reading `assets/fonts/.orig/`. Only weights 400 and 600 ship.

## Checks

```bash
python3 gen/audit.py
```

Fails on a missing or duplicated title or description, a missing canonical or hreflang, a missing
share image or Twitter card, a page without exactly one `h1`, invalid JSON-LD, an image without
`alt` or without `width`/`height`, and any internal link or asset that does not resolve on disk.
