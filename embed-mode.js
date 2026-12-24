/* embed-mode.js — which of the bar's three forms this page wears (demobar.css).

   alone    opened on its own: the notice, the page links, the language picker
   guided   inside the portfolio's tour, which is driving: the tour's own stops do
            the navigating, so the page links stand down; Rosa's dashboard and the
            language picker stay. The portfolio carries the notice above the frame.
   free     the same frame handed over ("Click it yourself"): the page links return

   The tour writes the mode on its own frame (data-tour-mode); this reads it from
   there, in the head, so no page paints the wrong bar first. Anything else that
   frames these pages, the portfolio's full-size window included, carries no mode
   and gets the bar in full, notice and all. */
(function () {
  'use strict';

  var host = null;
  try { host = window.frameElement; } catch (e) { host = null; }  /* another site's frame */
  if (!host || !host.hasAttribute('data-tour-mode')) return;

  function read() {
    document.documentElement.setAttribute('data-embed', host.getAttribute('data-tour-mode'));
  }
  read();

  var watch = new MutationObserver(read);
  watch.observe(host, { attributes: true, attributeFilter: ['data-tour-mode'] });
  window.addEventListener('pagehide', function () { watch.disconnect(); });
})();
