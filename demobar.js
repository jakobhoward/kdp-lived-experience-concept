/* Lived Experience prototype — the prototype bar's behavior. Paired with demobar.css.
   Optional: without this file the bar still renders and sticks, and every page link
   shows (the Pages button ships [hidden]).

   1. --demobar-h stays equal to the bar's rendered height, so #main's scroll-margin-top
      matches the pinned bar. The height changes with width, language, and embed mode, so
      one ResizeObserver answers all of them.
   2. On a narrow screen the page links fold behind one Pages button. */
(function () {
  'use strict';

  var bar = document.querySelector('.concept-banner');
  if (!bar) return;

  if ('ResizeObserver' in window) {
    new ResizeObserver(function () {
      document.documentElement.style.setProperty('--demobar-h', bar.offsetHeight + 'px');
    }).observe(bar);
  }

  var pages = bar.querySelector('.demobar-pages');
  var nav = document.getElementById('demobar-nav');
  if (!pages || !nav) return;

  function open(on) { pages.setAttribute('aria-expanded', on ? 'true' : 'false'); }
  function isOpen() { return pages.getAttribute('aria-expanded') === 'true'; }

  pages.hidden = false;
  pages.addEventListener('click', function () { open(!isOpen()); });
  document.addEventListener('click', function (e) {
    if (isOpen() && !pages.contains(e.target) && !nav.contains(e.target)) open(false);
  });
  bar.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !isOpen()) return;
    e.preventDefault();
    open(false);
    pages.focus();
  });
})();
