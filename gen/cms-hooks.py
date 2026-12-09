#!/usr/bin/env python3
"""Add the structured CMS hooks to the public pages (idempotent).

- data-cms-section="key" on the sections the admin can hide
- data-cms-img="key" on the logo images and the social preview metas
- data-cms-list="services" / "articles" on the lists the admin fills
- the content loader on the insights pages, which did not have it
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

SECTIONS = [
    ('index.html', 'Small businesses that run on paper and phone calls.', 'home-audience'),
    ('index.html', 'Three steps, no meetings.', 'home-process'),
    ('index.html', 'The things we can actually promise.', 'home-why'),
    ('index.html', 'Built like software, handed over like a product.', 'home-engineering'),
    ('index.html', 'Boring tools, chosen on purpose.', 'home-tech'),
    ('index.html', 'Tell us what your business needs.', 'home-cta'),
    ('ar/index.html', 'أعمال صغيرة شغّالة بالورق والتليفون.', 'home-audience'),
    ('ar/index.html', 'تلات خطوات، من غير مقابلات.', 'home-process'),
    ('ar/index.html', 'الحاجات اللي نقدر نوعد بيها فعلًا.', 'home-why'),
    ('ar/index.html', 'بنبنيه كبرمجية، وبنسلّمه كمنتج.', 'home-engineering'),
    ('ar/index.html', 'أدوات مضمونة، ومختارة بقصد.', 'home-tech'),
    ('ar/index.html', 'قولنا شغلك محتاج إيه.', 'home-cta'),
    ('services/index.html', 'Four services', 'services-list'),
    ('services/index.html', 'How the price is set', 'services-price'),
    ('services/index.html', 'Tell us what your business needs.', 'services-cta'),
    ('ar/services/index.html', 'أربع خدمات', 'services-list'),
    ('ar/services/index.html', 'السعر بيتحدد إزاي', 'services-price'),
    ('ar/services/index.html', 'قولنا شغلك محتاج إيه.', 'services-cta'),
    ('faq/index.html', 'Still have a question?', 'faq-cta'),
    ('ar/faq/index.html', 'لسه عندك سؤال؟', 'faq-cta'),
]

PAGES = ['index.html', 'services/index.html', 'contact/index.html', 'faq/index.html',
         'insights/index.html', 'ar/index.html', 'ar/services/index.html', 'ar/contact/index.html',
         'ar/faq/index.html', 'ar/insights/index.html']


def read(path):
    with open(os.path.join(ROOT, path), encoding='utf-8') as fh:
        return fh.read()


def write(path, text):
    with open(os.path.join(ROOT, path), 'w', encoding='utf-8') as fh:
        fh.write(text)


def tag_section(path, heading, key):
    s = read(path)
    at = s.find(heading)
    if at < 0:
        return 'heading missing: %s / %s' % (path, key)
    start = s.rfind('<section', 0, at)
    if start < 0:
        return 'no section: %s / %s' % (path, key)
    end = s.find('>', start)
    tag = s[start:end]
    if 'data-cms-section=' in tag:
        return None
    s = s[:end] + ' data-cms-section="%s"' % key + s[end:]
    write(path, s)
    return None


def main():
    problems = []
    for path, heading, key in SECTIONS:
        bad = tag_section(path, heading, key)
        if bad:
            problems.append(bad)

    # The form block and the FAQ list have no heading of their own to find.
    for path, anchor, key in [('contact/index.html', '<form class="contact"', 'contact-form'),
                              ('ar/contact/index.html', '<form class="contact"', 'contact-form'),
                              ('faq/index.html', '<details class="faq"', 'faq-list'),
                              ('ar/faq/index.html', '<details class="faq"', 'faq-list')]:
        s = read(path)
        at = s.find(anchor)
        if at < 0:
            problems.append('anchor missing: %s / %s' % (path, key))
            continue
        start = s.rfind('<section', 0, at)
        end = s.find('>', start)
        if 'data-cms-section=' not in s[start:end]:
            s = s[:end] + ' data-cms-section="%s"' % key + s[end:]
            write(path, s)

    for path in PAGES:
        s = read(path)
        before = s
        s = s.replace('<img src="/mubarmeg/assets/logo-mark.png"', '<img data-cms-img="logo" src="/mubarmeg/assets/logo-mark.png"')
        s = re.sub(r'<meta property="og:image"', '<meta data-cms-img="og" property="og:image"', s)
        s = re.sub(r'<meta name="twitter:image"', '<meta data-cms-img="og" name="twitter:image"', s)
        if path.endswith('services/index.html'):
            s = s.replace('<div class="grid" style="gap:1rem">', '<div class="grid" style="gap:1rem" data-cms-list="services">', 1)
        if path.endswith('insights/index.html'):
            s = s.replace('<div class="grid g3">', '<div class="grid g3" data-cms-list="articles">', 1)
            if 'site-content.js' not in s:
                loader = ('<script src="/mubarmeg/assets/supabase-config.js?v=20261208s"></script>\n'
                          '<script src="/mubarmeg/assets/site-content.js?v=20261209b" defer></script>\n')
                s = s.replace('</body>', loader + '</body>', 1)
        if s != before:
            write(path, s)

    print('sections tagged; problems:', problems if problems else 'none')
    for path in PAGES:
        s = read(path)
        print('%-26s sections=%d images=%d lists=%d' % (
            path, s.count('data-cms-section='), s.count('data-cms-img='), s.count('data-cms-list=')))


if __name__ == '__main__':
    main()
