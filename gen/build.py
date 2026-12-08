import os, shutil, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import OUT, SITE, BASE, SERVICES, u
import pages_a, pages_b, pages_insights, pages_landing

ROOT = OUT                      # GitHub Pages serves the repository root
MANIFEST = os.path.join(ROOT, ".build-manifest")
KEEP = ("gen", "assets", ".git")


def clean():
    """Remove the files the previous build wrote, so nothing stale survives."""
    if not os.path.exists(MANIFEST):
        return
    with open(MANIFEST, encoding="utf-8") as f:
        previous = f.read().split()
    for rel in previous:
        path = os.path.join(ROOT, rel)
        if os.path.isfile(path):
            os.remove(path)
    for dirpath, dirnames, filenames in os.walk(ROOT, topdown=False):
        rel = os.path.relpath(dirpath, ROOT)
        if rel == "." or rel.split(os.sep)[0] in KEEP or rel.startswith("."):
            continue
        if not os.listdir(dirpath):
            os.rmdir(dirpath)


def collect():
    """Every generated file, relative to the root, leaving source dirs alone."""
    files = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        rel = os.path.relpath(dirpath, ROOT)
        if rel == ".":
            dirnames[:] = [d for d in dirnames if d not in KEEP and not d.startswith(".")]
        for name in filenames:
            if name.startswith("."):
                continue
            files.append(name if rel == "." else os.path.join(rel, name))
    return sorted(files)


def main():
    clean()
    made = []
    pages_a.build(made)
    pages_b.build(made)
    pages_insights.build(made)
    pages_landing.build(made)
    made.append(pages_b.notfound("en"))
    made.append(pages_b.notfound("ar"))

    # 404 sits at the root as a file; the directory copy stays for the language toggle
    src = os.path.join(OUT, "404", "index.html")
    if os.path.exists(src):
        shutil.copy(src, os.path.join(OUT, "404.html"))

    # sitemap
    slugs = ["", "services", "services/websites", "services/systems", "services/automation",
             "services/support", "work", "about", "technologies", "process", "faq",
             "contact", "privacy", "terms", "insights",
             "insights/whatsapp-late-replies", "insights/clinic-patient-records",
             "insights/spreadsheet-or-system",
             "website-for-shops", "website-for-clinics", "website-for-restaurants",
             "whatsapp-auto-reply", "inventory-and-invoices", "monthly-website-support"]
    rows = []
    for slug in slugs:
        for lang in ("en", "ar"):
            rows.append("  <url><loc>{}</loc><changefreq>monthly</changefreq><priority>{}</priority></url>".format(
                SITE + u(slug, lang), "1.0" if slug == "" else "0.7"))
    with open(os.path.join(OUT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                + "\n".join(rows) + "\n</urlset>\n")

    with open(os.path.join(OUT, "robots.txt"), "w", encoding="utf-8") as f:
        f.write("User-agent: *\nAllow: /\nSitemap: {}{}/sitemap.xml\n".format(SITE, BASE))

    with open(os.path.join(OUT, "site.webmanifest"), "w", encoding="utf-8") as f:
        f.write("""{
  "name": "Mubarmeg",
  "short_name": "Mubarmeg",
  "description": "Custom software for small businesses, delivered online.",
  "start_url": "/mubarmeg/",
  "scope": "/mubarmeg/",
  "display": "standalone",
  "background_color": "#0A1628",
  "theme_color": "#0A1628",
  "icons": [
    {"src": "/mubarmeg/assets/icon-192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "/mubarmeg/assets/icon-512.png", "sizes": "512x512", "type": "image/png"}
  ]
}
""")

    files = collect()
    with open(MANIFEST, "w", encoding="utf-8") as f:
        f.write("\n".join(files) + "\n")

    print("pages:", len(made))
    for p in made:
        print(" ", os.path.relpath(p, ROOT))


main()
