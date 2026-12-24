/* Lived Experience prototype — UI strings, French (fr).
   Mirrors every key in strings.en.js. See that file's header for the full rules; the
   notes below cover only what's specific to French.

   - ADDRESS: "vous" throughout, matching Amazon.fr's own register — unlike the Spanish
     file's "tú", which matches Amazon.es's. Both are locale-correct, not a contradiction.
   - GENDER (rule a). Rosa Delgado and Emily Carter are she/her. French inflects past
     participles and profession nouns for gender, so this surfaces in more places than in
     English: "autrice" (not the masculine-generic "auteur"), "infirmière", "écrivaine",
     and — wherever Rosa speaks in the first person with an être-auxiliary verb or an
     agreeing past participle — the feminine form ("je suis partie", not "parti"). Emily's
     one first-person line uses avoir with a preceding direct object, so its agreement
     ("tapées") tracks the object's gender (lettres, fem.), not Emily's — that one was
     already going to be feminine regardless of who wrote it, so it proves nothing about
     rule (a) either way.
   - GENDER (rule b). Every unspecified author or reader stays gender-free. French has no
     good epicene pronoun, so the recast tools are: "la personne qui a écrit le livre" /
     "quiconque a écrit un livre" (grammatically feminine or invariable, refers to anyone),
     the reflexive/passive ("ont reçu une réponse" instead of naming who answered), or
     dropping the actor as a modifier entirely ("cette page", not "une page d'auteur").
     "La personne … elle" is a standard, widely taught French inclusive-writing pattern:
     "personne" is grammatically feminine, so "elle" is required agreement, not a claim
     about anyone's gender. Never "auteur·ice", "auteur/autrice", or "auteur-e".
   - GENDER (rule c). Marion Hale's voice line ("I wrote this…I stopped speaking") uses
     avoir with no preceding direct object, so it takes no visible agreement in French
     either — the claim that this line is genderless in all shipped languages holds here
     too. Nothing was added to settle it.
   - PUNCTUATION. French puts a non-breaking space before ; : ! ? — rendered here as a
     literal U+00A0 wherever the English source string itself contains a colon (so
     "Sort by:" → "Trier par :", not touching labels that carry no colon in English,
     like the book.meta.*Label captions). Quotations use « » with U+00A0 inside, matching
     standard French typographic convention.
   - NUMBERS. Decimal comma. Thousands grouped with a narrow no-break space (U+202F) from
     four digits up — this is exactly what Intl.NumberFormat('fr-FR') renders (verified),
     so a screen reader hears the same number a sighted reader sees, same principle as the
     Spanish file's comment on this. "800", "300", "48", "9 of 14" etc. stay ungrouped —
     three digits or fewer never group in French either.
   - AMAZON'S OWN WORDING. crumb.*, common.kuEligible, common.avgReview,
     common.languageLabel, common.sortLabel, common.sortFeatured, common.kindleEdition,
     search.rail.*, browse.rail.* use the terms Amazon's own French storefront uses
     ("Boutique Kindle", "Format Kindle", "Note moyenne des clients", "Trier par"), not
     invented ones. */
window.I18N = window.I18N || {};
window.I18N.fr = {

  /* ---------- document titles ---------- */
  "index.docTitle": "Collection Expérience vécue — page d'accueil (concept)",
  "book.docTitle": "The Road from Manila — fiche du livre (concept)",
  "author.docTitle": "Rosa Delgado — page de l'autrice (concept)",
  "browse.docTitle": "Expérience vécue — page de catégorie (concept)",
  "search.docTitle": "mémoires sur le départ de chez soi — résultats de recherche (concept)",

  /* ---------- shared chrome ---------- */
  "chrome.searchPlaceholder": "Rechercher dans la Boutique Kindle",
  "chrome.searchAria": "Rechercher dans la Boutique Kindle",
  "chrome.searchButtonAria": "Rechercher",
  "chrome.greeting": "Bonjour, identifiez-vous",
  "chrome.account": "Compte et listes",
  "chrome.nav.shop": "Livres",
  "chrome.nav.categories": "Catégories",
  "chrome.nav.trending": "Nouveautés et tendances",
  "chrome.nav.bestsellers": "Meilleures ventes",
  "chrome.nav.deals": "Bons plans",
  "chrome.nav.yourbooks": "Vos livres",
  "chrome.skipToContent": "Passer au contenu principal",
  "chrome.subnavAria": "Sections de la boutique",
  "chrome.breadcrumbAria": "Fil d'Ariane",
  "search.railAria": "Affiner les résultats",

  /* ---------- language switcher ---------- */
  "lang.label": "Langue",
  "lang.buttonAria": "Langue : {name}. Choisir une autre langue",
  "lang.menuAria": "Choisir une langue",
  "lang.notice": "Cette page s'affiche en {name}.",
  "lang.noticeAction": "La lire en anglais",
  "lang.noticeDismissAria": "Fermer ce message",

  /* ---------- breadcrumbs and shared labels ---------- */
  "crumb.store": "Boutique Kindle",
  "crumb.ebooks": "eBooks Kindle",
  "crumb.memoirs": "Biographies et mémoires",
  "collection.name": "Expérience vécue",
  "common.learnMore": "En savoir plus",
  "common.answersQuestions": "✓ Répond à vos questions",
  "common.follow": "+ Suivre",
  "common.partOf": "Fait partie de :",
  "common.credits": "Équipe Reader Discovery — Jakob Picciotto · Pablo Ortega · Jalen Oscar Howard · Wanting Chao",

  /* Store chrome shared by search.html and browse.html — Amazon's own storefront wording
     in French, not ours to invent.
     common.kindleEdition ("Format Kindle") is the format line on a result row AND the
     Format refinement value. It is NOT book.format ("Format : Format Kindle" reads
     oddly doubled, so book.format below is phrased differently) — different string.
     common.kuEligible: "Disponible avec Kindle Unlimited" rather than a calque of
     "eligible" ("éligible" reads bureaucratic here) — an availability statement, matching
     how the Spanish file solved the same false-friend problem. */
  "common.kindleEdition": "Format Kindle",
  "common.kuEligible": "Disponible avec Kindle Unlimited",
  "common.avgReview": "Note moyenne des clients",
  "common.languageLabel": "Langue",
  "common.sortLabel": "Trier par :",
  "common.sortFeatured": "Pertinence",

  /* ---------- index: collection landing ---------- */
  "index.kicker": "EXPÉRIENCE VÉCUE",
  "index.headline": "Des récits à la première personne, dans les mots de qui les a vécus",
  "index.bannerH2": "Chaque livre de cette collection s'ouvre sur les mots de la personne qui l'a écrit.",
  "index.bannerP": "La personne qui écrit déclare avoir vécu l'histoire et l'avoir écrite. Amazon héberge chaque déclaration, mais ne la certifie pas. Les traductions, y compris par IA, sont les bienvenues, et répondre aux questions du lectorat est facultatif.",

  "index.book1.title": "The Road from Manila",
  "index.book1.author": "Rosa Delgado",
  "index.book1.voice": "« J'ai quitté Manille en 1979. Je l'ai écrit d'abord en tagalog, car c'est la langue dans laquelle je m'en souviens. »",
  "index.book1.starsAria": "4,4 sur 5 étoiles, 214 évaluations",
  "index.book1.coverAlt": "Couverture de The Road from Manila",

  "index.book2.title": "The Unseen Memoir",
  "index.book2.author": "Marion Hale",
  "index.book2.voice": "« J'ai écrit ceci sur la table de ma cuisine, pendant quatre ans, sur l'année où j'ai arrêté de parler. »",
  "index.book2.starsAria": "4,3 sur 5 étoiles, 127 évaluations",
  "index.book2.coverAlt": "Couverture de The Unseen Memoir",

  "index.book3.title": "Letters Home",
  "index.book3.author": "Emily Carter",
  "index.book3.voice": "« Ce sont les lettres de ma grand-mère, et les miennes. Je les ai toutes tapées moi-même. »",
  "index.book3.starsAria": "4,5 sur 5 étoiles, 2 341 évaluations",
  "index.book3.coverAlt": "Couverture de Letters Home",

  "index.book4.title": "The Last Ninety Acres",
  "index.book4.author": "Dale Whitcomb",
  "index.book4.voice": "« Quatre générations ont cultivé cette terre. J'ai écrit l'année où nous l'avons perdue, parce que personne d'autre ne l'aurait fait. »",
  "index.book4.starsAria": "4,2 sur 5 étoiles, 86 évaluations",
  "index.book4.coverAlt": "Couverture de The Last Ninety Acres",

  "index.book5.title": "Eleven Addresses",
  "index.book5.author": "Terrance Boyd",
  "index.book5.voice": "« Onze adresses en six ans après ma sortie de prison. J'ai écrit l'essentiel de ceci sur un ordinateur de bibliothèque, une heure à la fois. »",
  "index.book5.starsAria": "4,6 sur 5 étoiles, 438 évaluations",
  "index.book5.coverAlt": "Couverture de Eleven Addresses",

  "index.book6.title": "Loud in Here",
  "index.book6.author": "Nadia Haddad",
  "index.book6.voice": "« Je suis sourde depuis l'âge de quatre ans. Voici à quoi ressemble vraiment une maison silencieuse, vue de l'intérieur. »",
  "index.book6.starsAria": "4,4 sur 5 étoiles, 309 évaluations",
  "index.book6.coverAlt": "Couverture de Loud in Here",

  "index.book7.title": "Sixteen Hundred Miles a Week",
  "index.book7.author": "Ray Okonkwo",
  "index.book7.voice": "« Je ne sais pas écrire sans fautes. J'ai dicté ce livre à mon téléphone, entre Laredo et Toledo. »",
  "index.book7.starsAria": "4,1 sur 5 étoiles, 52 évaluations",
  "index.book7.coverAlt": "Couverture de Sixteen Hundred Miles a Week",

  "index.book8.title": "Coming Back Slow",
  "index.book8.author": "Deborah Aoki",
  "index.book8.voice": "« J'ai eu un AVC à cinquante et un ans. Réapprendre à écrire m'a pris deux ans. Ce livre, quatre. »",
  "index.book8.starsAria": "4,7 sur 5 étoiles, 1 608 évaluations",
  "index.book8.coverAlt": "Couverture de Coming Back Slow",

  /* The route from the landing page back to the category node it is a view of. Plain text
     link, matching what Amazon puts under a merchandised grid — not a button, and not a
     recommendation-flavored "plus comme ceci". */
  "index.seeAll": "Voir les 48 livres Expérience vécue",


  /* ---------- book detail ---------- */
  "book.title": "The Road from Manila",
  "book.bylinePrefix": "de",
  "book.bylineAuthor": "Rosa Delgado",
  "book.bylineRole": "(Autrice)",
  "book.format": "Format : Format Kindle",
  "book.starsAria": "4,4 sur 5 étoiles, 214 évaluations",
  "book.partOfValue": "Expérience vécue (48 livres)",
  "book.coverAlt": "Couverture de The Road from Manila",
  "book.readSample": "Lire un extrait",
  "book.audibleSample": "Extrait Audible",
  "book.visitAuthorPage": "Voir la page de l'autrice",

  "book.attest.h3": "Dans ses propres mots",
  "book.attest.quote": "« Je suis partie de Manille en 1979 avec une valise et le chapelet de ma mère. Je ne suis pas écrivaine — j'ai été infirmière pendant trente et un ans. J'ai d'abord écrit ceci en tagalog, car c'est la langue dans laquelle je m'en souviens, et ma nièce et moi l'avons traduit ensemble, avec l'aide d'un outil de traduction. Chaque mot de cette histoire est le mien. Je l'ai vécue. »",
  "book.attest.sigName": "Rosa Delgado, déclaration de l'autrice",
  "book.attest.sigLink": "Que se passe-t-il si une déclaration est fausse ?",
  "book.attest.translationNote": "Vous lisez une traduction de la déclaration de Rosa. Les mots qu'elle a déclarés sont les siens.",

  /* The inline "See more" expansion under the signature. book.attest.sigLink is reused as
     the disclosure button's label. Nothing below may name a review queue, a trust team, an
     appeals board, a verification step, or any Amazon check on whether a story is true —
     "comité", "équipe de confiance" and "vérification" are all out. Everything described
     already exists under KDP policy. These paragraphs describe the general mechanism, not
     Rosa specifically, so the actor stays ungendered throughout: "la personne qui a écrit
     le livre" / "quiconque a écrit un livre", never a bare "l'auteur". */
  "book.attest.false.p1": "Si KDP constate qu'une déclaration est fausse, le livre est retiré de la collection. La personne qui l'a écrit peut aussi perdre l'accès à la publication.",
  "book.attest.false.reportLink": "Signaler une fausse déclaration",

  /* The advance-reader signal — the reader-facing half, translated 8/18. Same
     counts as author-dashboard.html: 24 invited, 21 finished, both pages or
     neither. The dashboard's own dash.arc.* keys are deliberately NOT here:
     the whole dash.* namespace stays English in every locale (the author
     console is untranslated). */
  "book.arc.stripInvited": "personnes invitées en avant-première",
  "book.arc.stripFinished": "l'ont terminé avant publication",
  "book.arc.howToggle": "Comment fonctionne la lecture en avant-première",
  "book.arc.how.p1": "KDP a invité 24 personnes à lire un exemplaire gratuit en avant-première, et 21 l'ont terminé avant la publication. Rosa a accepté de participer, mais on ne lui a pas dit qui elles étaient. Ce programme ne permet pas de laisser d'avis.",

  "book.desc.lede": "Parce que toute vie ordinaire porte une histoire extraordinaire qui mérite d'être retenue.",
  "book.desc.p1Html": "En 1979, Rosa Delgado est montée dans un avion à Manille avec un contrat d'infirmière, une seule valise, et sans savoir qu'elle ne reverrait pas sa mère avant onze ans. <em>The Road from Manila</em> raconte les années qui ont suivi : des gardes de nuit dans un pays dont elle rêvait la langue en traduction, des mandats glissés dans des cartes d'anniversaire, et le lent travail de se construire un foyer tout en regrettant l'autre.",
  "book.desc.p2": "Écrit d'abord en tagalog et traduit avec sa nièce, ce livre s'adresse à quiconque a un jour été la personne qui est partie — ou celle qui est restée.",

  "book.meta.pagesValue": "287 pages",
  "book.meta.pagesLabel": "Longueur d'impression",
  "book.meta.langValue": "Anglais + Tagalog",
  "book.meta.langLabel": "Langue",
  "book.meta.a11yValue": "Pris en charge",
  "book.meta.a11yLabel": "Lecteur d'écran",
  "book.meta.dateValue": "mars 2026",
  "book.meta.dateLabel": "Date de publication",

  "book.ask.h3": "Livre terminé ? Posez votre question à Rosa",
  /* book.ask.sub deleted 7/30 in all five locale files that existed then, per its own note.
     It promised a cadence nobody measures; book.ask.subState replaced it with an observed
     count. Not reintroduced here. */
  "book.ask.subState": "9 questions sur 14 ont reçu une réponse",
  "book.ask.tier1Label": "Questions sur le livre",
  "book.ask.tier1Body": "Une question par personne et par livre, pour les achats vérifiés et les emprunts Kindle Unlimited.",
  "book.ask.tier2Label": "Séance de questions en direct",
  "book.ask.live.soon": "Commence dans 30 minutes",
  "book.ask.live.remind": "Me le rappeler",
  "book.ask.live.set": "Rappel activé. Vous recevrez une notification quand Rosa sera en direct.",
  "book.ask.live.cancel": "Annuler le rappel",
  "book.ask.note": "Rosa peut voir votre question, y répondre ou la supprimer. Vos coordonnées restent privées.",
  "book.ask.guidelinesLink": "Règles et signalement",

  /* The ask-a-question flow, state by state. Half of these strings exist to say that
     nothing happens: no reply is promised, no time is quoted, no escalation exists. The
     refusal is the content — "nous ne savons pas" must not soften into "bientôt" or "sous
     peu", and nothing here may hint that Amazon follows up. Rosa Delgado is she/her
     throughout (rule a); the reader is addressed as "vous", matching Amazon.fr's own
     register. */
  "book.ask.startBtn": "Poser une question",

  "book.ask.composeLabel": "Votre question pour Rosa",
  "book.ask.composeHint": "Vous pouvez poser une seule question sur ce livre, en 300 caractères maximum.",
  "book.ask.composeTerms": "Votre question reste privée, sauf si Rosa la publie avec sa réponse. Vos coordonnées ne sont jamais partagées.",
  "book.ask.composeSend": "Envoyer la question",
  "book.ask.composeCancel": "Annuler",
  "book.ask.composeEmpty": "Écrivez d'abord votre question.",

  "book.ask.sentH": "Question envoyée à Rosa",
  "book.ask.sentBody": "Rosa peut y répondre ou la supprimer, et il est possible qu'elle ne réponde pas.",
  "book.ask.sentWhere": "Si elle répond, votre question et sa réponse apparaîtront sur sa page d'autrice. D'ici là, votre question reste privée.",
  "book.ask.sentWhereLink": "Voir les questions répondues",
  "book.ask.sentDone": "Terminé",

  "book.ask.waitH": "Votre question est avec Rosa",
  "book.ask.waitSent": "Posée le 12 mars 2026. Pas encore de réponse.",
  "book.ask.waitQLabel": "Votre question :",
  "book.ask.waitTruth": "Il est possible que Rosa ne réponde pas. Votre question reste privée, sauf si elle publie une réponse.",
  "book.ask.waitWithdraw": "Retirer la question",
  "book.ask.waitWithdrawNote": "La retirer la supprime. Vous pourrez ensuite en poser une autre.",

  "book.ask.answeredH": "Rosa a répondu à votre question",
  "book.ask.answeredQ": "Qu'est-ce qui vous a donné envie d'écrire ce livre ?",
  "book.ask.answeredALabel": "Réponse de Rosa :",
  "book.ask.answeredA": "Mes petits-enfants. Ils m'ont demandé pourquoi je garde un ticket de bus de 1979 dans ma table de nuit, et la vraie réponse était trop longue pour être dite à voix haute. Alors je l'ai écrite. Et puis j'ai continué à écrire.",
  "book.ask.answeredBody": "Votre question et sa réponse sont maintenant sur sa page d'autrice, où tout le monde peut les lire.",
  "book.ask.answeredQuota": "Vous avez utilisé votre unique question pour ce livre.",

  "book.ask.reportLink": "Signaler un problème",

  "book.ask.ineligibleH": "Les questions sont ouvertes à qui a ce livre",
  "book.ask.ineligibleBody": "Achetez-le ou empruntez-le avec Kindle Unlimited pour poser une question à Rosa.",
  "book.ask.ineligibleLink": "Voir les options d'achat",

  "book.ask.offH": "Rosa n'accepte pas de questions en ce moment",
  "book.ask.offBody": "Elle les réactivera peut-être plus tard. Il n'y a pas de messagerie privée avec les personnes qui écrivent, mais vous pouvez lire les questions auxquelles elle a répondu.",

  "book.ask.offAfterH": "Les questions sont fermées pour ce livre",
  "book.ask.offAfterBody": "Rosa a désactivé les questions avant de répondre à la vôtre. Votre question a été supprimée et n'a jamais été publique.",

  "book.ask.errorH": "Votre question n'a pas été envoyée",
  "book.ask.errorBody": "Un problème est survenu de notre côté. Votre brouillon est toujours là.",
  "book.ask.errorRetry": "Réessayer",
  "book.ask.errorDiscard": "Supprimer le brouillon",

  /* Live-region announcements. Screen-reader-only in effect, though not named "Aria". */
  "book.ask.liveSent": "Question envoyée. Elle reste privée, sauf si Rosa publie une réponse.",
  "book.ask.liveWithdrawn": "Question retirée et supprimée.",
  "book.ask.liveLimit": "Vous avez atteint la limite de 300 caractères.",
  "book.ask.liveEmpty": "Écrivez d'abord votre question.",
  "book.ask.liveError": "Votre question n'a pas été envoyée. Votre brouillon est toujours là.",


  "book.buy.formatKindle": "Kindle",
  "book.buy.orBuy": "ou 4,99 $ à l'achat",
  "book.buy.formatPaperback": "Broché",
  "book.buy.kuPitch": "Lecture illimitée. Des millions de titres.",
  "book.buy.readFree": "Lire gratuitement",
  "book.buy.or": "OU",
  "book.buy.oneClick": "Acheter avec 1-Click",
  "book.buy.sendSample": "Envoyer un extrait gratuit",


  /* ---------- author page ---------- */
  "author.name": "Rosa Delgado",
  "author.tabHome": "ACCUEIL",
  "author.tabAbout": "À PROPOS",
  "author.tabBooks": "TOUS LES LIVRES",
  "author.aboutH2": "À propos de l'autrice",
  "author.bioHtml": "Rosa Delgado a été infirmière pendant trente et un ans, à Manille puis à Chicago. <em>The Road from Manila</em> est son premier livre, écrit en tagalog et traduit avec sa nièce. Elle ne prévoyait pas de devenir écrivaine ; elle prévoyait de se souvenir. Elle vit près de ses petits-enfants, qui sont la raison pour laquelle ce livre existe.",

  "author.qaH2": "Questions posées à Rosa par le lectorat",
  "author.qLabel": "Question :",
  "author.aLabel": "Réponse :",
  "author.qaMore": "Afficher 3 autres questions",
  "author.qa1.q": "Avez-vous déjà pensé à repartir pour de bon ?",
  "author.qa1.a": "Chaque mois de décembre, pendant les dix premières années. Puis, une année, j'ai remarqué que le mal du pays me prenait dans les deux sens, et j'ai compris que j'avais désormais deux foyers. C'est le sujet du chapitre 14.",
  "author.qa2.q": "Qu'est-ce que le fait d'écrire d'abord en tagalog a changé au livre ?",
  "author.qa2.a": "Tout. Certains souvenirs n'existent que dans la langue où ils se sont passés. Ma nièce et moi nous sommes disputées sur chaque phrase de la traduction, et c'est dans ces disputes que le livre est devenu sincère.",

  "author.popularH2": "Les plus populaires",
  "author.bookTitle": "The Road from Manila",
  "author.starsAria": "4,4 sur 5 étoiles, 214 évaluations",
  "author.orBuy": "ou 4,99 $ à l'achat",
  "author.partOfValue": "Expérience vécue",
  "author.coverAlt": "Couverture de The Road from Manila",

  "author.access.h3": "Comment joindre Rosa",
  "author.access.sub": "Rosa choisit ce qui est activé et peut le modifier à tout moment.",
  "author.access.tier1Label": "Questions sur le livre",
  "author.access.tier1State": "Activé",
  /* WAS "Répond chaque semaine…" — the cadence promise was already retired from book.html
     because nobody measures it. Replaced with the same observed count book.html shows, so
     the two pages state the same fact. */
  "author.access.tier1Body": "9 questions sur 14 ont reçu une réponse.",
  "author.access.tier2Label": "Séance de questions en direct",
  "author.access.tier2State": "Activé",
  "author.access.tier2Body": "Séances occasionnelles, programmées par Rosa.",
  "author.access.tier3Label": "Aucun accès",
  "author.access.note": "Il n'y a pas de messagerie privée, et les coordonnées ne sont pas partagées.",


  /* ---------- browse: the category node (entry point) ---------- */
  /* Carries no book strings of its own: all eight rows reuse index.bookN.*, so the cast
     reads identically on the landing page and in the category. It also reuses crumb.*,
     collection.name, common.answersQuestions, book.readSample and the common.* store
     chrome above. Sibling categories are Amazon's own taxonomy under "Biographies et
     mémoires" — not invented names. */

  "browse.railAria": "Catégorie",
  "browse.h1": "Tous les livres Expérience vécue",
  "browse.rail.sib1": "Arts et littérature",
  "browse.rail.sib2": "Historiques",
  "browse.rail.sib3": "Grandes figures et personnalités",
  "browse.rail.sib4": "Mémoires",
  "browse.rail.sib5": "Régionales",
  "browse.rail.sib6": "Groupes spécifiques",
  "browse.rail.refineH": "Affiner par",

  "browse.resultCount": "1-8 sur 48 résultats",
  /* "Authors choose this category … when they publish it" is recast as "la personne qui
     l'a écrit… au moment de le publier" — the actor stays the person who WROTE it (the
     gate is authorship, not publishing), and "la personne" takes no gender. */
  "browse.nodeIntro": "Chaque livre est accompagné d'une déclaration : la personne qui l'a écrit a vécu cette histoire. Amazon héberge ces déclarations, mais ne les certifie pas.",

  "browse.card.h3": "La collection Expérience vécue",
  /* WAS "Une sélection plus restreinte de cette catégorie" — "sélection" affirme qu'un
     choix éditorial a été fait, c'est-à-dire un aval, ce qui contredisait la phrase
     suivante ("être ici est une place sur l'étagère, pas une note"). index.html montre les
     huit premiers des mêmes quarante-huit livres, dans le même ordre : personne ne les
     a sélectionnés. */
  "browse.card.body": "Découvrez huit de ces personnes dans leurs propres mots, et voyez lesquelles répondent aux questions.",
  "browse.card.cta": "Parcourir la collection",

  "browse.pagerAria": "Pages de résultats",
  "browse.pagerNext": "Suivant",


  /* ---------- search results ---------- */
  "search.query": "mémoires sur le départ de chez soi",
  "search.resultCountHtml": "1-16 sur plus de 800 résultats pour <span class=\"q\">« mémoires sur le départ de chez soi »</span>",
  "search.sponsored": "Sponsorisé",
  "search.byPrefix": "de",


  /* Left rail. Amazon's existing refinements, reproduced unchanged — we added none. */
  "search.rail.dept": "Catégorie",
  "search.rail.deptChild1": "Mémoires",
  "search.rail.deptChild2": "Patrimoine culturel",
  "search.rail.deptChild3": "Ethniques et nationales",
  "search.rail.deptChild4": "Voyageurs et explorateurs",
  "search.rail.ku": "Kindle Unlimited",
  "search.rail.format": "Format",
  "search.rail.formatAudio": "Livre audio",
  "search.rail.formatPaper": "Broché",
  "search.rail.formatHard": "Relié",
  "search.rail.reviewAndUp": "et plus",
  "search.rail.review4Aria": "4 étoiles et plus",
  "search.rail.review3Aria": "3 étoiles et plus",
  "search.rail.review2Aria": "2 étoiles et plus",
  "search.rail.review1Aria": "1 étoile et plus",
  "search.rail.price": "Prix",
  "search.rail.priceUnder5": "Moins de 5 $",
  "search.rail.price5to10": "De 5 $ à 10 $",
  "search.rail.price10to20": "De 10 $ à 20 $",
  "search.rail.price20up": "20 $ et plus",
  "search.rail.langEnglish": "Anglais",
  "search.rail.langSpanish": "Espagnol",
  "search.rail.langFrench": "Français",
  "search.rail.langChinese": "Chinois",
  "search.rail.langArabic": "Arabe",
  "search.rail.seeMore": "Voir plus",

  /* Fourteen invented filler results. Titles and names are NOT translated (header rule),
     the people are unspecified and take no gender inflection (rule b), and they are not
     personas. Only the starsAria strings change: decimal comma, and narrow-no-break-space
     grouping from four digits up, matching Intl.NumberFormat('fr-FR'). */
  "search.r01.title": "The House on Winter Street",
  "search.r01.author": "Anne Prescott",
  "search.r01.starsAria": "4,5 sur 5 étoiles, 12 480 évaluations",
  "search.r02.title": "Salt and Distance",
  "search.r02.author": "Michael Brandt",
  "search.r02.starsAria": "4,2 sur 5 étoiles, 3 109 évaluations",
  "search.r03.title": "Everything I Left Behind",
  "search.r03.author": "Carol Whitfield",
  "search.r03.starsAria": "4,4 sur 5 étoiles, 87 évaluations",
  "search.r04.title": "Departures: A Memoir",
  "search.r04.author": "Paul Ashby",
  "search.r04.starsAria": "4,0 sur 5 étoiles, 1 204 évaluations",
  "search.r05.title": "Sixty Miles from Anywhere",
  "search.r05.author": "Janet Kroll",
  "search.r05.starsAria": "4,3 sur 5 étoiles, 640 évaluations",
  "search.r07.title": "The Long Way Round",
  "search.r07.author": "Stephen Marek",
  "search.r07.starsAria": "4,1 sur 5 étoiles, 58 évaluations",
  "search.r08.title": "A Door That Did Not Lock",
  "search.r08.author": "Helen Voss",
  "search.r08.starsAria": "4,6 sur 5 étoiles, 4 730 évaluations",
  "search.r09.title": "After the Move",
  "search.r09.author": "Gregory Lyle",
  "search.r09.starsAria": "3,9 sur 5 étoiles, 909 évaluations",
  "search.r10.title": "What the Suitcase Held",
  "search.r10.author": "Barbara Nell",
  "search.r10.starsAria": "4,2 sur 5 étoiles, 176 évaluations",
  "search.r12.title": "Homesick for a Place That Changed",
  "search.r12.author": "Diane Cutler",
  "search.r12.starsAria": "4,4 sur 5 étoiles, 2 015 évaluations",
  "search.r13.title": "The Year of Boxes",
  "search.r13.author": "Thomas Reyburn",
  "search.r13.starsAria": "4,0 sur 5 étoiles, 31 évaluations",
  "search.r14.title": "Leaving: A Memoir in Essays",
  "search.r14.author": "Ruth Almond",
  "search.r14.starsAria": "4,3 sur 5 étoiles, 762 évaluations",
  "search.r15.title": "Nobody Warned Me About the Quiet",
  "search.r15.author": "Frank Delahunt",
  "search.r15.starsAria": "4,5 sur 5 étoiles, 5 388 évaluations",
  "search.r16.title": "The Country I Remember",
  "search.r16.author": "Marjorie Stane",
  "search.r16.starsAria": "4,2 sur 5 étoiles, 143 évaluations",


  /* ---------- the prototype's own bar and its notes ----------
     Chrome addressed to whoever is trying the prototype, not to a shopper: the
     notice, the page links, and the notes behind the Show-notes toggle.
     Translated like everything else. */
  "demo.bannerAria": "À propos de ce prototype",
  "demo.noticeHtml": "<b>Projet de cours, pas un produit Amazon.</b> Les livres, les noms et les évaluations sont fictifs. Rien de ce que vous écrivez n'est envoyé.",
  "demo.navAria": "Pages du prototype",
  "demo.pages": "Pages",
  "demo.step.search": "Recherche",
  "demo.step.category": "Catégorie",
  "demo.step.collection": "Collection",
  "demo.step.book": "Livre",
  "demo.step.author": "Autrice",
  "demo.authorView": "Tableau de bord de Rosa",
  "demo.notesShow": "Afficher les notes",
  "demo.notesHide": "Masquer les notes",
  "revnote.index.1Label": "La surface.",
  "revnote.index.1Body": "Une collection, pas un badge à l'échelle de la boutique ni une modification du classement des recherches. Les deux ont été envisagés, puis écartés.",
  "revnote.book.1Label": "Avec ses propres mots.",
  "revnote.book.1Body": "Amazon appose un badge sur ce qu'elle peut mesurer et cite ce qu'elle ne peut pas. Voici la moitié citée.",
  "revnote.book.2Label": "L'accroche.",
  "revnote.book.2Body": "L'accès est volontaire et réversible. Tous les états sont accessibles ici, y compris celui où rien ne se passe.",
  /* Added 8/17 with the advance-reader signal. */
  "revnote.book.3Label": "Le signal de confiance.",
  "revnote.book.3Body": "L'« Ask 4 » du deck, rendu concret : un tour en avant-première à la Vine dont la seule trace publique est cette paire de chiffres — sur la page dès le premier jour, avant le premier avis. Un signal, jamais des avis.",
  "revnote.author.1Label": "C'est l'autrice qui décide.",
  "revnote.author.1Body": "Elle choisit chaque niveau et peut le désactiver à tout moment.",
  "revnote.search.1Label": "Ce n'est pas une proposition de classement.",
  "revnote.search.1Body": "Cet ordre de résultats est inventé. Nous demandons seulement que la collection soit présente.",
  "revnote.browse.1Label": "Où elle se trouve.",
  "revnote.browse.1Body": "Un endroit de la boutique que l'on peut parcourir, à côté de catégories qui fonctionnent comme elles fonctionnent déjà.",
};
