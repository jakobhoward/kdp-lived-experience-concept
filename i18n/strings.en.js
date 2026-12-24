/* Lived Experience prototype — UI strings, English (source of truth).
   Every other locale file mirrors these keys exactly. Do not add or remove a
   key here without updating all of strings.*.js.

   Conventions for translators:
   - GENDER. Two rules, and they pull in opposite directions, so check which case you are in
     before you inflect anything.
     (a) Rosa Delgado and Emily Carter are women (she/her). Inflect role nouns and agreement
         accordingly — "(Author)", "About the author" and
         Rosa's whole first-person voice are all about a specific woman. Several of these
         strings are standalone fragments with no antecedent in them, so this file is the only
         place that tells you. Do not neutralize them; that erases her.
     (b) Every UNSPECIFIED author or reader stays gender-free — "the author", "authors",
         "any author", "the reader", "per reader". Recast the sentence rather than picking a
         gender: relative clauses, the act instead of the actor, impersonal or second-person
         forms. Never doubled forms, slashes, "@" or "-x" endings.
     (c) Marion Hale's gender is deliberately unstated, and the name is deliberately one that
         does not settle it. Nothing about that author needs to be inflected — the name sits
         in the byline slot with no article or role noun, and the voice line is first person,
         which is genderless in all six languages. Do not add a gendered role noun to it.
   - AUTHORSHIP, NOT PUBLISHING. The collection's gate is that the person who LIVED and WROTE
     the book says so. A recast that shifts the actor to whoever *publishes* or *uploads* it
     breaks the concept. Keep the writing, not the publishing, as the thing being attested.
   - Brand names are never translated: Kindle, Kindle Store, Kindle Unlimited,
     Amazon, KDP, Audible, 1-Click.
   - Proper nouns stay in Latin script: Rosa Delgado, Emily Carter, Marion Hale, Manila,
     Chicago, and the names in common.credits.
   - Prices stay in USD with the same digits ($4.99, $14.95, $0.00).
   - Keys ending in "Aria" are screen-reader-only labels.
   - Keys ending in "Html" contain inline markup that must survive intact.
   - BOOK TITLES AND AUTHOR NAMES ARE NOT TRANSLATED. A store shows a Spanish reader the
     English title of an English book. Every "search.rNN.title" and "search.rNN.author"
     stays in Latin script, word for word, in all six locales; they are keyed only because
     hardcoded English in the markup is a defect. The sixteen search-result people are
     unspecified — rule (b) applies: no gender inflection, no added role noun.
   - STORE TAXONOMY AND REFINEMENT LABELS are Amazon's, not ours: crumb.*, common.kuEligible,
     common.avgReview, common.languageLabel, common.sortLabel, common.sortFeatured,
     common.kindleEdition, "search.rail.*", "browse.rail.*". Use the wording Amazon's own
     storefront already uses in that language. Do not coin a new category name.
   - "search.query" and the quoted phrase inside "search.resultCountHtml" are the same search
     query and must be translated identically; the <span class="q"> wrapper survives intact,
     and the quotation marks inside it become the locale's own.
   - DIGITS STAY DIGITS in "book.ask.subState" (9 of 14), "book.ask.liveLimit" (300),
     "browse.resultCount" and "search.resultCountHtml". Those last two may reorder their
     numbers for the locale, but the numbers themselves do not change.
   - SHORT UI STATES STAY SHORT. Button and state labels — "book.ask.sentDone" (Done),
     "book.ask.startBtn", "book.ask.errorRetry", "browse.pagerNext" (Next),
     "common.sortFeatured" (Featured), "search.rail.reviewAndUp" (& Up) — sit in narrow
     controls. Use the shortest natural equivalent; do not expand them into a sentence.
   - TWO REFUSALS ARE LOAD-BEARING AND MUST SURVIVE TRANSLATION.
     "book.ask.*" may never promise a reply, a response time, or an escalation path. The
     panel's whole point is that Amazon does not chase the author and does not answer for
     her. Do not soften "may not reply" into "soon" or "shortly".
     "book.attest.false.*" may never name a review queue, a trust team, an appeals board, a
     verification step, or any Amazon check on whether a story is true. Everything described
     there already exists under KDP's content policies and Amazon's Community Guidelines.
     The governing principle: Amazon badges what it can measure; it quotes what it cannot. */

window.I18N = window.I18N || {};
window.I18N.en = {

  /* ---------- document titles ---------- */
  "index.docTitle": "Lived Experience Collection — landing page (concept)",
  "book.docTitle": "The Road from Manila — book detail (concept)",
  "author.docTitle": "Rosa Delgado — author page (concept)",
  "browse.docTitle": "Lived Experience — category page (concept)",
  "search.docTitle": "memoir about leaving home — search results (concept)",

  /* ---------- shared chrome ---------- */
  "chrome.searchPlaceholder": "Search Kindle Store",
  "chrome.searchAria": "Search Kindle Store",
  "chrome.searchButtonAria": "Search",
  "chrome.greeting": "Hello, Reader",
  "chrome.account": "Account & Lists",
  "chrome.nav.shop": "Shop Books",
  "chrome.nav.categories": "Categories",
  "chrome.nav.trending": "New & Trending",
  "chrome.nav.bestsellers": "Best Sellers & More",
  "chrome.nav.deals": "Deals",
  "chrome.nav.yourbooks": "Your Books",
  "chrome.skipToContent": "Skip to main content",
  "chrome.subnavAria": "Store sections",
  "chrome.breadcrumbAria": "Breadcrumb",
  "search.railAria": "Refine results",

  /* ---------- language switcher ---------- */
  "lang.label": "Language",
  "lang.buttonAria": "Language: {name}. Choose a different language",
  "lang.menuAria": "Choose a language",
  "lang.notice": "This page is showing in {name}.",
  "lang.noticeAction": "Read it in English",
  "lang.noticeDismissAria": "Dismiss this message",

  /* ---------- breadcrumbs and shared labels ---------- */
  "crumb.store": "Kindle Store",
  "crumb.ebooks": "Kindle eBooks",
  "crumb.memoirs": "Biographies & Memoirs",
  "collection.name": "Lived Experience",
  "common.learnMore": "Learn more",
  "common.answersQuestions": "✓ Answers reader questions",
  "common.follow": "+ Follow",
  "common.partOf": "Part of:",
  "common.credits": "Reader Discovery team — Jakob Picciotto · Pablo Ortega · Jalen Oscar Howard · Wanting Chao",

  /* Store chrome shared by search.html and browse.html. These live in common.* rather than
     twice under search.* and browse.* because they are one storefront label appearing on two
     pages — duplicating them is how two locales end up disagreeing about what Amazon calls
     its own sort control. crumb.store / crumb.ebooks / crumb.memoirs are reused for the
     department rows in both left rails for the same reason.
     common.kindleEdition is the format line on a result row AND the Format refinement value.
     It is NOT book.format ("Format: Kindle Edition") — different string, do not collapse. */
  "common.kindleEdition": "Kindle Edition",
  "common.kuEligible": "Kindle Unlimited Eligible",
  "common.avgReview": "Avg. Customer Review",
  "common.languageLabel": "Language",
  "common.sortLabel": "Sort by:",
  "common.sortFeatured": "Featured",

  /* ---------- index: collection landing ---------- */
  "index.kicker": "LIVED EXPERIENCE",
  "index.headline": "First-person stories, in the authors’ own words",
  "index.bannerH2": "Every book here opens with the author’s own words.",
  "index.bannerP": "Authors attest that they lived the story and wrote it. Amazon hosts each statement but doesn’t certify it. Translations are welcome, including AI translations, and authors can choose to take reader questions.",

  "index.book1.title": "The Road from Manila",
  "index.book1.author": "Rosa Delgado",
  "index.book1.voice": "“I left Manila in 1979. I wrote this in Tagalog first, because that is the language I remember it in.”",
  "index.book1.starsAria": "4.4 out of 5 stars, 214 ratings",
  "index.book1.coverAlt": "Cover of The Road from Manila",

  "index.book2.title": "The Unseen Memoir",
  "index.book2.author": "Marion Hale",
  "index.book2.voice": "“I wrote this at my kitchen table over four years, about the year I stopped speaking.”",
  "index.book2.starsAria": "4.3 out of 5 stars, 127 ratings",
  "index.book2.coverAlt": "Cover of The Unseen Memoir",

  "index.book3.title": "Letters Home",
  "index.book3.author": "Emily Carter",
  "index.book3.voice": "“These are my grandmother’s letters, and mine. I typed every one of them myself.”",
  "index.book3.starsAria": "4.5 out of 5 stars, 2,341 ratings",
  "index.book3.coverAlt": "Cover of Letters Home",

  "index.book4.title": "The Last Ninety Acres",
  "index.book4.author": "Dale Whitcomb",
  "index.book4.voice": "“Four generations farmed this ground. I wrote down the year we lost it, because nobody else was going to.”",
  "index.book4.starsAria": "4.2 out of 5 stars, 86 ratings",
  "index.book4.coverAlt": "Cover of The Last Ninety Acres",

  "index.book5.title": "Eleven Addresses",
  "index.book5.author": "Terrance Boyd",
  "index.book5.voice": "“Eleven places in six years after I got out. I wrote most of this on a library computer, an hour at a time.”",
  "index.book5.starsAria": "4.6 out of 5 stars, 438 ratings",
  "index.book5.coverAlt": "Cover of Eleven Addresses",

  "index.book6.title": "Loud in Here",
  "index.book6.author": "Nadia Haddad",
  "index.book6.voice": "“I have been deaf since I was four. This is what a quiet house is actually like from the inside.”",
  "index.book6.starsAria": "4.4 out of 5 stars, 309 ratings",
  "index.book6.coverAlt": "Cover of Loud in Here",

  "index.book7.title": "Sixteen Hundred Miles a Week",
  "index.book7.author": "Ray Okonkwo",
  "index.book7.voice": "“I can’t spell to save my life. I talked this book into my phone between Laredo and Toledo.”",
  "index.book7.starsAria": "4.1 out of 5 stars, 52 ratings",
  "index.book7.coverAlt": "Cover of Sixteen Hundred Miles a Week",

  "index.book8.title": "Coming Back Slow",
  "index.book8.author": "Deborah Aoki",
  "index.book8.voice": "“I had a stroke at fifty-one. Relearning to write took two years. This book took four.”",
  "index.book8.starsAria": "4.7 out of 5 stars, 1,608 ratings",
  "index.book8.coverAlt": "Cover of Coming Back Slow",

  /* The route from the landing page back to the category node it is a view of. Without it
     index.html was a dead end: browse.html linked forward and nothing linked back, and the
     "(48 books)" the book page states had no page on which a reader could see the 48.
     Deliberately a plain "see all" text link, which is what Amazon puts under a merchandised
     grid — not a button, and not a "see more like this", which would be a recommendation. */
  "index.seeAll": "See all 48 Lived Experience books",


  /* ---------- book detail ---------- */
  "book.title": "The Road from Manila",
  "book.bylinePrefix": "by",
  "book.bylineAuthor": "Rosa Delgado",
  "book.bylineRole": "(Author)",
  "book.format": "Format: Kindle Edition",
  "book.starsAria": "4.4 out of 5 stars, 214 ratings",
  "book.partOfValue": "Lived Experience (48 books)",
  "book.coverAlt": "Cover of The Road from Manila",
  "book.readSample": "Read sample",
  "book.audibleSample": "Audible sample",
  "book.visitAuthorPage": "Visit author page",

  "book.attest.h3": "In the author’s own words",
  "book.attest.quote": "“I left Manila in 1979 with one suitcase and my mother’s rosary. I am not a writer — I was a nurse for thirty-one years. I wrote this in Tagalog first, because that is the language I remember it in, and my niece and I translated it together with help from a translation tool. Every word of the story is mine. I lived it.”",
  "book.attest.sigName": "Rosa Delgado, author attestation",
  "book.attest.sigLink": "What happens if an attestation is false?",
  "book.attest.translationNote": "You are reading a translation of Rosa’s statement. The wording she attested to is her own.",

  /* The disclosure under the signature: one question, one answer, no summary beside it.
     It may never name a review queue, a trust team, an appeals board, a verification step,
     or any Amazon check on whether a story is true. */
  "book.attest.false.p1": "If KDP finds that an attestation is false, it removes the book from the collection. The author could also lose publishing access.",
  "book.attest.false.reportLink": "Report a false attestation",

  /* The advance-reader signal. Added 8/17; the five other locales carry these
     reader-facing keys since 8/18. This is the deck's Ask 4 (Vine for
     books, engagement as metadata) made concrete.
     The counts here are the same counts author-dashboard.html reports: 24 invited,
     21 finished. If either number changes, it changes on both pages. */
  "book.arc.stripInvited": "invited early readers",
  "book.arc.stripFinished": "finished it before publication",
  "book.arc.howToggle": "How advance readers work",
  "book.arc.how.p1": "KDP invited 24 readers to read a free advance copy, and 21 finished it before the book came out. Rosa chose to take part but wasn’t told who they were. Advance readers can’t leave reviews through this program.",

  "book.desc.lede": "Because every ordinary life has an extraordinary story worth remembering.",
  "book.desc.p1Html": "In 1979, Rosa Delgado boarded a plane in Manila with a nursing contract, a single suitcase, and no way of knowing she would not see her mother again for eleven years. <em>The Road from Manila</em> is the story of the years between — night shifts in a country whose language she dreamed in translation, remittances folded into birthday cards, and the slow work of building a home while homesick for another.",
  "book.desc.p2": "Written first in Tagalog and translated with her niece, this memoir is for anyone who has ever been the one who left — or the one who stayed.",

  "book.meta.pagesValue": "287 pages",
  "book.meta.pagesLabel": "Print length",
  "book.meta.langValue": "English + Tagalog",
  "book.meta.langLabel": "Language",
  "book.meta.a11yValue": "Supported",
  "book.meta.a11yLabel": "Screen Reader",
  "book.meta.dateValue": "March 2026",
  "book.meta.dateLabel": "Publication date",

  "book.ask.h3": "Finished the book? Ask Rosa",
  /* book.ask.sub ("Author has opted in · Answers weekly") was DELETED here and in all four
     other locale files on 7/30, in the single pass its own note asked for. It promised a
     cadence nobody measures, which is the same failure as the retired "verified human-written"
     badge; book.ask.subState replaced it and counts something Amazon can actually observe.
     Leaving a retired sentence sitting translated in five files is how retired copy comes
     back — the next person needing a subtitle finds it and uses it. */
  "book.ask.subState": "9 of 14 reader questions answered",
  "book.ask.tier1Label": "Questions about the book",
  "book.ask.tier1Body": "One question per reader per book, for verified purchasers and Kindle Unlimited borrowers.",
  "book.ask.tier2Label": "Live reader Q&A",
  "book.ask.live.soon": "Happening in 30 minutes",
  "book.ask.live.remind": "Remind me",
  "book.ask.live.set": "Reminder set. We’ll notify you when Rosa goes live.",
  "book.ask.live.cancel": "Cancel reminder",
  "book.ask.note": "Rosa can see, answer, or delete your question. Your contact details stay private.",
  "book.ask.guidelinesLink": "Guidelines and reporting",

  /* The ask-a-question flow, state by state. Half of these strings exist to say that nothing
     happens: no reply is promised, no time is quoted, no escalation exists. Do not translate
     the refusal away — see the header note. Rosa Delgado is she/her throughout (rule a). */
  "book.ask.startBtn": "Ask a question",

  "book.ask.composeLabel": "Your question for Rosa",
  "book.ask.composeHint": "You can ask one question about this book, up to 300 characters.",
  "book.ask.composeTerms": "Your question stays private unless Rosa publishes it with her answer. Your contact details are never shared.",
  "book.ask.composeSend": "Send question",
  "book.ask.composeCancel": "Cancel",
  "book.ask.composeEmpty": "Write your question first.",

  "book.ask.sentH": "Question sent to Rosa",
  "book.ask.sentBody": "Rosa can answer or delete it, and she may not reply.",
  "book.ask.sentWhere": "If she answers, your question and her answer will appear on her author page. Until then, your question stays private.",
  "book.ask.sentWhereLink": "See answered questions",
  "book.ask.sentDone": "Done",

  "book.ask.waitH": "Your question is with Rosa",
  "book.ask.waitSent": "Asked March 12, 2026. Not answered yet.",
  "book.ask.waitQLabel": "Your question:",
  "book.ask.waitTruth": "Rosa may not reply. Your question stays private unless she publishes an answer.",
  "book.ask.waitWithdraw": "Withdraw question",
  "book.ask.waitWithdrawNote": "Withdrawing deletes your question. You can then ask a different one.",

  "book.ask.answeredH": "Rosa answered your question",
  "book.ask.answeredQ": "What inspired you to write this?",
  /* The answered state shows Rosa's sample exchange (the question and draft her dashboard
     holds as dash.q1), because a scripted answer cannot fit whatever a reader typed. It is
     reachable only by request (?ask=answered), never on a timer. */
  "book.ask.answeredALabel": "Rosa’s answer:",
  "book.ask.answeredA": "My grandchildren. They asked why I keep a 1979 bus ticket in my nightstand, and the true answer was too long to say out loud. So I wrote it down. Then I kept writing.",
  "book.ask.answeredBody": "Your question and her answer are now on her author page, where anyone can read them.",
  "book.ask.answeredQuota": "You’ve used your one question for this book.",

  "book.ask.reportLink": "Report a problem",

  "book.ask.ineligibleH": "Questions are open to readers of this book",
  "book.ask.ineligibleBody": "Buy it or borrow it with Kindle Unlimited to ask Rosa a question.",
  "book.ask.ineligibleLink": "See buying options",

  "book.ask.offH": "Rosa isn’t taking questions right now",
  "book.ask.offBody": "She may turn them back on later. There’s no private messaging with authors, but you can still read the questions she’s answered.",

  "book.ask.offAfterH": "Questions are closed for this book",
  "book.ask.offAfterBody": "Rosa turned off reader questions before answering yours. Your question was deleted and never made public.",

  "book.ask.errorH": "Your question didn’t send",
  "book.ask.errorBody": "Something went wrong on our end. Your draft is still here.",
  "book.ask.errorRetry": "Try again",
  "book.ask.errorDiscard": "Discard draft",

  /* Live-region announcements. Screen-reader-only in effect, though not named "Aria". */
  "book.ask.liveSent": "Question sent. It stays private unless Rosa publishes an answer.",
  "book.ask.liveWithdrawn": "Question withdrawn and deleted.",
  "book.ask.liveLimit": "You’ve reached the 300-character limit.",
  "book.ask.liveEmpty": "Write your question first.",
  "book.ask.liveError": "Your question didn’t send. Your draft is still here.",


  "book.buy.formatKindle": "Kindle",
  "book.buy.orBuy": "or $4.99 to buy",
  "book.buy.formatPaperback": "Paperback",
  "book.buy.kuPitch": "Unlimited reading. Millions of titles.",
  "book.buy.readFree": "Read for Free",
  "book.buy.or": "OR",
  "book.buy.oneClick": "Buy now with 1-Click",
  "book.buy.sendSample": "Send a free sample",


  /* ---------- author page ---------- */
  "author.name": "Rosa Delgado",
  "author.tabHome": "HOME",
  "author.tabAbout": "ABOUT",
  "author.tabBooks": "ALL BOOKS",
  "author.aboutH2": "About the author",
  "author.bioHtml": "Rosa Delgado was a nurse for thirty-one years, in Manila and then in Chicago. <em>The Road from Manila</em> is her first book, written in Tagalog and translated with her niece. She did not plan to be a writer; she planned to remember. She lives near her grandchildren, who are the reason the book exists.",

  "author.qaH2": "Questions readers asked Rosa",
  "author.qLabel": "Question:",
  "author.aLabel": "Answer:",
  "author.qaMore": "Show 3 more",
  "author.qa1.q": "Did you ever think about going back for good?",
  "author.qa1.a": "Every December for the first ten years. Then one year I noticed I was homesick in both directions, and I understood I had two homes now. That is what chapter 14 is about.",
  "author.qa2.q": "What did writing in Tagalog first change about the book?",
  "author.qa2.a": "Everything. Some memories only exist in the language they happened in. My niece and I argued over every sentence of the translation, and the arguing is where the book got honest.",

  /* qa3–qa9 added 8/9, so the page shows all nine the counts promise.
     English only so far — the five other locales fall back to English until translated. */
  "author.qa3.q": "What was the hardest part about writing this book?",
  "author.qa3.a": "The chapter about my mother’s funeral, which I could not fly home for. I wrote it four times in Tagalog and twice in English, and my niece finally told me to stop fixing it — it is supposed to hurt. She was right, so it stayed.",
  "author.qa4.q": "What happened to everyone after the book ends? I got attached to them.",
  "author.qa4.a": "People ask about Lita the most. She went home to Cebu in 1994 and we still talk every Sunday. My night-shift supervisor passed away two years ago; her daughter read the book and asked me a question here, which I still cannot quite believe.",
  "author.qa5.q": "My mother was a nurse who left home the same year you did, and she never talks about it. Did writing it down make it easier to talk about?",
  "author.qa5.a": "For thirty years my whole answer to “what was it like” was “it was fine.” The book is the long answer. Writing it did not make talking easier — it made being asked easier. Maybe leave the first chapter where your mother will find it.",
  "author.qa6.q": "Thank you for writing this — I read it in two nights. What should I read next if your book meant this much to me?",
  "author.qa6.a": "Thank you for reading it. From this collection: Letters Home, because Emily typed her grandmother’s letters the way I kept my mother’s, and Coming Back Slow, because Deborah relearned writing itself and still finished — which shames every excuse I ever made about chapter three.",
  "author.qa7.q": "Do you still have the suitcase?",
  "author.qa7.a": "Yes. My grandchildren keep their Halloween costumes in it now.",
  "author.qa8.q": "Did your niece learn anything new about you from translating it?",
  "author.qa8.a": "That I was afraid. For forty years I had told the family that the first winter was an adventure.",
  "author.qa9.q": "Will you write another book?",
  "author.qa9.a": "This one took me forty years to start. Ask me again in forty.",

  "author.popularH2": "Most popular",
  "author.bookTitle": "The Road from Manila",
  "author.starsAria": "4.4 out of 5 stars, 214 ratings",
  "author.orBuy": "or $4.99 to buy",
  "author.partOfValue": "Lived Experience",
  "author.coverAlt": "Cover of The Road from Manila",

  "author.access.h3": "How to reach Rosa",
  "author.access.sub": "Rosa chooses what’s on and can change it anytime.",
  "author.access.tier1Label": "Questions about the book",
  "author.access.tier1State": "On",
  /* WAS "Answers weekly; nothing public until Rosa publishes it." — the cadence promise was
     already retired from book.html (see book.ask.subState) because nobody measures it, which
     is the same failure as the retired "verified human-written" badge. It survived here, on
     the one page that claims to describe the author's real settings. Replaced with the same
     observed count book.html shows, so the two pages state the same fact. */
  "author.access.tier1Body": "9 of 14 reader questions answered.",
  "author.access.tier2Label": "Live reader Q&A",
  "author.access.tier2State": "On",
  "author.access.tier2Body": "Occasional sessions, scheduled by Rosa.",
  "author.access.tier3Label": "No access",
  "author.access.note": "There are no private messages, and contact details aren’t shared.",


  /* ---------- browse: the category node (entry point) ---------- */
  /* Namespaced browse.* after the page, browse.html, like every other page here.
     This page carries NO book strings of its own: all eight rows reuse index.bookN.title /
     .author / .voice / .coverAlt / .starsAria, so the cast reads identically on the landing
     page and in the category. It also reuses crumb.*, collection.name,
     common.answersQuestions, book.readSample and the common.* store chrome above. */

  "browse.railAria": "Category",
  "browse.h1": "All Lived Experience books",
  "browse.rail.sib1": "Arts & Literature",
  "browse.rail.sib2": "Historical",
  "browse.rail.sib3": "Leaders & Notable People",
  "browse.rail.sib4": "Memoirs",
  "browse.rail.sib5": "Regional",
  "browse.rail.sib6": "Specific Groups",
  "browse.rail.refineH": "Refine by",

  "browse.resultCount": "1-8 of 48 results",
  "browse.nodeIntro": "Every book here comes with its author’s statement that they lived the story and wrote it. Amazon hosts these statements but doesn’t certify them.",

  "browse.card.h3": "The Lived Experience collection",
  /* Never call the collection a selection. "Hand-picked" is an endorsement, and nobody
     picked: index.html shows the first eight of the same forty-eight books, in the same
     order, with each author's own words. The category lists every book without them. */
  "browse.card.body": "Meet eight of these authors in their own words, and see who answers reader questions.",
  "browse.card.cta": "Browse the collection",

  "browse.pagerAria": "Results pages",
  "browse.pagerNext": "Next",


  /* ---------- search results ---------- */
  "search.query": "memoir about leaving home",
  "search.resultCountHtml": "1-16 of over 800 results for <span class=\"q\">“memoir about leaving home”</span>",
  "search.sponsored": "Sponsored",
  "search.byPrefix": "by",


  /* Left rail. Amazon's existing refinements, reproduced unchanged — we added none. The
     department rows above the current node use crumb.store / crumb.ebooks / crumb.memoirs,
     and the shared refinement headings use the common.* store chrome above. */
  "search.rail.dept": "Department",
  "search.rail.deptChild1": "Memoirs",
  "search.rail.deptChild2": "Cultural Heritage",
  "search.rail.deptChild3": "Ethnic & National",
  "search.rail.deptChild4": "Travelers & Explorers",
  "search.rail.ku": "Kindle Unlimited",
  "search.rail.format": "Format",
  "search.rail.formatAudio": "Audiobook",
  "search.rail.formatPaper": "Paperback",
  "search.rail.formatHard": "Hardcover",
  "search.rail.reviewAndUp": "& Up",
  "search.rail.review4Aria": "4 stars and up",
  "search.rail.review3Aria": "3 stars and up",
  "search.rail.review2Aria": "2 stars and up",
  "search.rail.review1Aria": "1 star and up",
  "search.rail.price": "Price",
  "search.rail.priceUnder5": "Under $5",
  "search.rail.price5to10": "$5 to $10",
  "search.rail.price10to20": "$10 to $20",
  "search.rail.price20up": "$20 & Above",
  "search.rail.langEnglish": "English",
  "search.rail.langSpanish": "Spanish",
  "search.rail.langFrench": "French",
  "search.rail.langChinese": "Chinese",
  "search.rail.langArabic": "Arabic",
  "search.rail.seeMore": "See more",

  /* Fourteen invented filler results. Titles and names are NOT translated (header rule), the
     people are unspecified and take no gender inflection (rule b), and they are not personas:
     they carry no biography and appear on no other page. Positions 06 and 11 are the two
     collection titles and reuse index.book1.* and index.book5.*. */
  "search.r01.title": "The House on Winter Street",
  "search.r01.author": "Anne Prescott",
  "search.r01.starsAria": "4.5 out of 5 stars, 12,480 ratings",
  "search.r02.title": "Salt and Distance",
  "search.r02.author": "Michael Brandt",
  "search.r02.starsAria": "4.2 out of 5 stars, 3,109 ratings",
  "search.r03.title": "Everything I Left Behind",
  "search.r03.author": "Carol Whitfield",
  "search.r03.starsAria": "4.4 out of 5 stars, 87 ratings",
  "search.r04.title": "Departures: A Memoir",
  "search.r04.author": "Paul Ashby",
  "search.r04.starsAria": "4.0 out of 5 stars, 1,204 ratings",
  "search.r05.title": "Sixty Miles from Anywhere",
  "search.r05.author": "Janet Kroll",
  "search.r05.starsAria": "4.3 out of 5 stars, 640 ratings",
  "search.r07.title": "The Long Way Round",
  "search.r07.author": "Stephen Marek",
  "search.r07.starsAria": "4.1 out of 5 stars, 58 ratings",
  "search.r08.title": "A Door That Did Not Lock",
  "search.r08.author": "Helen Voss",
  "search.r08.starsAria": "4.6 out of 5 stars, 4,730 ratings",
  "search.r09.title": "After the Move",
  "search.r09.author": "Gregory Lyle",
  "search.r09.starsAria": "3.9 out of 5 stars, 909 ratings",
  "search.r10.title": "What the Suitcase Held",
  "search.r10.author": "Barbara Nell",
  "search.r10.starsAria": "4.2 out of 5 stars, 176 ratings",
  "search.r12.title": "Homesick for a Place That Changed",
  "search.r12.author": "Diane Cutler",
  "search.r12.starsAria": "4.4 out of 5 stars, 2,015 ratings",
  "search.r13.title": "The Year of Boxes",
  "search.r13.author": "Thomas Reyburn",
  "search.r13.starsAria": "4.0 out of 5 stars, 31 ratings",
  "search.r14.title": "Leaving: A Memoir in Essays",
  "search.r14.author": "Ruth Almond",
  "search.r14.starsAria": "4.3 out of 5 stars, 762 ratings",
  "search.r15.title": "Nobody Warned Me About the Quiet",
  "search.r15.author": "Frank Delahunt",
  "search.r15.starsAria": "4.5 out of 5 stars, 5,388 ratings",
  "search.r16.title": "The Country I Remember",
  "search.r16.author": "Marjorie Stane",
  "search.r16.starsAria": "4.2 out of 5 stars, 143 ratings",


  /* ---------- the prototype's own bar and its notes ----------
     Chrome addressed to whoever is trying the prototype, not to a shopper: the
     notice, the page links, and the notes behind the Show-notes toggle.
     Translated like everything else. */
  "demo.bannerAria": "About this prototype",
  "demo.noticeHtml": "<b>Student concept, not an Amazon product.</b> Books, authors, and ratings are fictional. Nothing you enter is sent.",
  "demo.navAria": "Prototype pages",
  "demo.pages": "Pages",
  "demo.step.search": "Search",
  "demo.step.category": "Category",
  "demo.step.collection": "Collection",
  "demo.step.book": "Book",
  "demo.step.author": "Author",
  "demo.notesShow": "Show notes",
  "demo.notesHide": "Hide notes",
  "revnote.index.1Label": "The surface.",
  "revnote.index.1Body": "A collection, not a store-wide badge and not a change to search ranking. Both were considered and retired.",
  "revnote.book.1Label": "In her own words.",
  "revnote.book.1Body": "Amazon badges what it can measure and quotes what it cannot. This is the quoted half.",
  "revnote.book.2Label": "The hook.",
  "revnote.book.2Body": "Reader access is opt-in and reversible. Every state is reachable here, including the one where nothing happens.",
  /* Added 8/17 with the advance-reader signal. */
  "revnote.book.3Label": "The trust signal.",
  "revnote.book.3Body": "Ask 4, made concrete: a Vine-shaped advance round whose only public trace is these counts — on the page from day one, before the first review. Signal, never reviews.",
  "revnote.author.1Label": "The author decides.",
  "revnote.author.1Body": "She chooses each tier and can switch it off at any time.",
  "revnote.search.1Label": "Not a ranking proposal.",
  "revnote.search.1Body": "This result order is invented. All we are asking for is that the collection be present.",
  "revnote.browse.1Label": "Where it lives.",
  "revnote.browse.1Body": "A place in the store a reader can browse, beside categories that work as they already do.",

  /* ---------- the author's view: author-dashboard.html ----------
     Added 8/9, English only so far — the five other locales fall back to English until
     translated (i18n.js warns per key in the console; nothing breaks). The dashboard is
     demo chrome: it is reached from the reviewer bar, never from store navigation.
     Conventions that carry over: Rosa is she/her (rule a); digits stay digits (14, 9,
     3, 2); no promise of a reply, a cadence, or an escalation path may appear here
     either — this page is where the ABSENCE of those obligations is shown from the
     author's side. "Declined" here and "deleted" in book.ask.offAfterBody / waitTruth
     describe the same act; keep them consistent if translating. */
  "demo.authorView": "Rosa’s dashboard",
  "dash.docTitle": "Rosa’s reader questions — author dashboard (concept)",
  "dash.subnavAria": "Author console sections",
  "dash.nav.bookshelf": "Bookshelf",
  "dash.nav.reports": "Reports",
  "dash.nav.community": "Community",
  "dash.nav.marketing": "Marketing",
  "dash.nav.questions": "Reader Questions",
  "dash.greeting": "Hello, Rosa Delgado",
  "dash.account": "Your Bookshelf",
  "dash.h1": "Reader questions for The Road from Manila",
  "dash.intro": "Answer the questions you want to. Nothing is public until you publish it.",
  "dash.sum.received": "received",
  "dash.sum.answered": "answered",
  "dash.sum.pending": "waiting",
  "dash.sum.declined": "deleted",
  "dash.queueH2": "Waiting for you",
  "dash.queueEmpty": "You’re all caught up.",
  "dash.queueOff": "Reader questions are off. Readers can’t send new ones.",
  "dash.q1.q": "What inspired you to write this?",
  "dash.q1.meta": "From a verified reader · Asked March 12, 2026",
  "dash.q2.q": "What inspired you to share your story?",
  "dash.q2.meta": "From a verified reader · Asked March 10, 2026",
  "dash.q3.q": "Why did you choose to write the book?",
  "dash.q3.meta": "From a verified reader · Asked March 8, 2026",
  "dash.draftLabel": "Your draft (not published)",
  "dash.btnPublish": "Publish question and answer",
  "dash.btnEdit": "Edit draft",
  "dash.btnAnswer": "Answer",
  "dash.btnDecline": "Decline",
  "dash.answerLabel": "Your answer",
  "dash.answerHint": "Your answer and the reader’s question will appear on your author page.",
  "dash.answerEmpty": "Write your answer first.",
  "dash.btnSave": "Save draft",
  "dash.btnCancel": "Cancel",
  "dash.declineH": "Decline this question?",
  "dash.declineBody": "It will be deleted. The reader won’t be told.",
  "dash.btnDeclineYes": "Decline and delete",
  "dash.btnDeclineNo": "Keep question",
  "dash.donePublished": "Published. The question and your answer are now public.",
  "dash.doneDeclined": "Declined. The question was deleted.",
  "dash.liveSaved": "Draft saved. It isn’t public.",
  "dash.publishedH2": "Published on your author page",
  "dash.publishedLink": "See your answers as readers do",
  "dash.accessH2": "Your access settings",
  "dash.accessSub": "Yours to change, tier by tier. Changing a tier is never penalized.",
  "dash.stateOff": "Off",
  "dash.tier1Body": "Each verified reader can ask one question about your book.",
  "dash.offH": "Turn off reader questions?",
  "dash.offBody": "Your waiting questions will be deleted. Published answers stay on your author page.",
  "dash.btnOff": "Turn off",
  "dash.btnKeepOn": "Keep on",
  "dash.liveOff": "Reader questions are off. Your waiting questions were deleted.",
  "dash.tier2Body": "You schedule each session.",
  "dash.tier3State": "Always available",
  "dash.tier3Body": "Turn both off anytime. Your book stays in the collection; your attestation and listing stay unchanged.",
  "dash.noMsgNote": "There are no private messages at any tier. You can only reply to questions by publishing an answer; contact details aren’t shared.",

  /* The author's side of the advance-reader signal, added 8/17. These stay
     English in every locale along with the whole dash.* namespace (the author
     console is untranslated).
     Same-numbers contract with book.html: 24 invited, 21 finished, on both
     pages or on neither. */
  "dash.arc.h2": "Advance readers",
  "dash.arc.sub": "Run by KDP before publication",
  "dash.arc.invited": "invited",
  "dash.arc.finished": "finished the book",
  "dash.arc.body": "Your book page shows only these counts. KDP doesn’t share who the readers were, and they can’t contact you or leave reviews through this program. Taking part is optional, and skipping it is never penalized.",
};
