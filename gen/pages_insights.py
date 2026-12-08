# Insights: the index and the individual articles, in English and Arabic.
from common import u, page, page_hero, section, cta_band, esc, d, ICONS, SITE, BASE

POSTS = [
    {
        "slug": "insights/whatsapp-late-replies",
        "date_en": "December 2026", "date_ar": "ديسمبر ٢٠٢٦",
        "en": {
            "title": "A late reply on WhatsApp costs a shop the order",
            "desc": "Why an unanswered message sends a customer to the next shop, and what an automatic reply should actually say without pretending to be a person.",
            "lede": "Most shops do not lose orders because the product is wrong or the price is high. They lose them because the customer asked a question at 9pm and heard nothing until the next afternoon.",
            "blocks": [
                ("h2", "What actually happens when a message sits unanswered"),
                ("p", "Someone sees a product in a story, saves the number and sends a message: is this available, how much, can you deliver tomorrow. They are holding a phone, deciding right now. If nothing comes back in a few minutes, they do the same thing with the next shop on the list. They are not being disloyal. They are being practical."),
                ("p", "By the time you answer, three things have changed. The customer has probably already bought elsewhere, they have formed an opinion about how you work, and your reply now reads as an apology even if you did not apologise. The order is not lost at the moment you reply late. It was lost in the silence."),
                ("p", "This is not a discipline problem. A shop owner is serving someone at the counter, receiving a delivery, or asleep. The phone is in a pocket. Expecting a person to watch a chat window all day is the part of the process that was never designed, and it is the part that fails first."),
                ("h2", "The first reply does not have to be the answer"),
                ("p", "An automatic reply works when it does one job: tell the customer they were heard, and tell them when a person will answer. That is it. It should not try to sell, guess a price, or answer a question it cannot answer accurately."),
                ("p", "Three lines are enough. Say who you are, say when a human will reply, and give them one thing to do while they wait. For example: this is the shop, we are open until nine, someone will reply within the hour, and if you send the item and your area we can prepare the answer before we come back to you."),
                ("p", "The last part matters more than it looks. Asking for the item name and the delivery area turns a vague question into a ready order. When the person finally picks up the phone, the work is half done, and the customer has spent the waiting time doing something useful instead of shopping around."),
                ("h2", "What an automatic reply should not say"),
                ("ul", [
                    "Do not pretend to be a person. If a customer later discovers they were talking to a script, the trust you gained is spent at once.",
                    "Do not promise a time you cannot keep. An hour that holds is better than five minutes that slips.",
                    "Do not send a menu of numbers. A wall of options makes people leave.",
                    "Do not answer price questions with a guess. A wrong number is worse than no number, because it becomes the price in the customer's head.",
                    "Do not reply at three in the morning without saying that nobody is awake.",
                ]),
                ("h2", "Setting it up without a chatbot that invents things"),
                ("p", "The WhatsApp Business app has a built-in greeting and away message. That covers most small shops with no development at all, and it is where to start. Only when you need rules, such as different answers outside working hours, a catalogue link, or handing the conversation to a specific person, is it worth building anything."),
                ("p", "If you do build something, keep it narrow. It should read the incoming message, decide whether it is a new enquiry, a price question, an order or a complaint, and then either reply with a fixed message or route it to a person. Every branch that guesses is a branch that will eventually guess wrong in front of a customer."),
                ("p", "Log everything. A small table of incoming messages, the automatic reply sent, and whether a person followed up within the promised window will tell you more about your shop than any dashboard. After two weeks you will know which questions repeat, and those are the ones worth answering automatically."),
                ("h2", "When a person has to take over"),
                ("p", "Complaints, refunds, custom work and anything involving money should always reach a human, even at the cost of a slower reply. An automatic acknowledgement is still useful there, as long as it says a person is coming and does not attempt to resolve the issue."),
                ("h2", "A short checklist"),
                ("ul", [
                    "Write the greeting and the away message today, in the customer's language, with a real working window.",
                    "Ask for the item and the area in the first automatic message.",
                    "Decide which four kinds of message must reach a person and never be answered by a script.",
                    "Keep a simple log of what came in and what was answered late.",
                    "Review it after two weeks and change one thing, not five.",
                ]),
            ],
        },
        "ar": {
            "title": "الرد المتأخر على واتساب بيكلّف المحل الأوردر",
            "desc": "ليه الرسالة اللي بتفضل من غير رد بتودّي العميل للمحل اللي بعده، والرد التلقائي المفروض يقول إيه من غير ما يدّعي إنه إنسان.",
            "lede": "أغلب المحلات مش بتخسر أوردرات عشان المنتج غلط ولا السعر عالي. بتخسرها عشان العميل سأل الساعة تسعة بالليل وسمع رد تاني يوم بعد الضهر.",
            "blocks": [
                ("h2", "بيحصل إيه بالظبط لما الرسالة تفضل من غير رد"),
                ("p", "حد شاف منتج في ستوري، حفظ الرقم، وبعت رسالة: متوفر؟ بكام؟ تقدر توصّل بكرة؟ هو ماسك موبايله وبيقرر دلوقتي. لو مفيش رد في كام دقيقة، بيعمل نفس الحاجة مع المحل اللي بعده في اللستة. مش بيخون ولا بيزعل، هو بيدبّر شغله."),
                ("p", "لما ترد إنت، تكون تلات حاجات اتغيرت. العميل غالبًا اشترى من مكان تاني، كوّن رأي عن طريقة شغلك، وردك بقى شكله اعتذار حتى لو ما اعتذرتش. الأوردر ما ضاعش في لحظة الرد المتأخر، ضاع في السكوت اللي قبله."),
                ("p", "دي مش مشكلة انضباط. صاحب المحل واقف بيخدم حد، أو بيستلم بضاعة، أو نايم. الموبايل في جيبه. إنك تتوقع من إنسان يراقب شاشة شات طول اليوم ده الجزء اللي ما حد صممه أصلًا، وهو أول حاجة بتقع."),
                ("h2", "أول رد مش لازم يكون الإجابة"),
                ("p", "الرد التلقائي بينفع لما يعمل حاجة واحدة: يقول للعميل إن رسالته وصلت، ويقول إمتى إنسان هيرد. خلاص. مش وظيفته يبيع، ولا يخمّن سعر، ولا يجاوب سؤال ما يعرفش يجاوبه بدقة."),
                ("p", "تلات سطور كفاية. عرّفه إنت مين، وقوله إمتى حد هيرد، وادّيه حاجة يعملها وهو مستني. مثلًا: ده محل كذا، فاتحين لحد تسعة، حد هيرد عليك خلال ساعة، ولو بعتت اسم الحاجة والمنطقة ممكن نجهز الرد قبل ما نرجعلك."),
                ("p", "الجزء الأخير أهم مما يبان. طلب اسم الحاجة والمنطقة بيحوّل سؤال غامض لأوردر جاهز. ولما حد يمسك الموبايل أخيرًا، نص الشغل يكون خلص، والعميل يكون صرف وقت الانتظار في حاجة مفيدة بدل ما يدوّر في مكان تاني."),
                ("h2", "الرد التلقائي المفروض ما يقولش إيه"),
                ("ul", [
                    "ما يدّعيش إنه إنسان. لو العميل اكتشف بعدين إنه كان بيكلم سكريبت، الثقة اللي كسبتها بتتصرف في لحظة.",
                    "ما يوعدش بوقت ما يقدرش عليه. ساعة بتتنفذ أحسن من خمس دقايق بتضيع.",
                    "ما يبعتش منيو أرقام. كومة اختيارات بتخلي الناس تمشي.",
                    "ما يجاوبش سؤال سعر بتخمين. رقم غلط أسوأ من مفيش رقم، لأنه بيبقى السعر في دماغ العميل.",
                    "ما يردش الساعة تلاتة الفجر من غير ما يقول إن مفيش حد صاحي.",
                ]),
                ("h2", "تركيبه من غير شات بوت بيألّف"),
                ("p", "تطبيق واتساب بزنس فيه تحية ورسالة خارج أوقات العمل. ده بيغطي أغلب المحلات الصغيرة من غير أي تطوير، وهو أول حاجة تعملها. لما تحتاج قواعد، زي ردود مختلفة برّه المواعيد أو لينك كتالوج أو تحويل المحادثة لشخص معيّن، ساعتها بس يستحق تبني حاجة."),
                ("p", "لو هتبني، خلّيه ضيّق. يقرا الرسالة، ويحدد: سؤال جديد؟ سؤال سعر؟ أوردر؟ شكوى؟ وبعدها يا يرد برسالة ثابتة يا يحوّل لإنسان. أي فرع بيخمّن هو فرع هيخمّن غلط يوم من الأيام قصاد عميل."),
                ("p", "سجّل كل حاجة. جدول صغير فيه الرسائل الداخلة، والرد التلقائي اللي اتبعت، وهل حد تابع في المدة الموعودة، هيفيدك أكتر من أي لوحة تحكم. بعد أسبوعين هتعرف الأسئلة اللي بتتكرر، ودي اللي تستحق رد تلقائي."),
                ("h2", "إمتى لازم إنسان يمسك"),
                ("p", "الشكاوى، والاسترجاع، والشغل المخصص، وأي حاجة فيها فلوس، لازم توصل لإنسان حتى لو الرد اتأخر. إقرار تلقائي مفيد برضه، بشرط يقول إن حد جاي وما يحاولش يحل المشكلة."),
                ("h2", "تشك تشيك ليست قصيرة"),
                ("ul", [
                    "اكتب التحية ورسالة خارج المواعيد النهارده، بلغة العميل، بمواعيد حقيقية.",
                    "اطلب اسم الحاجة والمنطقة في أول رسالة تلقائية.",
                    "حدد أربع أنواع رسائل لازم توصل لإنسان وما يردّش عليها سكريبت.",
                    "خلي عندك سجل بسيط: إيه اللي جه، وإيه اللي اتأخر رده.",
                    "راجعه بعد أسبوعين وغيّر حاجة واحدة، مش خمسة.",
                ]),
            ],
        },
    },
    {
        "slug": "insights/clinic-patient-records",
        "date_en": "December 2026", "date_ar": "ديسمبر ٢٠٢٦",
        "en": {
            "title": "What a small clinic actually needs from patient records",
            "desc": "The four things a clinic really uses every day, what clinic software sells that a small practice does not need yet, and how to move off paper without stopping the clinic.",
            "lede": "Clinic software is usually sold as a complete hospital system. A practice with one doctor, one assistant and a room does not need a hospital. It needs four things to be fast and findable.",
            "blocks": [
                ("h2", "Start with what happens every day"),
                ("p", "A patient walks in. Someone finds their file, or writes a new one. The doctor writes what was wrong and what was given. Someone takes money and records it. At the end, the patient leaves with an appointment or a prescription. That is the whole loop, and it repeats twenty or sixty times a day."),
                ("p", "If a system does not make that loop faster, it is a cost with a login screen. The measure is simple: can the assistant find a patient's last visit in five seconds while the patient is standing at the desk."),
                ("h2", "The four things worth having"),
                ("ul", [
                    "A patient record with a searchable phone number. Phone is how people are actually identified here, not a national ID nobody has on them.",
                    "A visit note: date, complaint, examination, diagnosis, what was prescribed. Free text with a few fixed fields beats a hundred dropdowns nobody fills.",
                    "A simple appointment list for today and the next few days, visible to whoever answers the phone.",
                    "A payment record tied to the visit, so the day's total can be counted without opening a notebook.",
                ]),
                ("p", "Everything else is optional until one of these four is painful. Nothing in that list requires a database administrator, a training week or a per-seat licence."),
                ("h2", "What gets sold that a small clinic does not need yet"),
                ("p", "Modules for insurance claims, multi-branch accounting, pharmacy inventory, lab integrations, patient portals and analytics dashboards are real products for real clinics. They are also the reason small practices end up paying monthly for software they open once a week."),
                ("p", "The test is whether the module removes a task that someone already does by hand every day. If nobody is doing it today, the module is not solving a problem, it is creating a habit."),
                ("h2", "The assistant is the real user"),
                ("p", "The person who books the appointments and pulls the files uses the system more than the doctor does, and usually has the least patience for a slow screen. If the assistant still keeps a private notebook because the software is awkward, the software has failed, whatever the doctor thinks of it."),
                ("p", "So build for the desk, not the consultation room. The screens that matter are the search, the new visit, today's list and the payment. Anything that requires the assistant to leave the desk to fetch information will be skipped on a busy day, and a record that is skipped is worse than no record, because it looks complete."),
                ("h2", "Privacy, in plain terms"),
                ("p", "Patient records are the most sensitive data a small business holds. Three habits cover most of the risk, and none of them need a consultant. Only the people who treat or book patients get access. Every record change keeps a note of who changed it and when. Backups leave the building, and a restore is tested at least once before you trust it."),
                ("p", "A paper file in a drawer fails the first of these the moment the drawer is left open. A spreadsheet shared on a personal account fails the second and third. Neither is a reason to stay where you are; both are reasons to keep the new system narrow and access-controlled."),
                ("h2", "Moving off paper without stopping the clinic"),
                ("p", "Do not convert the archive. Start the system on a Monday with new visits, and keep the paper files where they are for old patients. When an old patient comes back, the assistant writes a two-line summary into the new record and notes the paper file reference. In a few months the active patients live in the system and the archive becomes history."),
                ("p", "Enter data during the visit, not after it. A clinic that writes notes at the end of the day is a clinic that will stop writing notes by the end of the month."),
                ("h2", "A short checklist"),
                ("ul", [
                    "List the four tasks above and time them on paper today. That number is your baseline.",
                    "Choose the smallest tool that covers those four and can export everything as a file.",
                    "Give access to the people who treat or book, and nobody else.",
                    "Run new visits in the system for a month before deciding anything else.",
                    "Test one restore from backup before you trust the system with a full day.",
                ]),
            ],
        },
        "ar": {
            "title": "العيادة الصغيرة محتاجة إيه فعلًا من ملف المريض",
            "desc": "الأربع حاجات اللي العيادة بتستخدمها كل يوم، واللي برامج العيادات بتبيعه وإنت لسه مش محتاجه، وإزاي تنقل من الورق من غير ما العيادة تقف.",
            "lede": "برامج العيادات بتتباع غالبًا كنظام مستشفى كامل. عيادة فيها دكتور واحد ومساعد وأوضة مش محتاجة مستشفى. محتاجة أربع حاجات سريعة وملاقية.",
            "blocks": [
                ("h2", "ابدأ باللي بيحصل كل يوم"),
                ("p", "مريض بيدخل. حد بيدوّر على ملفه أو بيفتح ملف جديد. الدكتور بيكتب الشكوى والعلاج. حد بياخد الفلوس وبيسجلها. المريض بيمشي بميعاد أو روشتة. دي الدورة كلها، وبتتكرر عشرين أو ستين مرة في اليوم."),
                ("p", "لو النظام مش بيخلّي الدورة دي أسرع، فهو تكلفة بلوجين. المقياس بسيط: المساعد يقدر يلاقي آخر زيارة لمريض في خمس ثواني والمريض واقف على المكتب؟"),
                ("h2", "الأربع حاجات اللي تستحق"),
                ("ul", [
                    "ملف مريض فيه رقم تليفون قابل للبحث. التليفون هو اللي بيعرّف الناس هنا، مش رقم قومي محدش شايله.",
                    "ملاحظة زيارة: التاريخ، الشكوى، الفحص، التشخيص، اللي اتكتب. نص حر مع كام خانة ثابتة أحسن من مية قائمة محدش بيملاها.",
                    "لستة مواعيد النهارده والأيام الجاية، يشوفها اللي بيرد على التليفون.",
                    "سجل دفع مربوط بالزيارة، فتحسب إيراد اليوم من غير ما تفتح دفتر.",
                ]),
                ("p", "أي حاجة تانية اختيارية لحد ما واحدة من الأربعة تبقى موجعة. مفيش حاجة في اللستة دي محتاجة مسؤول قواعد بيانات ولا أسبوع تدريب ولا رخصة لكل مستخدم."),
                ("h2", "بيتباع إيه وإنت لسه مش محتاجه"),
                ("p", "وحدات التأمين، وحسابات الفروع، ومخزون الصيدلية، وربط المعامل، وبوابات المرضى، ولوحات التحليلات، كلها منتجات حقيقية لعيادات حقيقية. وهي كمان السبب إن عيادات صغيرة بتدفع شهري لبرنامج بتفتحه مرة في الأسبوع."),
                ("p", "الاختبار: الوحدة دي بتشيل شغل حد بيعمله بإيده كل يوم؟ لو محدش بيعمله النهارده، يبقى مش بتحل مشكلة، بتبني عادة."),
                ("h2", "المساعد هو المستخدم الحقيقي"),
                ("p", "اللي بيحجز المواعيد وبيطلّع الملفات بيستخدم النظام أكتر من الدكتور، وعادة أقل واحد عنده صبر لشاشة بطيئة. لو المساعد لسه ماسك نوتة خاصة عشان البرنامج صعب، يبقى البرنامج فشل، مهما كان رأي الدكتور فيه."),
                ("p", "فابني للمكتب، مش لأوضة الكشف. الشاشات اللي بتفرق هي البحث، والزيارة الجديدة، ولستة النهارده، والدفع. أي حاجة بتخلي المساعد يسيب المكتب عشان يجيب معلومة هتتخطى في يوم زحمة، والسجل اللي بيتخطى أسوأ من مفيش سجل، لأنه شكله كامل."),
                ("h2", "الخصوصية بكلام واضح"),
                ("p", "ملف المريض أخطر بيانات بيمسكها عمل صغير. تلات عادات بيغطوا أغلب الخطر، ومحتاجينش استشاري. اللي بيعالج أو بيحجز بس هما اللي ليهم دخول. أي تعديل في الملف بيسيب أثر مين عدّل وإمتى. النسخ الاحتياطي بيطلع برّه المكان، والاسترجاع بيتجرب مرة على الأقل قبل ما تثق فيه."),
                ("p", "ملف ورقي في درج بيفشل في أول حاجة أول ما الدرج يفضل مفتوح. شيت متشيرك على حساب شخصي بيفشل في التانية والتالتة. مفيش حاجة من دول سبب تفضل مكانك؛ الاتنين سبب تخلي النظام الجديد ضيّق ومحدد الصلاحيات."),
                ("h2", "النقل من الورق من غير ما العيادة تقف"),
                ("p", "ما تحوّلش الأرشيف. ابدأ النظام يوم الاتنين بالزيارات الجديدة، وسيب الملفات الورقية مكانها للمرضى القدام. لما مريض قديم يرجع، المساعد بيكتب سطرين ملخص في الملف الجديد ويعلّم على مرجع الورق. بعد شهور، المرضى النشطين يبقوا في النظام والأرشيف يبقى تاريخ."),
                ("p", "اكتب البيانات أثناء الزيارة، مش بعدها. العيادة اللي بتكتب ملاحظات آخر اليوم هي العيادة اللي هتبطّل تكتب آخر الشهر."),
                ("h2", "تشك تشيك ليست قصيرة"),
                ("ul", [
                    "اكتب الأربع مهام ووقّتهم على الورق النهارده. الرقم ده هو خط البداية.",
                    "اختار أصغر أداة بتغطي الأربعة وتقدر تصدّر كل حاجة في ملف.",
                    "ادّي دخول للي بيعالج أو بيحجز، ومحدش تاني.",
                    "شغّل الزيارات الجديدة على النظام شهر قبل ما تقرر أي حاجة تانية.",
                    "جرّب استرجاع واحد من النسخة الاحتياطية قبل ما تأتمنه على يوم كامل.",
                ]),
            ],
        },
    },
    {
        "slug": "insights/spreadsheet-or-system",
        "date_en": "December 2026", "date_ar": "ديسمبر ٢٠٢٦",
        "en": {
            "title": "When a spreadsheet stops being enough",
            "desc": "The spreadsheet is not the villain. Four signals that it has quietly become the bottleneck, what a small system does differently, and the middle path between the two.",
            "lede": "Every small business runs on a spreadsheet somewhere, and most of the time that is the correct decision. The question is not whether spreadsheets are good. It is when one stops being a tool and starts being the thing that breaks.",
            "blocks": [
                ("h2", "The spreadsheet is usually the right first answer"),
                ("p", "A spreadsheet is free, everyone can open it, it needs no vendor and no training, and it changes in a minute when the business changes. For one person tracking one thing, nothing beats it. A shop that moves from a notebook to a sheet has already made a real improvement, and nobody should be talked out of that."),
                ("h2", "Four signals it has become the problem"),
                ("ul", [
                    "Two people edit the same file and one of them loses work, or nobody is sure which copy is current.",
                    "The same number is typed twice in two places, and someone spends an hour a week checking whether they agree.",
                    "The file has grown rules that only one person understands: hidden columns, formulas that break when a row is inserted, a tab nobody dares delete.",
                    "You need to answer a question the sheet cannot, such as who changed this price, which orders are still unpaid, or what a customer bought last year.",
                ]),
                ("p", "One signal is an inconvenience. Two at once is usually the point where the cost of the workaround is higher than the cost of replacing it, and the workaround is invisible because it is paid in small pieces every day. Add those pieces up against the price of a simple system and the answer is usually clearer than it feels."),
                ("h2", "What a small system does differently"),
                ("p", "A small system is not a bigger spreadsheet. Three things change, and they are the reason it is worth building."),
                ("ul", [
                    "One record, one place. A customer is a row that invoices point at, so the name is entered once and corrected once.",
                    "Rules live in the software, not in someone's memory. An invoice cannot be saved without a customer, a stock movement cannot go negative without a warning.",
                    "History is kept. Who changed what, when, and from which device, without anyone maintaining a log by hand.",
                ]),
                ("p", "That is also why a small system is smaller than people expect. It does not need every feature of a commercial product. It needs the twenty operations the business actually performs, done correctly and quickly, with the ability to export everything as a plain file."),
                ("h2", "What you lose, and how to keep it"),
                ("p", "You lose the freedom to add a column at 11pm. That freedom is real, and it is the honest argument for staying on a sheet. Keep it by insisting on an export: any system worth paying for can write its data out as CSV, so a question the system does not answer can still be answered in a spreadsheet."),
                ("p", "You also lose the ability to run it on a laptop with no internet. That is a real constraint in places where the connection drops, and it is worth deciding before you build, not after."),
                ("h2", "When to build nothing"),
                ("p", "If one person runs the file, if the business changes shape every few months, or if the volume is low enough that the same sheet is opened twice a week, stay where you are. A small system earns its place by removing a daily argument, a daily recount or a daily search. If none of those exist yet, the sheet is not a compromise, it is the right tool, and the money is better spent somewhere the business actually hurts."),
                ("h2", "The middle path"),
                ("p", "Most small businesses do not need to choose between a sheet and a system. They need to split the work: keep the sheet for planning, analysis and one-off calculations, and move the operations that two people touch, or that involve money and stock, into something with rules."),
                ("p", "A practical order is invoices, then stock, then customers. Invoices first because they are the record that matters when a customer disputes something. Stock second because that is where silent losses live. Customers third because a customer list is only useful once there are orders to attach to it."),
                ("h2", "A short checklist"),
                ("ul", [
                    "Count how many people open the file in a week. More than one editor is a signal.",
                    "Find the one number that is typed in two places. That is the first thing to move.",
                    "Insist on a CSV export before you agree to any system.",
                    "Move one operation, not the whole business, and run both for a month.",
                    "Keep the spreadsheet for the questions the system does not answer.",
                ]),
            ],
        },
        "ar": {
            "title": "الشيت كفاية امتى، وبيبقى هو المشكلة امتى",
            "desc": "الشيت مش هو المشكلة. أربع علامات إنه بقى عنق الزجاجة من غير ما حد ياخد باله، والنظام الصغير بيعمل إيه غير، والطريق الوسط بينهم.",
            "lede": "كل بيزنس صغير شغال على شيت في مكان ما، وأغلب الوقت ده القرار الصح. السؤال مش إذا كان الشيت حلو. السؤال إمتى بيبطّل أداة ويبقى هو الحاجة اللي بتقع.",
            "blocks": [
                ("h2", "الشيت غالبًا أول إجابة صح"),
                ("p", "الشيت مجاني، الكل بيفتحه، مش محتاج مورّد ولا تدريب، وبيتغير في دقيقة لما الشغل يتغير. لشخص واحد بيتابع حاجة واحدة، مفيش أحسن منه. محل انتقل من دفتر لشيت عمل تحسين حقيقي، ومحدش المفروض يقنعه بالعكس."),
                ("h2", "أربع علامات إنه بقى هو المشكلة"),
                ("ul", [
                    "اتنين بيعدّلوا نفس الملف وواحد بيضيع شغله، أو محدش متأكد أنهي نسخة هي الصح.",
                    "نفس الرقم بيتكتب في مكانين، وحد بيقضي ساعة في الأسبوع يتأكد إنهم متطابقين.",
                    "الملف بقى فيه قواعد محدش فاهمها غير شخص واحد: أعمدة مخفية، معادلات بتتكسر لما سطر يتضاف، تاب محدش بيجرؤ يمسحه.",
                    "محتاج تجاوب سؤال الشيت مش قادر عليه: مين غيّر السعر ده، أنهي فواتير لسه متدفعتش، العميل ده اشترى إيه السنة اللي فاتت.",
                ]),
                ("p", "علامة واحدة إزعاج. اتنين مع بعض غالبًا اللحظة اللي تكلفة الالتفاف فيها بقت أكبر من تكلفة التغيير، والالتفاف ده غير مرئي لأنه بيتدفع قطع صغيرة كل يوم. اجمع القطع دي وقارنها بسعر نظام بسيط، وهتلاقي الإجابة أوضح مما حاسس."),
                ("h2", "النظام الصغير بيعمل إيه غير"),
                ("p", "النظام الصغير مش شيت أكبر. تلات حاجات بتتغير، وهي السبب إنه يستحق."),
                ("ul", [
                    "سجل واحد في مكان واحد. العميل سطر والفواتير بتشاور عليه، فالاسم بيتكتب مرة وبيتصحح مرة.",
                    "القواعد في البرنامج، مش في دماغ حد. فاتورة ما تتحفظش من غير عميل، وحركة مخزون ما تبقاش سالبة من غير تحذير.",
                    "التاريخ محفوظ. مين غيّر إيه وإمتى ومن أنهي جهاز، من غير ما حد يمسك سجل بإيده.",
                ]),
                ("p", "وعشان كده النظام الصغير أصغر مما الناس متوقعة. مش محتاج كل ميزة في منتج تجاري. محتاج العشرين عملية اللي البيزنس بيعملها فعلًا، صح وبسرعة، مع القدرة إنه يصدّر كل حاجة في ملف عادي."),
                ("h2", "بتخسر إيه، وإزاي تحافظ عليه"),
                ("p", "بتخسر حرية إنك تضيف عمود الساعة حداشر بالليل. الحرية دي حقيقية، وهي الحجة الأمينة للبقاء على الشيت. حافظ عليها بشرط التصدير: أي نظام يستحق تدفع فيه لازم يطلّع بياناته CSV، فأي سؤال النظام ما يجاوبش عليه يفضل ليه إجابة في شيت."),
                ("p", "كمان بتخسر إنك تشغّله على لابتوب من غير إنترنت. ده قيد حقيقي في أماكن الاتصال فيها بيقطع، ويستحق تقرره قبل ما تبني، مش بعد."),
                ("h2", "إمتى ما تبنيش حاجة"),
                ("p", "لو شخص واحد هو اللي بيمسك الملف، أو الشغل بيغيّر شكله كل كام شهر، أو الحجم صغير لدرجة إن نفس الشيت بيتفتح مرتين في الأسبوع، خليك مكانك. النظام الصغير بيكسب مكانه لما يشيل خناقة يومية أو جرد يومي أو بحث يومي. لو مفيش حاجة من دول لسه، الشيت مش حل وسط، ده الأداة الصح، والفلوس أحسن تصرفها في حاجة الشغل متوجع منها فعلًا."),
                ("h2", "الطريق الوسط"),
                ("p", "أغلب البيزنسات الصغيرة مش محتاجة تختار بين شيت ونظام. محتاجة تقسّم الشغل: سيب الشيت للتخطيط والتحليل والحسابات الفردية، وانقل العمليات اللي اتنين بيلمسوها، أو اللي فيها فلوس ومخزون، لحاجة فيها قواعد."),
                ("p", "الترتيب العملي: الفواتير، وبعدها المخزون، وبعدها العملاء. الفواتير الأول لأنها السجل اللي بيفرق لما عميل يعترض. المخزون بعده لأن فيه الخسارة الساكتة. العملاء آخرًا لأن لستة عملاء مفيدة بس لما يبقى فيه أوردرات تتربط بيها."),
                ("h2", "تشك تشيك ليست قصيرة"),
                ("ul", [
                    "عدّ كام واحد بيفتح الملف في الأسبوع. أكتر من واحد بيعدّل = علامة.",
                    "لاقي الرقم اللي بيتكتب في مكانين. ده أول حاجة تتنقل.",
                    "اشترط تصدير CSV قبل ما توافق على أي نظام.",
                    "انقل عملية واحدة، مش البيزنس كله، وشغّل الاتنين شهر.",
                    "سيب الشيت للأسئلة اللي النظام ما بيجاوبهاش.",
                ]),
            ],
        },
    },
]


def _render(post, lang):
    out = []
    for kind, payload in post[lang]["blocks"]:
        if kind == "h2":
            out.append("<h2>{}</h2>".format(esc(payload)))
        elif kind == "p":
            out.append("<p>{}</p>".format(esc(payload)))
        elif kind == "ul":
            out.append('<ul class="checks">{}</ul>'.format(
                "".join("<li>{}<span>{}</span></li>".format(ICONS["tick"], esc(x)) for x in payload)))
    return "".join(out)


def post(lang, slug):
    p = next(x for x in POSTS if x["slug"] == slug)
    data = p[lang]
    body = ('<section class="band"><div class="wrap"><div class="narrow prose">'
            '<p class="meta">{date}</p>'
            '<p class="lede">{lede}</p>'
            '{blocks}'
            '<p class="back"><a class="more" href="{index}">{back} {arrow}</a></p>'
            '</div></div></section>').format(
        date=esc(p["date_ar"] if lang == "ar" else p["date_en"]),
        lede=esc(data["lede"]), blocks=_render(p, lang),
        index=u("insights", lang), back=esc(d(lang, "All insights", "كل المقالات")), arrow=ICONS["arrow"])
    root = SITE + BASE + "/"
    article = {"@type": "Article", "@id": SITE + u(p["slug"], lang) + "#article",
               "headline": data["title"], "description": data["desc"], "inLanguage": lang,
               "datePublished": "2026-12-08", "dateModified": "2026-12-08",
               "author": {"@id": root + "#organization"}, "publisher": {"@id": root + "#organization"},
               "image": root + "assets/og.png",
               "mainEntityOfPage": {"@id": SITE + u(p["slug"], lang)},
               "isPartOf": {"@id": root + "#website"}}
    return page(lang, p["slug"], data["title"], data["desc"],
                page_hero(lang, [(u("insights", lang), esc(d(lang, "Insights", "مقالات")))],
                          esc(data["title"]), esc(data["lede"])) + body + cta_band(lang),
                extra_ld=article)


def index(lang):
    cards = "".join("""<a class="card" href="{href}">
  <h3>{title}</h3>
  <p>{desc}</p>
  <span class="more">{more} {arrow}</span>
</a>""".format(href=u(p["slug"], lang), title=esc(p[lang]["title"]), desc=esc(p[lang]["desc"]),
                more=esc(d(lang, "Read", "اقرا")), arrow=ICONS["arrow"]) for p in POSTS)
    body = (page_hero(lang, [], esc(d(lang, "Insights", "مقالات")),
                      esc(d(lang, "Notes on the work behind small business software, written for owners rather than buyers.",
                              "ملاحظات عن الشغل اللي ورا برمجيات الأعمال الصغيرة، مكتوبة لأصحاب الشغل مش للمشتري.")))
            + section("", "", "", '<div class="grid g3">{}</div>'.format(cards))
            + cta_band(lang))
    return page(lang, "insights", d(lang, "Insights", "مقالات"),
                d(lang, "Practical notes on WhatsApp replies, clinic records and spreadsheets for small businesses.",
                  "ملاحظات عملية عن الرد على واتساب، وملفات العيادات، والشيتات للأعمال الصغيرة."),
                body)


def teaser(lang):
    """Home-page strip: the three articles, so they are reachable without the nav."""
    cards = "".join(
        '<a class="card" href="{h}"><h3>{t}</h3><p>{x}</p>'
        '<span class="more">{more} {arrow}</span></a>'.format(h=u(p["slug"], lang), t=esc(p[lang]["title"]), x=esc(p[lang]["desc"]),
                      more=esc(d(lang, "Read", "اقرا")), arrow=ICONS["arrow"])
        for p in POSTS)
    inner = ('<div class="grid g3">{cards}</div>'
             '<p class="more-row"><a class="more" href="{index}">{all} {arrow}</a></p>'
             ).format(cards=cards, index=u("insights", lang),
                      all=esc(d(lang, "All articles", "كل المقالات")), arrow=ICONS["arrow"])
    return section(d(lang, "Insights", "مقالات"),
                   esc(d(lang, "Notes from the work.", "ملاحظات من الشغل.")),
                   esc(d(lang, "Three short pieces on the questions we hear most from shop, clinic and office owners.",
                          "تلات مقالات قصيرة عن أكتر أسئلة بتوصلنا من أصحاب المحلات والعيادات والمكاتب.")),
                   inner)


def build(pages_out):
    for lang in ("en", "ar"):
        pages_out.append(index(lang))
        for p in POSTS:
            pages_out.append(post(lang, p["slug"]))
