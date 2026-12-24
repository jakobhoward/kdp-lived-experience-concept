/* Lived Experience prototype — UI strings, Modern Standard Arabic (ar).
   Mirrors every key in strings.en.js. */
window.I18N = window.I18N || {};
window.I18N.ar = {

  /* ---------- document titles ---------- */
  "index.docTitle": "مجموعة من واقع الحياة — الصفحة الرئيسية (تصور مبدئي)",
  "book.docTitle": "The Road from Manila — تفاصيل الكتاب (تصور مبدئي)",
  "author.docTitle": "Rosa Delgado — صفحة المؤلفة (تصور مبدئي)",
  "browse.docTitle": "من واقع الحياة — صفحة الفئة (تصور مبدئي)",
  "search.docTitle": "مذكرات عن مغادرة الوطن — نتائج البحث (تصور مبدئي)",

  /* ---------- shared chrome ---------- */
  "chrome.searchPlaceholder": "البحث في Kindle Store",
  "chrome.searchAria": "البحث في Kindle Store",
  "chrome.searchButtonAria": "بحث",
  "chrome.greeting": "مرحبًا",
  "chrome.account": "الحساب والقوائم",
  "chrome.nav.shop": "تسوق الكتب",
  "chrome.nav.categories": "الفئات",
  "chrome.nav.trending": "الجديد والرائج",
  "chrome.nav.bestsellers": "الأكثر مبيعًا والمزيد",
  "chrome.nav.deals": "العروض",
  "chrome.nav.yourbooks": "كتبك",
  "chrome.skipToContent": "تخطَّ إلى المحتوى الرئيسي",
  "chrome.subnavAria": "أقسام المتجر",
  "chrome.breadcrumbAria": "مسار التنقل",
  "search.railAria": "تنقيح النتائج",

  /* ---------- language switcher ---------- */
  "lang.label": "اللغة",
  "lang.buttonAria": "اللغة: {name}. اختيار لغة أخرى",
  "lang.menuAria": "اختيار لغة",
  "lang.notice": "هذه الصفحة معروضة باللغة {name}.",
  "lang.noticeAction": "القراءة بالإنجليزية",
  "lang.noticeDismissAria": "إخفاء هذه الرسالة",

  /* ---------- breadcrumbs and shared labels ---------- */
  "crumb.store": "Kindle Store",
  "crumb.ebooks": "كتب Kindle الإلكترونية",
  "crumb.memoirs": "السير الذاتية والمذكرات",
  "collection.name": "من واقع الحياة",
  "common.learnMore": "معرفة المزيد",
  "common.answersQuestions": "✓ إجابات عن أسئلتك",
  "common.follow": "+ متابعة",
  "common.partOf": "جزء من:",
  "common.credits": "فريق Reader Discovery — Jakob Picciotto · Pablo Ortega · Jalen Oscar Howard · Wanting Chao",

  /* Store chrome shared by search.html and browse.html — Amazon's own Arabic storefront
     wording, not ours. common.kindleEdition matches the Arabic Kindle Store's format line
     ("نسخة Kindle") and is NOT book.format ("الصيغة: نسخة Kindle") — different string.
     "Sort by:" / "Featured" follow the Arabic storefront's sort control. */
  "common.kindleEdition": "نسخة Kindle",
  "common.kuEligible": "مؤهل لـ Kindle Unlimited",
  "common.avgReview": "متوسط تقييم العملاء",
  "common.languageLabel": "اللغة",
  "common.sortLabel": "ترتيب حسب:",
  "common.sortFeatured": "المميزة",

  /* ---------- index: collection landing ---------- */
  "index.kicker": "من واقع الحياة",
  "index.headline": "قصص شخصية، بكلمات مَن كتبها",
  "index.bannerH2": "يبدأ كل كتاب هنا بكلمات مَن كتبه.",
  "index.bannerP": "يقرّ مَن كتب الكتاب بأنه عاش القصة وكتبها. تعرض Amazon كل إقرار ولا تصادق عليه. والترجمة مرحّب بها، بما فيها الترجمة بالذكاء الاصطناعي، وتلقّي أسئلة القراء اختياري.",

  "index.book1.title": "The Road from Manila",
  "index.book1.author": "Rosa Delgado",
  "index.book1.voice": "«تركتُ مانيلا في عام 1979. كتبتُ هذا الكتاب أولًا بالتاغالوغية، لأنها اللغة التي أتذكّره بها.»",
  "index.book1.starsAria": "4.4 من 5 نجوم، 214 تقييمًا",
  "index.book1.coverAlt": "غلاف كتاب The Road from Manila",

  "index.book2.title": "The Unseen Memoir",
  "index.book2.author": "Marion Hale",
  "index.book2.voice": "«كتبتُ هذا الكتاب على طاولة مطبخي طوال أربع سنوات، عن السنة التي توقفتُ فيها عن الكلام.»",
  "index.book2.starsAria": "4.3 من 5 نجوم، 127 تقييمًا",
  "index.book2.coverAlt": "غلاف كتاب The Unseen Memoir",

  "index.book3.title": "Letters Home",
  "index.book3.author": "Emily Carter",
  "index.book3.voice": "«هذه رسائل جدتي، ورسائلي أنا. طبعتُها كلها بنفسي.»",
  "index.book3.starsAria": "4.5 من 5 نجوم، 2,341 تقييمًا",
  "index.book3.coverAlt": "غلاف كتاب Letters Home",

  "index.book4.title": "The Last Ninety Acres",
  "index.book4.author": "Dale Whitcomb",
  "index.book4.voice": "«زرع أهلي هذه الأرض على مدى أربعة أجيال. كتبتُ عن السنة التي فقدناها فيها، فلم يكن أحدٌ غيري سيكتبها.»",
  "index.book4.starsAria": "4.2 من 5 نجوم، 86 تقييمًا",
  "index.book4.coverAlt": "غلاف كتاب The Last Ninety Acres",

  "index.book5.title": "Eleven Addresses",
  "index.book5.author": "Terrance Boyd",
  "index.book5.voice": "«أحد عشر عنوانًا في ست سنوات بعد خروجي من السجن. كتبتُ معظم هذا الكتاب على حاسوب في المكتبة العامة، ساعةً واحدة في كل مرة.»",
  "index.book5.starsAria": "4.6 من 5 نجوم، 438 تقييمًا",
  "index.book5.coverAlt": "غلاف كتاب Eleven Addresses",

  "index.book6.title": "Loud in Here",
  "index.book6.author": "Nadia Haddad",
  "index.book6.voice": "«فقدتُ سمعي في الرابعة من عمري. وهذا الكتاب عن البيت الصامت كما هو حقًّا من الداخل.»",
  "index.book6.starsAria": "4.4 من 5 نجوم، 309 تقييمات",
  "index.book6.coverAlt": "غلاف كتاب Loud in Here",

  "index.book7.title": "Sixteen Hundred Miles a Week",
  "index.book7.author": "Ray Okonkwo",
  "index.book7.voice": "«إملائي سيئ إلى حدٍّ لا يُصدَّق. أمليتُ هذا الكتاب على هاتفي في الطريق بين لاريدو وتوليدو.»",
  "index.book7.starsAria": "4.1 من 5 نجوم، 52 تقييمًا",
  "index.book7.coverAlt": "غلاف كتاب Sixteen Hundred Miles a Week",

  "index.book8.title": "Coming Back Slow",
  "index.book8.author": "Deborah Aoki",
  "index.book8.voice": "«أصابتني جلطة دماغية في الحادية والخمسين. استغرق تعلُّم الكتابة من جديد سنتين، واستغرق هذا الكتاب أربع سنوات.»",
  "index.book8.starsAria": "4.7 من 5 نجوم، 1,608 تقييمات",
  "index.book8.coverAlt": "غلاف كتاب Coming Back Slow",

  /* طريق العودة من صفحة المجموعة إلى فئة المتجر التي هي عرضٌ لها. رابط نصي «عرض الكل»،
     وهو ما تضعه أمازون أسفل شبكة كتب — لا زر، ولا «المزيد مما يشبه هذا»، فذلك توصية. */
  "index.seeAll": "عرض كل كتب «من واقع الحياة» الـ 48",


  /* ---------- book detail ---------- */
  "book.title": "The Road from Manila",
  "book.bylinePrefix": "من تأليف",
  "book.bylineAuthor": "Rosa Delgado",
  "book.bylineRole": "(المؤلفة)",
  "book.format": "الصيغة: نسخة Kindle",
  "book.starsAria": "4.4 من 5 نجوم، 214 تقييمًا",
  "book.partOfValue": "من واقع الحياة (48 كتابًا)",
  "book.coverAlt": "غلاف كتاب The Road from Manila",
  "book.readSample": "قراءة عيّنة",
  "book.audibleSample": "عيّنة Audible",
  "book.visitAuthorPage": "زيارة صفحة المؤلفة",

  "book.attest.h3": "بكلمات المؤلفة نفسها",
  "book.attest.quote": "«تركتُ مانيلا في عام 1979 بحقيبة واحدة وسبحة الورديّة التي كانت لأمي. أنا لست كاتبة — عملتُ ممرضة طوال إحدى وثلاثين سنة. كتبتُ هذا الكتاب أولًا بالتاغالوغية، لأنها اللغة التي أتذكّره بها، ثم ترجمناه أنا وابنة أختي بمساعدة أداة ترجمة. كل كلمة في القصة لي. أنا عشتُها.»",
  "book.attest.sigName": "Rosa Delgado، إقرار المؤلفة",
  "book.attest.sigLink": "ماذا يحدث إذا كان الإقرار غير صحيح؟",
  "book.attest.translationNote": "هذه ترجمة لإقرار Rosa. أما الكلمات التي أقرّت بها فهي كلماتها.",

  /* The inline "See more" expansion under the signature; book.attest.sigLink is reused as the
     disclosure label, so there is no "Show less" variant here either. Nothing below may name a
     review queue, a trust team, an appeals board, a verification step, or any Amazon check on
     whether a story is true. It speaks about an unspecified author and stays gender-free by
     recasting through "مَن كتب الكتاب" (the one who WROTE it — never the one who uploads or
     publishes it). */
  "book.attest.false.p1": "إذا رأت KDP أن الإقرار غير صحيح، فإنها تزيل الكتاب من المجموعة. وقد يفقد مَن كتبه إمكانية النشر أيضًا.",
  "book.attest.false.reportLink": "الإبلاغ عن إقرار غير صحيح",

  /* The advance-reader signal — the reader-facing half, translated 8/18. Same
     counts as author-dashboard.html: 24 invited, 21 finished, both pages or
     neither. The dashboard's own dash.arc.* keys are deliberately NOT here:
     the whole dash.* namespace stays English in every locale (the author
     console is untranslated). */
  "book.arc.stripInvited": "قارئًا مدعوًّا للقراءة المسبقة",
  "book.arc.stripFinished": "أنهَوه قبل النشر",
  "book.arc.howToggle": "كيف تعمل القراءة المسبقة",
  "book.arc.how.p1": "دعت KDP‏ 24 قارئًا إلى قراءة نسخة مسبقة مجانية، وأنهاها 21 منهم قبل النشر. اختارت Rosa المشاركة، لكنها لم تُبلَّغ بهويتهم. ولا يتيح هذا البرنامج لقرّاء النسخ المسبقة ترك مراجعات.",

  "book.desc.lede": "لأن لكل حياة عادية قصة استثنائية تستحق أن تُذكر.",
  "book.desc.p1Html": "في عام 1979، صعدت Rosa Delgado إلى طائرة في مانيلا بعقد تمريض وحقيبة واحدة، ولم تكن تدري أنها لن ترى أمها مرة أخرى إلا بعد أحد عشر عامًا. وكتاب <em>The Road from Manila</em> هو قصة تلك السنوات الفاصلة — نوبات ليلية في بلدٍ كانت أحلامها فيه تأتيها مترجمة، وأوراق نقدية تُطوى داخل بطاقات أعياد الميلاد، وبناء بيت على مهل مع الحنين إلى بيت آخر.",
  "book.desc.p2": "كُتبت هذه المذكرات أولًا بالتاغالوغية وتُرجمت بمساعدة ابنة أختها، وهي لكل من رحل يومًا — أو من بقي.",

  "book.meta.pagesValue": "287 صفحة",
  "book.meta.pagesLabel": "عدد الصفحات",
  "book.meta.langValue": "إنجليزية + تاغالوغية",
  "book.meta.langLabel": "اللغة",
  "book.meta.a11yValue": "مدعوم",
  "book.meta.a11yLabel": "قارئ الشاشة",
  "book.meta.dateValue": "مارس 2026",
  "book.meta.dateLabel": "تاريخ النشر",

  "book.ask.h3": "أنهيت الكتاب؟ اطرح سؤالك على Rosa",
  /* حُذف book.ask.sub («تجيب أسبوعيًا») في 30/7 من ملفات اللغات الخمسة دفعةً واحدة: كان
     يَعِد بوتيرة لا يقيسها أحد، وهو الخلل نفسه في شارة «مكتوب بيد إنسان» المستبعدة.
     حلّ محلّه book.ask.subState، وهو عدّ يمكن لأمازون ملاحظته فعلًا. */
  "book.ask.subState": "أجابت عن 9 أسئلة من 14",
  "book.ask.tier1Label": "أسئلة عن الكتاب",
  "book.ask.tier1Body": "سؤال واحد عن كل كتاب، لمَن اشترى الكتاب شراءً مؤكدًا أو استعاره عبر Kindle Unlimited.",
  "book.ask.tier2Label": "لقاء مباشر للأسئلة",
  "book.ask.live.soon": "يبدأ خلال 30 دقيقة",
  "book.ask.live.remind": "تذكيري",
  "book.ask.live.set": "تم ضبط التذكير. سيصلك إشعار عندما تبدأ Rosa البث.",
  "book.ask.live.cancel": "إلغاء التذكير",
  "book.ask.note": "يمكن لـ Rosa رؤية سؤالك أو الإجابة عنه أو حذفه. وتبقى بيانات الاتصال بك خاصة.",
  "book.ask.guidelinesLink": "الإرشادات والإبلاغ",

  /* The ask-a-question flow, state by state. Half of these strings exist to say that nothing
     happens: no reply is promised, no time is quoted, no escalation exists — do not soften
     "لا نعرف" into "قريبًا". Rosa is she/her throughout (rule a). The READER is unspecified
     (rule b): Arabic marks gender on second-person VERBS, so every instruction here is recast
     as a verbal noun ("يلزم كتابة السؤال") or a passive — the ـك suffix in سؤالك / مسودتك is
     spelled identically for both genders and is safe. */
  "book.ask.startBtn": "طرح سؤال",

  "book.ask.composeLabel": "سؤالك إلى Rosa",
  "book.ask.composeHint": "لك سؤال واحد عن هذا الكتاب، حتى 300 حرف.",
  "book.ask.composeTerms": "يبقى سؤالك خاصًا ما لم تنشره Rosa مع جوابها. ولا تُشارك بيانات الاتصال بك أبدًا.",
  "book.ask.composeSend": "إرسال السؤال",
  "book.ask.composeCancel": "إلغاء",
  "book.ask.composeEmpty": "يلزم كتابة السؤال أولًا.",

  "book.ask.sentH": "أُرسل سؤالك إلى Rosa",
  "book.ask.sentBody": "يمكن لـ Rosa الإجابة عنه أو حذفه، وقد لا ترد.",
  "book.ask.sentWhere": "إن أجابت، فسيظهر سؤالك مع جوابها في صفحة المؤلفة. وحتى ذلك الحين يبقى سؤالك خاصًا.",
  "book.ask.sentWhereLink": "عرض الأسئلة المُجاب عنها",
  "book.ask.sentDone": "تم",

  "book.ask.waitH": "سؤالك لدى Rosa",
  "book.ask.waitSent": "أُرسل في 12 مارس 2026، ولم يُجَب عنه بعد.",
  "book.ask.waitQLabel": "سؤالك:",
  "book.ask.waitTruth": "قد لا ترد Rosa. ويبقى سؤالك خاصًا ما لم تنشر جوابًا.",
  "book.ask.waitWithdraw": "سحب السؤال",
  "book.ask.waitWithdrawNote": "السحب يحذف سؤالك. ويمكن بعده طرح سؤال آخر.",

  "book.ask.answeredH": "أجابت Rosa عن سؤالك",
  "book.ask.answeredQ": "ما الذي ألهمكِ كتابة هذا الكتاب؟",
  "book.ask.answeredALabel": "جواب Rosa:",
  "book.ask.answeredA": "أحفادي. سألوني لماذا أحتفظ بتذكرة حافلة من عام 1979 في الدرج بجانب سريري، وكان الجواب الحقيقي أطول من أن يُقال بصوت عالٍ. فكتبته. ثم واصلت الكتابة.",
  "book.ask.answeredBody": "سؤالك وجوابها الآن في صفحة المؤلفة، حيث يمكن للجميع قراءتهما.",
  "book.ask.answeredQuota": "استُخدم سؤالك الوحيد عن هذا الكتاب.",

  "book.ask.reportLink": "الإبلاغ عن مشكلة",

  "book.ask.ineligibleH": "الأسئلة متاحة لقرّاء هذا الكتاب",
  "book.ask.ineligibleBody": "يمكن طرح سؤال على Rosa بعد شراء الكتاب أو استعارته عبر Kindle Unlimited.",
  "book.ask.ineligibleLink": "عرض خيارات الشراء",

  "book.ask.offH": "لا تتلقّى Rosa أسئلة في الوقت الحالي",
  "book.ask.offBody": "قد تعيد تشغيلها لاحقًا. لا توجد رسائل خاصة مع مَن كتبوا الكتب، لكن يمكن قراءة الأسئلة التي أجابت عنها.",

  "book.ask.offAfterH": "الأسئلة مغلقة لهذا الكتاب",
  "book.ask.offAfterBody": "أوقفت Rosa أسئلة القراء قبل الإجابة عن سؤالك. حُذف سؤالك ولم يكن علنيًا قط.",

  "book.ask.errorH": "لم يُرسَل سؤالك",
  "book.ask.errorBody": "حدث خلل من جانبنا. ومسودتك ما زالت هنا.",
  "book.ask.errorRetry": "إعادة المحاولة",
  "book.ask.errorDiscard": "حذف المسودة",

  /* Live-region announcements. Screen-reader-only in effect, though not named "Aria". */
  "book.ask.liveSent": "أُرسل السؤال. ويبقى خاصًا ما لم تنشر Rosa جوابًا.",
  "book.ask.liveWithdrawn": "سُحب السؤال وحُذف.",
  "book.ask.liveLimit": "تم بلوغ الحد الأقصى وهو 300 حرف.",
  "book.ask.liveEmpty": "يلزم كتابة السؤال أولًا.",
  "book.ask.liveError": "لم يُرسَل سؤالك. ومسودتك ما زالت هنا.",


  "book.buy.formatKindle": "Kindle",
  "book.buy.orBuy": "أو $4.99 للشراء",
  "book.buy.formatPaperback": "غلاف ورقي",
  "book.buy.kuPitch": "قراءة غير محدودة. ملايين الكتب.",
  "book.buy.readFree": "القراءة مجانًا",
  "book.buy.or": "أو",
  "book.buy.oneClick": "الشراء بنقرة واحدة (1-Click)",
  "book.buy.sendSample": "إرسال عيّنة مجانية",


  /* ---------- author page ---------- */
  "author.name": "Rosa Delgado",
  "author.tabHome": "الرئيسية",
  "author.tabAbout": "نبذة",
  "author.tabBooks": "جميع الكتب",
  "author.aboutH2": "نبذة عن المؤلفة",
  "author.bioHtml": "عملت Rosa Delgado ممرضة إحدى وثلاثين سنة، في مانيلا ثم في شيكاغو. وكتابها الأول هو <em>The Road from Manila</em>، كتبته بالتاغالوغية وترجمته بمساعدة ابنة أختها. لم تكن تخطط لأن تصبح كاتبة؛ كانت تخطط لأن تتذكّر. تسكن قريبًا من أحفادها، وهم سبب وجود هذا الكتاب.",

  "author.qaH2": "أسئلة طُرحت على Rosa",
  "author.qLabel": "السؤال:",
  "author.aLabel": "الجواب:",
  "author.qaMore": "عرض 3 أسئلة أخرى",
  "author.qa1.q": "هل فكّرتِ يومًا في العودة نهائيًا؟",
  "author.qa1.a": "في كل ديسمبر خلال السنوات العشر الأولى. ثم في سنة من السنوات لاحظتُ أن الحنين صار في الاتجاهين، وفهمتُ أن لي بيتين الآن. وهذا موضوع الفصل الرابع عشر.",
  "author.qa2.q": "ما الذي غيّرته الكتابة بالتاغالوغية أولًا في الكتاب؟",
  "author.qa2.a": "كل شيء. بعض الذكريات لا توجد إلا في اللغة التي حدثت بها. تجادلنا أنا وابنة أختي في كل جملة من الترجمة، ومن هذا الجدال جاء صدق الكتاب.",

  "author.popularH2": "الأكثر شعبية",
  "author.bookTitle": "The Road from Manila",
  "author.starsAria": "4.4 من 5 نجوم، 214 تقييمًا",
  "author.orBuy": "أو $4.99 للشراء",
  "author.partOfValue": "من واقع الحياة",
  "author.coverAlt": "غلاف كتاب The Road from Manila",

  "author.access.h3": "كيفية التواصل مع Rosa",
  "author.access.sub": "تختار Rosa ما هو مفعّل، ويمكنها تغييره في أي وقت.",
  "author.access.tier1Label": "أسئلة عن الكتاب",
  "author.access.tier1State": "مفعّل",
  /* كان «تجيب أسبوعيًا». سُحب هذا الوعد بالوتيرة من book.html أصلًا لأن أحدًا لا يقيسه.
     هنا العدّ نفسه الذي يعرضه book.ask.subState، حتى تقول الصفحتان الشيء ذاته. */
  "author.access.tier1Body": "أجابت عن 9 أسئلة من 14.",
  "author.access.tier2Label": "لقاء مباشر للأسئلة",
  "author.access.tier2State": "مفعّل",
  "author.access.tier2Body": "من حين لآخر، بموعد تحدّده Rosa.",
  "author.access.tier3Label": "بدون وصول",
  "author.access.note": "لا توجد رسائل خاصة، ولا تُشارك بيانات الاتصال.",


  /* ---------- browse: the category node (entry point) ---------- */
  /* No book strings of its own: all eight rows reuse index.bookN.*, so the cast reads
     identically here and on the landing page. The sibling-category and refinement labels are
     the Arabic Kindle Store's own taxonomy, not ours. Note that "left rail" is never rendered
     as "الأيسر" — the rail sits on the RIGHT in RTL, so the copy says "العمود الجانبي". */

  "browse.railAria": "الفئة",
  "browse.h1": "كل كتب «من واقع الحياة»",
  "browse.rail.sib1": "الفنون والأدب",
  "browse.rail.sib2": "تاريخية",
  "browse.rail.sib3": "القادة والشخصيات البارزة",
  "browse.rail.sib4": "المذكرات",
  "browse.rail.sib5": "إقليمية",
  "browse.rail.sib6": "فئات محددة",
  "browse.rail.refineH": "تصفية حسب",

  "browse.resultCount": "1-8 من 48 نتيجة",
  "browse.nodeIntro": "مع كل كتاب هنا إقرارٌ ممن كتبه بأنه عاش القصة وكتبها. تعرض Amazon هذه الإقرارات ولا تصادق عليها.",

  "browse.card.h3": "مجموعة من واقع الحياة",
  /* كان «عرض أصغر ومنتقى». كلمة «منتقى» ادّعاء بأن أحدًا انتقى، أي تزكية، وتناقض السطر
     التالي مباشرةً («مكانٌ على الرف لا تقييم»). وما تعرضه index.html هو الكتب الثمانية
     الأولى من الثمانية والأربعين نفسها وبالترتيب نفسه: لم ينتقِها أحد. */
  "browse.card.body": "ثمانية ممن كتبوا هذه الكتب يعرّفون بأنفسهم بكلماتهم، مع بيان مَن يجيب منهم عن أسئلة القراء.",
  "browse.card.cta": "تصفح المجموعة",

  "browse.pagerAria": "صفحات النتائج",
  "browse.pagerNext": "التالي",


  /* ---------- search results ---------- */
  "search.query": "مذكرات عن مغادرة الوطن",
  "search.resultCountHtml": "1-16 من أكثر من 800 نتيجة لـ <span class=\"q\">«مذكرات عن مغادرة الوطن»</span>",
  "search.sponsored": "برعاية",
  "search.byPrefix": "من تأليف",


  /* Left rail. Amazon's existing refinements, reproduced unchanged — we added none. The
     department rows above the current node reuse crumb.*, and the shared refinement headings
     reuse the common.* store chrome above. The four review-filter aria labels follow the
     Arabic storefront's own number agreement: digits for 4 and 3, words for the dual and the
     singular, because "2 نجمة" is not something a native reader hears. */
  "search.rail.dept": "القسم",
  "search.rail.deptChild1": "المذكرات",
  "search.rail.deptChild2": "التراث الثقافي",
  "search.rail.deptChild3": "الإثنية والقومية",
  "search.rail.deptChild4": "الرحّالة والمستكشفون",
  "search.rail.ku": "Kindle Unlimited",
  "search.rail.format": "الصيغة",
  "search.rail.formatAudio": "كتاب مسموع",
  "search.rail.formatPaper": "غلاف ورقي",
  "search.rail.formatHard": "غلاف مقوّى",
  "search.rail.reviewAndUp": "فأعلى",
  "search.rail.review4Aria": "4 نجوم فأعلى",
  "search.rail.review3Aria": "3 نجوم فأعلى",
  "search.rail.review2Aria": "نجمتان فأعلى",
  "search.rail.review1Aria": "نجمة واحدة فأعلى",
  "search.rail.price": "السعر",
  "search.rail.priceUnder5": "أقل من $5",
  "search.rail.price5to10": "$5 إلى $10",
  "search.rail.price10to20": "$10 إلى $20",
  "search.rail.price20up": "$20 فأعلى",
  "search.rail.langEnglish": "الإنجليزية",
  "search.rail.langSpanish": "الإسبانية",
  "search.rail.langFrench": "الفرنسية",
  "search.rail.langChinese": "الصينية",
  "search.rail.langArabic": "العربية",
  "search.rail.seeMore": "عرض المزيد",

  /* Fourteen invented filler results. Titles and names are NOT translated (header rule): a
     store shows an Arabic reader the English title of an English book. The people are
     unspecified and take no gender inflection, and they are not personas. Positions 06 and 11
     are the two collection titles and reuse index.book1.* and index.book5.*. The ratings
     counts follow Arabic number agreement — 11-99 takes the singular تقييمًا, a count ending
     in 3-10 takes تقييمات. */
  "search.r01.title": "The House on Winter Street",
  "search.r01.author": "Anne Prescott",
  "search.r01.starsAria": "4.5 من 5 نجوم، 12,480 تقييمًا",
  "search.r02.title": "Salt and Distance",
  "search.r02.author": "Michael Brandt",
  "search.r02.starsAria": "4.2 من 5 نجوم، 3,109 تقييمات",
  "search.r03.title": "Everything I Left Behind",
  "search.r03.author": "Carol Whitfield",
  "search.r03.starsAria": "4.4 من 5 نجوم، 87 تقييمًا",
  "search.r04.title": "Departures: A Memoir",
  "search.r04.author": "Paul Ashby",
  "search.r04.starsAria": "4.0 من 5 نجوم، 1,204 تقييمات",
  "search.r05.title": "Sixty Miles from Anywhere",
  "search.r05.author": "Janet Kroll",
  "search.r05.starsAria": "4.3 من 5 نجوم، 640 تقييمًا",
  "search.r07.title": "The Long Way Round",
  "search.r07.author": "Stephen Marek",
  "search.r07.starsAria": "4.1 من 5 نجوم، 58 تقييمًا",
  "search.r08.title": "A Door That Did Not Lock",
  "search.r08.author": "Helen Voss",
  "search.r08.starsAria": "4.6 من 5 نجوم، 4,730 تقييمًا",
  "search.r09.title": "After the Move",
  "search.r09.author": "Gregory Lyle",
  "search.r09.starsAria": "3.9 من 5 نجوم، 909 تقييمات",
  "search.r10.title": "What the Suitcase Held",
  "search.r10.author": "Barbara Nell",
  "search.r10.starsAria": "4.2 من 5 نجوم، 176 تقييمًا",
  "search.r12.title": "Homesick for a Place That Changed",
  "search.r12.author": "Diane Cutler",
  "search.r12.starsAria": "4.4 من 5 نجوم، 2,015 تقييمًا",
  "search.r13.title": "The Year of Boxes",
  "search.r13.author": "Thomas Reyburn",
  "search.r13.starsAria": "4.0 من 5 نجوم، 31 تقييمًا",
  "search.r14.title": "Leaving: A Memoir in Essays",
  "search.r14.author": "Ruth Almond",
  "search.r14.starsAria": "4.3 من 5 نجوم، 762 تقييمًا",
  "search.r15.title": "Nobody Warned Me About the Quiet",
  "search.r15.author": "Frank Delahunt",
  "search.r15.starsAria": "4.5 من 5 نجوم، 5,388 تقييمًا",
  "search.r16.title": "The Country I Remember",
  "search.r16.author": "Marjorie Stane",
  "search.r16.starsAria": "4.2 من 5 نجوم، 143 تقييمًا",


  /* ---------- the prototype's own bar and its notes ----------
     Chrome addressed to whoever is trying the prototype, not to a shopper: the
     notice, the page links, and the notes behind the Show-notes toggle.
     Translated like everything else. */
  "demo.bannerAria": "حول هذا النموذج الأولي",
  "demo.noticeHtml": "<b>مشروع طالب، وليس منتجًا من منتجات Amazon.</b> الكتب والأسماء والتقييمات خيالية. ولا يُرسَل أي شيء يُكتب هنا.",
  "demo.navAria": "صفحات النموذج الأولي",
  "demo.pages": "الصفحات",
  "demo.step.search": "البحث",
  "demo.step.category": "الفئة",
  "demo.step.collection": "المجموعة",
  "demo.step.book": "الكتاب",
  "demo.step.author": "المؤلفة",
  "demo.authorView": "لوحة تحكم Rosa",
  "demo.notesShow": "إظهار الملاحظات",
  "demo.notesHide": "إخفاء الملاحظات",
  "revnote.index.1Label": "الواجهة.",
  "revnote.index.1Body": "مجموعة، لا شارة على مستوى المتجر ولا تغيير في ترتيب نتائج البحث. دُرس الاقتراحان واستُبعدا.",
  "revnote.book.1Label": "بكلماتها هي.",
  "revnote.book.1Body": "أمازون تمنح شارة لما تستطيع قياسه، وتقتبس ما لا تستطيع. وهذا هو الشطر المقتبس.",
  "revnote.book.2Label": "نقطة الجذب.",
  "revnote.book.2Body": "الوصول اختياري وقابل للتراجع. كل الحالات متاحة هنا، بما فيها الحالة التي لا يحدث فيها شيء.",
  /* Added 8/17 with the advance-reader signal. */
  "revnote.book.3Label": "إشارة الثقة.",
  "revnote.book.3Body": "«Ask 4» مجسَّدًا: جولة مسبقة على شاكلة Vine أثرها العلني الوحيد هذان الرقمان — على الصفحة من اليوم الأول، قبل أول مراجعة. إشارة، لا مراجعات أبدًا.",
  "revnote.author.1Label": "القرار للمؤلفة.",
  "revnote.author.1Body": "هي التي تختار كل مستوى، ويمكنها إيقافه في أي وقت.",
  "revnote.search.1Label": "ليست مقترحًا لترتيب النتائج.",
  "revnote.search.1Body": "ترتيب هذه النتائج متخيَّل. كل ما نطلبه هو حضور المجموعة.",
  "revnote.browse.1Label": "أين تقع.",
  "revnote.browse.1Body": "مكان في المتجر يمكن تصفحه، إلى جانب فئات تعمل كما تعمل الآن.",
};
