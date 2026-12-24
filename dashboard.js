/* Lived Experience prototype — author-dashboard.html, working.

   Two things: the queue, where every action reaches the state it names, and the two
   access switches. Nothing persists and nothing is sent anywhere: a reload puts the
   three questions back.

   The same three rules ask.js follows, for the same reasons:

   - IT NEVER MAKES A STRING. The views a question can be in, the state words, and the
     announcements all sit in .dash-strings, already translated; this file clones or
     copies them. What it clones keeps its data-i18n, and a changed state word is
     RE-KEYED, so a language change re-walks the page without resetting anything.
   - CONTROLS THAT NEED JS SHIP [hidden]. With scripting off the queue is three
     questions and the tiers are label, state, body.
   - ES5, no build step, IIFE — this has to run from a file:// link. */

(function () {
  'use strict';

  var strings = document.querySelector('.dash-strings');
  var views = document.getElementById('dash-views');
  var live = document.getElementById('dash-live');
  var emptyNote = document.getElementById('dash-empty');
  var offNote = document.getElementById('dash-off');
  var confirmOff = document.getElementById('tier1-confirm');
  if (!strings || !views) return;

  var on = { tier1: true, tier2: true };
  var open = [];                       /* the questions still waiting */

  function label(which) { return strings.querySelector('[data-dash-label="' + which + '"]'); }
  function say(text) { live.textContent = ''; live.textContent = text; }
  function focusIn(el) {
    var to = el.hasAttribute('data-dash-focus') ? el : el.querySelector('[data-dash-focus]');
    if (to) to.focus();
  }
  function count(name, by) {
    var el = document.querySelector('[data-dash-count="' + name + '"]');
    var n = parseInt(el.getAttribute('data-i18n-num'), 10) + by;
    el.setAttribute('data-i18n-num', n);   /* i18n.js formats from this on a language change */
    el.textContent = String(n);
  }
  /* A state word, by the key it should carry. */
  function word(id, which, dim) {
    var el = document.getElementById(id), from = label(which);
    el.setAttribute('data-i18n', from.getAttribute('data-i18n'));
    el.textContent = from.textContent;
    el.className = dim ? 'state off' : 'state';
  }
  function queueNotes() {
    offNote.hidden = on.tier1;
    emptyNote.hidden = !on.tier1 || open.length > 0;
  }

  /* ---------- the queue ---------- */
  function startCard(card, n) {
    var question = card.querySelector('.qtext');
    var kit = views.cloneNode(true);
    var shown = {};
    var saved = '';                    /* the draft as last saved */
    var i, all = kit.querySelectorAll('[data-view]');
    for (i = 0; i < all.length; i++) {
      shown[all[i].getAttribute('data-view')] = all[i];
      all[i].hidden = true;
      card.appendChild(all[i]);
    }
    var text = shown.write.querySelector('textarea');
    var err = shown.write.querySelector('.dash-err');
    var draftText = shown.draft.querySelector('.drafttext');
    question.id = 'dash-q' + n;
    shown.write.querySelector('.dash-label').id = 'dash-a' + n;
    err.id = 'dash-e' + n;
    text.setAttribute('aria-labelledby', 'dash-a' + n + ' dash-q' + n);
    text.setAttribute('aria-describedby', 'dash-e' + n);

    function show(name) {
      for (var k in shown) shown[k].hidden = k !== name;
      return shown[name];
    }
    function rest() { return show(saved ? 'draft' : 'open'); }
    function keep(value) {
      saved = value;
      draftText.textContent = value;
    }
    function fail(bad) {
      err.hidden = !bad;
      if (bad) { text.setAttribute('aria-invalid', 'true'); text.focus(); }
      else text.removeAttribute('aria-invalid');
      return bad;
    }
    function finish(name, tally) {
      open.splice(open.indexOf(card), 1);
      count('pending', -1);
      count(tally, 1);
      var done = show(name);
      queueNotes();
      focusIn(done);
      say(done.textContent);
    }

    var does = {
      write: function () {
        text.value = saved;
        fail(false);
        focusIn(show('write'));
      },
      decline: function () { focusIn(show('decline')); },
      back: function () { rest().querySelector('button').focus(); },
      save: function () {
        var value = text.value.replace(/^\s+|\s+$/g, '');
        if (fail(!value)) return;
        keep(value);
        rest().querySelector('button').focus();
        say(label('saved').textContent);
      },
      publish: function () {
        if (!shown.write.hidden) {
          var value = text.value.replace(/^\s+|\s+$/g, '');
          if (fail(!value)) return;
          keep(value);
        }
        var li = document.createElement('li');
        li.setAttribute('data-i18n', question.getAttribute('data-i18n'));
        li.textContent = question.textContent;
        var list = document.getElementById('dash-published');
        list.insertBefore(li, list.firstChild);
        finish('published', 'answered');
      },
      'delete': function () {
        question.hidden = true;
        card.querySelector('.meta').hidden = true;
        finish('deleted', 'declined');
      }
    };
    card.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-do]') : null;
      if (b) does[b.getAttribute('data-do')]();
    });
    text.addEventListener('input', function () { fail(false); });

    if (card.getAttribute('data-dash-q') === 'draft') keep(document.getElementById('dash-draft').textContent);
    rest();
    open.push(card);
  }

  /* ---------- the access switches ---------- */
  function setTier(name, value) {
    on[name] = value;
    document.querySelector('[data-dash-tier="' + name + '"]').setAttribute('aria-checked', value ? 'true' : 'false');
    word(name + '-state', value ? 'on' : 'off', !value);
    /* "No access" is what both switches off adds up to, so it says so. */
    var none = !on.tier1 && !on.tier2;
    word('tier3-state', none ? 'on' : 'always', !none);
    queueNotes();
  }
  /* Turning questions off deletes the ones waiting (book.ask.offAfterBody tells each
     reader so), which is why this switch asks first while any are. */
  function closeQuestions() {
    var n = open.length;
    while (open.length) open.pop().hidden = true;
    count('pending', -n);
    count('declined', n);
    confirmOff.hidden = true;
    setTier('tier1', false);
    say(label('allOff').textContent);
  }

  function start() {
    var cards = document.querySelectorAll('[data-dash-q]');
    for (var c = 0; c < cards.length; c++) startCard(cards[c], c + 1);

    var switches = document.querySelectorAll('[data-dash-tier]');
    for (var i = 0; i < switches.length; i++) {
      (function (sw) {
        var name = sw.getAttribute('data-dash-tier');
        sw.hidden = false;
        sw.addEventListener('click', function () {
          if (name === 'tier1' && on.tier1 && open.length) {
            confirmOff.hidden = !confirmOff.hidden;
            if (!confirmOff.hidden) focusIn(confirmOff);
            return;
          }
          setTier(name, !on[name]);
        });
        if (name !== 'tier1') return;
        document.getElementById('tier1-off').addEventListener('click', function () {
          closeQuestions();
          sw.focus();
        });
        document.getElementById('tier1-keep').addEventListener('click', function () {
          confirmOff.hidden = true;
          sw.focus();
        });
      })(switches[i]);
    }
  }

  /* After i18n.js in document order, so what this copies is already in the reader's
     language. */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
