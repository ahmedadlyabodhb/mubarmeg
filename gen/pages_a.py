# Home, services overview and the four service pages.
from common import (SERVICES, ICONS, T, EMAIL, d, u, page, page_hero, section, card, checks,
                    step, cta_band, esc)


def home(lang):
    t = T[lang]
    hero = """<section class="hero"><div class="wrap hero-inner">
  <span class="eyebrow"><span class="dot"></span>{eyebrow}</span>
  <h1 class="hero-title">{h1}</h1>
  <p class="hero-sub">{sub}</p>
  <div class="hero-actions">
    <a class="btn btn-primary" href="{contact}">{cta}</a>
    <a class="btn btn-ghost" href="{services}">{view}</a>
  </div>
  <div class="commit-strip">
    <span>{tick}{c1}</span><span>{tick}{c2}</span><span>{tick}{c3}</span>
  </div>
</div></section>""".format(
        eyebrow=esc(d(lang, "Software studio · working fully online", "استوديو برمجيات · شغل أونلاين بالكامل")),
        h1=esc(d(lang,
                 "Your Business Online, Without an Office or Headache",
                 "شغلك أونلاين، من غير مكتب ولا صداع")),
        sub=esc(d(lang,
                  "We build websites, management systems, and automations for shops, clinics, and offices that save them time and money.",
                  "بنبني مواقع وأنظمة إدارة وأتمتة للمحلات والعيادات والمكاتب، توفّر وقتهم وفلوسهم.")),
        contact=u("contact", lang), cta=t["cta"], services=u("services", lang),
        view=d(lang, "View services", "شوف الخدمات"), tick=ICONS["tick"],
        c1=esc(d(lang, "100% online", "١٠٠٪ أونلاين")),
        c2=esc(d(lang, "Fixed prices", "أسعار ثابتة")),
        c3=esc(d(lang, "Reply within 24 hours", "رد خلال ٢٤ ساعة")))

    svc_cards = "".join(card(s["icon"], esc(s[lang][0]), esc(s[lang][1]),
                             price='<b>{}</b>'.format(esc(s[lang][2])),
                             href=u(s["slug"], lang), more=esc(t["more"]))
                       for s in SERVICES)
    services = section(
        d(lang, "What we build", "اللي بنعمله"),
        d(lang, "Four services, one standard.", "أربع خدمات، بمستوى واحد."),
        d(lang, "Everything is delivered remotely. Every project starts with a written scope and a fixed price.",
              "كل حاجة بتتسلّم أونلاين. كل مشروع يبدأ بنطاق عمل مكتوب وسعر ثابت."),
        '<div class="grid g4">{}</div>'.format(svc_cards))

    audience = section(
        d(lang, "Who we work with", "بنشتغل مع مين"),
        d(lang, "Small businesses that run on paper and phone calls.", "أعمال صغيرة شغّالة بالورق والتليفون."),
        d(lang, "We build for the businesses that keep a shop, a clinic or an office running day to day.",
              "بنبني للأعمال اللي بتشغّل محل أو عيادة أو مكتب كل يوم."),
        '<div class="grid g4">' + "".join(
            card(icon, title, text) for icon, title, text in [
                ("globe", esc(d(lang, "Shops & retail", "محلات وتجزئة")),
                 esc(d(lang, "A store that takes orders while the shop is closed.", "متجر بياخد أوردرات والمحل مقفول."))),
                ("shield", esc(d(lang, "Clinics", "عيادات")),
                 esc(d(lang, "Appointments, patient records and reminders in one place.", "مواعيد وملفات مرضى وتذكيرات في مكان واحد."))),
                ("layers", esc(d(lang, "Offices", "مكاتب")),
                 esc(d(lang, "Invoices, inventory and paperwork replaced by one system.", "فواتير ومخزون وورق بدلهم نظام واحد."))),
                ("bolt", esc(d(lang, "Online sellers", "بيبيعوا أونلاين")),
                 esc(d(lang, "WhatsApp, Excel and stock connected so nothing is retyped.", "واتساب وإكسل ومخزون مترابطين من غير كتابة مرتين."))),
            ]) + '</div>', alt=True)

    how = section(
        d(lang, "How it works", "إزاي بنشتغل"),
        d(lang, "Three steps, no meetings.", "تلات خطوات، من غير مقابلات."),
        d(lang, "You write to us, we come back with a price, you get the work online.",
              "إنت تبعتلنا، إحنا نرجعلك بسعر، وتستلم شغلك أونلاين."),
        '<div class="steps">{}{}{}</div>'.format(
            step(esc(d(lang, "Send us your business idea", "ابعتلنا فكرة شغلك")),
                 esc(d(lang, "A short message is enough. What you sell, what hurts, and what you already use.",
                        "رسالة قصيرة كفاية. بتبيع إيه، وإيه اللي مضايقك، وبتستخدم إيه دلوقتي."))),
            step(esc(d(lang, "Get an offer and a price within 24 hours", "استلم عرض وسعر خلال ٢٤ ساعة")),
                 esc(d(lang, "A clear scope and a fixed price before anything starts.",
                        "نطاق عمل واضح وسعر ثابت قبل ما أي حاجة تبدأ."))),
            step(esc(d(lang, "Receive your project online in 3 to 7 days", "استلم مشروعك أونلاين في ٣ لـ ٧ أيام")),
                 esc(d(lang, "Delivered and handed over remotely, with a walkthrough.",
                        "تسليم أونلاين مع شرح كامل للتسليم.")))))

    why = section(
        d(lang, "Why choose us", "ليه إحنا"),
        d(lang, "The things we can actually promise.", "الحاجات اللي نقدر نوعد بيها فعلًا."),
        "",
        '<div class="grid g4">' + "".join(
            card(icon, title, text) for icon, title, text in [
                ("globe", esc(d(lang, "100% online", "١٠٠٪ أونلاين")),
                 esc(d(lang, "No visits and no meetings in person. Everything is handled remotely.",
                        "مفيش زيارات ولا مقابلات. كل حاجة بتتم أونلاين."))),
                ("shield", esc(d(lang, "Clear prices, no surprises", "أسعار واضحة من غير مفاجآت")),
                 esc(d(lang, "The price is agreed before work starts and it does not change.",
                        "السعر بيتفق عليه قبل الشغل ومش بيتغير."))),
                ("code", esc(d(lang, "You talk to the engineers", "بتتكلم مع المهندسين مباشرة")),
                 esc(d(lang, "No account managers between you and the people writing the code.",
                        "مفيش وسيط بينك وبين اللي بيكتب الكود."))),
                ("bolt", esc(d(lang, "Fast support", "دعم سريع")),
                 esc(d(lang, "Questions are answered within 24 hours, by the same people who built it.",
                        "الرد على الأسئلة خلال ٢٤ ساعة، من نفس اللي بنوا الشغل."))),
            ]) + '</div>', alt=True)

    standards = section(
        d(lang, "Engineering, not just delivery", "هندسة، مش تسليم وخلاص"),
        d(lang, "Built like software, handed over like a product.", "بنبنيه كبرمجية، وبنسلّمه كمنتج."),
        d(lang, "A site that works on launch day is not the hard part. The hard part is year two, when you want to change something and nobody remembers how it was built.",
              "إن الموقع يشتغل يوم الإطلاق مش الصعب. الصعب هو السنة التانية، لما تحب تغيّر حاجة ومحدش فاكر إزاي اتبنى."),
        """<div class="split">
  <div class="panel">
    <h3>{h3}</h3>
    {checks}
  </div>
  <div>
    <ul class="checks">
      <li>{tick}<span>{a}</span></li>
      <li>{tick}<span>{b}</span></li>
      <li>{tick}<span>{c}</span></li>
      <li>{tick}<span>{d}</span></li>
    </ul>
    <div class="note" style="margin-block-start:1.6rem">{note}</div>
  </div>
</div>""".format(
            h3=esc(d(lang, "Every project includes", "كل مشروع بيشمل")),
            checks=checks([
                esc(d(lang, "<b>Version-controlled code</b> in a repository you own", "<b>كود محفوظ بنُسخ</b> في مستودع باسمك")),
                esc(d(lang, "<b>A staging link</b> to review before anything goes live", "<b>لينك تجربة</b> تراجعه قبل ما أي حاجة تتنشر")),
                esc(d(lang, "<b>Written documentation</b> of how the system works", "<b>توثيق مكتوب</b> للنظام بيشتغل إزاي")),
                esc(d(lang, "<b>A handover session</b> recorded for your team", "<b>جلسة تسليم</b> مسجّلة لفريقك")),
            ]),
            tick=ICONS["tick"],
            a=esc(d(lang, "Automatic backups of your data, with a restore path that was tested",
                     "نسخ احتياطي تلقائي للبيانات، ومسار استرجاع متجرّب")),
            b=esc(d(lang, "Pages built to load fast on a normal Egyptian mobile connection",
                     "صفحات سريعة على نت موبايل عادي")),
            c=esc(d(lang, "Arabic and English side by side, with proper right-to-left layout",
                     "عربي وإنجليزي جنب بعض، مع اتجاه صحيح من اليمين للشمال")),
            d=esc(d(lang, "No lock-in: standard tools, no proprietary builder you cannot leave",
                     "مفيش احتكار: أدوات معروفة، مش باني مغلق مش هتقدر تخرج منه")),
            note=esc(d(lang, "If you already have a site, we read it first and tell you what is worth keeping.",
                      "لو عندك موقع قديم، بنقراه الأول ونقولك إيه اللي يستاهل يفضل."))))

    tech_chips = "".join('<span class="chip">{}</span>'.format(x) for x in [
        "HTML / CSS / JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python",
        "PostgreSQL", "MySQL", "REST APIs", "Webhooks", "Google Sheets API", "WhatsApp Business API",
        "Excel automation", "Linux", "Netlify", "Docker"])
    tech = section(
        d(lang, "Technologies", "التقنيات"),
        d(lang, "Boring tools, chosen on purpose.", "أدوات مضمونة، ومختارة بقصد."),
        d(lang, "We pick the stack that a normal developer can pick up in two years, not the one that is fashionable this month.",
              "بنختار التقنية اللي أي مبرمج يقدر يكمّل عليها بعد سنتين، مش اللي ترند الشهر ده."),
        '<div class="chips">{}</div><p style="margin-block-start:1.8rem"><a class="more" href="{}">{} {}</a></p>'.format(
            tech_chips, u("technologies", lang),
            esc(d(lang, "See how we choose a stack", "شوف إزاي بنختار التقنية")), ICONS["arrow"]))

    faq_items = [
        (d(lang, "Do you have an office?", "عندكم مكتب؟"),
         d(lang, "No. We work fully online, and every project is delivered remotely. It is how we keep prices where they are.",
              "لأ. بنشتغل أونلاين بالكامل، وكل مشروع بيتسلّم عن بُعد. ده اللي بيخلّي الأسعار زي ما هي.")),
        (d(lang, "Can I see work you have delivered?", "أقدر أشوف شغل سلّمتوه؟"),
         d(lang, "We are a new studio, so we do not publish a client list yet, and we will not invent one. Ask us on a call and we will walk you through how we build.",
              "إحنا استوديو جديد، فمفيش قائمة عملاء منشورة، ومش هنألف واحدة. اسألنا في مكالمة وإحنا نشرحلك بنبني إزاي.")),
        (d(lang, "How do you price a project?", "بتسعّروا المشروع إزاي؟"),
         d(lang, "The figures on this site are starting points. After a short brief you get one fixed price in writing, and it does not move unless you change the scope.",
              "الأرقام اللي على الموقع نقطة بداية. بعد بريف قصير بتاخد سعر ثابت مكتوب، ومش بيتحرك إلا لو إنت غيّرت النطاق.")),
        (d(lang, "What do you need from me to start?", "محتاجين مني إيه عشان تبدأوا؟"),
         d(lang, "Your content, access to your domain if you have one, and one person who can answer questions quickly.",
              "المحتوى بتاعك، والدومين لو عندك واحد، وشخص واحد يقدر يجاوب على الأسئلة بسرعة.")),
    ]
    faq = section(
        d(lang, "FAQ", "أسئلة شائعة"),
        d(lang, "Questions we get before every project.", "أسئلة بتتكرر قبل كل مشروع."),
        "",
        "".join('<details class="faq"><summary>{}</summary><p>{}</p></details>'.format(esc(q), esc(a))
                for q, a in faq_items) +
        '<p style="margin-block-start:1.6rem"><a class="more" href="{}">{} {}</a></p>'.format(
            u("faq", lang), esc(d(lang, "All questions", "كل الأسئلة")), ICONS["arrow"]), alt=True)

    body = hero + services + audience + how + why + standards + tech + faq + cta_band(lang)
    return page(lang, "", d(lang, "Custom software for small businesses", "برمجيات مخصصة للأعمال الصغيرة"),
                d(lang,
                  "Mubarmeg builds websites, online stores, management systems and automations for small businesses. Fixed prices, delivered fully online.",
                  "مبرمج بتبني مواقع ومتاجر وأنظمة إدارة وأتمتة للأعمال الصغيرة. أسعار ثابتة وتسليم أونلاين بالكامل."),
                body)


def services_overview(lang):
    hero = page_hero(lang, [], esc(d(lang, "Services", "الخدمات")),
                     esc(d(lang, "What we build, and what it starts at.", "بنعمل إيه، وبيبدأ بكام.")))
    rows = "".join("""<a class="card" href="{href}" style="padding:clamp(1.5rem,3vw,2.2rem)">
  <div style="display:flex;gap:1.2rem;align-items:flex-start;flex-wrap:wrap">
    <div class="icon" style="margin:0">{icon}</div>
    <div style="flex:1 1 320px">
      <h3 style="font-size:1.25rem">{title}</h3>
      <p>{text}</p>
    </div>
    <div style="flex:0 0 auto;text-align:end">
      <div style="font-family:var(--font-head);font-size:1.15rem;font-weight:600">{price}</div>
      <div style="color:var(--muted-2);font-size:.85rem;margin-block-start:.2rem">{unit}</div>
    </div>
  </div>
  <span class="more">{more} {arrow}</span>
</a>""".format(href=u(s["slug"], lang), icon=ICONS[s["icon"]], title=esc(s[lang][0]),
                text=esc(s[lang][1]), price=esc(s[lang][2]), unit=esc(s[lang][3]),
                more=esc(T[lang]["more"]), arrow=ICONS["arrow"]) for s in SERVICES)

    pricing = """<div class="split">
  <div>
    <h2 style="font-size:clamp(1.5rem,2.6vw,2.1rem);margin-block-end:1rem">{h}</h2>
    <p style="color:var(--muted)">{p1}</p>
    <p style="color:var(--muted);margin-block-start:1rem">{p2}</p>
  </div>
  <div class="panel">
    <table class="spec">
      <tbody>
        <tr><th>{a}</th><td>{av}</td></tr>
        <tr><th>{b}</th><td>{bv}</td></tr>
        <tr><th>{c}</th><td>{cv}</td></tr>
        <tr><th>{dd}</th><td>{dv}</td></tr>
      </tbody>
    </table>
  </div>
</div>""".format(
        h=esc(d(lang, "How the price is set", "السعر بيتحدد إزاي")),
        p1=esc(d(lang, "The figures above are starting points, not a menu. A business site with five pages is not the same job as a store with two hundred products.",
                 "الأرقام اللي فوق نقطة بداية، مش منيو. موقع خمس صفحات مش نفس شغل متجر فيه مئتين منتج.")),
        p2=esc(d(lang, "After a short written brief we send one fixed price and a delivery date. If the scope does not change, the price does not change.",
                 "بعد بريف مكتوب قصير بنبعت سعر ثابت واحد وميعاد تسليم. لو النطاق ما اتغيرش، السعر ما بيتغيرش.")),
        a=esc(d(lang, "Currency", "العملة")), av=esc(d(lang, "Egyptian pounds (EGP)", "الجنيه المصري")),
        b=esc(d(lang, "Quotation", "عرض السعر")), bv=esc(d(lang, "Within 24 hours of your brief", "خلال ٢٤ ساعة من البريف")),
        c=esc(d(lang, "Delivery", "التسليم")), cv=esc(d(lang, "3 to 7 days for most projects", "من ٣ لـ ٧ أيام لمعظم المشاريع")),
        dd=esc(d(lang, "What changes the price", "اللي بيغيّر السعر")),
        dv=esc(d(lang, "Page count, languages, integrations, and whether data has to be migrated", "عدد الصفحات، اللغات، الربط بأنظمة تانية، وهل فيه بيانات لازم تتنقل")))

    body = (hero
            + section("", esc(d(lang, "Four services", "أربع خدمات")), "",
                      '<div class="grid" style="gap:1rem">{}</div>'.format(rows))
            + section("", "", "", pricing, alt=True)
            + cta_band(lang))
    return page(lang, "services", d(lang, "Services and starting prices", "الخدمات والأسعار المبدئية"),
                d(lang, "Websites, online stores, management systems, automation and monthly support. Starting prices in EGP, fixed quote after the brief.",
                  "مواقع ومتاجر وأنظمة إدارة وأتمتة ودعم شهري. أسعار مبدئية بالجنيه، وسعر ثابت بعد البريف."),
                body)


DETAIL = {
    "services/websites": {
        "en": {
            "lede": "A site or a store that looks like your business, loads fast on a phone, and takes orders while you are closed.",
            "includes": [
                "<b>Designed for your business</b>, not a template with your logo dropped in",
                "<b>Arabic and English</b>, with the layout properly mirrored for Arabic",
                "<b>Mobile-first</b>, checked at real phone widths, not a shrunken desktop",
                "<b>Contact form</b> that opens the visitor's mail app, plus a WhatsApp click-to-chat button on your own number",
                "<b>Product pages, cart and checkout</b> for stores, with cash on delivery or an online gateway if you have one",
                "<b>Basic SEO</b>: page titles, descriptions, sitemap, clean URLs",
                "<b>Domain and hosting</b> set up, with the accounts in your name",
                "<b>A walkthrough</b> so you can edit products and text yourself",
            ],
            "audience": "Shops, clinics, restaurants, workshops and service businesses that need to be findable and take enquiries without answering every message by hand.",
            "steps": [("Send your content", "Text, photos, prices and the pages you need. Rough is fine, we will shape it."),
                      ("Review on a staging link", "You see the real site on your own phone before it goes public."),
                      ("Launch and hand over", "We point your domain, set up email links and record a walkthrough.")],
            "cost": "Business sites start at 3,500 EGP. Stores start higher because of products and checkout. The final number depends on page count, languages and whether there is a cart. You get it in writing before work starts.",
        },
        "ar": {
            "lede": "موقع أو متجر بيشبه شغلك، بيفتح بسرعة على الموبايل، وبياخد أوردرات والمحل مقفول.",
            "includes": [
                "<b>مصمّم لشغلك</b>، مش تمبلت اتحط عليه لوجوك",
                "<b>عربي وإنجليزي</b>، مع اتجاه صحيح للعربي من اليمين للشمال",
                "<b>الموبايل الأول</b>، بنجرّبه على مقاسات موبايل حقيقية مش شاشة صغّرناها",
                "<b>فورم تواصل</b> بيفتح بريد الزائر، وزرار واتساب على رقمك إنت",
                "<b>صفحات منتجات وسلة ودفع</b> للمتاجر، مع الدفع عند الاستلام أو بوابة دفع لو عندك",
                "<b>أساسيات SEO</b>: عناوين الصفحات، الوصف، خريطة الموقع، روابط نظيفة",
                "<b>الدومين والاستضافة</b> بنظبطهم، والحسابات باسمك",
                "<b>شرح كامل</b> عشان تقدر تعدّل المنتجات والنصوص بنفسك",
            ],
            "audience": "محلات وعيادات ومطاعم وورش وشركات خدمات عايزة حد يلاقيها ويبعتلها من غير ما ترد على كل رسالة بإيدها.",
            "steps": [("ابعت المحتوى", "نصوص وصور وأسعار والصفحات اللي محتاجها. لو مش مرتب مش مشكلة، إحنا نظبطه."),
                      ("راجع على لينك تجربة", "بتشوف الموقع الحقيقي على موبايلك قبل ما ينشر."),
                      ("إطلاق وتسليم", "بنربط الدومين، نظبط إيميلات التواصل، ونسجّل شرح للتسليم.")],
            "cost": "المواقع تبدأ من ٣٥٠٠ جنيه. المتاجر أعلى بسبب المنتجات والدفع. السعر النهائي بيتوقف على عدد الصفحات واللغات وهل فيه سلة. بتاخده مكتوب قبل ما الشغل يبدأ.",
        },
    },
    "services/systems": {
        "en": {
            "lede": "One place for stock, invoices, customers and staff, instead of five notebooks and a folder of Excel files.",
            "includes": [
                "<b>A dashboard</b> with today's sales, low stock and unpaid invoices",
                "<b>Inventory</b> with stock levels, movement history and low-stock alerts",
                "<b>Invoices and receipts</b> that print or send as a PDF",
                "<b>Customers</b> with their history and contact details in one record",
                "<b>Staff accounts and permissions</b>, so a cashier does not see the accounts",
                "<b>Excel import and export</b>, so your old sheets come with you",
                "<b>Automatic backups</b> and a tested restore path",
                "<b>Runs in the browser</b> on a phone, a tablet or the shop computer",
                "<b>Training and written documentation</b> for the people who will use it daily",
            ],
            "audience": "Shops with real stock, clinics with patient records, and offices drowning in invoices and paper files.",
            "steps": [("Map what you do today", "We write down your current process and the fields you actually use."),
                      ("Build the core first", "Stock, invoices and customers working, then reports and roles."),
                      ("Train the people using it", "Sessions with the staff who will touch it every day, plus documentation.")],
            "cost": "Systems start at 5,000 EGP for a core build. Modules such as purchasing, payroll or multi-branch reporting are quoted separately. The price is fixed once the scope is written.",
        },
        "ar": {
            "lede": "مكان واحد للمخزون والفواتير والعملاء والموظفين، بدل خمس دفاتر وفولدر إكسل.",
            "includes": [
                "<b>لوحة تحكم</b> فيها مبيعات اليوم والمخزون القليل والفواتير غير المدفوعة",
                "<b>مخزون</b> بكميات وتاريخ حركة وتنبيهات لما الكمية تقل",
                "<b>فواتير وإيصالات</b> تتطبع أو تتبعت PDF",
                "<b>عملاء</b> بتاريخهم وبياناتهم في سجل واحد",
                "<b>حسابات موظفين وصلاحيات</b>، فالكاشير مش بيشوف الحسابات",
                "<b>استيراد وتصدير إكسل</b>، فشيتاتك القديمة تيجي معاك",
                "<b>نسخ احتياطي تلقائي</b> ومسار استرجاع متجرّب",
                "<b>بيشتغل على المتصفح</b> من موبايل أو تابلت أو كمبيوتر المحل",
                "<b>تدريب وتوثيق مكتوب</b> للناس اللي هتستخدمه كل يوم",
            ],
            "audience": "محلات عندها مخزون حقيقي، وعيادات عندها ملفات مرضى، ومكاتب غرقانة في فواتير وورق.",
            "steps": [("نرسم اللي بتعمله دلوقتي", "بنكتب خطوات شغلك الحالية والحقول اللي بتستخدمها فعلًا."),
                      ("نبني الأساس الأول", "المخزون والفواتير والعملاء شغالين، وبعدها التقارير والصلاحيات."),
                      ("ندرّب اللي هيستخدموه", "جلسات مع الموظفين اللي هيلمسوه كل يوم، ومعاها توثيق.")],
            "cost": "الأنظمة تبدأ من ٥٠٠٠ جنيه للنسخة الأساسية. وحدات زي المشتريات أو المرتبات أو تقارير الفروع بتتسعّر لوحدها. السعر ثابت بعد ما النطاق يتكتب.",
        },
    },
    "services/automation": {
        "en": {
            "lede": "The tools you already use, connected so the same order is not typed three times.",
            "includes": [
                "<b>WhatsApp to your system</b>: an order message becomes a recorded order",
                "<b>Invoices generated automatically</b> from a confirmed order",
                "<b>Excel and Google Sheets kept in sync</b> with your database",
                "<b>Scheduled jobs</b> that produce the daily or weekly report without anyone opening a file",
                "<b>API and webhook integrations</b> between systems that were never meant to talk",
                "<b>Error alerts</b>, so a failed flow tells you instead of failing silently",
                "<b>Documentation of every flow</b>, with a diagram you can hand to a new employee",
                "<b>Test runs on real data</b> before anything touches your live records",
            ],
            "audience": "Businesses where the same information is entered in two or three places, and someone spends their evening copying between them.",
            "steps": [("Find the repeated step", "We list every place a value is typed by hand and what it costs you."),
                      ("Automate one flow first", "The highest-value connection, proven on real data before the next one."),
                      ("Document and monitor", "Each flow gets a diagram, an owner and an alert if it stops.")],
            "cost": "Automations start at 2,500 EGP per flow. Flows that touch a third-party API with no documentation cost more, because that work is discovery, not typing.",
        },
        "ar": {
            "lede": "الأدوات اللي بتستخدمها بالفعل، مربوطة ببعضها فالأوردر مش بيتكتب تلات مرات.",
            "includes": [
                "<b>واتساب على نظامك</b>: رسالة الأوردر تتحول أوردر مسجّل",
                "<b>فواتير بتتولد تلقائيًا</b> من أوردر مؤكد",
                "<b>إكسل وجوجل شيتس متزامنين</b> مع قاعدة البيانات",
                "<b>مهام مجدولة</b> بتطلع تقرير اليوم أو الأسبوع من غير ما حد يفتح ملف",
                "<b>ربط API وWebhooks</b> بين أنظمة عمرها ما كانت بتتكلم مع بعضها",
                "<b>تنبيهات أخطاء</b>، فلو حاجة وقفت تعرف بدل ما تسكت",
                "<b>توثيق كل مسار</b> مع رسمة تقدر تسلّمها لموظف جديد",
                "<b>تجارب على بيانات حقيقية</b> قبل ما أي حاجة تلمس سجلاتك الشغالة",
            ],
            "audience": "أعمال نفس المعلومة بتتكتب فيها في مكانين أو تلاتة، وحد بيقضي ليله بينقل بينهم.",
            "steps": [("نلاقي الخطوة المتكررة", "بنحصر كل مكان القيمة بتتكتب فيه بإيد وبتكلفك قد إيه."),
                      ("نأتمت مسار واحد الأول", "أهم ربط، ونتأكد منه على بيانات حقيقية قبل اللي بعده."),
                      ("توثيق ومتابعة", "كل مسار بياخد رسمة ومسؤول وتنبيه لو وقف.")],
            "cost": "الأتمتة تبدأ من ٢٥٠٠ جنيه للمسار. المسارات اللي بتلمس API خارجي من غير توثيق بتكلف أكتر، لأن الشغل فيها استكشاف مش كتابة.",
        },
    },
    "services/support": {
        "en": {
            "lede": "A monthly plan for the software you already depend on, so it keeps working and keeps improving.",
            "includes": [
                "<b>Bug fixes</b> for anything that stops behaving as agreed",
                "<b>Dependency and security updates</b>, so the stack does not rot",
                "<b>New features every month</b> from a monthly allowance of development time",
                "<b>Backup checks</b> and a restore rehearsal on a schedule",
                "<b>Uptime and error monitoring</b> on the parts that matter",
                "<b>Priority email support</b> with a 24-hour reply",
                "<b>A short monthly report</b> of what changed and what it cost",
                "<b>No lock-in</b>: you can stop the plan at the end of any month",
            ],
            "audience": "Anyone whose site or system is now part of how the business runs, and who does not want to find a new developer every time something breaks.",
            "steps": [("Send the list", "Bugs, wishes, and the things that annoy you daily, in one message."),
                      ("We plan the month", "We agree what gets built this month against the allowance."),
                      ("Report and review", "A short report at the end of the month, and the next list starts.")],
            "cost": "Support starts at 800 EGP per month. The plan covers a fixed monthly allowance of development time; anything beyond it is quoted before it starts.",
        },
        "ar": {
            "lede": "خطة شهرية للبرنامج اللي شغلك بقى معتمد عليه، عشان يفضل شغال ويتحسّن.",
            "includes": [
                "<b>إصلاح أخطاء</b> لأي حاجة وقفت عن اللي اتفقنا عليه",
                "<b>تحديثات أمنية ومكتبات</b>، فالنظام مش بيقدم",
                "<b>ميزات جديدة كل شهر</b> من رصيد وقت تطوير شهري",
                "<b>مراجعة النسخ الاحتياطي</b> وتجربة استرجاع بمواعيد",
                "<b>متابعة الأعطال والتوافر</b> للأجزاء المهمة",
                "<b>دعم إيميل بأولوية</b> ورد خلال ٢٤ ساعة",
                "<b>تقرير شهري قصير</b> فيه اللي اتغير وكلف كام",
                "<b>مفيش احتكار</b>: تقدر توقف الخطة في آخر أي شهر",
            ],
            "audience": "أي حد موقعه أو نظامه بقى جزء من تشغيل شغله، ومش عايز يدوّر على مبرمج جديد كل ما حاجة تبوظ.",
            "steps": [("ابعت القائمة", "أخطاء وطلبات والحاجات اللي مضايقاك كل يوم، في رسالة واحدة."),
                      ("نخطط الشهر", "بنتفق إيه اللي هيتبني الشهر ده في حدود الرصيد."),
                      ("تقرير ومراجعة", "تقرير قصير آخر الشهر، وقائمة الشهر الجديد تبدأ.")],
            "cost": "الدعم يبدأ من ٨٠٠ جنيه شهريًا. الخطة بتغطي رصيد وقت تطوير شهري ثابت، وأي حاجة زيادة بتتسعّر قبل ما تبدأ.",
        },
    },
}


def service_page(lang, slug):
    svc = next(s for s in SERVICES if s["slug"] == slug)
    det = DETAIL[slug][lang]
    hero = page_hero(lang,
                     [(u("services", lang), esc(d(lang, "Services", "الخدمات")))],
                     esc(svc[lang][0]), esc(det["lede"]))
    price_badge = """<div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;margin-block-start:1.8rem">
  <span class="chip" style="border-color:rgba(0,168,255,.5);color:var(--white);font-size:.95rem;padding:.55rem 1rem">
    {price} · {unit}
  </span>
  <a class="btn btn-primary btn-sm" href="{contact}">{cta}</a>
</div>""".format(price=esc(svc[lang][2]), unit=esc(svc[lang][3]), contact=u("contact", lang), cta=T[lang]["cta"])

    includes = section("", esc(d(lang, "What is included", "إيه اللي داخل في الخدمة")), "",
                       '<div class="split"><div>{}</div><div class="panel"><h3>{}</h3><p style="color:var(--muted)">{}</p></div></div>'.format(
                           checks([esc(x) for x in det["includes"]]),
                           esc(d(lang, "Who it is for", "لمين الخدمة")),
                           esc(det["audience"])))

    steps = section("", esc(d(lang, "How the project runs", "المشروع بيمشي إزاي")), "",
                    '<div class="steps">{}</div>'.format("".join(
                        step(esc(t_), esc(x_)) for t_, x_ in det["steps"])), alt=True)

    cost = section("", esc(d(lang, "What it costs", "بكام")), "",
                   '<div class="split"><div><p style="color:var(--muted);font-size:1.05rem">{}</p>'
                   '<div class="note" style="margin-block-start:1.5rem">{}</div></div>'
                   '<div class="panel"><h3>{}</h3>{}</div></div>'.format(
                       esc(det["cost"]),
                       esc(d(lang, "Prices are in Egyptian pounds. The figure above is a starting point, and the written quote is what applies.",
                             "الأسعار بالجنيه المصري. الرقم اللي فوق نقطة بداية، واللي بيمشي هو العرض المكتوب.")),
                       esc(d(lang, "Other services", "خدمات تانية")),
                       '<ul class="checks">' + "".join(
                           '<li>{}<span><a href="{}">{}</a></li>'.format(ICONS["tick"], u(o["slug"], lang), esc(o[lang][0]))
                           for o in SERVICES if o["slug"] != slug) + '</ul>'))

    body = hero.replace('</div>\n</section>', price_badge + '</div>\n</section>') + includes + steps + cost + cta_band(lang)
    return page(lang, slug, svc[lang][0],
                "{}. {}".format(svc[lang][1], svc[lang][2]),
                body)


def build(pages_out):
    for lang in ("en", "ar"):
        pages_out.append(home(lang))
        pages_out.append(services_overview(lang))
        for s in SERVICES:
            pages_out.append(service_page(lang, s["slug"]))
