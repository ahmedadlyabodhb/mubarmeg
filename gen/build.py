import os, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import OUT, SITE, SERVICES, u
import pages_a, pages_b

def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, "assets"), exist_ok=True)

    made = []
    pages_a.build(made)
    pages_b.build(made)
    made.append(pages_b.notfound("en"))
    made.append(pages_b.notfound("ar"))

    # 404 sits at the root as a file; the directory copy stays for the language toggle
    src = os.path.join(OUT, "404", "index.html")
    if os.path.exists(src):
        shutil.copy(src, os.path.join(OUT, "404.html"))

    # assets
    src_assets = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets")
    for name in ("site.css", "site.js", "logo-mark.png", "logo-full.png",
                 "favicon-32.png", "apple-touch-icon.png", "icon-192.png",
                 "icon-512.png", "og.png"):
        shutil.copy(os.path.join(src_assets, name), os.path.join(OUT, "assets", name))

    # sitemap
    slugs = ["", "services", "services/websites", "services/systems", "services/automation",
             "services/support", "work", "about", "technologies", "process", "faq",
             "contact", "privacy", "terms"]
    rows = []
    for slug in slugs:
        for lang in ("en", "ar"):
            rows.append("  <url><loc>{}</loc><changefreq>monthly</changefreq><priority>{}</priority></url>".format(
                SITE + u(slug, lang), "1.0" if slug == "" else "0.7"))
    with open(os.path.join(OUT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + "\n".join(rows) + "\n</urlset>\n")

    with open(os.path.join(OUT, "robots.txt"), "w", encoding="utf-8") as f:
        f.write("User-agent: *\nAllow: /\nSitemap: {}/sitemap.xml\n".format(SITE))

    with open(os.path.join(OUT, "site.webmanifest"), "w", encoding="utf-8") as f:
        f.write("""{
  "name": "Mubarmeg",
  "short_name": "Mubarmeg",
  "description": "Custom software for small businesses, delivered online.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0A1628",
  "theme_color": "#0A1628",
  "icons": [
    {"src": "/assets/icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "/assets/icon-512.png", "sizes": "512x512", "type": "image/png"}
  ]
}
""")

    # netlify redirect for /ar without trailing slash handled by pretty urls
    # one address everywhere: swap any leftover placeholder in the built files
    OLD, NEW = "hello@mubarmeg.com", "ahmed.ai.dev12@gmail.com"
    for root, _dirs, files in os.walk(OUT):
        for name in files:
            if name.endswith((".html", ".xml", ".txt", ".webmanifest", ".js", ".css")):
                fp = os.path.join(root, name)
                with open(fp, encoding="utf-8") as fh:
                    body = fh.read()
                if OLD in body:
                    with open(fp, "w", encoding="utf-8") as fh:
                        fh.write(body.replace(OLD, NEW))

    print("pages:", len(made))
    for p in made:
        print(p.replace(OUT, ""))

main()
