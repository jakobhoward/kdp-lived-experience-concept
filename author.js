/* Lived Experience prototype — the one interaction on author.html.

   Nine answers, six on show. The other three ship visible and this file folds them
   behind "Show 3 more", so with scripting off the page still shows all nine that the
   counts on book.html and author-dashboard.html promise. ES5, no build step, IIFE:
   this has to run from a file:// link. */
(function () {
  'use strict';

  var more = document.getElementById('qa-more');
  var rest = document.querySelectorAll('[data-qa-more]');
  if (!more || !rest.length) return;

  function show(on) { for (var i = 0; i < rest.length; i++) rest[i].hidden = !on; }

  show(false);
  more.hidden = false;
  more.addEventListener('click', function () {
    show(true);
    more.hidden = true;
    /* The button is gone, so focus goes to the first answer it opened. */
    rest[0].setAttribute('tabindex', '-1');
    rest[0].focus();
  });
})();
