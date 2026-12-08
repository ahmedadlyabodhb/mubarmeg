# Mubarmeg

Website for Mubarmeg, custom software for small businesses.

Live at https://mubarmeg.netlify.app

Every page exists in English at the root and in Arabic as a real RTL page under
`/ar/`. The generator in `gen/` writes the whole site, so a change to the text,
the services or the layout is one edit and one rebuild.

## Layout

```
gen/        Python generator (standard library only)
  common.py    layout, header, footer, nav, services data, email address
  pages_a.py   home, services overview and the four service pages
  pages_b.py   work, about, technologies, process, faq, contact, privacy, terms, 404
  build.py     entry point: writes every page for both languages,
               plus sitemap.xml, robots.txt and site.webmanifest
assets/     site.css, site.js, logo files, favicon set, OG image
dist/       the built site that Netlify publishes
```

## Build

```
python3 gen/build.py
```

Writes the complete site into `dist/`. No packages to install.

## Deploy

`main` is connected to Netlify: a push to `main` runs the build above and
publishes `dist/`. Nothing else to do.

## Pages

Home, Services (overview plus one page each for websites and stores, small
management systems, automation and integrations, monthly support), Work,
Process, Technologies, About, FAQ, Contact, Privacy, Terms, 404.
