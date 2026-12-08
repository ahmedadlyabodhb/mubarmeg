# Shared framework for the Mubarmeg site build.
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = ROOT                      # the site is served from the repository root
BASE = "/mubarmeg"              # project path on GitHub Pages
EMAIL = "ahmed.ai.dev12@gmail.com"
SITE = "https://ahmedadlyabodhb.github.io"
V = "20261208q"            # cache-busting stamp for site.css and site.js

ICONS = {
    "globe": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/></svg>',
    "layers": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    "bolt": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
    "shield": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9V6l7-3Z"/></svg>',
    "chart": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    "code": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m9 8-5 4 5 4M15 8l5 4-5 4"/></svg>',
    "tick": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m4 12 5 5L20 6"/></svg>',
    "arrow": '<svg class="arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    "menu": '<svg viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
}

TECH = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python",
        "PostgreSQL", "MySQL", "REST APIs", "Webhooks", "Google Sheets API",
        "WhatsApp Business API", "Excel automation", "Linux", "Docker", "GitHub Pages"]

SERVICES = [
    {"slug": "services/websites", "icon": "globe",
     "en": ("Websites & Online Stores", "A professional website or online store that sells while you sleep. Mobile-friendly, fast, with WhatsApp integration.", "Price agreed after a short scope", "Quoted per project"),
     "ar": ("مواقع ومتاجر إلكترونية", "موقع احترافي أو متجر إلكتروني بيبيع وإنت نايم. سريع، مظبوط على الموبايل، ومربوط بواتساب.", "السعر بنتفق عليه بعد ما نشوف الطلب", "بيتحدد لكل مشروع")},
    {"slug": "services/systems", "icon": "layers",
     "en": ("Small Management Systems", "Dashboard, inventory, invoices and customers. Replace messy notebooks and Excel sheets.", "One fixed quote after the scope", "Quoted per project"),
     "ar": ("أنظمة إدارة صغيرة", "لوحة تحكم، مخزون، فواتير وعملاء. بدل الدفاتر وشيتات الإكسل المبعثرة.", "سعر ثابت واحد بعد ما نكتب النطاق", "بيتحدد لكل مشروع")},
    {"slug": "services/automation", "icon": "bolt",
     "en": ("Automation & Integrations", "Connect WhatsApp, Excel and inventory together. A customer message arrives and the invoice is created automatically.", "Price agreed after a short scope", "Per flow, quoted"),
     "ar": ("أتمتة وربط الأنظمة", "نربط واتساب وإكسل والمخزون ببعض. رسالة العميل توصل والفاتورة تتكتب لوحدها.", "السعر بنتفق عليه بعد ما نشوف الطلب", "بيتحدد لكل مسار")},
    {"slug": "services/support", "icon": "shield",
     "en": ("Monthly Support", "A fixed monthly subscription. Updates, bug fixes and new features every month.", "Monthly price agreed after a short scope", "Billed monthly"),
     "ar": ("دعم شهري", "اشتراك شهري ثابت. تحديثات، إصلاح أخطاء، وميزات جديدة كل شهر.", "سعر شهري بنتفق عليه بعد ما نشوف الطلب", "بيتحاسب شهريًا")},
]

NAV = {
    "en": [
        {"label": "Services", "href": "services", "menu": [
            {"label": "All services", "href": "services", "desc": "What we build and what it costs"},
            {"label": "Websites & Online Stores", "href": "services/websites", "desc": "Sites and stores that sell"},
            {"label": "Small Management Systems", "href": "services/systems", "desc": "Inventory, invoices, customers"},
            {"label": "Automation & Integrations", "href": "services/automation", "desc": "Tools that talk to each other"},
            {"label": "Monthly Support", "href": "services/support", "desc": "A team on call every month"},
        ]},
        {"label": "Work", "href": "work"},
        {"label": "Process", "href": "process"},
        {"label": "Technologies", "href": "technologies"},
        {"label": "Insights", "href": "insights"},
        {"label": "Company", "href": "about", "menu": [
            {"label": "About us", "href": "about", "desc": "Who we are and how we are set up"},
            {"label": "FAQ", "href": "faq", "desc": "Quotes, timelines, ownership"},
        ]},
    ],
    "ar": [
        {"label": "خدماتنا", "href": "services", "menu": [
            {"label": "كل الخدمات", "href": "services", "desc": "بنعمل إيه وبكام"},
            {"label": "مواقع ومتاجر", "href": "services/websites", "desc": "مواقع ومتاجر بتشتغل وبتكسب"},
            {"label": "أنظمة إدارة", "href": "services/systems", "desc": "مخزون وفواتير وعملاء"},
            {"label": "أتمتة وربط", "href": "services/automation", "desc": "برامج بتتكلم مع بعضها"},
            {"label": "دعم شهري", "href": "services/support", "desc": "فريق معاك كل شهر"},
        ]},
        {"label": "شغلنا", "href": "work"},
        {"label": "طريقة العمل", "href": "process"},
        {"label": "التقنيات", "href": "technologies"},
        {"label": "مقالات", "href": "insights"},
        {"label": "الشركة", "href": "about", "menu": [
            {"label": "عننا", "href": "about", "desc": "مين إحنا وإزاي شغالين"},
            {"label": "أسئلة شائعة", "href": "faq", "desc": "السعر والمدة والملكية"},
        ]},
    ],
}

T = {
    "en": {
        "skip": "Skip to content",
        "cta": "Order your service",
        "contact": "Contact",
        "lang_other": "AR",
        "lang_other_full": "العربية",
        "footer_tag": "Custom software for small businesses, delivered online.",
        "footer_services": "Services",
        "footer_by_business": "By business",
        "footer_company": "Company",
        "footer_legal": "Legal",
        "footer_all_services": "All services",
        "privacy": "Privacy",
        "terms": "Terms",
        "rights": "All rights reserved.",
        "reply": "Reply within 24 hours",
        "cta_title": "Tell us what your business needs.",
        "cta_text": "Send a short message and we will come back with a scope, a fixed price and a delivery date.",
        "cta_mail": "Email us",
        "home": "Home",
        "more": "Learn more",
    },
    "ar": {
        "skip": "تخطَّ إلى المحتوى",
        "cta": "اطلب خدمتك",
        "contact": "تواصل معنا",
        "lang_other": "EN",
        "lang_other_full": "English",
        "footer_tag": "برمجيات مخصصة للأعمال الصغيرة، تُسلَّم أونلاين.",
        "footer_services": "الخدمات",
        "footer_by_business": "حسب نشاطك",
        "footer_company": "الشركة",
        "footer_legal": "قانوني",
        "footer_all_services": "كل الخدمات",
        "privacy": "الخصوصية",
        "terms": "الشروط",
        "rights": "جميع الحقوق محفوظة.",
        "reply": "بنرد خلال ٢٤ ساعة",
        "cta_title": "قولنا شغلك محتاج إيه.",
        "cta_text": "ابعت رسالة قصيرة وإحنا نرجعلك بنطاق العمل والسعر النهائي وميعاد التسليم.",
        "cta_mail": "راسلنا بالإيميل",
        "home": "الرئيسية",
        "more": "اعرف أكثر",
    },
}


# Breadcrumb labels, keyed by slug. Used for the visible crumb trail and BreadcrumbList.
CRUMBS = {
    "services": ("Services", "الخدمات"),
    "services/websites": ("Websites & Online Stores", "مواقع ومتاجر إلكترونية"),
    "services/systems": ("Small Management Systems", "أنظمة إدارة صغيرة"),
    "services/automation": ("Automation & Integrations", "أتمتة وربط الأنظمة"),
    "services/support": ("Monthly Support", "دعم شهري"),
    "work": ("Work", "شغلنا"),
    "about": ("About", "عننا"),
    "technologies": ("Technologies", "التقنيات"),
    "process": ("Process", "طريقة العمل"),
    "faq": ("FAQ", "أسئلة شائعة"),
    "contact": ("Contact", "تواصل معنا"),
    "privacy": ("Privacy", "الخصوصية"),
    "terms": ("Terms", "الشروط"),
    "insights": ("Insights", "مقالات"),
    "insights/whatsapp-late-replies": ("A late reply on WhatsApp costs a shop the order",
                                       "الرد المتأخر على واتساب بيكلّف المحل الأوردر"),
    "insights/clinic-patient-records": ("What a small clinic actually needs from patient records",
                                        "العيادة الصغيرة محتاجة إيه فعلًا من ملف المريض"),
    "insights/spreadsheet-or-system": ("When a spreadsheet is fine, and when it has become the problem",
                                       "الشيت كفاية امتى، وبيبقى هو المشكلة امتى"),
    "website-for-shops": ("A website for your shop", "موقع لمحلك"),
    "website-for-clinics": ("A website for your clinic", "موقع لعيادتك"),
    "website-for-restaurants": ("A website for your café or restaurant", "موقع للكافيه أو المطعم"),
    "whatsapp-auto-reply": ("A WhatsApp auto-reply that answers on time", "واتساب أوتوماتيك بيرد في وقته"),
    "inventory-and-invoices": ("Inventory and invoices in one place", "مخزون وفواتير في مكان واحد"),
    "monthly-website-support": ("Someone to keep the site running", "حد يخلي الموقع شغال"),
}

# Landing pages by type of business, for the footer column.
LANDING_NAV = [
    ("website-for-shops", ("Your shop", "محلك")),
    ("website-for-clinics", ("Your clinic", "عيادتك")),
    ("website-for-restaurants", ("Café or restaurant", "كافيه أو مطعم")),
    ("whatsapp-auto-reply", ("WhatsApp auto-reply", "واتساب أوتوماتيك")),
    ("inventory-and-invoices", ("Inventory and invoices", "مخزون وفواتير")),
    ("monthly-website-support", ("Monthly support", "دعم شهري")),
]


def structured_data(lang, slug, title, description, extra=None):
    """Organization and WebSite everywhere, BreadcrumbList on inner pages, plus any page type."""
    root = SITE + BASE + "/"
    graph = [
        {"@type": "Organization", "@id": root + "#organization", "name": "Mubarmeg",
         "alternateName": "مبرمج", "url": root,
         "logo": {"@type": "ImageObject", "url": root + "assets/icon-512.png", "width": 512, "height": 512},
         "image": root + "assets/og.png", "email": EMAIL,
         "description": d(lang,
                          "A software studio building websites, management systems and automations for small businesses, delivered fully online.",
                          "استوديو برمجيات بيبني مواقع وأنظمة إدارة وأتمتة للأعمال الصغيرة، وكل حاجة بتتسلّم أونلاين.")},
        {"@type": "WebSite", "@id": root + "#website", "url": root, "name": "Mubarmeg",
         "inLanguage": ["en", "ar"], "publisher": {"@id": root + "#organization"}},
    ]
    if slug and slug != "404":
        items = [{"@type": "ListItem", "position": 1, "name": T[lang]["home"], "item": SITE + u("", lang)}]
        parts = slug.strip("/").split("/")
        for i in range(len(parts)):
            sub = "/".join(parts[:i + 1])
            label = CRUMBS.get(sub, (title, title))[0 if lang == "en" else 1]
            items.append({"@type": "ListItem", "position": i + 2, "name": label, "item": SITE + u(sub, lang)})
        graph.append({"@type": "BreadcrumbList", "@id": SITE + u(slug, lang) + "#breadcrumb",
                      "itemListElement": items})
    if extra:
        graph.append(extra)
    return json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)


def u(slug, lang):
    """Site-absolute URL for a page slug in one language."""
    prefix = BASE if lang == "en" else BASE + "/ar"
    if slug in ("", "/"):
        return prefix + "/"
    return prefix + "/" + slug.strip("/") + "/"


def other(slug, lang):
    return u(slug, "ar" if lang == "en" else "en")


def d(lang, en, ar):
    return ar if lang == "ar" else en


def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
             .replace('"', "&quot;"))


def header(lang, slug, t):
    nav_items = []
    for item in NAV[lang]:
        href = u(item["href"], lang)
        current = ' aria-current="page"' if slug == item["href"] or slug.startswith(item["href"] + "/") else ""
        if item.get("menu"):
            rows = "".join(
                '<a href="{h}"><strong>{l}</strong><span>{d}</span></a>'.format(
                    h=u(m["href"], lang), l=esc(m["label"]), d=esc(m["desc"]))
                for m in item["menu"])
            nav_items.append(
                '<div class="nav-item has-menu" data-open="false">'
                '<a class="nav-link" href="{h}"{c}>{l}'
                '<svg class="caret" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m2 4 4 4 4-4"/></svg>'
                '</a><div class="dropdown">{rows}</div></div>'.format(
                    h=href, c=current, l=esc(item["label"]), rows=rows))
        else:
            nav_items.append('<div class="nav-item"><a class="nav-link" href="{h}"{c}>{l}</a></div>'.format(
                h=href, c=current, l=esc(item["label"])))

    return """<a class="skip" href="#main">{skip}</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="{home_href}" aria-label="Mubarmeg">
      <img src="/mubarmeg/assets/logo-mark.png" alt="" width="34" height="34">
      <span>Mubarmeg</span>
    </a>
    <nav class="nav" data-open="false" aria-label="{nav_label}">
      {items}
    </nav>
    <div class="header-actions">
      <div class="lang-toggle" role="group" aria-label="Language">
        <span class="is-active">{this_lang}</span>
        <a href="{other_href}" hreflang="{other_code}" lang="{other_code}">{other_lang}</a>
      </div>
      <a class="btn btn-primary btn-sm header-cta" href="{contact_href}">{cta}</a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="{menu_label}">{menu_icon}</button>
    </div>
  </div>
</header>""".format(
        skip=t["skip"], home_href=u("", lang), items="".join(nav_items),
        nav_label=d(lang, "Main", "القائمة الرئيسية"),
        this_lang=d(lang, "EN", "ع"),
        other_href=other(slug, lang),
        other_code="ar" if lang == "en" else "en",
        other_lang=d(lang, "AR", "EN"),
        contact_href=u("contact", lang), cta=t["cta"],
        menu_label=d(lang, "Menu", "القائمة"),
        menu_icon=ICONS["menu"])


def footer(lang, t):
    svc = "".join('<li><a href="{h}">{l}</a></li>'.format(h=u(s["slug"], lang), l=esc(s[lang][0]))
                  for s in SERVICES)
    landing = "".join('<li><a href="{h}">{l}</a></li>'.format(h=u(s, lang), l=esc(v[0 if lang == "en" else 1]))
                      for s, v in LANDING_NAV)
    company = "".join('<li><a href="{h}">{l}</a></li>'.format(h=u(k, lang), l=esc(v)) for k, v in [
        ("about", d(lang, "About us", "عننا")),
        ("work", d(lang, "Our work", "شغلنا")),
        ("process", d(lang, "Process", "طريقة العمل")),
        ("technologies", d(lang, "Technologies", "التقنيات")),
        ("insights", d(lang, "Insights", "مقالات")),
        ("faq", d(lang, "FAQ", "أسئلة شائعة")),
        ("contact", t["contact"]),
    ])
    return """<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <div class="footer-brand">
        <a class="brand" href="{home_href}">
          <img src="/mubarmeg/assets/logo-mark.png" alt="" width="34" height="34">
          <span>Mubarmeg</span>
        </a>
        <p>{tag}</p>
        <p style="margin-block-start:1rem"><a href="mailto:{email}" style="color:var(--blue)">{email}</a></p>
      </div>
      <div class="footer-col">
        <h4>{services}</h4>
        <ul><li><a href="{all_href}">{all}</a></li>{svc}</ul>
      </div>
      <div class="footer-col">
        <h4>{by_business}</h4>
        <ul>{landing}</ul>
      </div>
      <div class="footer-col">
        <h4>{company}</h4>
        <ul>{company_links}</ul>
      </div>
      <div class="footer-col">
        <h4>{legal}</h4>
        <ul>
          <li><a href="{privacy_href}">{privacy}</a></li>
          <li><a href="{terms_href}">{terms}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>&copy; <span id="yr">2026</span> Mubarmeg. {rights}</span>
      <nav aria-label="Legal">
        <a href="{privacy_href}">{privacy}</a>
        <a href="{terms_href}">{terms}</a>
        <a href="{contact_href}">{contact}</a>
      </nav>
    </div>
  </div>
</footer>
<script src="/mubarmeg/assets/site.js" defer></script>
<script>document.getElementById('yr').textContent=new Date().getFullYear();</script>""".format(
        home_href=u("", lang), tag=esc(t["footer_tag"]), email=EMAIL,
        services=t["footer_services"], all=t["footer_all_services"], all_href=u("services", lang),
        svc=svc, landing=landing, company=t["footer_company"], company_links=company,
        by_business=t["footer_by_business"],
        legal=t["footer_legal"], privacy_href=u("privacy", lang), privacy=t["privacy"],
        terms_href=u("terms", lang), terms=t["terms"], rights=t["rights"],
        contact_href=u("contact", lang), contact=t["contact"])


def page(lang, slug, title, description, body, nav_slug=None, extra_ld=None, noindex=False):
    t = T[lang]
    full_title = "{} | Mubarmeg".format(title) if lang == "en" else "{} | مبرمج".format(title)
    html = """<!doctype html>
<html lang="{lang}" dir="{dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1280">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{canon}">
<meta name="theme-color" content="#0A1628">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Mubarmeg">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{canon}">
<meta property="og:image" content="{site}/mubarmeg/assets/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{og_alt}">
<meta property="og:locale" content="{locale}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{site}/mubarmeg/assets/og.png">
<link rel="icon" href="/mubarmeg/assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/mubarmeg/assets/icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="/mubarmeg/assets/apple-touch-icon.png">
<link rel="manifest" href="/mubarmeg/site.webmanifest">
<link rel="alternate" hreflang="en" href="{site}{alt_en}">
<link rel="alternate" hreflang="ar" href="{site}{alt_ar}">
<link rel="alternate" hreflang="x-default" href="{site}{alt_en}">
<script type="application/ld+json">{jsonld}</script>
{preload}
<link rel="stylesheet" href="/mubarmeg/assets/fonts.css?v={v}">
<link rel="stylesheet" href="/mubarmeg/assets/site.css?v={v}">
</head>
<body>
{header}
<main id="main">
{body}
</main>
{footer}
</body>
</html>""".format(
        lang=lang, dir="rtl" if lang == "ar" else "ltr", title=esc(full_title), desc=esc(description),
        canon=SITE + u(slug, lang), site=SITE, locale="ar_EG" if lang == "ar" else "en_US",
        alt_en=u(slug, "en"), alt_ar=u(slug, "ar"),
        preload=('<link rel="preload" href="/mubarmeg/assets/fonts/plex-400-arabic.woff2?v=2" as="font" '
                 'type="font/woff2" crossorigin>') if lang == "ar" else "",
        og_alt=esc(d(lang, "Mubarmeg, a software studio for small businesses",
                        "مبرمج، استوديو برمجيات للأعمال الصغيرة")),
        jsonld=structured_data(lang, nav_slug if nav_slug is not None else slug, title, description, extra_ld),
        v=V, header=header(lang, nav_slug if nav_slug is not None else slug, t),
        body=body, footer=footer(lang, t))
    # copy uses <b> inside translated strings that pass through esc(); restore those tags
    html = html.replace("&lt;b&gt;", "<b>").replace("&lt;/b&gt;", "</b>")
    if noindex:
        html = html.replace("</title>", '</title>\n<meta name="robots" content="noindex,nofollow">', 1)
    path = os.path.join(OUT, "ar" if lang == "ar" else "", slug.strip("/"))
    if slug in ("", "/"):
        path = os.path.join(OUT, "ar" if lang == "ar" else "")
    os.makedirs(path, exist_ok=True)
    with open(os.path.join(path, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)
    return os.path.join(path, "index.html")


def page_hero(lang, crumbs, h1, lede):
    crumb_html = "".join('<span>/</span><a href="{h}">{l}</a>'.format(h=h, l=esc(l)) for h, l in crumbs)
    home = u("", lang)
    crumb_block = ('<div class="crumbs"><a href="{home}">{home_l}</a>{crumbs}</div>'.format(
        home=home, home_l=T[lang]["home"], crumbs=crumb_html)) if crumbs else ""
    return """<section class="page-hero">
  <div class="wrap page-hero-inner">
    {crumb_block}
    <h1>{h1}</h1>
    <p class="lede">{lede}</p>
  </div>
</section>""".format(crumb_block=crumb_block, h1=h1, lede=lede)


def marquee(lang):
    """A slow strip of technology names in type, duplicated once for a seamless loop."""
    def row(hidden):
        return "".join('<span class="mq-item"{h}>{t}</span>'.format(
            h=' aria-hidden="true"' if hidden else "", t=esc(x)) for x in TECH)
    return ('<div class="marquee" aria-label="{label}"><div class="marquee-track">{a}{b}</div></div>'
            .format(label=esc(d(lang, "Technologies we build with", "تقنيات بنبني بيها")),
                    a=row(False), b=row(True)))


def section(kicker, h2, intro, inner, alt=False, head_class=""):
    head = ""
    if h2:
        head = '<div class="section-head {hc}">{k}{h}{p}</div>'.format(
            hc=head_class,
            k='<span class="kicker">{}</span>'.format(kicker) if kicker else "",
            h="<h2>{}</h2>".format(h2),
            p="<p>{}</p>".format(intro) if intro else "")
    elif intro:
        head = '<div class="section-head {hc}"><p>{p}</p></div>'.format(hc=head_class, p=intro)
    return '<section class="band{a}"><div class="wrap">{head}{inner}</div></section>'.format(
        a=" band-alt" if alt else "", head=head, inner=inner)


def card(icon, title, text, price=None, href=None, more=None, lang="en"):
    price_html = '<div class="price">{}</div>'.format(price) if price else ""
    more_html = '<span class="more">{} {}</span>'.format(more, ICONS["arrow"]) if more else ""
    inner = """<div class="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
      {price}{more}""".format(icon=ICONS[icon], title=title, text=text, price=price_html, more=more_html)
    if href:
        return '<a class="card" href="{}">{}</a>'.format(href, inner)
    return '<div class="card">{}</div>'.format(inner)


def checks(items):
    return '<ul class="checks">' + "".join(
        '<li>{}<span>{}</span></li>'.format(ICONS["tick"], i) for i in items) + "</ul>"


def step(title, text):
    return '<div class="step"><h3>{}</h3><p>{}</p></div>'.format(title, text)


def cta_band(lang, title=None, text=None):
    t = T[lang]
    return """<section class="cta-band"><div class="wrap cta-inner">
  <h2>{title}</h2>
  <p>{text}</p>
  <div class="hero-actions">
    <a class="btn btn-primary" href="{contact}">{cta}</a>
    <a class="btn btn-ghost" href="mailto:{email}">{mail}</a>
  </div>
</div></section>""".format(title=title or t["cta_title"], text=text or t["cta_text"],
                           contact=u("contact", lang), cta=t["cta"], email=EMAIL, mail=t["cta_mail"])
