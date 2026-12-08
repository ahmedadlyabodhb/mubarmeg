# Landing pages for the phrases a buyer actually types, not for the word "programmer".
from common import (ICONS, T, SITE, BASE, EMAIL, d, u, page, page_hero, section, checks, step,
                    cta_band, esc)

LANDING = [
    {
        "slug": "website-for-shops",
        "service": "services/websites",
        "en": {
            "title": "A website for your shop",
            "lede": "One page that answers the three questions a customer asks before they message you: what you sell, what it costs, and how to order.",
            "intro": "A shop does not need a big website. It needs a page that loads fast on a phone, shows the products with real photos and real prices, and puts a WhatsApp button in front of the customer at the moment they decide.",
            "includes": [
                "Your products with photos, sizes or variants, and prices you edit yourself",
                "A WhatsApp button on every product, filled in with the product name so the message arrives ready",
                "Opening hours, the shop address, and a map link that opens in the customer's own maps app",
                "Arabic and English on the same site, with the Arabic side built as a real right-to-left page",
                "A page that still opens on a weak mobile connection in a busy street",
            ],
            "audience": "Shops selling clothes, shoes, tools, cosmetics, spare parts, or anything a customer wants to see before coming in.",
            "steps": [
                ("Send the products", "A list, a photo folder, or a link to the sheet you already keep. We work from what you have."),
                ("Written scope and a fixed quote", "What is included, what is not, and the delivery date, in writing before anything starts."),
                ("Build, review, handover", "You see it on your own phone while it is being built, and the domain and hosting end up in your name."),
            ],
            "limits": [
                "We do not run ads or manage your Facebook page.",
                "We do not promise a position in search results.",
                "We do not arrange delivery companies or payment gateways; if you already use one, we connect to it.",
                "Product photos come from you. We lay them out and cut them to size, we do not shoot them.",
            ],
        },
        "ar": {
            "title": "موقع لمحلك",
            "lede": "صفحة واحدة بترد على التلات أسئلة اللي العميل بيسألها قبل ما يبعتلك: بتبيع إيه، بكام، وبيطلب إزاي.",
            "intro": "المحل مش محتاج موقع كبير. محتاج صفحة بتفتح بسرعة على الموبايل، بتحط المنتجات بصورها وأسعارها الحقيقية، وبتحط زرار واتساب قدام العميل في اللحظة اللي قرر فيها.",
            "includes": [
                "منتجاتك بصورها ومقاساتها وأسعارها، وتقدر تعدّلها بنفسك",
                "زرار واتساب على كل منتج، ومكتوب فيه اسم المنتج عشان الرسالة توصلك جاهزة",
                "مواعيد الشغل وعنوان المحل ولينك خريطة بيفتح في تطبيق الخرايط اللي على تليفونه",
                "عربي وإنجليزي على نفس الموقع، والعربي صفحة RTL حقيقية مش نص معكوس",
                "صفحة بتفتح على نت ضعيف في شارع زحمة",
            ],
            "audience": "محلات الهدوم والأحذية والأدوات والمستحضرات وقطع الغيار، وأي حاجة العميل بيحب يشوفها قبل ما يجي.",
            "steps": [
                ("ابعت المنتجات", "قايمة، أو فولدر صور، أو لينك الشيت اللي بتشتغل عليه أصلاً. بنشتغل على اللي عندك."),
                ("نطاق مكتوب وسعر نهائي", "إيه اللي داخل وإيه اللي مش داخل وميعاد التسليم، كله مكتوب قبل ما نبدأ."),
                ("بنبني، بتراجع، بنسلّم", "بتشوفه على تليفونك وإحنا بنشتغل، والدومين والاستضافة بيبقوا باسمك."),
            ],
            "limits": [
                "مش بنعمل إعلانات ولا بندير صفحتك على فيسبوك.",
                "مش بنوعدك بمركز في نتايج جوجل.",
                "مش بنتعامل مع شركات التوصيل أو بوابات الدفع؛ لو عندك واحدة بنوصلها.",
                "صور المنتجات بتيجي منك. إحنا بنظبطها ونقصّها، مش بنصوّرها.",
            ],
        },
    },
    {
        "slug": "website-for-clinics",
        "service": "services/websites",
        "en": {
            "title": "A website for your clinic",
            "lede": "Your hours, your services, your location, and a booking route that works at 11pm when the reception phone is off.",
            "intro": "Most clinic websites are a page the patient cannot use: no hours, no address, and a phone number that rings out. This one is built around the three things a patient looks for, and it keeps the medical record where it belongs, outside the website.",
            "includes": [
                "Services and consultation hours you set, in both languages",
                "A booking form that reaches the clinic as a message, plus a WhatsApp route for the patient who prefers it",
                "Location, directions, and a map link, so nobody calls to ask how to get there",
                "A short page per service, so a patient searching for it finds a real answer instead of a photo of the building",
                "Access to the admin side limited to the people you name",
            ],
            "audience": "Single-doctor clinics and small practices: dental, dermatology, paediatrics, physiotherapy, labs, and similar.",
            "steps": [
                ("Tell us the services and hours", "The real ones. If a service is paused, it does not go on the page."),
                ("Written scope and a fixed quote", "Including what stays off the website, which for a clinic matters as much as what goes on."),
                ("Build, review, handover", "Reception sees it on a phone before it goes live, and the domain and hosting are in the clinic's name."),
            ],
            "limits": [
                "It is not a medical records system. Patient files stay in your system, not on the website.",
                "The booking form sends you a message; it does not store patient data on the site.",
                "We do not claim any medical-data compliance certification, and we will not pretend a form makes you compliant.",
                "No online payment for consultations unless a payment provider in Egypt supports it for your account.",
            ],
        },
        "ar": {
            "title": "موقع لعيادتك",
            "lede": "مواعيدك وخدماتك ومكانك، وطريقة حجز شغالة الساعة ١١ بالليل لما تليفون الاستقبال يكون مقفول.",
            "intro": "أغلب مواقع العيادات صفحة المريض مش عارف يستخدمها: مفيش مواعيد، مفيش عنوان، ورقم بيرن من غير رد. الموقع ده مبني على التلات حاجات اللي المريض بيدور عليها، وبيسيب الملف الطبي في مكانه برة الموقع.",
            "includes": [
                "الخدمات ومواعيد الكشف زي ما تحددها، بالعربي والإنجليزي",
                "فورم حجز بيوصل العيادة كرسالة، وزرار واتساب للمريض اللي بيفضله",
                "المكان والوصف ولينك خريطة، عشان محدش يتصل يسأل يوصلك إزاي",
                "صفحة قصيرة لكل خدمة، عشان المريض اللي بيدور عليها يلاقي إجابة حقيقية مش صورة العمارة",
                "الوصول للوحة التحكم محدود للناس اللي بتسميها",
            ],
            "audience": "عيادات الدكتور الواحد والعيادات الصغيرة: أسنان، جلدية، أطفال، علاج طبيعي، معامل، وشبهها.",
            "steps": [
                ("قولنا الخدمات والمواعيد", "الحقيقية. لو خدمة موقفة مش بتتحط على الصفحة."),
                ("نطاق مكتوب وسعر نهائي", "بما فيه اللي مش هيتحط على الموقع، وده في العيادة بيفرق زي اللي بيتحط."),
                ("بنبني، بتراجع، بنسلّم", "الاستقبال بيشوفه على تليفون قبل ما ينزل، والدومين والاستضافة باسم العيادة."),
            ],
            "limits": [
                "ده مش نظام ملفات مرضى. ملفات المرضى بتفضل في نظامك، مش على الموقع.",
                "فورم الحجز بيبعتلك رسالة؛ مش بيخزّن بيانات مرضى على الموقع.",
                "مش بنقول إن عندنا شهادة توافق لبيانات طبية، ومش هنقول إن فورم بيخليك متوافق.",
                "مفيش دفع أونلاين للكشف إلا لو مزوّد دفع في مصر بيدعم ده لحسابك.",
            ],
        },
    },
    {
        "slug": "website-for-restaurants",
        "service": "services/websites",
        "en": {
            "title": "A website for your café or restaurant",
            "lede": "A menu that opens in a second, prices you can change yourself, and an order button that goes straight to your WhatsApp instead of a commission.",
            "intro": "A customer standing outside, or sitting at a table, wants the menu now. This is a menu page that loads instantly on a phone, plus the hours and the location, and it takes orders without a delivery platform taking a cut.",
            "includes": [
                "Your menu with sections, photos and prices, editable by you without a developer",
                "A QR code for the tables that opens the same menu",
                "Order and reservation messages going to your WhatsApp, with the items filled in",
                "Hours, location, and links to whatever delivery apps you already use, if you want them listed",
                "Both languages, Arabic as a real right-to-left page",
            ],
            "audience": "Cafés, restaurants, bakeries, and small kitchens that take orders by phone or WhatsApp today.",
            "steps": [
                ("Send the menu", "A photo of the printed menu is enough to start. We turn it into a page you can edit."),
                ("Written scope and a fixed quote", "Menu, photos, languages, and the order route, all named before we start."),
                ("Build, review, handover", "You edit a price and watch it change before it goes live. Domain and hosting in your name."),
            ],
            "limits": [
                "No POS hardware and no cashier system.",
                "We do not integrate with a delivery platform unless that platform publishes an API you are allowed to use.",
                "Food photos come from you, or we use what you already have; we do not shoot on site.",
                "No table booking with deposits or a floor plan, unless that is scoped separately.",
            ],
        },
        "ar": {
            "title": "موقع للكافيه أو المطعم",
            "lede": "منيو بيفتح في ثانية، أسعار بتغيّرها بنفسك، وزرار طلب بيروح على واتسابك على طول من غير عمولة.",
            "intro": "العميل واقف برة أو قاعد على الترابيزة وعايز المنيو دلوقتي. دي صفحة منيو بتفتح فورًا على الموبايل، ومعاها المواعيد والمكان، وبتاخد الطلبات من غير ما منصة توصيل تاخد نسبة.",
            "includes": [
                "المنيو بأقسامه وصوره وأسعاره، وتقدر تعدّله بنفسك من غير مبرمج",
                "QR للترابيزات بيفتح نفس المنيو",
                "رسايل الطلب والحجز بتروح على واتسابك، والأصناف مكتوبة فيها",
                "المواعيد والمكان ولينكات تطبيقات التوصيل اللي بتشتغل معاها، لو عايزها",
                "اللغتين، والعربي صفحة RTL حقيقية",
            ],
            "audience": "كافيهات ومطاعم وحلواني ومطابخ صغيرة بتاخد طلبات بالتليفون أو واتساب دلوقتي.",
            "steps": [
                ("ابعت المنيو", "صورة من المنيو المطبوع كفاية نبدأ بيها. بنحوّلها لصفحة تقدر تعدّلها."),
                ("نطاق مكتوب وسعر نهائي", "المنيو والصور واللغات وطريقة الطلب، كلها متسمّاة قبل ما نبدأ."),
                ("بنبني، بتراجع، بنسلّم", "بتغيّر سعر وتشوفه بيتغيّر قبل ما ينزل. والدومين والاستضافة باسمك."),
            ],
            "limits": [
                "مفيش أجهزة كاشير ولا نظام نقطة بيع.",
                "مش بنوصل بمنصة توصيل إلا لو المنصة دي عندها API مسموح لك تستخدمه.",
                "صور الأكل بتيجي منك، أو بنستخدم اللي عندك؛ مش بنصوّر في المكان.",
                "مفيش حجز ترابيزات بعربون أو مخطط صالة، إلا لو ده اتحدد في نطاق لوحده.",
            ],
        },
    },
    {
        "slug": "whatsapp-auto-reply",
        "service": "services/automation",
        "en": {
            "title": "A WhatsApp auto-reply that answers on time",
            "lede": "The customer who messages at midnight gets your hours, your menu or your services immediately, and you get the message in the morning with the details already in it.",
            "intro": "Most small businesses lose the first message because nobody saw it. An automatic reply does not sell for you; it keeps the customer from walking to the next shop while you are closed, asleep, or with another customer.",
            "includes": [
                "An instant reply outside working hours with your hours, your location, and a link to the menu or the services",
                "A few questions that collect the name, the item, and the area, so the conversation starts with the facts",
                "Routing to the right person when more than one person answers the number",
                "A daily summary of the conversations that were left open",
                "Every message template written and approved by you before it goes live",
            ],
            "audience": "Shops, clinics, restaurants and offices that get their first contact on WhatsApp and answer it late.",
            "steps": [
                ("We map the questions", "The five things people ask most, and the answer each one should get."),
                ("Written scope and a fixed quote", "The flows, the wording, and what the system will not answer on your behalf."),
                ("Connect, test, hand over", "Tested from a real phone, then handed over with the templates documented."),
            ],
            "limits": [
                "It needs WhatsApp's business API through an official provider, which the business has to hold in its own name.",
                "That provider charges its own monthly fee, paid to them and not to us, and it is not something we control.",
                "Message templates are reviewed by WhatsApp and can be rejected; the wording may need a second version.",
                "We do not send bulk marketing messages, and we will not help set up anything that risks the number being banned.",
                "The number stays yours. We do not take over how you use WhatsApp personally.",
            ],
        },
        "ar": {
            "title": "واتساب أوتوماتيك بيرد في وقته",
            "lede": "العميل اللي بيبعت الساعة ١٢ بالليل بياخد مواعيدك أو منيوك أو خدماتك على طول، وإنت بتوصل الرسالة الصبح وفيها التفاصيل جاهزة.",
            "intro": "أغلب الأعمال الصغيرة بتخسر أول رسالة لأن محدش شافها. الرد الأوتوماتيك مش بيبيع مكانك؛ بيمنع العميل إنه يمشي للمحل اللي بعده وإنت مقفول أو نايم أو مع عميل تاني.",
            "includes": [
                "رد فوري برة مواعيد الشغل فيه مواعيدك ومكانك ولينك المنيو أو الخدمات",
                "شوية أسئلة بتجمع الاسم والصنف والمنطقة، عشان الكلام يبدأ بحقائق",
                "توزيع على الشخص الصح لو أكتر من واحد بيرد على الرقم",
                "ملخص يومي للمحادثات اللي اتسابت مفتوحة",
                "كل قالب رسالة مكتوب وموافق عليه منك قبل ما ينزل",
            ],
            "audience": "محلات وعيادات ومطاعم ومكاتب أول تواصل معاها بيبقى على واتساب وبتتأخر في الرد.",
            "steps": [
                ("بنحصر الأسئلة", "أكتر خمس حاجات الناس بتسألها، والرد اللي كل واحدة لازم تاخده."),
                ("نطاق مكتوب وسعر نهائي", "المسارات والصياغة، وإيه اللي النظام مش هيرد عليه بدالك."),
                ("بنوصل، بنختبر، بنسلّم", "بيتختبر من تليفون حقيقي، وبيتسلّم والقوالب موثّقة."),
            ],
            "limits": [
                "محتاج WhatsApp Business API عن طريق مزوّد رسمي، ولازم يبقى باسم البيزنس نفسه.",
                "المزوّد ده بياخد اشتراك شهري ليه، بيتدفع له هو مش لينا، وده مش تحت سيطرتنا.",
                "قوالب الرسايل بتراجعها واتساب وممكن تترفض، والصياغة ممكن تحتاج نسخة تانية.",
                "مش بنبعت رسايل تسويق جماعية، ومش بنساعد في حاجة بتعرّض الرقم للحظر.",
                "الرقم بيفضل بتاعك. مش بنتحكم في طريقة استخدامك لواتساب الشخصي.",
            ],
        },
    },
    {
        "slug": "inventory-and-invoices",
        "service": "services/systems",
        "en": {
            "title": "Inventory and invoices in one place",
            "lede": "Stock in, stock out, what is running low, and the invoice for the customer, in one screen that opens on the phone in the shop.",
            "intro": "The spreadsheet works until two people edit it, or until the day you cannot tell whether the item on the shelf is the one the customer ordered. A small system does one job: it keeps the numbers in one place and tells you when something is off.",
            "includes": [
                "Items, quantities, purchase and sale movement, with a low-stock warning you set",
                "Invoices with your logo, saved and searchable by customer and by date",
                "A customer list with what each one bought and what they still owe, if you sell on account",
                "A daily view: what came in, what went out, what needs reordering",
                "Access for the people you name, and a record of who changed what",
            ],
            "audience": "Shops and offices running on a spreadsheet or a notebook, with one to a handful of people touching the same numbers.",
            "steps": [
                ("We look at what you use now", "Your sheet or your notebook, and the three questions you ask it every day."),
                ("Written scope and a fixed quote", "The screens, the fields, and the reports, agreed before the build starts."),
                ("Build, train, hand over", "Your own data loaded, a short training session, and the system in your name."),
            ],
            "limits": [
                "It is not an ERP and it does not try to be one.",
                "It is not a certified accounting program and it does not file your taxes.",
                "Barcode scanners and label printers are extra hardware, scoped separately if you want them.",
                "Cleaning up years of a messy spreadsheet is real work, and it is scoped and quoted on its own.",
            ],
        },
        "ar": {
            "title": "مخزون وفواتير في مكان واحد",
            "lede": "بضاعة داخلة، بضاعة خارجة، إيه اللي قرب يخلص، وفاتورة العميل، في شاشة واحدة بتفتح على التليفون في المحل.",
            "intro": "الشيت بيمشي الحال لحد ما اتنين يعدّلوا فيه في نفس الوقت، أو لحد اليوم اللي مش عارف فيه إذا كان اللي على الرف هو اللي العميل طلبه. النظام الصغير بيعمل حاجة واحدة: بيحط الأرقام في مكان واحد وبيقولك لما حاجة مش مظبوطة.",
            "includes": [
                "الأصناف والكميات والحركة داخلة وخارجة، مع تنبيه لما الصنف يقرّب يخلص بالحد اللي تحدده",
                "فواتير بشعارك، محفوظة وبتتفتش بالعميل وبالتاريخ",
                "قايمة عملاء وكل واحد اشترى إيه ولسه عليه إيه، لو بتبيع بالحساب",
                "شاشة يومية: إيه اللي دخل، إيه اللي خرج، وإيه اللي محتاج يتطلب تاني",
                "وصول للناس اللي بتسميها، وسجل لمين عدّل إيه",
            ],
            "audience": "محلات ومكاتب شغالة على شيت أو دفتر، وفيهم واحد أو كام واحد بيلمسوا نفس الأرقام.",
            "steps": [
                ("بنشوف بتستخدم إيه دلوقتي", "شيتك أو دفترك، والتلات أسئلة اللي بتسألها له كل يوم."),
                ("نطاق مكتوب وسعر نهائي", "الشاشات والحقول والتقارير، متفق عليها قبل ما البناء يبدأ."),
                ("بنبني، بندرّب، بنسلّم", "بياناتك بتتحمّل، وجلسة تدريب قصيرة، والنظام باسمك."),
            ],
            "limits": [
                "ده مش ERP ومش بيحاول يبقى واحد.",
                "ده مش برنامج محاسبة معتمد ومش بيقدّم إقرارك الضريبي.",
                "قارئ الباركود وطابعة الملصقات أجهزة زيادة، وبتتحدد في نطاق لوحدها لو عايزها.",
                "تنضيف سنين من شيت ملخبط شغل حقيقي، وبيتحدد ويتسعّر لوحده.",
            ],
        },
    },
    {
        "slug": "monthly-website-support",
        "service": "services/support",
        "en": {
            "title": "Someone to keep the site running",
            "lede": "Updates, fixes, backups and small changes, on a monthly arrangement, so the site does not quietly break while you are busy with the business.",
            "intro": "A site is not finished on the day it goes live. Prices change, a form stops sending, a certificate expires, a phone update breaks the menu. This is the arrangement that keeps someone responsible for that.",
            "includes": [
                "Updates to the site, its libraries and its certificate, and a check that every page still works after each one",
                "Bug fixes, with the cause written down in plain language",
                "A monthly allowance of small changes: a price, a photo, a new section, a new page",
                "A backup you can restore from, and a short monthly note on what changed",
                "A named route to reach us, answered within 24 hours on working days",
            ],
            "audience": "Businesses with a site already live, whether we built it or somebody else did.",
            "steps": [
                ("We audit what is there", "Pages, links, speed on a phone, and what would break first."),
                ("Written scope and a monthly figure", "What is covered, what is not, and what counts as a small change."),
                ("Start the month", "The first audit list becomes the first month's work."),
            ],
            "limits": [
                "It is not unlimited work. The allowance is written down, and new features are quoted separately.",
                "We do not manage ads, social accounts or your email.",
                "If the site was built elsewhere and its code cannot be worked on safely, we will say so before taking the arrangement.",
                "Response within 24 hours on working days, not a live phone line at any hour.",
            ],
        },
        "ar": {
            "title": "حد يخلي الموقع شغال",
            "lede": "تحديثات وإصلاحات ونسخ احتياطية وتغييرات صغيرة، باتفاق شهري، عشان الموقع مايبوظش في الهدوء وإنت مشغول في الشغل.",
            "intro": "الموقع مش بيخلص يوم ما ينزل. الأسعار بتتغير، فورم بيبطّل يبعت، شهادة بتنتهي، تحديث تليفون بيكسّر القايمة. ده الاتفاق اللي بيخلي فيه حد مسؤول عن ده.",
            "includes": [
                "تحديث الموقع ومكتباته والشهادة، ومراجعة إن كل صفحة لسه شغالة بعد كل تحديث",
                "إصلاح الأخطاء، والسبب مكتوب بكلام مفهوم",
                "رصيد شهري من التغييرات الصغيرة: سعر، صورة، قسم جديد، صفحة جديدة",
                "نسخة احتياطية تقدر ترجع منها، وملاحظة شهرية قصيرة باللي اتغيّر",
                "طريق واضح توصل بيه لينا، وبنرد خلال ٢٤ ساعة في أيام الشغل",
            ],
            "audience": "أعمال عندها موقع شغال بالفعل، سواء إحنا اللي عملناه أو حد تاني.",
            "steps": [
                ("بنراجع اللي موجود", "الصفحات واللينكات والسرعة على الموبايل، وإيه أول حاجة هتبوظ."),
                ("نطاق مكتوب ورقم شهري", "إيه اللي داخل وإيه اللي مش داخل، وإيه اللي بيتحسب تغيير صغير."),
                ("نبدأ الشهر", "قايمة المراجعة الأولى بتبقى شغل الشهر الأول."),
            ],
            "limits": [
                "ده مش شغل مفتوح. الرصيد مكتوب، والميزات الجديدة بتتسعّر لوحدها.",
                "مش بندير إعلانات ولا حسابات سوشيال ولا إيميلك.",
                "لو الموقع اتعمل مكان تاني وكوده مش آمن إننا نشتغل عليه، هنقولك قبل ما ناخد الاتفاق.",
                "الرد خلال ٢٤ ساعة في أيام الشغل، مش خط تليفون شغال في أي وقت.",
            ],
        },
    },
]


def _service_slug(item):
    return item["service"]


def landing_links(lang, service_slug=None, exclude=None):
    """Links to landing pages, optionally only those that belong to one service."""
    items = [p for p in LANDING
             if (service_slug is None or p["service"] == service_slug) and p["slug"] != exclude]
    return "".join('<li>{}<span><a href="{}">{}</a></span></li>'.format(
        ICONS["tick"], u(p["slug"], lang), esc(p[lang]["title"])) for p in items)


def landing_page(lang, item):
    slug = item["slug"]
    c = item[lang]
    root = SITE + BASE + "/"
    hero = page_hero(lang, [(u("services", lang), esc(d(lang, "Services", "الخدمات")))],
                     esc(c["title"]), esc(c["lede"]))

    intro = section("", esc(d(lang, "What this is", "ده إيه")), "",
                    '<div class="split"><div><p style="color:var(--muted);font-size:1.05rem">{}</p>'
                    '<div class="note" style="margin-block-start:1.5rem">{}</div></div>'
                    '<div class="panel"><h3>{}</h3><p style="color:var(--muted)">{}</p></div></div>'.format(
                        esc(c["intro"]),
                        esc(d(lang, "Every quote is written down, and the written quote is what applies.",
                              "كل عرض بنبعته مكتوب، واللي بيمشي هو المكتوب.")),
                        esc(d(lang, "Who it is for", "لمين")), esc(c["audience"])))

    included = section("", esc(d(lang, "What you get", "بتاخد إيه")), "",
                       checks([esc(x) for x in c["includes"]]))

    steps = section("", esc(d(lang, "How it runs", "بيمشي إزاي")), "",
                    '<div class="steps">{}</div>'.format("".join(
                        step(esc(a), esc(b)) for a, b in c["steps"])), alt=True)

    limit_list = '<ul class="checks">' + "".join(
        '<li>{}<span>{}</span></li>'.format(ICONS["tick"], esc(x)) for x in c["limits"]) + '</ul>'
    limits = section("", esc(d(lang, "What it does not do", "إيه اللي مش بيعمله")), "",
                     '<div class="split"><div>{}{}</div><div class="panel"><h3>{}</h3>'
                     '<ul class="checks">{}</ul></div></div>'.format(
                         limit_list,
                         '<p style="color:var(--muted-2);font-size:.95rem;margin-block-start:1.2rem">'
                         + esc(d(lang, "Saying this up front is the point. If one of these matters to you, "
                                       "tell us and we will say whether it is possible.",
                                 "إننا نقول ده من الأول هو المقصود. لو واحدة من دول مهمة ليك، قولنا وهنقولك تنفع ولا لأ."))
                         + '</p>',
                         esc(d(lang, "Related", "حاجات قريبة")),
                         '<li>{}<span><a href="{}">{}</a></span></li>'.format(
                             ICONS["tick"], u(item["service"], lang),
                             esc(d(lang, "The full service page", "صفحة الخدمة كاملة")))
                         + landing_links(lang, exclude=slug)))

    body = hero + intro + included + steps + limits + cta_band(lang)

    service = {"@type": "Service", "@id": SITE + u(slug, lang) + "#service",
               "name": c["title"], "description": c["lede"], "inLanguage": lang,
               "serviceType": c["title"],
               "provider": {"@id": root + "#organization"},
               "areaServed": {"@type": "Country", "name": d(lang, "Egypt", "مصر")},
               "url": SITE + u(slug, lang)}
    return page(lang, slug, c["title"], c["lede"], body, extra_ld=service)


def build(pages_out):
    for lang in ("en", "ar"):
        for item in LANDING:
            pages_out.append(landing_page(lang, item))
