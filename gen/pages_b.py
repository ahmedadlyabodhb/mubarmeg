# Work, About, Technologies, Process, FAQ, Contact, legal pages and 404.
from common import (SERVICES, ICONS, T, EMAIL, V, d, u, page, page_hero, section, card, checks,
                    step, cta_band, esc, marquee)


def work(lang):
    hero = page_hero(lang, [], esc(d(lang, "Work", "شغلنا")),
                     esc(d(lang,
                            "What we can build, and the standard we build to. No client wall, no invented case studies.",
                            "اللي نقدر نبنيه، والمستوى اللي بنبني بيه. من غير جدار عملاء ولا قصص نجاح متألفة.")))

    honest = """<div class="panel" style="border-color:rgba(0,168,255,.35);background:rgba(0,168,255,.06)">
  <h3>{h}</h3>
  <p style="color:var(--muted)">{p}</p>
</div>""".format(
        h=esc(d(lang, "A note before you scroll", "ملاحظة قبل ما تكمّل")),
        p=esc(d(lang,
                 "Mubarmeg is a new studio. We do not have a wall of client logos yet, and we are not going to fill this page with borrowed screenshots or invented project counts. What follows is exactly what we can build, how a project runs, and the engineering standards we hold ourselves to. If you want to judge us, judge the process and ask us anything on a call.",
                 "مبرمج استوديو جديد. لسه مفيش عندنا جدار لوجوهات عملاء، ومش هنملا الصفحة دي بصور مسروقة أو أرقام مشاريع متألفة. اللي جاي هو بالظبط اللي نقدر نبنيه، والمشروع بيمشي إزاي، والمستوى الهندسي اللي بنلتزم بيه. لو عايز تحكم علينا، احكم على الطريقة واسألنا أي حاجة في مكالمة.")))

    caps = [
        ("globe", d(lang, "Business websites", "مواقع أعمال"),
         d(lang, "Marketing sites, service pages, booking pages, and multi-language setups with a proper content structure.",
              "مواقع تعريفية وصفحات خدمات وحجز، وإعدادات متعددة اللغات ببنية محتوى مظبوطة.")),
        ("layers", d(lang, "Online stores", "متاجر إلكترونية"),
         d(lang, "Product catalogues, variants, cart, delivery rules and checkout, connected to the payment method you actually have.",
              "كتالوج منتجات ومتغيرات وسلة وقواعد توصيل ودفع، مربوط بطريقة الدفع اللي عندك فعلًا.")),
        ("chart", d(lang, "Dashboards and reporting", "لوحات تحكم وتقارير"),
         d(lang, "Numbers a manager can read in ten seconds: sales, stock, unpaid invoices, and what changed since last week.",
              "أرقام المدير يقراها في عشر ثواني: مبيعات، مخزون، فواتير غير مدفوعة، وإيه اللي اتغير من الأسبوع اللي فات.")),
        ("code", d(lang, "Internal tools", "أدوات داخلية"),
         d(lang, "The screen your staff actually needs: a form, a queue, a checklist, a search box over your own data.",
              "الشاشة اللي موظفينك محتاجينها فعلًا: فورم، طابور شغل، تشيك ليست، بحث في بياناتك.")),
        ("bolt", d(lang, "Integrations", "ربط الأنظمة"),
         d(lang, "WhatsApp, Sheets, Excel, inventory, accounting. Two systems that were never meant to talk, talking.",
              "واتساب، شيتس، إكسل، مخزون، حسابات. نظامين عمرهم ما كانوا بيتكلموا، بقوا بيتكلموا.")),
        ("shield", d(lang, "Data migration", "نقل البيانات"),
         d(lang, "Years of Excel files moved into one clean database, with the duplicates and the dead rows cleaned out first.",
              "سنين من ملفات الإكسل تتنقل لقاعدة بيانات واحدة نظيفة، بعد تنقية التكرار والصفوف الميتة.")),
    ]
    caps_html = '<div class="grid g3">' + "".join(
        card(i, esc(t_), esc(x_)) for i, t_, x_ in caps) + '</div>'

    walk = [
        (d(lang, "Week 0 · Brief", "أسبوع ٠ · البريف"),
         d(lang, "You describe the business in a message. We write back with questions, a scope and a fixed price within 24 hours.",
              "إنت تشرح شغلك في رسالة. إحنا نرد بأسئلة ونطاق عمل وسعر ثابت خلال ٢٤ ساعة.")),
        (d(lang, "Week 1 · Structure", "أسبوع ١ · الهيكل"),
         d(lang, "Pages, screens, data fields and the flow between them, agreed before any visual design. Cheapest place to change your mind.",
              "الصفحات والشاشات وحقول البيانات والمسار بينهم، بنتفق عليهم قبل أي تصميم. أرخص مكان تغيّر فيه رأيك.")),
        (d(lang, "Week 1-2 · Build", "أسبوع ١-٢ · البناء"),
         d(lang, "Working software on a staging link from the first week, updated as it grows. You watch it happen instead of waiting for a reveal.",
              "برنامج شغال على لينك تجربة من أول أسبوع، بيتحدّث وهو بيكبر. إنت بتشوفه بيتبني مش مستني مفاجأة.")),
        (d(lang, "Week 2 · Test and handover", "أسبوع ٢ · الاختبار والتسليم"),
         d(lang, "Real devices, real data, then documentation, a recorded walkthrough and the accounts moved into your name.",
              "أجهزة حقيقية وبيانات حقيقية، وبعدها توثيق وجلسة شرح مسجّلة والحسابات تتنقل باسمك.")),
    ]
    walk_html = "".join(
        '<div class="step"><h3 style="font-size:.95rem;color:var(--cyan);letter-spacing:.04em">{k}</h3>'
        '<p style="margin-block-start:.6rem">{v}</p></div>'.format(k=esc(k), v=esc(v)) for k, v in walk)

    standards = [
        (d(lang, "Version control", "إدارة النسخ"), d(lang, "Every line in a repository you own, with history you can read.", "كل سطر في مستودع باسمك، بتاريخ تقدر تقراه.")),
        (d(lang, "Code review", "مراجعة كود"), d(lang, "Nothing reaches production without a second pair of eyes on it.", "مفيش حاجة بتوصل للإنتاج من غير عين تانية تراجعها.")),
        (d(lang, "Staging first", "تجربة قبل النشر"), d(lang, "A private copy that mirrors production, used for every change.", "نسخة خاصة مطابقة للإنتاج، كل تعديل بيتجرّب عليها.")),
        (d(lang, "Backups", "نسخ احتياطي"), d(lang, "Scheduled backups with a restore that has actually been run.", "نسخ بمواعيد واسترجاع اتجرب فعلًا.")),
        (d(lang, "Documentation", "توثيق"), d(lang, "Setup, deploy and data model written down, not held in one person's head.", "التركيب والنشر ونموذج البيانات مكتوبين، مش في دماغ شخص واحد.")),
        (d(lang, "Performance budget", "ميزانية أداء"), d(lang, "A page weight and load target agreed before design, measured after.", "حد لحجم الصفحة وسرعتها بيتفق عليه قبل التصميم ويتقاس بعده.")),
        (d(lang, "Accessibility basics", "أساسيات الوصول"), d(lang, "Readable contrast, keyboard navigation, labelled form fields, real headings.", "تباين مقروء، تنقل بالكيبورد، حقول مسمّاة، عناوين حقيقية.")),
        (d(lang, "Handover", "التسليم"), d(lang, "Repository, hosting, domain and third-party accounts all end up in your name.", "المستودع والاستضافة والدومين وحسابات الخدمات كلها بتنتهي باسمك.")),
    ]
    std_rows = "".join('<tr><th>{}</th><td>{}</td></tr>'.format(esc(a), esc(b)) for a, b in standards)

    body = (hero
            + section("", "", "", honest)
            + section(d(lang, "Capability", "القدرات"),
                      esc(d(lang, "What we can build", "اللي نقدر نبنيه")),
                      esc(d(lang, "Six kinds of work, all of them things we have built and rebuilt enough times to have opinions about.",
                             "ست أنواع شغل، كلها حاجات بنيناها وأعدنا بناءها مرات كفاية إن يبقى عندنا رأي فيها.")),
                      caps_html, alt=True)
            + section(d(lang, "A project, end to end", "مشروع من أوله لآخره"),
                      esc(d(lang, "How the weeks actually go", "الأسابيع بتمشي إزاي فعلًا")),
                      esc(d(lang, "A typical first project, without the marketing version.", "أول مشروع عادةً، من غير نسخة الدعاية.")),
                      '<div class="steps" style="grid-template-columns:repeat(4,minmax(0,1fr))">{}</div>'.format(walk_html))
            + section(d(lang, "Standards", "المعايير"),
                      esc(d(lang, "The rules we do not bend", "القواعد اللي مش بنلفّ حواليها")),
                      esc(d(lang, "These are not promises about outcomes. They are how the work is done, every time.",
                             "دي مش وعود عن نتايج. دي طريقة الشغل، كل مرة.")),
                      '<div class="panel"><table class="spec"><tbody>{}</tbody></table></div>'.format(std_rows), alt=True)
            + cta_band(lang, esc(d(lang, "Want the long version?", "عايز النسخة الطويلة؟")),
                       esc(d(lang, "Ask for a walkthrough and we will take you through a real build, screen by screen.",
                              "اطلب جلسة شرح وإحنا نمشي معاك في بناء حقيقي، شاشة بشاشة."))))
    return page(lang, "work", d(lang, "Our work and engineering standards", "شغلنا ومعايير الهندسة"),
                d(lang, "What Mubarmeg can build: business sites, stores, dashboards, internal tools, integrations and data migration, plus the standards behind them.",
                  "مبرمج بتقدر تبني: مواقع أعمال، متاجر، لوحات تحكم، أدوات داخلية، ربط أنظمة، ونقل بيانات، ومعاها المعايير."),
                body)


def about(lang):
    hero = page_hero(lang, [], esc(d(lang, "About Mubarmeg", "عن مبرمج")),
                     esc(d(lang,
                            "A small software studio, built to work online from the first day. No office, no layers, no account managers.",
                            "استوديو برمجيات صغير، مبني يشتغل أونلاين من أول يوم. من غير مكتب ولا طبقات ولا وسطاء.")))

    intro = """<div class="split">
  <div>
    <h2 style="font-size:clamp(1.5rem,2.8vw,2.2rem);margin-block-end:1.2rem">{h}</h2>
    <p style="color:var(--muted)">{p1}</p>
    <p style="color:var(--muted);margin-block-start:1rem">{p2}</p>
    <p style="color:var(--muted);margin-block-start:1rem">{p3}</p>
  </div>
  <div style="text-align:center">
    <img src="/mubarmeg/assets/logo-full.png" alt="Mubarmeg mark" width="200" height="200" style="margin-inline:auto;max-width:200px">
  </div>
</div>""".format(
        h=esc(d(lang, "Five engineers, one company", "خمس مهندسين، شركة واحدة")),
        p1=esc(d(lang,
                 "Mubarmeg is being formed by five founding partners who write software for a living. We work as one team on every project: the people who scope your work are the people who build it, and the person who answers your email is one of them.",
                 "مبرمج بتتأسس على إيد خمس شركاء مؤسسين بيشتغلوا في البرمجة. بنشتغل كفريق واحد في كل مشروع: اللي بيحددوا نطاق شغلك هما نفسهم اللي بيبنوه، واللي بيرد على إيميلك واحد منهم.")),
        p2=esc(d(lang,
                 "The company is being registered in Egypt and operates fully online. There is no office to visit and no reception to call. That is a deliberate choice: it is how a small team keeps its prices where they are and still answers within a day.",
                 "الشركة بتتأسس في مصر وبتشتغل أونلاين بالكامل. مفيش مكتب تزوره ولا استقبال تتصل بيه. ده اختيار مقصود: هو السبب إن فريق صغير يقدر يخلّي أسعاره زي ما هي ويرد في نفس اليوم.")),
        p3=esc(d(lang,
                 "We are at the beginning. We would rather say that plainly than dress it up.",
                 "إحنا في البداية. بنفضّل نقولها بصراحة بدل ما نجمّلها.")))

    team = [
        (d(lang, "Engineering", "الهندسة"), d(lang, "Architecture, code review, and the parts that have to be right the first time.", "المعمارية، مراجعة الكود، والأجزاء اللي لازم تبقى صح من أول مرة.")),
        (d(lang, "Backend & data", "الباك إند والبيانات"), d(lang, "APIs, databases, permissions, backups and the logic behind the screens.", "واجهات برمجية، قواعد بيانات، صلاحيات، نسخ احتياطي، والمنطق اللي ورا الشاشات.")),
        (d(lang, "Frontend & interface", "الواجهة والفرونت"), d(lang, "Layouts that survive Arabic, small screens, slow connections and real users.", "تصميمات بتصمد مع العربي والشاشات الصغيرة والنت البطيء والمستخدمين الحقيقيين.")),
        (d(lang, "Automation & integrations", "الأتمتة والربط"), d(lang, "WhatsApp, sheets, accounting and anything else that has to talk to something else.", "واتساب وشيتس وحسابات وأي حاجة تانية لازم تتكلم مع حاجة تانية.")),
        (d(lang, "Delivery & client work", "التسليم والتعامل مع العملاء"), d(lang, "Scope, estimates, handover and the walkthrough at the end.", "النطاق والتقديرات والتسليم وجلسة الشرح في الآخر.")),
    ]
    team_html = '<div class="team">' + "".join(
        '<div class="member"><div class="avatar">{n}</div><h3>{t}</h3><p>{x}</p></div>'.format(
            n=str(i + 1).zfill(2), t=esc(t_), x=esc(x_)) for i, (t_, x_) in enumerate(team)) + '</div>'
    team_note = '<div class="note" style="margin-block-start:1.6rem">{}</div>'.format(
        esc(d(lang,
              "We do not publish the partners' names or photos on the site. You will meet them on the call, and you will know exactly who is writing your code.",
              "مش بننشر أسماء أو صور الشركاء على الموقع. هتقابلهم في المكالمة، وهتعرف بالظبط مين بيكتب الكود بتاعك.")))

    setup = [
        (d(lang, "Small by design", "صغيرين بالقصد"), d(lang, "Five people, no subcontracting, no juniors hidden behind a project manager.", "خمسة أشخاص، مفيش تعاقد من الباطن، ومفيش مبتدئين مستخبيين ورا مدير مشروع.")),
        (d(lang, "Written scopes", "نطاق مكتوب"), d(lang, "Every project starts with a written scope. If it changes, it is re-quoted before the work happens.", "كل مشروع يبدأ بنطاق مكتوب. لو اتغير، بيتسعّر من جديد قبل ما الشغل يحصل.")),
        (d(lang, "Remote first", "أونلاين أولًا"), d(lang, "Email, calls and staging links. No travel time billed to you.", "إيميل ومكالمات ولينكات تجربة. مفيش وقت مواصلات بيتحسب عليك.")),
        (d(lang, "You own everything", "كل حاجة باسمك"), d(lang, "Code, domain, hosting and third-party accounts end up in your name, not ours.", "الكود والدومين والاستضافة وحسابات الخدمات بتنتهي باسمك، مش باسمنا.")),
    ]
    setup_html = '<div class="grid g4">' + "".join(
        card("tick" if False else "shield", esc(t_), esc(x_)) for t_, x_ in setup) + '</div>'

    honest = """<div class="panel">
  <h3>{h}</h3>
  <ul class="checks">
    <li>{tick}<span>{a}</span></li>
    <li>{tick}<span>{b}</span></li>
    <li>{tick}<span>{c}</span></li>
    <li>{tick}<span>{e}</span></li>
    <li>{tick}<span>{f}</span></li>
  </ul>
</div>""".format(
        h=esc(d(lang, "What we do not claim", "اللي مش بنقوله عن نفسنا")),
        tick=ICONS["tick"],
        a=esc(d(lang, "No awards, no certifications, no partnerships we have not signed.", "مفيش جوائز ولا شهادات ولا شراكات مش موقّعة.")),
        b=esc(d(lang, "No client logos until a client agrees to be named.", "مفيش لوجوهات عملاء لحد ما عميل يوافق إن اسمه يتذكر.")),
        c=esc(d(lang, "No years-in-business number, because the company is new.", "مفيش رقم سنين خبرة للشركة، لأن الشركة جديدة.")),
        e=esc(d(lang, "No office address, because there is no office.", "مفيش عنوان مكتب، لأن مفيش مكتب.")),
        f=esc(d(lang, "No promises about ranking, sales or growth. We build the software; the market is yours.", "مفيش وعود بالترتيب في جوجل أو المبيعات أو النمو. إحنا بنبني البرنامج، والسوق بتاعك إنت.")))

    body = (hero
            + section("", "", "", intro)
            + section(d(lang, "The founding team", "الفريق المؤسس"),
                      esc(d(lang, "Who does what", "مين بيعمل إيه")),
                      esc(d(lang, "Five partners, five disciplines, one team on every project.",
                             "خمس شركاء، خمس تخصصات، فريق واحد في كل مشروع.")),
                      team_html + team_note, alt=True)
            + section(d(lang, "How we are set up", "إحنا مبنيين إزاي"),
                      esc(d(lang, "The shape of the company", "شكل الشركة")),
                      "", setup_html)
            + section("", "", "", honest, alt=True)
            + cta_band(lang))
    return page(lang, "about", d(lang, "About the studio and the founding team", "عن الاستوديو والفريق المؤسس"),
                d(lang, "Mubarmeg is a small software studio formed by five founding partners in Egypt, working fully online with no office.",
                  "مبرمج استوديو برمجيات صغير أسسه خمس شركاء في مصر، وبيشتغل أونلاين بالكامل من غير مكتب."),
                body)


def technologies(lang):
    hero = page_hero(lang, [], esc(d(lang, "Technologies", "التقنيات")),
                     esc(d(lang,
                            "The stack we build in, and the rules we use to choose it.",
                            "التقنيات اللي بنبني بيها، والقواعد اللي بنختار بيها.")))

    groups = [
        (d(lang, "Frontend", "الواجهة"),
         ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
         d(lang, "Server-rendered pages by default, so a shop on a weak connection still gets a fast first screen.",
              "صفحات بتترندر من السيرفر افتراضيًا، فالمحل على نت ضعيف بياخد أول شاشة بسرعة.")),
        (d(lang, "Backend", "الباك إند"),
         ["Node.js", "Express", "Python", "FastAPI", "REST APIs", "Webhooks", "Cron jobs"],
         d(lang, "Boring, well-documented runtimes that any competent developer can maintain later.",
              "بيئات معروفة وموثّقة، أي مبرمج شاطر يقدر يكمّل عليها بعدين.")),
        (d(lang, "Data", "البيانات"),
         ["PostgreSQL", "MySQL", "SQLite", "Redis", "Excel / CSV import", "Google Sheets"],
         d(lang, "A real database for anything that matters, with exports so your data is never trapped.",
              "قاعدة بيانات حقيقية لأي حاجة مهمة، مع تصدير فبياناتك مش محبوسة.")),
        (d(lang, "Integrations", "الربط"),
         ["WhatsApp Business API", "Google Sheets API", "Google Calendar API", "Payment gateways", "SMS providers", "Accounting exports"],
         d(lang, "We integrate with what you already pay for instead of asking you to switch.",
              "بنربط مع اللي بتدفع فيه بالفعل بدل ما نطلب منك تغيّره.")),
        (d(lang, "Infrastructure", "التشغيل"),
         ["Linux", "Nginx", "Docker", "GitHub Pages", "Cloudflare", "GitHub Actions"],
         d(lang, "Managed hosting where it fits, a plain server where it does not. Backups on a schedule.",
              "استضافة مُدارة لو تناسب، وسيرفر عادي لو ما ناسبتش. نسخ احتياطي بمواعيد.")),
        (d(lang, "Working tools", "أدوات الشغل"),
         ["Git", "GitHub", "Figma", "Linear", "Sentry", "Staging environments"],
         d(lang, "The same tooling a product team uses, because that is what a small team needs to move fast without breaking things.",
              "نفس أدوات فريق منتج، لأن ده اللي فريق صغير محتاجه يتحرك بسرعة من غير ما يكسر حاجة.")),
    ]
    groups_html = '<div class="grid g3">' + "".join(
        '<div class="card"><h3>{t}</h3><p style="margin-block-end:1rem">{x}</p>'
        '<div class="chips">{chips}</div></div>'.format(
            t=esc(t_), x=esc(x_), chips="".join('<span class="chip">{}</span>'.format(c) for c in items))
        for t_, items, x_ in groups) + '</div>'

    rules = [
        (d(lang, "Proven over fashionable", "المجرّب قبل الترند"), d(lang, "If a tool has not been in production for a few years, it is not going into your business.", "لو أداة لسه ما اشتغلتش في الإنتاج سنين، مش هتدخل شغلك.")),
        (d(lang, "One stack, documented", "تقنية واحدة موثّقة"), d(lang, "We do not mix five frameworks on one project, and we write down what we chose and why.", "مش بنخلط خمس فريموركات في مشروع، وبنكتب اخترنا إيه وليه.")),
        (d(lang, "Exit is part of the design", "الخروج جزء من التصميم"), d(lang, "Standard tools, no proprietary builder, no database you cannot export.", "أدوات معيارية، مفيش باني مغلق، ومفيش قاعدة بيانات مش هتقدر تصدّرها.")),
        (d(lang, "Fit the budget", "على قد الميزانية"), d(lang, "A five-page site does not need a microservice architecture, and we will not sell you one.", "موقع خمس صفحات مش محتاج معمارية معقدة، ومش هنبيعهالك.")),
    ]
    rules_html = '<div class="grid g4">' + "".join(
        card("code", esc(t_), esc(x_)) for t_, x_ in rules) + '</div>'

    body = (hero + marquee(lang)
            + section("", esc(d(lang, "What we work with", "بنشتغل بإيه")), "",
                      groups_html)
            + section(d(lang, "How we choose", "بنختار إزاي"),
                      esc(d(lang, "Four rules, applied every time", "أربع قواعد، بتتطبق كل مرة")),
                      esc(d(lang, "The stack is a business decision, not a personal preference.",
                             "التقنية قرار بيزنس، مش مزاج شخصي.")),
                      rules_html, alt=True)
            + cta_band(lang, esc(d(lang, "Not sure what your project needs?", "مش متأكد مشروعك محتاج إيه؟")),
                       esc(d(lang, "Describe it in a message and we will tell you what we would use, and what we would avoid.",
                              "اوصفه في رسالة وإحنا نقولك هنستخدم إيه، وهنتجنب إيه."))))
    return page(lang, "technologies", d(lang, "Technologies and how we choose them", "التقنيات وإزاي بنختارها"),
                d(lang, "The stack Mubarmeg builds in: React, Next.js, Node.js, Python, PostgreSQL, WhatsApp and Sheets integrations, Linux and Netlify.",
                  "التقنيات اللي مبرمج بتبني بيها: React وNext.js وNode.js وبايثون وPostgreSQL وربط واتساب وشيتس ولينكس ونتليفاي."),
                body)


def process_page(lang):
    hero = page_hero(lang, [], esc(d(lang, "Process", "طريقة العمل")),
                     esc(d(lang,
                            "From first message to handover, in six stages. Every stage ends with something you can look at.",
                            "من أول رسالة للتسليم، في ست مراحل. كل مرحلة بتنتهي بحاجة تشوفها.")))

    stages = [
        (d(lang, "Brief", "البريف"),
         d(lang, "You write one message about the business: what you sell, who buys, what is painful today, and what you already use. No forms to fill, no discovery workshop to pay for.",
              "بتكتب رسالة واحدة عن شغلك: بتبيع إيه، مين بيشتري، إيه الوجع دلوقتي، وبتستخدم إيه. مفيش فورمات تملأها ولا ورشة استكشاف تدفع عليها."),
         d(lang, "What you get: a reply with questions, within 24 hours.", "اللي بتاخده: رد فيه أسئلة، خلال ٢٤ ساعة.")),
        (d(lang, "Scope and price", "النطاق والسعر"),
         d(lang, "We write the scope: pages, screens, fields, integrations and what is explicitly not included. One fixed price, one delivery date, in writing.",
              "بنكتب النطاق: الصفحات والشاشات والحقول والربط، واللي مش داخل فيه بشكل صريح. سعر ثابت واحد وميعاد تسليم واحد، مكتوبين."),
         d(lang, "What you get: a document you can compare against other quotes.", "اللي بتاخده: مستند تقدر تقارنه بعروض تانية.")),
        (d(lang, "Structure and design", "الهيكل والتصميم"),
         d(lang, "Wireframes first, then the visual layer in your colours, in both languages. Changing your mind here is cheap; changing it after the build is not.",
              "وايرفريم الأول، وبعده التصميم بألوانك وباللغتين. تغيير رأيك هنا رخيص، بعده لأ."),
         d(lang, "What you get: screens to approve before code is written.", "اللي بتاخده: شاشات توافق عليها قبل ما يتكتب كود.")),
        (d(lang, "Build", "البناء"),
         d(lang, "Working software on a staging link, updated as it grows. Weekly notes on what moved and what is next. You can open it on your own phone at any point.",
              "برنامج شغال على لينك تجربة، بيتحدّث وهو بيكبر. ملاحظات أسبوعية باللي اتحرك واللي جاي. تقدر تفتحه على موبايلك في أي وقت."),
         d(lang, "What you get: a live staging link, not screenshots.", "اللي بتاخده: لينك تجربة حقيقي، مش صور.")),
        (d(lang, "Test and launch", "الاختبار والإطلاق"),
         d(lang, "Real devices, real data, slow connections, both languages. Then we point your domain, set up backups, and watch it for the first days.",
              "أجهزة حقيقية وبيانات حقيقية ونت بطيء وباللغتين. وبعدها نربط دومينك، نظبط النسخ الاحتياطي، ونتابعه أول أيام."),
         d(lang, "What you get: a launched site and a checklist of what was tested.", "اللي بتاخده: موقع منشور وقائمة باللي اتجرّب.")),
        (d(lang, "Handover and after", "التسليم وبعدين"),
         d(lang, "Repository, hosting, domain and third-party accounts in your name. A recorded walkthrough. Then either you take it from here, or a monthly support plan keeps it moving.",
              "المستودع والاستضافة والدومين وحسابات الخدمات باسمك. جلسة شرح مسجّلة. وبعدها إما تكمل لوحدك، أو خطة دعم شهرية تخلّيه ماشي."),
         d(lang, "What you get: full ownership and the option to continue.", "اللي بتاخده: ملكية كاملة وخيار إنك تكمّل معانا.")),
    ]
    stages_html = "".join("""<div class="card" style="margin-block-end:1rem">
  <div style="display:flex;gap:1rem;align-items:baseline;flex-wrap:wrap">
    <span style="font-family:var(--font-head);font-weight:700;color:var(--cyan);font-size:.85rem;letter-spacing:.14em">{n}</span>
    <h3 style="margin:0">{t}</h3>
  </div>
  <p style="margin-block-start:.8rem">{x}</p>
  <p style="margin-block-start:.8rem;color:var(--white);font-size:.9rem"><b>{o}</b></p>
</div>""".format(n=str(i + 1).zfill(2), t=esc(t_), x=esc(x_), o=esc(o_))
        for i, (t_, x_, o_) in enumerate(stages))

    comms = [
        (d(lang, "Email is the record", "الإيميل هو السجل"), d(lang, "Decisions, prices and changes live in writing, so nothing depends on memory.", "القرارات والأسعار والتغييرات مكتوبة، فمفيش حاجة معتمدة على الذاكرة.")),
        (d(lang, "Calls when useful", "مكالمات لما تفيد"), d(lang, "A call when a screen needs explaining. Notes go back by email afterwards.", "مكالمة لما شاشة تحتاج شرح. الملاحظات بترجع بالإيميل بعدها.")),
        (d(lang, "Reply within a day", "رد في نفس اليوم"), d(lang, "Questions answered within 24 hours on working days, by the engineer doing the work.", "الأسئلة بتترد خلال ٢٤ ساعة في أيام العمل، من المهندس اللي بيعمل الشغل.")),
    ]
    comms_html = '<div class="grid g3">' + "".join(
        card("code", esc(t_), esc(x_)) for t_, x_ in comms) + '</div>'

    body = (hero
            + section("", esc(d(lang, "Six stages", "ست مراحل")), "",
                      '<div style="max-width:900px">{}</div>'.format(stages_html))
            + section(d(lang, "Working together", "الشغل مع بعض"),
                      esc(d(lang, "How we communicate", "بنتواصل إزاي")),
                      "", comms_html, alt=True)
            + cta_band(lang))
    return page(lang, "process", d(lang, "How a project runs", "المشروع بيمشي إزاي"),
                d(lang, "Six stages from brief to handover: scope and fixed price in writing, staging links, testing on real devices, and full ownership at the end.",
                  "ست مراحل من البريف للتسليم: نطاق وسعر ثابت مكتوب، لينك تجربة، اختبار على أجهزة حقيقية، وملكية كاملة في الآخر."),
                body)


def faq_page(lang):
    hero = page_hero(lang, [], esc(d(lang, "Frequently asked questions", "أسئلة شائعة")),
                     esc(d(lang, "Prices, timelines, ownership, and the questions we get before every project.",
                            "الأسعار والمدة والملكية، والأسئلة اللي بتتكرر قبل كل مشروع.")))

    items = [
        (d(lang, "Where are you based?", "إنتوا فين؟"),
         d(lang, "Mubarmeg is an Egyptian company, and it works fully online. There is no office and no shop front. Every project is handled remotely, which is also why the prices are what they are.",
          "مبرمج شركة مصرية، وبتشتغل أونلاين بالكامل. مفيش مكتب ولا فرع. كل مشروع بيتعمل عن بُعد، وده كمان سبب إن الأسعار زي ما هي.")),
        (d(lang, "Do you have an office I can visit?", "عندكم مكتب أزوره؟"),
         d(lang, "No. We do not have an office, and we are not going to pretend to have one. Work happens over email, calls and staging links.",
          "لأ. مفيش مكتب، ومش هنقول إن فيه. الشغل بيحصل بالإيميل والمكالمات ولينكات التجربة.")),
        (d(lang, "How can I contact you?", "أتواصل معاكم إزاي؟"),
         d(lang, "By email at ahmed.ai.dev12@gmail.com, or through the form on the contact page. There is no phone line yet, and we do not publish a personal number.",
          "بالإيميل على ahmed.ai.dev12@gmail.com، أو من الفورم في صفحة التواصل. مفيش خط تليفون لحد الآن، ومش بننشر رقم شخصي.")),
        (d(lang, "Can I see projects you have delivered?", "أشوف مشاريع سلّمتوها؟"),
         d(lang, "We are a new studio, so we do not have a public portfolio yet and we will not fabricate one. What we can show is our capability, our process and our standards, and we will walk you through a build on a call.",
          "إحنا استوديو جديد، فمفيش بورتفوليو منشور لحد الآن ومش هنألف واحد. اللي نقدر نوريه هو قدرتنا وطريقتنا ومعاييرنا، وهنمشي معاك في بناء على مكالمة.")),
        (d(lang, "How much does a project cost?", "المشروع بكام؟"),
         d(lang, "There is no price list. Every project is quoted on its own: after a short written brief you get one fixed price, and it only changes if you change the scope.",
          "مفيش قائمة أسعار. كل مشروع بيتسعّر لوحده: بعد بريف مكتوب قصير بتاخد سعر ثابت واحد، ومش بيتغير إلا لو إنت غيّرت النطاق.")),
        (d(lang, "How long does it take?", "بياخد وقت قد إيه؟"),
         d(lang, "Most projects are delivered in 3 to 7 days from the approved scope. Larger systems take longer, and the delivery date is in the quote before you commit.",
          "معظم المشاريع بتتسلّم في ٣ لـ ٧ أيام من اعتماد النطاق. الأنظمة الأكبر بتاخد وقت أطول، وميعاد التسليم بيبقى في العرض قبل ما تلتزم.")),
        (d(lang, "What do you need from me?", "محتاجين مني إيه؟"),
         d(lang, "Your content, access to your domain if you have one, and one person on your side who can answer questions quickly. That is usually the difference between a one-week project and a one-month project.",
          "المحتوى بتاعك، والدومين لو عندك واحد، وشخص من ناحيتك يجاوب على الأسئلة بسرعة. ده غالبًا الفرق بين مشروع أسبوع ومشروع شهر.")),
        (d(lang, "Who owns the code and the accounts?", "مين بيملك الكود والحسابات؟"),
         d(lang, "You do. Repositories, hosting, the domain and third-party accounts are set up in your name, and we hand over the keys at the end of the project.",
          "إنت. المستودعات والاستضافة والدومين وحسابات الخدمات بتتعمل باسمك، وبناخد التسليم في آخر المشروع.")),
        (d(lang, "What if I need changes after launch?", "لو محتاج تعديلات بعد الإطلاق؟"),
         d(lang, "You can take a monthly support plan, which covers fixes and a monthly allowance of development time. Or you take the code and do it yourself; nothing is locked.",
          "تقدر تاخد خطة دعم شهرية بتغطي الإصلاحات ورصيد وقت تطوير شهري. أو تاخد الكود وتعملها بنفسك؛ مفيش حاجة مقفولة.")),
        (d(lang, "Do you work in Arabic and English?", "بتشتغلوا بالعربي والإنجليزي؟"),
         d(lang, "Yes. Both languages are built in from the start, with a proper right-to-left layout for Arabic, not a mirrored afterthought.",
          "أيوه. اللغتين من الأول، مع اتجاه صحيح من اليمين للشمال للعربي، مش حاجة اتظبطت في الآخر.")),
        (d(lang, "Do you promise results?", "بتوعدوا بنتايج؟"),
         d(lang, "No. We do not promise rankings, sales numbers or growth. We build the software properly and hand it to you working; what the market does with it is not something we can promise.",
          "لأ. مش بنوعد بترتيب في جوجل ولا أرقام مبيعات ولا نمو. إحنا بنبني البرنامج صح ونسلّمه شغال؛ اللي السوق بيعمله بيه مش حاجة نقدر نوعد بيها.")),
        (d(lang, "Is there a contract?", "فيه عقد؟"),
         d(lang, "Every project runs on a written scope and a written quote, and we sign a simple agreement covering payment stages, delivery and ownership. Nothing starts before that is agreed.",
          "كل مشروع بيمشي بنطاق مكتوب وعرض مكتوب، وبنوقّع اتفاق بسيط بيغطي مراحل الدفع والتسليم والملكية. مفيش حاجة بتبدأ قبل الاتفاق ده.")),
    ]
    faq_html = "".join('<details class="faq"><summary>{}</summary><p>{}</p></details>'.format(esc(q), esc(a))
                       for q, a in items)

    body = hero + section("", "", "", '<div style="max-width:860px">{}</div>'.format(faq_html)) + cta_band(
        lang, esc(d(lang, "Still have a question?", "لسه عندك سؤال؟")),
        esc(d(lang, "Write it in a message and we will answer it plainly, within 24 hours.",
               "اكتبه في رسالة وإحنا نجاوبه بصراحة، خلال ٢٤ ساعة.")))
    return page(lang, "faq", d(lang, "Frequently asked questions", "أسئلة شائعة"),
                d(lang, "Mubarmeg FAQ: where we are based, how to contact us, prices, timelines, ownership of code and accounts, and post-launch changes.",
                  "أسئلة مبرمج: إحنا فين، التواصل إزاي، الأسعار، المدة، ملكية الكود والحسابات، والتعديلات بعد الإطلاق."),
                body)


def contact(lang):
    hero = page_hero(lang, [], esc(d(lang, "Contact", "تواصل معنا")),
                     esc(d(lang,
                            "Tell us what you need. Fill the form or write to us directly, and we will reply within 24 hours.",
                            "قولنا محتاج إيه. املأ الفورم أو اكتبلنا مباشرة، وإحنا نرد خلال ٢٤ ساعة.")))

    form = """<form class="contact" novalidate data-lang="{lang}" data-email="{email_addr}">
  <div class="form-row">
    <div class="field"><label for="name">{name}</label>
      <input id="name" name="name" type="text" autocomplete="name" required></div>
    <div class="field"><label for="phone">{phone}</label>
      <input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel"></div>
  </div>
  <div class="form-row">
    <div class="field"><label for="contact-email">{email_l}</label>
      <input id="contact-email" name="email" type="email" autocomplete="email" inputmode="email"></div>
    <div class="field"><label for="service">{service}</label>
      <select id="service" name="service">
        {options}
      </select></div>
  </div>
  <div class="field"><label for="message">{message}</label>
    <textarea id="message" name="message" required></textarea></div>
  <div class="hp" aria-hidden="true">
    <label for="company">Company</label>
    <input id="company" name="company" type="text" tabindex="-1" autocomplete="off">
  </div>
  <button class="btn btn-primary" type="submit">{send}</button>
  <p class="form-status" role="status" aria-live="polite"></p>
  <p class="form-note">{note}</p>
</form>""".format(
        name=esc(d(lang, "Name", "الاسم")),
        phone=esc(d(lang, "WhatsApp number (optional)", "رقم واتساب (اختياري)")),
        service=esc(d(lang, "Service needed", "الخدمة المطلوبة")),
        options="".join('<option value="{v}">{l}</option>'.format(v=esc(s[lang][0]), l=esc(s[lang][0]))
                        for s in SERVICES) +
                '<option value="{v}">{l}</option>'.format(
                    v=esc(d(lang, "Something else", "حاجة تانية")), l=esc(d(lang, "Something else", "حاجة تانية"))),
        lang=lang, email_addr=EMAIL,
        email_l=esc(d(lang, "Email (optional)", "الإيميل (اختياري)")),
        message=esc(d(lang, "Message", "الرسالة")),
        send=esc(d(lang, "Send request", "ابعت الطلب")),
        note=esc(d(lang, "Your message is stored so we can reply to it, and for nothing else. If the form is not connected yet, you will see our email address here instead.",
                  "رسالتك بتتخزن عشان نقدر نرد عليها، وخلاص. ولو الفورم لسه مش متوصل، هتشوف إيميلنا هنا بدلها.")))

    side = """<div class="panel">
  <h3>{h}</h3>
  <p style="color:var(--muted)">{p}</p>
  <p style="margin-block-start:1.2rem"><a href="mailto:{email}" style="color:var(--blue);font-size:1.05rem">{email}</a></p>
  <ul class="checks" style="margin-block-start:1.6rem">
    <li>{tick}<span>{a}</span></li>
    <li>{tick}<span>{b}</span></li>
    <li>{tick}<span>{c}</span></li>
    <li>{tick}<span>{e}</span></li>
  </ul>
</div>""".format(
        h=esc(d(lang, "What happens next", "بيحصل إيه بعد كده")),
        p=esc(d(lang, "We read every message ourselves. No chatbot, no ticket number.",
                 "إحنا بنقرا كل رسالة بنفسنا. مفيش شات بوت ولا رقم تذكرة.")),
        email=EMAIL, tick=ICONS["tick"],
        a=esc(d(lang, "A reply within 24 hours on working days", "رد خلال ٢٤ ساعة في أيام العمل")),
        b=esc(d(lang, "A short scope and one fixed price, in writing", "نطاق عمل قصير وسعر ثابت واحد، مكتوبين")),
        c=esc(d(lang, "A delivery date before anything starts", "ميعاد تسليم قبل ما أي حاجة تبدأ")),
        e=esc(d(lang, "No phone calls needed, unless you want one", "مفيش مكالمات إجبارية، إلا لو إنت عايز")))

    scripts = ('<script src="/mubarmeg/assets/supabase-config.js?v={v}"></script>'
               '<script src="/mubarmeg/assets/forms.js?v={v}" defer></script>').format(v=V)
    body = (hero
            + section("", "", "", '<div class="split"><div>{}</div><div>{}</div></div>'.format(form, side))
            + cta_band(lang) + scripts)
    return page(lang, "contact", d(lang, "Contact Mubarmeg", "تواصل مع مبرمج"),
                d(lang, "Contact Mubarmeg by email at ahmed.ai.dev12@gmail.com or through the form. Reply within 24 hours, fully online.",
                  "تواصل مع مبرمج على ahmed.ai.dev12@gmail.com أو من الفورم. رد خلال ٢٤ ساعة، أونلاين بالكامل."),
                body)


def privacy(lang):
    hero = page_hero(lang, [], esc(d(lang, "Privacy", "الخصوصية")),
                     esc(d(lang, "What this site collects, and what it does not.",
                            "الموقع ده بيجمع إيه، ومش بيجمع إيه.")))
    sections = [
        (d(lang, "What we collect", "بنجمع إيه"),
         d(lang, "If you send the contact form, we receive what you type into it: your name, your WhatsApp number if you choose to give it, the service you selected, and your message. That is sent from your own mail app to our inbox. It is not stored on this website.",
          "لو بعتت الفورم، بنستلم اللي كتبته فيه: اسمك، ورقم واتساب لو اخترت تديه، والخدمة اللي اخترتها، ورسالتك. ده بيتبعت من برنامج البريد عندك لإيميلنا. مش بيتخزن على الموقع.")),
        (d(lang, "What we do not collect", "اللي مش بنجمعه"),
         d(lang, "No analytics, no advertising pixels, no tracking cookies, no session recording, no profiles. We do not sell or share your details with anyone.",
          "مفيش تحليلات، مفيش بيكسلات إعلانات، مفيش كوكيز تتبع، مفيش تسجيل جلسات، مفيش بروفايلات. مش بنبيع أو بنشارك بياناتك مع حد.")),
        (d(lang, "Third parties", "أطراف تالتة"),
         d(lang, "The site is hosted on Netlify and the fonts are loaded from Google Fonts, so both see the request your browser makes, including your IP address. We do not run any other third-party script.",
          "الموقع مستضاف على Netlify والخطوط بتتحمّل من Google Fonts، فالاتنين بيشوفوا الطلب اللي المتصفح بيعمله، ومعاه عنوان IP. مفيش أي سكربت تالت. ")),
        (d(lang, "How long we keep email", "بنحفظ الإيميل قد إيه"),
         d(lang, "Enquiries are kept in email while we are in contact, and for a reasonable period afterwards in case you come back to the project. Ask us to delete them and we will.",
          "الاستفسارات بتفضل في الإيميل طول ما إحنا على تواصل، وفترة معقولة بعدها في حالة رجوعك للمشروع. اطلب حذفها وإحنا نحذفها.")),
        (d(lang, "Your choices", "اختياراتك"),
         d(lang, "Write to ahmed.ai.dev12@gmail.com to ask what we hold about you, to correct it, or to have it deleted.",
          "اكتب على ahmed.ai.dev12@gmail.com تسأل عن اللي محفوظ عنك، أو تصححه، أو تحذفه.")),
        (d(lang, "Changes", "التغييرات"),
         d(lang, "If this policy changes, the new version is published on this page with a new date. This version is dated December 2026.",
          "لو السياسة اتغيرت، النسخة الجديدة بتتنشر على الصفحة دي بتاريخ جديد. النسخة دي بتاريخ ديسمبر ٢٠٢٦.")),
    ]
    body_html = "".join('<h2 style="font-size:1.2rem;margin-block:2rem .7rem">{}</h2><p style="color:var(--muted)">{}</p>'.format(esc(h), esc(p))
                        for h, p in sections)
    body = hero + section("", "", "", '<div class="narrow">{}</div>'.format(body_html))
    return page(lang, "privacy", d(lang, "Privacy policy", "سياسة الخصوصية"),
                d(lang, "What the Mubarmeg website collects (nothing beyond the contact form), what it does not, and how to have your data removed.",
                  "الموقع بيجمع إيه (مفيش حاجة غير الفورم)، ومش بيجمع إيه، وإزاي تحذف بياناتك."),
                body)


def terms(lang):
    hero = page_hero(lang, [], esc(d(lang, "Terms", "الشروط")),
                     esc(d(lang, "The rules for using this site, and how a project is agreed.",
                            "قواعد استخدام الموقع، وإزاي المشروع بيتفق عليه.")))
    sections = [
        (d(lang, "This website", "الموقع ده"),
         d(lang, "This site describes what Mubarmeg does. It is information, not an offer, and nothing on it creates a contract on its own.",
          "الموقع بيوصف مبرمج بتعمل إيه. ده تعريف، مش عرض، ومفيش حاجة فيه بتعمل عقد لوحدها.")),
        (d(lang, "Prices", "الأسعار"),
         d(lang, "The price that applies to your project is the one in your written quote, agreed before work starts and before any taxes that may apply.",
          "السعر اللي بيمشي على مشروعك هو اللي في العرض المكتوب، واللي بيتفق عليه قبل بداية الشغل وقبل أي ضرائب قد تنطبق.")),
        (d(lang, "Quotes and scope", "العروض والنطاق"),
         d(lang, "A quote is based on the scope written with it. If the scope changes, the price and the delivery date are re-quoted before the extra work starts.",
          "العرض مبني على النطاق المكتوب معاه. لو النطاق اتغير، السعر وميعاد التسليم بيتعاد تسعيرهم قبل ما الشغل الزيادة يبدأ.")),
        (d(lang, "Delivered work", "الشغل المسلَّم"),
         d(lang, "Ownership of delivered code, content and accounts transfers to the client under the signed agreement for each project, once the agreed payments are made. Until then it remains with Mubarmeg.",
          "ملكية الكود والمحتوى والحسابات بتتنقل للعميل بموجب الاتفاق الموقّع لكل مشروع، بعد سداد المتفق عليه. لحد ساعتها بتفضل لمبرمج.")),
        (d(lang, "What we do not promise", "اللي مش بنوعد بيه"),
         d(lang, "We do not guarantee search rankings, sales, traffic or business results. We deliver working software to the agreed scope.",
          "مش بنضمن ترتيب في محركات البحث ولا مبيعات ولا زيارات ولا نتايج تجارية. بنسلّم برنامج شغال على النطاق المتفق عليه.")),
        (d(lang, "Content you send us", "المحتوى اللي بتبعته"),
         d(lang, "You confirm you have the right to use any text, images or data you send us for your project, and that using it does not infringe someone else's rights.",
          "إنت بتأكد إنك من حقك تستخدم أي نص أو صور أو بيانات بتبعتها للمشروع، وإن استخدامها مش بيتعدى على حقوق حد تاني.")),
        (d(lang, "Liability", "المسؤولية"),
         d(lang, "We are responsible for doing the work properly. We are not liable for indirect losses such as lost profit or lost data beyond our control. Keep your own backups of anything critical.",
          "إحنا مسؤولين إن الشغل يتعمل صح. مش مسؤولين عن خسائر غير مباشرة زي أرباح فايتة أو بيانات ضايعة خارج سيطرتنا. خلي عندك نسخ احتياطي لأي حاجة حرجة.")),
        (d(lang, "Governing law", "القانون الحاكم"),
         d(lang, "Any agreement with Mubarmeg is governed by the laws of the Arab Republic of Egypt.",
          "أي اتفاق مع مبرمج بيخضع لقوانين جمهورية مصر العربية.")),
        (d(lang, "Contact", "التواصل"),
         d(lang, "Questions about these terms: ahmed.ai.dev12@gmail.com. Last updated December 2026.",
          "أسئلة عن الشروط: ahmed.ai.dev12@gmail.com. آخر تحديث ديسمبر ٢٠٢٦.")),
    ]
    body_html = "".join('<h2 style="font-size:1.2rem;margin-block:2rem .7rem">{}</h2><p style="color:var(--muted)">{}</p>'.format(esc(h), esc(p))
                        for h, p in sections)
    body = hero + section("", "", "", '<div class="narrow">{}</div>'.format(body_html))
    return page(lang, "terms", d(lang, "Terms of use", "شروط الاستخدام"),
                d(lang, "How Mubarmeg quotes and delivers work, what the site's prices mean, ownership of delivered work, and the law that applies.",
                  "مبرمج بتسعّر وتسلّم إزاي، ومعنى أسعار الموقع، وملكية الشغل المسلَّم، والقانون الحاكم."),
                body)


def notfound(lang):
    body = """<section class="hero"><div class="wrap hero-inner">
  <span class="eyebrow"><span class="dot"></span>404</span>
  <h1 class="hero-title">{h}</h1>
  <p class="hero-sub">{p}</p>
  <div class="hero-actions">
    <a class="btn btn-primary" href="{home}">{home_l}</a>
    <a class="btn btn-ghost" href="{services}">{services_l}</a>
  </div>
</div></section>""".format(
        h=esc(d(lang, "This page does not exist.", "الصفحة دي مش موجودة.")),
        p=esc(d(lang, "The link may be old, or the address may have a typo. Everything else is still where it was.",
                 "يمكن اللينك قديم، أو العنوان فيه غلطة. الباقي كله زي ما هو.")),
        home=u("", lang), home_l=T[lang]["home"], services=u("services", lang),
        services_l=esc(d(lang, "Services", "الخدمات")))
    return page(lang, "404", d(lang, "Page not found", "الصفحة غير موجودة"),
                d(lang, "This address does not exist on the Mubarmeg site. Use the menu, or the button below, to get back to the services page and the contact page.",
                       "العنوان ده مش موجود على موقع مبرمج. استخدم المنيو، أو الزرار اللي تحت، ترجع للخدمات ولصفحة التواصل."),
                body)


def admin(lang):
    """Private inbox. No message content exists in this page; everything is fetched after sign-in."""
    hero = page_hero(lang, [], esc(d(lang, "Inbox", "الرسايل")),
                     esc(d(lang, "Sign in to read the messages sent from the site.",
                            "سجّل الدخول عشان تقرا الرسايل اللي جت من الموقع.")))
    body = hero + """<section class="band"><div class="wrap">
  <div class="admin" data-admin data-lang="{lang}">
    <form class="admin-signin" novalidate>
      <div class="field"><label for="admin-email">{email_l}</label>
        <input id="admin-email" name="email" type="email" autocomplete="username" required></div>
      <div class="field"><label for="admin-pass">{pass_l}</label>
        <input id="admin-pass" name="password" type="password" autocomplete="current-password" required></div>
      <button class="btn btn-primary" type="submit">{signin}</button>
    </form>
    <div class="admin-inbox" hidden>
      <div class="admin-bar">
        <h2>{inbox}</h2>
        <button class="btn btn-ghost btn-sm" type="button" data-signout>{signout}</button>
      </div>
      <p class="admin-count" data-count></p>
      <div class="admin-list" data-list></div>
    </div>
    <p class="form-status" role="status" aria-live="polite"></p>
  </div>
</div></section>
<script src="/mubarmeg/assets/supabase-config.js?v={v}"></script>
<script src="/mubarmeg/assets/admin.js?v={v}" defer></script>""".format(
        lang=lang, v=V,
        email_l=esc(d(lang, "Email", "الإيميل")),
        pass_l=esc(d(lang, "Password", "الباسورد")),
        signin=esc(d(lang, "Sign in", "تسجيل الدخول")),
        inbox=esc(d(lang, "Messages", "الرسايل")),
        signout=esc(d(lang, "Sign out", "خروج")))
    return page(lang, "admin", d(lang, "Inbox", "الرسايل"),
                d(lang, "Private inbox for the messages sent from the Mubarmeg site. Sign in to read them.",
                  "صندوق خاص للرسايل اللي جت من موقع مبرمج. سجّل الدخول عشان تقراها."),
                body, noindex=True)


def build(pages_out):
    for lang in ("en", "ar"):
        pages_out.append(work(lang))
        pages_out.append(about(lang))
        pages_out.append(technologies(lang))
        pages_out.append(process_page(lang))
        pages_out.append(faq_page(lang))
        pages_out.append(contact(lang))
        pages_out.append(admin(lang))
        pages_out.append(privacy(lang))
        pages_out.append(terms(lang))
