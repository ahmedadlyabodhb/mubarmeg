#!/usr/bin/env python3
"""Tag the public pages with data-cms hooks and write assets/site-content-map.js.

One source of truth for the site content keys: the key list, the English and
Arabic default text, and which page each key lives on. Running it:

  python3 gen/content-keys.py

patches the eight public pages in place (idempotent: an element that already
carries data-cms is left alone) and rewrites the map the admin editor reads.
The pages keep their text in the HTML, so with no rows in site_content the
site renders exactly as it does today.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

PAGES = ['index.html', 'services/index.html', 'contact/index.html', 'faq/index.html']
GROUPS = [
    ('shared', 'Shared', 'مشترك'),
    ('home', 'Home page', 'الصفحة الرئيسية'),
    ('services', 'Services page', 'صفحة الخدمات'),
    ('contact', 'Contact page', 'صفحة التواصل'),
    ('faq', 'FAQ page', 'صفحة الأسئلة'),
]

# key, group, english label, arabic label, english text, arabic text, pages
KEYS = [
    ('common.order', 'shared', 'Order button', 'زرار الطلب',
     'Order your service', 'اطلب خدمتك', PAGES),
    ('common.email', 'shared', 'Email button', 'زرار الإيميل',
     'Email us', 'راسلنا بالإيميل', PAGES),
    ('cta.title', 'shared', 'Closing call-to-action title', 'عنوان قسم التواصل',
     'Tell us what your business needs.', 'قولنا شغلك محتاج إيه.',
     ['index.html', 'services/index.html', 'contact/index.html']),
    ('cta.sub', 'shared', 'Closing call-to-action text', 'نص قسم التواصل',
     'Send a short message and we will come back with a scope, a fixed price and a delivery date.',
     'ابعت رسالة قصيرة وإحنا نرجعلك بنطاق العمل والسعر النهائي وميعاد التسليم.',
     ['index.html', 'services/index.html', 'contact/index.html']),
    ('footer.tagline', 'shared', 'Footer line', 'سطر الفوتر',
     'Custom software for small businesses, delivered online.',
     'برمجيات مخصصة للأعمال الصغيرة، تُسلَّم أونلاين.', PAGES),

    ('home.hero.eyebrow', 'home', 'Small label above the title', 'السطر الصغير فوق العنوان',
     'Software studio · working fully online', 'استوديو برمجيات · شغل أونلاين بالكامل', ['index.html']),
    ('home.hero.title', 'home', 'Main headline', 'العنوان الرئيسي',
     'Your Business Online, Without an Office or Headache',
     'شغلك أونلاين، من غير مكتب ولا صداع', ['index.html']),
    ('home.hero.sub', 'home', 'Text under the headline', 'النص تحت العنوان',
     'We build websites, management systems, and automations for shops, clinics, and offices that save them time and money.',
     'بنبني مواقع وأنظمة إدارة وأتمتة للمحلات والعيادات والمكاتب، توفّر وقتهم وفلوسهم.', ['index.html']),
    ('home.hero.secondary', 'home', 'Second button in the hero', 'الزرار التاني في الهيرو',
     'View services', 'شوف الخدمات', ['index.html']),
    ('home.services.kicker', 'home', 'Services section label', 'عنوان قسم الخدمات الصغير',
     'What we build', 'اللي بنعمله', ['index.html']),
    ('home.services.title', 'home', 'Services section title', 'عنوان قسم الخدمات',
     'Four services, one standard.', 'أربع خدمات، بمستوى واحد.', ['index.html']),
    ('home.services.sub', 'home', 'Services section text', 'نص قسم الخدمات',
     'Everything is delivered remotely. Every project starts with a written scope and a fixed price.',
     'كل حاجة بتتسلّم أونلاين. كل مشروع يبدأ بنطاق عمل مكتوب وسعر ثابت.', ['index.html']),
    ('home.audience.kicker', 'home', 'Audience section label', 'عنوان قسم العملاء الصغير',
     'Who we work with', 'بنشتغل مع مين', ['index.html']),
    ('home.audience.title', 'home', 'Audience section title', 'عنوان قسم العملاء',
     'Small businesses that run on paper and phone calls.',
     'أعمال صغيرة شغّالة بالورق والتليفون.', ['index.html']),
    ('home.audience.sub', 'home', 'Audience section text', 'نص قسم العملاء',
     'We build for the businesses that keep a shop, a clinic or an office running day to day.',
     'بنبني للأعمال اللي بتشغّل محل أو عيادة أو مكتب كل يوم.', ['index.html']),
    ('home.process.kicker', 'home', 'Process section label', 'عنوان قسم الخطوات الصغير',
     'How it works', 'إزاي بنشتغل', ['index.html']),
    ('home.process.title', 'home', 'Process section title', 'عنوان قسم الخطوات',
     'Three steps, no meetings.', 'تلات خطوات، من غير مقابلات.', ['index.html']),
    ('home.process.sub', 'home', 'Process section text', 'نص قسم الخطوات',
     'You write to us, we come back with a price, you get the work online.',
     'إنت تبعتلنا، إحنا نرجعلك بسعر، وتستلم شغلك أونلاين.', ['index.html']),
    ('home.why.kicker', 'home', 'Why-us section label', 'عنوان قسم ليه إحنا الصغير',
     'Why choose us', 'ليه إحنا', ['index.html']),
    ('home.why.title', 'home', 'Why-us section title', 'عنوان قسم ليه إحنا',
     'The things we can actually promise.', 'الحاجات اللي نقدر نوعد بيها فعلًا.', ['index.html']),
    ('home.eng.kicker', 'home', 'Engineering section label', 'عنوان قسم الهندسة الصغير',
     'Engineering, not just delivery', 'هندسة، مش تسليم وخلاص', ['index.html']),
    ('home.eng.title', 'home', 'Engineering section title', 'عنوان قسم الهندسة',
     'Built like software, handed over like a product.',
     'بنبنيه كبرمجية، وبنسلّمه كمنتج.', ['index.html']),
    ('home.eng.sub', 'home', 'Engineering section text', 'نص قسم الهندسة',
     'A site that works on launch day is not the hard part. The hard part is year two, when you want to change something and nobody remembers how it was built.',
     'إن الموقع يشتغل يوم الإطلاق مش الصعب. الصعب هو السنة التانية، لما تحب تغيّر حاجة ومحدش فاكر إزاي اتبنى.',
     ['index.html']),
    ('home.tech.kicker', 'home', 'Technologies section label', 'عنوان قسم التقنيات الصغير',
     'Technologies', 'التقنيات', ['index.html']),
    ('home.tech.title', 'home', 'Technologies section title', 'عنوان قسم التقنيات',
     'Boring tools, chosen on purpose.', 'أدوات مضمونة، ومختارة بقصد.', ['index.html']),
    ('home.tech.sub', 'home', 'Technologies section text', 'نص قسم التقنيات',
     'We pick the stack that a normal developer can pick up in two years, not the one that is fashionable this month.',
     'بنختار التقنية اللي أي مبرمج يقدر يكمّل عليها بعد سنتين، مش اللي ترند الشهر ده.', ['index.html']),
    ('home.faq.kicker', 'home', 'FAQ section label', 'عنوان قسم الأسئلة الصغير',
     'FAQ', 'أسئلة شائعة', ['index.html']),
    ('home.faq.title', 'home', 'FAQ section title', 'عنوان قسم الأسئلة',
     'Questions we get before every project.', 'أسئلة بتتكرر قبل كل مشروع.', ['index.html']),
    ('home.insights.kicker', 'home', 'Articles section label', 'عنوان قسم المقالات الصغير',
     'Insights', 'مقالات', ['index.html']),
    ('home.insights.title', 'home', 'Articles section title', 'عنوان قسم المقالات',
     'Notes from the work.', 'ملاحظات من الشغل.', ['index.html']),
    ('home.insights.sub', 'home', 'Articles section text', 'نص قسم المقالات',
     'Three short pieces on the questions we hear most from shop, clinic and office owners.',
     'تلات مقالات قصيرة عن أكتر أسئلة بتوصلنا من أصحاب المحلات والعيادات والمكاتب.', ['index.html']),

    ('services.hero.title', 'services', 'Page title', 'عنوان الصفحة',
     'Services', 'الخدمات', ['services/index.html']),
    ('services.hero.lede', 'services', 'Text under the page title', 'النص تحت عنوان الصفحة',
     'What we build, and how we price it.', 'بنعمل إيه، والسعر بيتحدد إزاي.', ['services/index.html']),
    ('services.list.title', 'services', 'Services list title', 'عنوان قائمة الخدمات',
     'Four services', 'أربع خدمات', ['services/index.html']),
    ('services.price.title', 'services', 'Pricing section title', 'عنوان قسم التسعير',
     'How the price is set', 'السعر بيتحدد إزاي', ['services/index.html']),
    ('services.price.lede', 'services', 'Pricing section text', 'نص قسم التسعير',
     'Every project is quoted on its own, not from a menu. A business site with five pages is not the same job as a store with two hundred products.',
     'كل مشروع بيتسعّر لوحده، مش من منيو. موقع خمس صفحات مش نفس شغل متجر فيه مئتين منتج.',
     ['services/index.html']),

    ('contact.hero.title', 'contact', 'Page title', 'عنوان الصفحة',
     'Contact', 'تواصل معنا', ['contact/index.html']),
    ('contact.hero.lede', 'contact', 'Text under the page title', 'النص تحت عنوان الصفحة',
     'Tell us what you need. Fill the form or write to us directly, and we will reply within 24 hours.',
     'قولنا محتاج إيه. املأ الفورم أو اكتبلنا مباشرة، وإحنا نرد خلال ٢٤ ساعة.', ['contact/index.html']),
    ('contact.form.note', 'contact', 'Note under the form', 'الملاحظة تحت الفورم',
     'Your message is stored so we can reply to it, and for nothing else. If the form is not connected yet, you will see our email address here instead.',
     'رسالتك بتتخزن عشان نقدر نرد عليها، وخلاص. ولو الفورم لسه مش متوصل، هتشوف إيميلنا هنا بدلها.',
     ['contact/index.html']),
    ('contact.form.submit', 'contact', 'Send button', 'زرار الإرسال',
     'Send request', 'ابعت الطلب', ['contact/index.html']),

    ('faq.hero.title', 'faq', 'Page title', 'عنوان الصفحة',
     'Frequently asked questions', 'أسئلة شائعة', ['faq/index.html']),
    ('faq.hero.lede', 'faq', 'Text under the page title', 'النص تحت عنوان الصفحة',
     'Prices, timelines, ownership, and the questions we get before every project.',
     'الأسعار والمدة والملكية، والأسئلة اللي بتتكرر قبل كل مشروع.', ['faq/index.html']),
    ('faq.cta.title', 'faq', 'Closing call-to-action title', 'عنوان قسم التواصل',
     'Still have a question?', 'لسه عندك سؤال؟', ['faq/index.html']),
    ('faq.cta.sub', 'faq', 'Closing call-to-action text', 'نص قسم التواصل',
     'Write it in a message and we will answer it plainly, within 24 hours.',
     'اكتبه في رسالة وإحنا نجاوبه بصراحة، خلال ٢٤ ساعة.', ['faq/index.html']),
]

ELEMENT = r'<([a-zA-Z][\w-]*)((?:\s[^>]*)?)>%s</\1>'

# Where a key may be tagged: the body copy inside <main> by default, the footer
# for the footer line, and the whole file for the buttons that sit in the header
# too. Without this a nav label that happens to repeat a heading would be edited
# along with it.
SCOPE = {'common.order': 'all', 'footer.tagline': 'footer'}


def allowed_ranges(source, scope):
    if scope == 'all':
        return [(0, len(source))]
    tag = 'footer' if scope == 'footer' else 'main'
    ranges = []
    for match in re.finditer(r'<%s\b' % tag, source):
        end = source.find('</%s>' % tag, match.start())
        ranges.append((match.start(), end if end != -1 else len(source)))
    return ranges


def tag_element(path, text, key, scope='main'):
    """Add data-cms="key" to every element whose whole content is exactly text."""
    with open(path, encoding='utf-8') as fh:
        source = fh.read()
    ranges = allowed_ranges(source, scope)
    pattern = re.compile(ELEMENT % re.escape(text))
    hits = [0]

    def repl(match):
        if not any(start <= match.start() < end for start, end in ranges):
            return match.group(0)
        attrs = match.group(2) or ''
        hits[0] += 1
        if 'data-cms=' in attrs:
            return match.group(0)
        return '<%s%s data-cms="%s">%s</%s>' % (match.group(1), attrs, key, text, match.group(1))

    patched = pattern.sub(repl, source)
    if patched != source:
        with open(path, 'w', encoding='utf-8') as fh:
            fh.write(patched)
    return hits[0]


def tag_eyebrow(path, text, key, scope='main'):
    """The hero eyebrow holds a dot span, so the text gets its own wrapper."""
    with open(path, encoding='utf-8') as fh:
        source = fh.read()
    old = '<span class="eyebrow"><span class="dot"></span>%s</span>' % text
    new = ('<span class="eyebrow"><span class="dot"></span>'
           '<span data-cms="%s">%s</span></span>' % (key, text))
    if new in source:
        return 1
    if old not in source:
        return 0
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write(source.replace(old, new, 1))
    return 1


def main():
    missing = []
    tagged = 0
    for key, group, len_label, lar_label, en, ar, pages in KEYS:
        for page in pages:
            scope = SCOPE.get(key, 'main')
            en_hits = tag_eyebrow(page, en, key, scope) if key == 'home.hero.eyebrow' else tag_element(page, en, key, scope)
            ar_page = 'ar/' + page
            ar_hits = tag_eyebrow(ar_page, ar, key, scope) if key == 'home.hero.eyebrow' else tag_element(ar_page, ar, key, scope)
            tagged += en_hits + ar_hits
            if not en_hits:
                missing.append('%s (en) on %s' % (key, page))
            if not ar_hits:
                missing.append('%s (ar) on %s' % (key, ar_page))

    groups = []
    for gid, glabel, glabel_ar in GROUPS:
        entries = []
        for key, group, len_label, lar_label, en, ar, pages in KEYS:
            if group != gid:
                continue
            entries.append({
                'k': key, 'label': len_label, 'labelAr': lar_label,
                'en': en, 'ar': ar, 'page': pages[0],
            })
        groups.append({'id': gid, 'label': glabel, 'labelAr': glabel_ar, 'keys': entries})

    payload = 'window.MUBARMEG_CONTENT_MAP = ' + json.dumps(
        {'version': '2026-12-09', 'groups': groups}, ensure_ascii=False, indent=2) + ';\n'
    out = os.path.join(ROOT, 'assets', 'site-content-map.js')
    with open(out, 'w', encoding='utf-8') as fh:
        fh.write(payload)

    print('keys: %d   elements tagged this run: %d   map: %s' % (len(KEYS), tagged, out))
    if missing:
        print('NOT TAGGED:')
        for item in missing:
            print('  ' + item)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
