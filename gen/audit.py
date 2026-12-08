"""Static audit of the built site: head tags, alt text, links, JSON-LD."""
import glob, html, json, os, re, sys, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "/mubarmeg"
pages = sorted(p for p in glob.glob(os.path.join(ROOT, "**", "index.html"), recursive=True))
pages += [os.path.join(ROOT, "404.html")]

problems = []
seen_titles, seen_desc = {}, {}
external = set()

def rel(p):
    return os.path.relpath(p, ROOT)

for p in pages:
    s = open(p, encoding="utf-8").read()
    r = rel(p)
    dup_ok = r in ("404.html", "404/index.html")  # Pages fallback copy of the same page
    t = re.search(r"<title>(.*?)</title>", s, re.S)
    dsc = re.search(r'<meta name="description" content="(.*?)">', s, re.S)
    can = re.search(r'<link rel="canonical" href="(.*?)">', s)
    if not t: problems.append(f"{r}: no <title>")
    else:
        title = html.unescape(t.group(1).strip())
        if title in seen_titles and not dup_ok: problems.append(f"{r}: duplicate title with {seen_titles[title]}")
        seen_titles[title] = r
        if len(title) > 70: problems.append(f"{r}: title {len(title)} chars")
    if not dsc: problems.append(f"{r}: no meta description")
    else:
        desc = html.unescape(dsc.group(1))
        if desc in seen_desc and not dup_ok: problems.append(f"{r}: duplicate description with {seen_desc[desc]}")
        seen_desc[desc] = r
        if not 50 <= len(desc) <= 175: problems.append(f"{r}: description {len(desc)} chars")
    if not can: problems.append(f"{r}: no canonical")
    for hreflang in ("en", "ar", "x-default"):
        if f'hreflang="{hreflang}"' not in s: problems.append(f"{r}: no hreflang {hreflang}")
    if 'property="og:image"' not in s: problems.append(f"{r}: no og:image")
    if 'name="twitter:card"' not in s: problems.append(f"{r}: no twitter card")
    h1s = re.findall(r"<h1\b", s)
    if len(h1s) != 1: problems.append(f"{r}: {len(h1s)} h1 tags")
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try: json.loads(m.group(1))
        except Exception as e: problems.append(f"{r}: bad JSON-LD ({e})")
    for img in re.finditer(r"<img\b[^>]*>", s):
        tag = img.group(0)
        if "alt=" not in tag: problems.append(f"{r}: img without alt: {tag[:70]}")
        if "width=" not in tag or "height=" not in tag: problems.append(f"{r}: img without size: {tag[:70]}")
    # links and assets
    for m in re.finditer(r'(?:href|src)="([^"]+)"', s):
        url = html.unescape(m.group(1))
        if url.startswith("mailto:"):
            if not re.match(r"mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}$", url): problems.append(f"{r}: odd mailto {url}")
            continue
        if url.startswith("#") or url.startswith("data:"): continue
        if url.startswith("http"):
            external.add(url); continue
        if not url.startswith("/"):
            problems.append(f"{r}: relative url {url}"); continue
        path = urllib.parse.urlparse(url).path
        if not path.startswith(BASE):
            problems.append(f"{r}: url outside {BASE}: {url}"); continue
        target = path[len(BASE):].lstrip("/")
        disk = os.path.join(ROOT, target)
        if target == "" or target.endswith("/"):
            disk = os.path.join(disk, "index.html")
        if not os.path.exists(disk):
            problems.append(f"{r}: dead link {url}")

print(f"pages checked: {len(pages)}")
print(f"external links: {sorted(external) if external else 'none'}")
if problems:
    print(f"PROBLEMS ({len(problems)}):")
    for x in problems: print("  -", x)
    sys.exit(1)
print("no problems found")
