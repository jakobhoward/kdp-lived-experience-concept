/* Lived Experience prototype — UI strings, Spanish (es).
   Mirrors every key in strings.en.js. */
window.I18N = window.I18N || {};
window.I18N.es = {

  /* ---------- document titles ---------- */
  "index.docTitle": "Colección Experiencia vivida — página de inicio (concepto)",
  "book.docTitle": "The Road from Manila — detalle del libro (concepto)",
  "author.docTitle": "Rosa Delgado — página de la autora (concepto)",
  "browse.docTitle": "Experiencia vivida — página de categoría (concepto)",
  "search.docTitle": "memorias sobre irse de casa — resultados de búsqueda (concepto)",

  /* ---------- shared chrome ---------- */
  "chrome.searchPlaceholder": "Buscar en la Tienda Kindle",
  "chrome.searchAria": "Buscar en la Tienda Kindle",
  "chrome.searchButtonAria": "Buscar",
  "chrome.greeting": "Hola, identifícate",
  "chrome.account": "Cuenta y listas",
  "chrome.nav.shop": "Libros",
  "chrome.nav.categories": "Categorías",
  "chrome.nav.trending": "Novedades",
  "chrome.nav.bestsellers": "Los más vendidos",
  "chrome.nav.deals": "Ofertas",
  "chrome.nav.yourbooks": "Tus libros",
  "chrome.skipToContent": "Saltar al contenido principal",
  "chrome.subnavAria": "Secciones de la tienda",
  "chrome.breadcrumbAria": "Ruta de navegación",
  "search.railAria": "Refinar resultados",

  /* ---------- language switcher ---------- */
  "lang.label": "Idioma",
  "lang.buttonAria": "Idioma: {name}. Elegir otro idioma",
  "lang.menuAria": "Elegir un idioma",
  "lang.notice": "Esta página se muestra en {name}.",
  "lang.noticeAction": "Leerla en inglés",
  "lang.noticeDismissAria": "Cerrar este mensaje",

  /* ---------- breadcrumbs and shared labels ---------- */
  "crumb.store": "Tienda Kindle",
  "crumb.ebooks": "eBooks Kindle",
  "crumb.memoirs": "Biografías y memorias",
  "collection.name": "Experiencia vivida",
  "common.learnMore": "Más información",
  "common.answersQuestions": "✓ Responde a tus preguntas",
  "common.follow": "+ Seguir",
  "common.partOf": "Parte de:",
  "common.credits": "Equipo Reader Discovery — Jakob Picciotto · Pablo Ortega · Jalen Oscar Howard · Wanting Chao",

  /* Store chrome shared by search.html and browse.html. These are Amazon's own storefront
     labels in Spanish, not ours to invent: the sort control, the refinement headings and the
     format value are worded the way the Kindle Store already words them.
     common.kindleEdition ("Versión Kindle") is the format line on a result row AND the Format
     refinement value. It is NOT book.format ("Formato: Versión Kindle") — different string.
     common.kuEligible: "Disponible en Kindle Unlimited", not a calque of "eligible"; Spanish
     stores state availability, and "elegible" reads as a false friend here. */
  "common.kindleEdition": "Versión Kindle",
  "common.kuEligible": "Disponible en Kindle Unlimited",
  "common.avgReview": "Valoración media",
  "common.languageLabel": "Idioma",
  "common.sortLabel": "Ordenar por:",
  "common.sortFeatured": "Destacados",

  /* ---------- index: collection landing ---------- */
  "index.kicker": "EXPERIENCIA VIVIDA",
  "index.headline": "Historias en primera persona, en las propias palabras de quien las vivió",
  "index.bannerH2": "Cada libro de esta colección empieza con las propias palabras de quien lo escribió.",
  "index.bannerP": "Quien escribe declara haber vivido la historia y haberla escrito. Amazon aloja cada declaración, pero no la certifica. Se admiten traducciones, incluidas las hechas con IA, y responder a las preguntas de quien lee es opcional.",

  "index.book1.title": "The Road from Manila",
  "index.book1.author": "Rosa Delgado",
  "index.book1.voice": "«Salí de Manila en 1979. Lo escribí primero en tagalo, porque es el idioma en el que lo recuerdo».",
  "index.book1.starsAria": "4,4 de 5 estrellas, 214 valoraciones",
  "index.book1.coverAlt": "Portada de The Road from Manila",

  "index.book2.title": "The Unseen Memoir",
  "index.book2.author": "Marion Hale",
  "index.book2.voice": "«Lo escribí en la mesa de mi cocina durante cuatro años, sobre el año en que dejé de hablar».",
  "index.book2.starsAria": "4,3 de 5 estrellas, 127 valoraciones",
  "index.book2.coverAlt": "Portada de The Unseen Memoir",

  "index.book3.title": "Letters Home",
  "index.book3.author": "Emily Carter",
  "index.book3.voice": "«Estas son las cartas de mi abuela, y las mías. Las pasé todas a máquina yo misma».",
  /* 2341, not 2.341: Spanish does not group four-digit numbers (RAE, and CLDR's
     minimumGroupingDigits=2 for es), which is what Intl renders in the visible count.
     A screen reader must hear the same number a sighted reader sees. */
  "index.book3.starsAria": "4,5 de 5 estrellas, 2341 valoraciones",
  "index.book3.coverAlt": "Portada de Letters Home",

  "index.book4.title": "The Last Ninety Acres",
  "index.book4.author": "Dale Whitcomb",
  "index.book4.voice": "«Cuatro generaciones cultivaron esta tierra. Escribí lo que pasó el año en que la perdimos, porque no lo iba a escribir nadie más».",
  "index.book4.starsAria": "4,2 de 5 estrellas, 86 valoraciones",
  "index.book4.coverAlt": "Portada de The Last Ninety Acres",

  "index.book5.title": "Eleven Addresses",
  "index.book5.author": "Terrance Boyd",
  "index.book5.voice": "«Once casas en seis años desde que salí de la cárcel. Casi todo lo escribí en un ordenador de la biblioteca, una hora cada vez».",
  "index.book5.starsAria": "4,6 de 5 estrellas, 438 valoraciones",
  "index.book5.coverAlt": "Portada de Eleven Addresses",

  "index.book6.title": "Loud in Here",
  "index.book6.author": "Nadia Haddad",
  "index.book6.voice": "«Soy sorda desde los cuatro años. Así es de verdad una casa en silencio, vista desde dentro».",
  "index.book6.starsAria": "4,4 de 5 estrellas, 309 valoraciones",
  "index.book6.coverAlt": "Portada de Loud in Here",

  "index.book7.title": "Sixteen Hundred Miles a Week",
  "index.book7.author": "Ray Okonkwo",
  "index.book7.voice": "«No sé escribir sin faltas. Este libro lo dicté al móvil, entre Laredo y Toledo».",
  "index.book7.starsAria": "4,1 de 5 estrellas, 52 valoraciones",
  "index.book7.coverAlt": "Portada de Sixteen Hundred Miles a Week",

  "index.book8.title": "Coming Back Slow",
  "index.book8.author": "Deborah Aoki",
  "index.book8.voice": "«Tuve un ictus a los cincuenta y uno. Volver a aprender a escribir me llevó dos años. Este libro, cuatro».",
  "index.book8.starsAria": "4,7 de 5 estrellas, 1608 valoraciones",
  "index.book8.coverAlt": "Portada de Coming Back Slow",

  /* Enlace de vuelta al nodo de categoría del que esta página es una vista. Enlace de texto
     «ver todo», no un botón ni un «más como este»: eso último sería una recomendación. */
  "index.seeAll": "Ver los 48 libros de Experiencia vivida",


  /* ---------- book detail ---------- */
  "book.title": "The Road from Manila",
  "book.bylinePrefix": "de",
  "book.bylineAuthor": "Rosa Delgado",
  "book.bylineRole": "(Autora)",
  "book.format": "Formato: Versión Kindle",
  "book.starsAria": "4,4 de 5 estrellas, 214 valoraciones",
  "book.partOfValue": "Experiencia vivida (48 libros)",
  "book.coverAlt": "Portada de The Road from Manila",
  "book.readSample": "Leer muestra",
  "book.audibleSample": "Muestra de Audible",
  "book.visitAuthorPage": "Página de la autora",

  "book.attest.h3": "En sus propias palabras",
  "book.attest.quote": "«Salí de Manila en 1979 con una maleta y el rosario de mi madre. No soy escritora: fui enfermera durante treinta y un años. Lo escribí primero en tagalo, porque es el idioma en el que lo recuerdo, y mi sobrina y yo lo tradujimos juntas con la ayuda de una herramienta de traducción. Cada palabra de la historia es mía. Yo la viví».",
  "book.attest.sigName": "Rosa Delgado, declaración de la autora",
  "book.attest.sigLink": "¿Qué ocurre si una declaración es falsa?",
  "book.attest.translationNote": "Estás leyendo una traducción de la declaración de Rosa. Las palabras que ella declaró son suyas.",

  /* The inline "See more" expansion under the signature. book.attest.sigLink is reused as the
     disclosure button's label, so it is not repeated here. Nothing below may name a review
     queue, a trust team, an appeals board, a verification step, or any Amazon check on whether
     a story is true — "comité de revisión", "equipo de confianza" and "verificación" are all
     out. Everything described already exists under KDP policy. */
  "book.attest.false.p1": "Si KDP determina que una declaración es falsa, retira el libro de la colección. Quien lo escribió también podría perder el acceso de publicación.",
  "book.attest.false.reportLink": "Denunciar una declaración falsa",

  /* The advance-reader signal — the reader-facing half, translated 8/18. Same
     counts as author-dashboard.html: 24 invited, 21 finished, both pages or
     neither. The dashboard's own dash.arc.* keys are deliberately NOT here:
     the whole dash.* namespace stays English in every locale (the author
     console is untranslated). */
  "book.arc.stripInvited": "personas invitadas a leerlo antes",
  "book.arc.stripFinished": "lo terminaron antes de su publicación",
  "book.arc.howToggle": "Cómo funciona la lectura anticipada",
  "book.arc.how.p1": "KDP invitó a 24 personas a leer un ejemplar anticipado gratuito, y 21 lo terminaron antes de la publicación. Rosa aceptó participar, pero no se le dijo quiénes eran. Este programa no permite dejar opiniones.",

  "book.desc.lede": "Porque toda vida corriente guarda una historia extraordinaria que merece recordarse.",
  "book.desc.p1Html": "En 1979, Rosa Delgado subió a un avión en Manila con un contrato de enfermería, una sola maleta y sin saber que no volvería a ver a su madre en once años. <em>The Road from Manila</em> es la historia de los años intermedios: turnos de noche en un país cuyo idioma soñaba traducido, el dinero que enviaba a casa doblado dentro de las tarjetas de cumpleaños y el lento trabajo de hacerse un hogar mientras echaba de menos el otro.",
  "book.desc.p2": "Escritas primero en tagalo y traducidas con su sobrina, estas memorias son para quien alguna vez se ha marchado y también para quien se ha quedado.",

  "book.meta.pagesValue": "287 páginas",
  "book.meta.pagesLabel": "Longitud de impresión",
  "book.meta.langValue": "Inglés + Tagalo",
  "book.meta.langLabel": "Idioma",
  "book.meta.a11yValue": "Compatible",
  "book.meta.a11yLabel": "Lector de pantalla",
  "book.meta.dateValue": "marzo de 2026",
  "book.meta.dateLabel": "Fecha de publicación",

  "book.ask.h3": "¿Terminaste el libro? Pregúntale a Rosa",
  /* book.ask.sub deleted 7/30 in all five locale files at once, as its note asked. It promised
     a cadence nobody measures; book.ask.subState replaced it with an observed count. */
  /* "reader questions" is dropped rather than rendered "preguntas de lectores": the plural is
     unspecified (rule b) and the masculine generic would assign one. In the panel the noun is
     already unambiguous. Digits stay digits. */
  "book.ask.subState": "9 de 14 preguntas respondidas",
  "book.ask.tier1Label": "Preguntas sobre el libro",
  "book.ask.tier1Body": "Una pregunta por persona y por libro, para compras verificadas y préstamos de Kindle Unlimited.",
  "book.ask.tier2Label": "Preguntas en directo",
  "book.ask.live.soon": "Empieza en 30 minutos",
  "book.ask.live.remind": "Recordármelo",
  "book.ask.live.set": "Recordatorio activado. Te avisaremos cuando Rosa empiece.",
  "book.ask.live.cancel": "Cancelar recordatorio",
  "book.ask.note": "Rosa puede ver, responder o borrar tu pregunta. Tus datos de contacto no se comparten.",
  "book.ask.guidelinesLink": "Normas y denuncias",

  /* The ask-a-question flow, state by state. Half of these strings exist to say that nothing
     happens: no reply is promised, no time is quoted, no escalation exists. The refusal is the
     content — "no lo sabemos" must not soften into "pronto" or "en breve", and nothing here
     may hint that Amazon follows up. Rosa Delgado is she/her throughout (rule a); the reader
     is addressed as "tú", matching the rest of this file. */
  "book.ask.startBtn": "Hacer una pregunta",

  "book.ask.composeLabel": "Tu pregunta para Rosa",
  "book.ask.composeHint": "Puedes hacer una sola pregunta sobre este libro, de hasta 300 caracteres.",
  "book.ask.composeTerms": "Tu pregunta es privada a menos que Rosa la publique con su respuesta. Tus datos de contacto nunca se comparten.",
  "book.ask.composeSend": "Enviar pregunta",
  "book.ask.composeCancel": "Cancelar",
  "book.ask.composeEmpty": "Escribe primero tu pregunta.",

  "book.ask.sentH": "Pregunta enviada a Rosa",
  "book.ask.sentBody": "Rosa puede responderla o borrarla, y es posible que no conteste.",
  "book.ask.sentWhere": "Si responde, tu pregunta y su respuesta aparecerán en su página de autora. Hasta entonces, tu pregunta es privada.",
  "book.ask.sentWhereLink": "Ver preguntas respondidas",
  "book.ask.sentDone": "Listo",

  "book.ask.waitH": "Tu pregunta está con Rosa",
  "book.ask.waitSent": "Enviada el 12 de marzo de 2026. Todavía sin respuesta.",
  "book.ask.waitQLabel": "Tu pregunta:",
  "book.ask.waitTruth": "Es posible que Rosa no responda. Tu pregunta es privada a menos que ella publique una respuesta.",
  "book.ask.waitWithdraw": "Retirar pregunta",
  "book.ask.waitWithdrawNote": "Al retirarla, se borra. Después puedes hacer otra distinta.",

  "book.ask.answeredH": "Rosa ha respondido a tu pregunta",
  "book.ask.answeredQ": "¿Qué te inspiró a escribir este libro?",
  "book.ask.answeredALabel": "Respuesta de Rosa:",
  "book.ask.answeredA": "Mis nietos. Me preguntaron por qué guardo en la mesilla un billete de autobús de 1979, y la respuesta verdadera era demasiado larga para decirla en voz alta. Así que la escribí. Y luego seguí escribiendo.",
  "book.ask.answeredBody": "Tu pregunta y su respuesta ya están en su página de autora, donde cualquiera puede leerlas.",
  "book.ask.answeredQuota": "Ya has usado tu única pregunta para este libro.",

  "book.ask.reportLink": "Denunciar un problema",

  "book.ask.ineligibleH": "Las preguntas están abiertas a quien tenga este libro",
  "book.ask.ineligibleBody": "Cómpralo o tómalo prestado con Kindle Unlimited para hacerle una pregunta a Rosa.",
  "book.ask.ineligibleLink": "Ver opciones de compra",

  "book.ask.offH": "Rosa no está aceptando preguntas ahora mismo",
  "book.ask.offBody": "Puede que vuelva a activarlas más adelante. No hay mensajes privados con quien escribe, pero puedes leer las preguntas que ya ha respondido.",

  "book.ask.offAfterH": "Las preguntas están cerradas para este libro",
  "book.ask.offAfterBody": "Rosa desactivó las preguntas antes de responder a la tuya. Tu pregunta se borró y nunca fue pública.",

  "book.ask.errorH": "Tu pregunta no se ha enviado",
  "book.ask.errorBody": "Ha habido un problema por nuestra parte. Tu borrador sigue aquí.",
  "book.ask.errorRetry": "Reintentar",
  "book.ask.errorDiscard": "Descartar borrador",

  /* Live-region announcements. Screen-reader-only in effect, though not named "Aria". */
  "book.ask.liveSent": "Pregunta enviada. Es privada a menos que Rosa publique una respuesta.",
  "book.ask.liveWithdrawn": "Pregunta retirada y borrada.",
  "book.ask.liveLimit": "Has llegado al límite de 300 caracteres.",
  "book.ask.liveEmpty": "Escribe primero tu pregunta.",
  "book.ask.liveError": "Tu pregunta no se ha enviado. Tu borrador sigue aquí.",


  "book.buy.formatKindle": "Kindle",
  "book.buy.orBuy": "o $4.99 para comprar",
  "book.buy.formatPaperback": "Tapa blanda",
  "book.buy.kuPitch": "Lectura ilimitada. Millones de títulos.",
  "book.buy.readFree": "Leer gratis",
  "book.buy.or": "O",
  "book.buy.oneClick": "Comprar ahora con 1-Clic",
  "book.buy.sendSample": "Enviar una muestra gratis",


  /* ---------- author page ---------- */
  "author.name": "Rosa Delgado",
  "author.tabHome": "INICIO",
  "author.tabAbout": "BIOGRAFÍA",
  "author.tabBooks": "LIBROS",
  "author.aboutH2": "Biografía de la autora",
  "author.bioHtml": "Rosa Delgado fue enfermera durante treinta y un años, en Manila y después en Chicago. <em>The Road from Manila</em> es su primer libro, escrito en tagalo y traducido con su sobrina. No quería ser escritora; quería recordar. Vive cerca de sus nietos, que son la razón de que el libro exista.",

  "author.qaH2": "Preguntas que le han hecho a Rosa",
  "author.qLabel": "Pregunta:",
  "author.aLabel": "Respuesta:",
  "author.qaMore": "Mostrar 3 más",
  "author.qa1.q": "¿Alguna vez pensaste en volver para quedarte?",
  "author.qa1.a": "Cada diciembre, los diez primeros años. Luego un año me di cuenta de que echaba de menos los dos sitios, y entendí que los dos eran mi casa. De eso trata el capítulo 14.",
  "author.qa2.q": "¿Qué cambió en el libro al escribirlo primero en tagalo?",
  "author.qa2.a": "Todo. Algunos recuerdos solo existen en el idioma en el que ocurrieron. Mi sobrina y yo discutimos cada frase de la traducción, y en esas discusiones es donde el libro se volvió sincero.",

  "author.popularH2": "Lo más popular",
  "author.bookTitle": "The Road from Manila",
  "author.starsAria": "4,4 de 5 estrellas, 214 valoraciones",
  "author.orBuy": "o $4.99 para comprar",
  "author.partOfValue": "Experiencia vivida",
  "author.coverAlt": "Portada de The Road from Manila",

  "author.access.h3": "Cómo comunicarte con Rosa",
  "author.access.sub": "Rosa elige qué está activado y puede cambiarlo en cualquier momento.",
  "author.access.tier1Label": "Preguntas sobre el libro",
  "author.access.tier1State": "Activado",
  /* Antes «Responde cada semana». La cadencia ya se había retirado de book.html: nadie la mide.
     Ahora el mismo recuento observado que muestra book.ask.subState, para que ambas páginas
     digan lo mismo. */
  "author.access.tier1Body": "9 de 14 preguntas respondidas.",
  "author.access.tier2Label": "Preguntas en directo",
  "author.access.tier2State": "Activado",
  "author.access.tier2Body": "Sesiones ocasionales, programadas por Rosa.",
  "author.access.tier3Label": "Sin acceso",
  "author.access.note": "No hay mensajes privados y los datos de contacto no se comparten.",


  /* ---------- browse: the category node (entry point) ---------- */
  /* Carries no book strings of its own: all eight rows reuse index.bookN.*, so the cast reads
     identically on the landing page and in the category. It also reuses crumb.*,
     collection.name, common.answersQuestions, book.readSample and the common.* store chrome.
     The sibling categories are Amazon's own taxonomy under "Biografías y memorias" — feminine
     plural where the head noun is implied ("Étnicas y nacionales"), not invented names. */

  "browse.railAria": "Categoría",
  "browse.h1": "Todos los libros de Experiencia vivida",
  "browse.rail.sib1": "Arte y literatura",
  "browse.rail.sib2": "Históricas",
  "browse.rail.sib3": "Líderes y personajes destacados",
  "browse.rail.sib4": "Memorias",
  "browse.rail.sib5": "Regionales",
  "browse.rail.sib6": "Grupos específicos",
  "browse.rail.refineH": "Refinar por",

  "browse.resultCount": "1-8 de 48 resultados",
  /* "Authors choose this category … when they publish it" is recast as "la elige quien escribe
     el libro al publicarlo": the actor stays the person who WROTE it (the gate is authorship,
     not publishing), and "quien escribe" takes no gender. */
  "browse.nodeIntro": "Cada libro incluye la declaración de quien lo escribió: vivió la historia y la escribió. Amazon aloja estas declaraciones, pero no las certifica.",

  "browse.card.h3": "La colección Experiencia vivida",
  /* Antes «Una selección más pequeña de esta categoría». «Selección» afirma que alguien eligió,
     es decir, un respaldo — y contradecía la línea siguiente («estar aquí es un sitio en el
     estante, no una valoración»). index.html muestra los ocho primeros de los mismos cuarenta y
     ocho libros, en el mismo orden: nadie los eligió. */
  "browse.card.body": "Conoce a ocho de estas personas en sus propias palabras y descubre quién responde preguntas.",
  "browse.card.cta": "Ver la colección",

  "browse.pagerAria": "Páginas de resultados",
  "browse.pagerNext": "Siguiente",


  /* ---------- search results ---------- */
  /* search.query and the phrase quoted inside search.resultCountHtml are the same query and
     must stay identical. The <span class="q"> wrapper survives; the quotation marks become the
     locale's angle quotes, as everywhere else in this file. */
  "search.query": "memorias sobre irse de casa",
  "search.resultCountHtml": "1-16 de más de 800 resultados para <span class=\"q\">«memorias sobre irse de casa»</span>",
  "search.sponsored": "Patrocinado",
  "search.byPrefix": "de",


  /* Left rail. Amazon's existing refinements, reproduced unchanged — we added none. Prices
     stay in USD with the same digits. */
  "search.rail.dept": "Categoría",
  "search.rail.deptChild1": "Memorias",
  "search.rail.deptChild2": "Herencia cultural",
  "search.rail.deptChild3": "Étnicas y nacionales",
  "search.rail.deptChild4": "Viajeros y exploradores",
  "search.rail.ku": "Kindle Unlimited",
  "search.rail.format": "Formato",
  "search.rail.formatAudio": "Audiolibro",
  "search.rail.formatPaper": "Tapa blanda",
  "search.rail.formatHard": "Tapa dura",
  "search.rail.reviewAndUp": "y más",
  "search.rail.review4Aria": "4 estrellas y más",
  "search.rail.review3Aria": "3 estrellas y más",
  "search.rail.review2Aria": "2 estrellas y más",
  "search.rail.review1Aria": "1 estrella y más",
  "search.rail.price": "Precio",
  "search.rail.priceUnder5": "Menos de $5",
  "search.rail.price5to10": "De $5 a $10",
  "search.rail.price10to20": "De $10 a $20",
  "search.rail.price20up": "$20 o más",
  "search.rail.langEnglish": "Inglés",
  "search.rail.langSpanish": "Español",
  "search.rail.langFrench": "Francés",
  "search.rail.langChinese": "Chino",
  "search.rail.langArabic": "Árabe",
  "search.rail.seeMore": "Ver más",

  /* Fourteen invented filler results. Titles and names are NOT translated — a store shows a
     Spanish reader the English title of an English book. The people are unspecified and take
     no gender inflection (rule b). Only the starsAria strings change: decimal comma, and
     grouping only from five digits up, which is what Intl renders for es (12.480, but 3109) —
     a screen reader must hear the number a sighted reader sees. */
  "search.r01.title": "The House on Winter Street",
  "search.r01.author": "Anne Prescott",
  "search.r01.starsAria": "4,5 de 5 estrellas, 12.480 valoraciones",
  "search.r02.title": "Salt and Distance",
  "search.r02.author": "Michael Brandt",
  "search.r02.starsAria": "4,2 de 5 estrellas, 3109 valoraciones",
  "search.r03.title": "Everything I Left Behind",
  "search.r03.author": "Carol Whitfield",
  "search.r03.starsAria": "4,4 de 5 estrellas, 87 valoraciones",
  "search.r04.title": "Departures: A Memoir",
  "search.r04.author": "Paul Ashby",
  "search.r04.starsAria": "4,0 de 5 estrellas, 1204 valoraciones",
  "search.r05.title": "Sixty Miles from Anywhere",
  "search.r05.author": "Janet Kroll",
  "search.r05.starsAria": "4,3 de 5 estrellas, 640 valoraciones",
  "search.r07.title": "The Long Way Round",
  "search.r07.author": "Stephen Marek",
  "search.r07.starsAria": "4,1 de 5 estrellas, 58 valoraciones",
  "search.r08.title": "A Door That Did Not Lock",
  "search.r08.author": "Helen Voss",
  "search.r08.starsAria": "4,6 de 5 estrellas, 4730 valoraciones",
  "search.r09.title": "After the Move",
  "search.r09.author": "Gregory Lyle",
  "search.r09.starsAria": "3,9 de 5 estrellas, 909 valoraciones",
  "search.r10.title": "What the Suitcase Held",
  "search.r10.author": "Barbara Nell",
  "search.r10.starsAria": "4,2 de 5 estrellas, 176 valoraciones",
  "search.r12.title": "Homesick for a Place That Changed",
  "search.r12.author": "Diane Cutler",
  "search.r12.starsAria": "4,4 de 5 estrellas, 2015 valoraciones",
  "search.r13.title": "The Year of Boxes",
  "search.r13.author": "Thomas Reyburn",
  "search.r13.starsAria": "4,0 de 5 estrellas, 31 valoraciones",
  "search.r14.title": "Leaving: A Memoir in Essays",
  "search.r14.author": "Ruth Almond",
  "search.r14.starsAria": "4,3 de 5 estrellas, 762 valoraciones",
  "search.r15.title": "Nobody Warned Me About the Quiet",
  "search.r15.author": "Frank Delahunt",
  "search.r15.starsAria": "4,5 de 5 estrellas, 5388 valoraciones",
  "search.r16.title": "The Country I Remember",
  "search.r16.author": "Marjorie Stane",
  "search.r16.starsAria": "4,2 de 5 estrellas, 143 valoraciones",


  /* ---------- the prototype's own bar and its notes ----------
     Chrome addressed to whoever is trying the prototype, not to a shopper: the
     notice, the page links, and the notes behind the Show-notes toggle.
     Translated like everything else. */
  "demo.bannerAria": "Acerca de este prototipo",
  "demo.noticeHtml": "<b>Proyecto de clase, no es un producto de Amazon.</b> Los libros, los nombres y las valoraciones son ficticios. Nada de lo que escribas se envía.",
  "demo.navAria": "Páginas del prototipo",
  "demo.pages": "Páginas",
  "demo.step.search": "Búsqueda",
  "demo.step.category": "Categoría",
  "demo.step.collection": "Colección",
  "demo.step.book": "Libro",
  "demo.step.author": "Autora",
  "demo.authorView": "Panel de Rosa",
  "demo.notesShow": "Mostrar notas",
  "demo.notesHide": "Ocultar notas",
  "revnote.index.1Label": "La superficie.",
  "revnote.index.1Body": "Una colección, no un distintivo en toda la tienda ni un cambio en la clasificación de búsqueda. Ambas ideas se estudiaron y se descartaron.",
  "revnote.book.1Label": "En sus propias palabras.",
  "revnote.book.1Body": "Amazon acredita lo que puede medir y cita lo que no. Esta es la mitad citada.",
  "revnote.book.2Label": "El gancho.",
  "revnote.book.2Body": "El acceso es voluntario y reversible. Aquí se puede llegar a todos los estados, incluido aquel en el que no ocurre nada.",
  /* Added 8/17 with the advance-reader signal. */
  "revnote.book.3Label": "La señal de confianza.",
  "revnote.book.3Body": "El «Ask 4» del deck, hecho concreto: una ronda anticipada con la forma de Vine cuya única huella pública son estos números, presentes desde el primer día, antes de la primera opinión. Señal, nunca opiniones.",
  "revnote.author.1Label": "Decide la autora.",
  "revnote.author.1Body": "Ella elige cada nivel y puede desactivarlo cuando quiera.",
  "revnote.search.1Label": "No es una propuesta de clasificación.",
  "revnote.search.1Body": "Este orden de resultados es inventado. Lo único que proponemos es que la colección esté presente.",
  "revnote.browse.1Label": "Dónde vive.",
  "revnote.browse.1Body": "Un lugar de la tienda por el que se puede navegar, junto a categorías que funcionan como ya funcionan.",
};
