/* =====================================================================
   Lesson kit add-on: simulation steps ("Clean unify").
   Inline after lesson-kit.js: in a script block with id "lesson-kit-sim", or appended
   to the "lesson-kit" script block by inline_kit.py. Needs lesson-kit.js.
   - The simulation, "What to do" and "What to notice" become one family of
     white cards (lesson-kit-sim.css).
   - Each step in "What to do" ticks itself when the simulation reaches the
     state in its data-when, or when its quick-tap question (.lk-q) is tried.
   - Each tick unlocks the "What to notice" item with the same data-after.
   - Every .lk-sim iframe that posts {type:'sim-size', h} gets that height,
     so the simulation never scrolls inside its frame.
   Sim contract: the sim posts {type:'sim-state', <values>, user:true|false}
   on every change (user:true only for the student's own changes) and
   {type:'sim-size', h}; it answers {type:'sim-hello'} and 'lesson-config'
   by posting both again, and may accept {type:'sim-set', <values>}.
   Never grades: no scores, marks or points.
   ===================================================================== */
(function () {
  'use strict';
  var LK = window.LessonKit = window.LessonKit || {};

  /* text (English now; Arabic can be added later) */
  var T = LK.simText = LK.simText || {
    done: function (a, b) { return a + ' of ' + b + ' done'; },
    allDone: 'All done',
    found: function (a, b) { return a + ' of ' + b; },
    foundLabel: 'What you found',
    locked: function (n) { return 'Finish step ' + n + ' to see this.'; },
    nice: 'Nice work!',
    stillToTry: 'Still to try: ',
    and: ' and ',
    doneSr: 'Done. '
  };

  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function icon(n) { return LK.icon ? LK.icon(n) : ''; }
  function trim(s) { return String(s).trim(); }
  function signed(v) { if (typeof v !== 'number') return v == null ? '' : String(v); return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v); }
  function list(words) { return words.length < 2 ? words.join('') : words.slice(0, -1).join(', ') + T.and + words[words.length - 1]; }
  function reduced() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  /* ---------- conditions ----------
     data-when="clause; clause; ..."  every clause must have been true at some moment
                                      (not all at once), each time after a change by the student.
     clause = alt | alt                any alternative.
     alt    = test & test              all at the same moment.
     test   = key op value             op: < <= > >= = == !=  value: a number, true, false or another key
            | moved(key)               the key differs from its first posted value.
     An alternative only counts on a change to one of the keys it names, so a value the
     sim starts with (like 0) counts only once the student comes back to it. */
  function parseWhen(s) {
    return String(s || '').split(';').map(trim).filter(Boolean).map(function (clause) {
      return clause.split('|').map(function (alt) { return alt.split('&').map(trim).filter(Boolean).map(parseTest); });
    });
  }
  function parseTest(t) {
    var m = /^moved\(\s*([\w.-]+)\s*\)$/.exec(t);
    if (m) return { moved: m[1], keys: [m[1]] };
    m = /^([\w.+−-]+)\s*(<=|>=|!=|==|=|<|>)\s*([\w.+−-]+)$/.exec(t);
    if (!m) { console.warn('[lesson-kit-sim] cannot read condition', t); return { bad: true, keys: [] }; }
    return { l: m[1], op: m[2], r: m[3], keys: [m[1], m[3]].filter(isKey) };
  }
  function isKey(tok) { return !/^[+−-]?(\d+\.?\d*|\.\d+)$/.test(tok) && tok !== 'true' && tok !== 'false'; }
  function value(tok, st) {
    if (/^[+−-]?(\d+\.?\d*|\.\d+)$/.test(tok)) return parseFloat(tok.replace('−', '-'));
    if (tok === 'true') return true;
    if (tok === 'false') return false;
    return st[tok];
  }
  function test(t, st, first) {
    if (t.bad) return false;
    if (t.moved) return !!first && st[t.moved] != null && st[t.moved] !== first[t.moved];
    var a = value(t.l, st), b = value(t.r, st);
    if (a == null || b == null) return false;
    var eq = (typeof a === 'number' && typeof b === 'number') ? Math.abs(a - b) < 1e-9 : a === b;
    switch (t.op) {
      case '=': case '==': return eq;
      case '!=': return !eq;
      case '<': return a < b;
      case '<=': return a < b || eq;
      case '>': return a > b;
      case '>=': return a > b || eq;
    }
    return false;
  }
  function fill(text, st) { return String(text || '').replace(/\{([\w.-]+)\}/g, function (all, k) { return st && k in st ? signed(st[k]) : all; }); }

  /* a quick-tap question counts as tried like in the core kit's "Mark as done" check */
  function qTried(q) { return q.classList.contains('is-done') || (q.lkTries || 0) >= 2 || !!q.lkHow; }

  function labelOf(box) { return box && box.querySelector(':scope > .lk-label'); }
  function tagIn(box) {
    var lab = labelOf(box); if (!lab) return null;
    var t = lab.querySelector('.lk-tag');
    if (!t) { t = el('span', 'lk-tag'); lab.appendChild(t); }
    return t;
  }

  /* ---------- one simulation group: sim iframe + steps + notice ---------- */
  function setupGroup(steps) {
    if (steps.lkSimReady) return;
    var part = steps.closest('.lk-part') || steps.parentNode;
    var forId = steps.getAttribute('data-sim');
    var frame = forId ? document.getElementById(forId) : part.querySelector('.lk-sim iframe');
    var items = $all(':scope > ol > li, :scope > ul > li', steps);
    var live = items.some(function (li) { return li.hasAttribute('data-when') || li.querySelector('.lk-q'); });
    if (!frame && !steps.hasAttribute('data-sim-steps')) return;
    if (!live && !steps.hasAttribute('data-sim-steps')) return;
    steps.lkSimReady = true;

    part.classList.add('lk-simpart');
    steps.classList.add('lk-simsteps');
    var notice = steps.getAttribute('data-notice') ? document.getElementById(steps.getAttribute('data-notice')) : part.querySelector('.lk-notice');

    var g = { frame: frame, steps: [], ideas: [], first: null, last: null };
    if (frame) frame.lkSim = g;

    items.forEach(function (li, i) {
      var s = { n: i + 1, li: li, clauses: parseWhen(li.getAttribute('data-when')), met: [], q: li.querySelector('.lk-q'), done: false };
      s.labels = (li.getAttribute('data-labels') || '').split(';').map(trim);
      li.classList.add('lk-simstep');
      var body = el('div', 'lk-simstep-body');
      while (li.firstChild) body.appendChild(li.firstChild);
      if (!s.q) { var p = el('p', 'lk-simstep-text'); while (body.firstChild) p.appendChild(body.firstChild); body.appendChild(p); }
      s.sr = el('span', 'lk-vh'); body.insertBefore(s.sr, body.firstChild);
      if (s.clauses.length) {
        s.status = el('p', 'lk-simstep-status'); s.status.setAttribute('aria-live', 'polite');
        s.status.textContent = li.getAttribute('data-hint') || '';
        if (!s.status.textContent) s.status.hidden = true;
        body.appendChild(s.status);
      }
      var tick = el('span', 'lk-tick', '<span class="lk-tick-n">' + s.n + '</span>' + icon('check'));
      tick.setAttribute('aria-hidden', 'true');
      li.appendChild(tick); li.appendChild(body);
      if (s.q) {
        /* two short choices (Yes / No) sit side by side */
        var opts = s.q.querySelector('.lk-opts');
        if (opts && opts.children.length === 2 && opts.textContent.length < 40) opts.classList.add('lk-simtf');
        var again = function () { check(g, s); };
        s.q.addEventListener('lk-q-done', again); s.q.addEventListener('lk-q-tried', again);
      }
      g.steps.push(s);
    });

    if (notice) {
      var idea = $all(':scope > ul > li, :scope > ol > li', notice);
      if (idea.some(function (li) { return li.hasAttribute('data-after'); })) {
        notice.classList.add('lk-simnotice');
        var lab = labelOf(notice);
        if (lab && !notice.getAttribute('data-label')) { var sp = lab.querySelectorAll(':scope > span'); if (sp[1]) sp[1].textContent = T.foundLabel; }
        var ul = idea[0] && idea[0].parentNode; if (ul) ul.setAttribute('aria-live', 'polite');
        idea.forEach(function (li) {
          var d = { li: li, after: parseInt(li.getAttribute('data-after'), 10) || 0, html: li.innerHTML };
          li.classList.add('lk-idea');
          if (d.after) lock(d); else open(d, false);
          g.ideas.push(d);
        });
      }
    }
    g.notice = notice; g.stepsBox = steps;
    count(g);
    hello(frame);
  }

  function lock(d) {
    d.li.classList.remove('is-found'); d.li.classList.add('is-locked');
    d.li.innerHTML = '<span class="lk-ico">' + icon('lock') + '</span><span>' + T.locked(d.after) + '</span>';
  }
  function open(d, anim) {
    d.found = true; d.li.classList.remove('is-locked'); d.li.classList.add('is-found');
    d.li.innerHTML = '<span class="lk-ico">' + icon('spark') + '</span><span>' + d.html + '</span>';
    if (anim && !reduced()) { d.li.classList.remove('lk-pop'); void d.li.offsetWidth; d.li.classList.add('lk-pop'); }
  }

  function check(g, s) {
    if (s.done) return;
    var condOk = s.clauses.every(function (c, i) { return s.met[i]; });
    var qOk = !s.q || qTried(s.q);
    if (condOk && qOk) return complete(g, s);
    if (s.status && condOk) { s.status.hidden = true; return; }   /* only the question is left */
    if (s.status && s.clauses.length > 1 && s.met.some(Boolean)) {
      var left = s.clauses.map(function (c, i) { return s.met[i] ? null : s.labels[i]; }).filter(Boolean);
      if (left.length) { s.status.hidden = false; s.status.textContent = T.stillToTry + list(left) + '.'; }
    }
  }
  function complete(g, s) {
    s.done = true;
    s.li.classList.add('is-done');
    s.sr.textContent = T.doneSr;
    if (s.status && s.q) s.status.hidden = true;   /* the question's own feedback already says it */
    else if (s.status) {
      s.status.hidden = false;
      var txt = fill(s.li.getAttribute('data-done') || '', g.last);
      s.status.innerHTML = '<b>' + T.nice + '</b>' + (txt ? ' ' + txt : '');
    }
    g.ideas.forEach(function (d) { if (!d.found && d.after === s.n) open(d, true); });
    count(g);
    s.li.dispatchEvent(new CustomEvent('lk-sim-step', { bubbles: true, detail: { step: s.n, all: g.steps.every(function (x) { return x.done; }) } }));
  }
  function count(g) {
    var n = g.steps.filter(function (s) { return s.done; }).length, all = n === g.steps.length;
    var t = tagIn(g.stepsBox);
    if (t) { t.textContent = all ? T.allDone : T.done(n, g.steps.length); t.classList.toggle('is-ok', all); }
    var locked = g.ideas.filter(function (d) { return d.after; });
    if (g.notice && locked.length) {
      var f = locked.filter(function (d) { return d.found; }).length, ft = tagIn(g.notice);
      if (ft) { ft.textContent = T.found(f, locked.length); ft.classList.toggle('is-ok', f === locked.length); }
    }
  }

  /* ---------- the sim's messages ---------- */
  function state(g, d) {
    var st = {};
    Object.keys(d).forEach(function (k) { if (k !== 'type' && k !== 'user') st[k] = d[k]; });
    if (!g.first) g.first = st;
    var prev = g.last; g.last = st;
    if (!d.user) return;
    function changed(t) { return t.keys.some(function (k) { return !prev || prev[k] !== st[k]; }); }
    g.steps.forEach(function (s) {
      if (s.done) return;
      s.clauses.forEach(function (c, i) {
        if (!s.met[i] && c.some(function (alt) { return alt.some(changed) && alt.every(function (t) { return test(t, st, g.first); }); })) s.met[i] = true;
      });
      check(g, s);
    });
  }
  function hello(f) { if (f) try { f.contentWindow.postMessage({ type: 'sim-hello' }, '*'); } catch (e) { /* ignore */ } }

  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || typeof d !== 'object' || (d.type !== 'sim-state' && d.type !== 'sim-size')) return;
    $all('.lk-sim iframe').forEach(function (f) {
      if (e.source !== f.contentWindow) return;
      if (d.type === 'sim-size' && d.h > 80) { f.style.height = (Math.ceil(d.h) + 2) + 'px'; f.classList.add('lk-sim-sized'); }
      if (d.type === 'sim-state' && f.lkSim) state(f.lkSim, d);
    });
  });

  /* public: set up groups added later, or send values to a sim */
  LK.initSims = function (root) {
    root = root || document;
    $all('.lk-steps', root).forEach(setupGroup);
    $all('.lk-sim iframe', root).forEach(function (f) {
      if (f.lkSimHello) return; f.lkSimHello = true;
      f.addEventListener('load', function () { hello(f); });
      hello(f);
    });
  };
  LK.simSet = function (frame, values) { try { frame.contentWindow.postMessage(Object.assign({ type: 'sim-set' }, values || {}), '*'); } catch (e) { /* ignore */ } };

  /* run after the core kit has labelled the blocks and set up the questions */
  function boot() {
    if (!document.body || !document.body.classList.contains('lk')) return setTimeout(boot, 30);
    LK.initSims(document);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
