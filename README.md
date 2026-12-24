# Lived Experience Collection — student concept prototype

**This is not an Amazon product, and it is not affiliated with or endorsed by Amazon.**
It is a coursework mockup built for COMMLD 560 (Inclusive Design & Product
Equity) at the University of Washington, for a class exercise whose assigned client was
Amazon Kindle Direct Publishing. Every book, author, rating, and price on these pages is
fictional. Nothing you enter on them is sent.

The concept: a browsable collection of first-person, lived-experience books by KDP authors
who never saw themselves as writers — where the reason to pick one up is that you can reach
the person who lived it.

## Why the books are made up

KDP already has no shortage of real books that would belong in this collection — the
shelf exists, it is just not browsable. The titles here are invented anyway, for four
reasons:

1. **The feature is opt-in, and no real author opted in.** Staging a living author's
   name next to an access tier and a Q&A queue she never agreed to would be doing the
   opposite of what the concept is for.
2. **Covers and descriptions are the authors' copyright**, not ours to reproduce in a
   class mockup.
3. **The demo has to show states real listings don't have** — an unverified
   attestation, a question awaiting an answer, access paused, a declined request.
   Eight of them, on one page.
4. **Six languages.** Invented copy can be translated; a real author's own words
   cannot be rewritten into Filipino or Arabic and still be her words.

Curation from the real catalog is the thing to build; fiction is the thing to demo with.

## The six pages

Only `The Road from Manila` has a detail page; every other title is deliberately left
unlinked rather than pointing at a page that does not exist. No **store** control leads
to `search.html` — the store search box is inert on every page — but the prototype bar at
the top of each page links it, which is how you reach it.

| File | What it is | Reachable from |
|---|---|---|
| `index.html` | The Lived Experience collection landing page — the first eight books, each with its author's statement on the card | `browse.html`, `book.html`, `author.html`, `search.html` |
| `browse.html` | The Kindle Store category node the collection lives in: 48 books, the store's own rail and sort, unchanged | `index.html` |
| `book.html` | The detail page — the attestation, and the ask-a-question flow with all nine of its states | `index.html`, `browse.html`, `search.html`, `author.html` |
| `author.html` | Rosa Delgado's author page — all nine answered questions, and how to reach her | `book.html` |
| `search.html` | An ordinary results page, to show what the concept does **not** change about search | the prototype bar (the store search box stays inert) |
| `author-dashboard.html` | The author's view — Rosa's question queue behind "9 of 14 answered", where every action reaches the state it names, and her access tiers as real toggles, including off | the prototype bar's "Rosa’s dashboard" link — never store navigation |

Readable in English, Español, 简体中文, Filipino, العربية, and Français. The page follows
your browser's language preference on first load; the globe control in the prototype bar changes it,
and `?lang=es` (or `zh`, `fil`, `ar`, `fr`, `en`) opens it in a specific language.
(The author dashboard and seven of the nine author-page Q&As are English-only so far and
fall back to English in the other five languages; the keys are listed in `i18n/strings.en.js` next to their
"English only so far" notes.)

## Screens

The five store pages are built for phone, tablet and desktop, and verified with no
horizontal scrolling from 320px to 1920px in all six languages; the author dashboard
follows the same breakpoint scale but has not been through that full verification
matrix. `responsive.css` carries the shared
chrome and the breakpoint scale and explains every choice; each page's own `<style>` block
carries its own grid. Breakpoints are in `em`, so the layout also reflows for a reader who
has raised their browser's default text size rather than only for a narrower window.

Worth knowing when reviewing on a phone: the store search box sits on its own full-width
row below 600px (Amazon's own phone-header shape), the collection grid is two covers across
rather than one, `book.html` has a genuine two-column tablet layout between 700 and 980px,
and touch targets grow to 44px on any device with a coarse pointer while the mouse
rendering keeps the live store's tighter sizes.

Reader Discovery team — Jakob Picciotto · Pablo Ortega · Jalen Oscar Howard · Wanting Chao
