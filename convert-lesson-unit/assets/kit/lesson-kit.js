/* =====================================================================
   Lesson kit (lk-) : shared behaviour for lesson content pages.
   Inline in every lesson HTML inside <script id="lesson-kit">, at the
   end of <body>. It runs on DOMContentLoaded, after the deferred KaTeX
   scripts. Public API: window.LessonKit (see KIT.md).
   - Palette: ?subject=math|science|english|ai|arabic, ?accent=%23hex
   - Flags:   data-show-if="curriculum=UK" (any key=value from the URL
              or from postMessage {type:'lesson-config', ...})
   - Progress: posts {type:'lesson-progress', file, done} to the parent.
   Never grades: no scores, marks or points anywhere.
   ===================================================================== */
(function () {
  'use strict';

  var LK = window.LessonKit = window.LessonKit || {};
  var SUBJECTS = { math: 1, science: 1, english: 1, ai: 1, arabic: 1 };
  var ALIASES = { maths: 'math', mathematics: 'math', sci: 'science', eng: 'english', ar: 'arabic', 'ai-fluency': 'ai' };
  var config = {};

  /* ---------- text (English now; Arabic can be added here later) ---------- */
  var T = {
    connect: 'How this fits the lesson', goal: 'Your goal', scenario: 'Scenario', opening: 'Think about it',
    investigate: 'Question to investigate', sim: 'Try the simulation', steps: 'What to do', notice: 'What to notice',
    concept: 'Concept', rule: 'Rule', vocab: 'Key words', example: 'Worked example', practice: 'Your turn',
    mistake: 'Watch out', remember: 'Remember', key: 'Key idea', support: 'Extra help', stretch: 'Challenge',
    reading: 'Read', context: 'Real life', reflect: 'Think back', keyrules: 'Key rules', mindmap: 'Mind map',
    flashcards: 'Flashcards', ican: 'I can …', finish: 'All done?', wonder: 'Think about it',
    wonderBtn: 'See what we’ll find out',
    /* "Your turn": the first 2 questions show; the rest are optional, behind a quiet button */
    morePrompt: 'Want more practice?', moreN: function (n) { return n === 1 ? '1 more question' : n + ' more questions'; }, optional: 'Optional',
    /* the keyword on each part pill ("1 Learn", "2 Example" …) */
    tags: { learn: 'Learn', example: 'Example', practice: 'Your turn', sim: 'Try it', stretch: 'Challenge', support: 'Extra help',
      reflect: 'Think back', story: 'Story', keyrules: 'Key rules', mindmap: 'Mind map', flashcards: 'Flashcards', ican: 'Self-check' },
    check: 'Check', tryAgain: 'Try again', hint: 'Hint', showHow: 'Show me how', seeHow: 'How to get there',
    nextStep: 'Next step', allSteps: 'Show all steps', step: 'Step', answer: 'Answer',
    seeHowLink: 'See how', showAnswer: 'Show the answer',
    /* the same words as the app's practice cards */
    right: ['Nice work!'],
    notYet: ['Not quite, try again'],
    thanks: 'Thanks for sharing.',
    rightMark: 'Correct', wrongMark: 'Not this one',
    setDone: 'You finished this set. Well done!',
    questions: function (n) { return n === 1 ? '1 question' : n + ' questions'; },
    done: function (a, b) { return a + ' of ' + b + ' done'; },
    fillAll: 'Fill every gap first.', placeAll: 'Place every card first.', pairAll: 'Match every item first.',
    tapWord: 'Words to use', tapItem: 'Cards to place', empty: 'All placed',
    trueW: 'True', falseW: 'False', yes: 'I can do this', notYet2: 'Not yet',
    icanAll: 'You checked every goal. Anything you chose “Not yet” for is a good place to look again.',
    fcFront: 'Question', fcBack: 'Answer', fcTap: 'Tap to flip', fcFlip: 'Flip', fcKnow: 'I know it', fcLearn: 'Still learning',
    fcToLearn: 'Still learning', fcKnown: 'Known', fcProgress: function (a, b) { return a + ' of ' + b + ' cards known'; },
    fcAll: function (n) { return 'You know all ' + n + ' cards!'; }, fcAllSub: 'Brilliant. Come back any time for a quick go.',
    fcAgain: 'Practise again', fcOf: function (a, b) { return 'Card ' + a + ' of ' + b; },
    back: 'Back', nextPart: 'Next part', finish: 'Mark as done', finished: 'Marked as done', part: 'Part', partOf: function (a, b) { return 'Part ' + a + ' of ' + b; },
    finishBtn: 'Mark as done', finishDone: 'Great work! You can move on.',
    askTitle: 'Mark this as done?', askLead: 'A few questions are still waiting for you. You can go back to them, or mark this as done now.',
    askLeft: function (n) { return 'still has ' + (n === 1 ? '1 question' : n + ' questions'); }, askUnopened: 'has not been opened yet',
    askGo: function (p) { return 'Go to ' + p; }, askBack: 'Go back', askAnyway: 'Mark as done anyway', thisPage: 'This page',
    toTry: function (n) { return n === 1 ? '1 question to try' : n + ' questions to try'; },
    listen: 'Listen', stop: 'Stop', close: 'Close', enlarge: 'Enlarge picture',
    value: 'Your answer', nlHelp: 'Drag or tap the line, or use the arrow keys.', nlFirst: 'Move the point to your answer first.'
  };
  LK.text = T;

  /* ---------- icons: the app's set (Lucide drawings, viewBox 24, stroke 2,
     round caps and joins, no fill). One library for the app and the kit. ---------- */
  /* 1. Copied exactly from the app's icon map (P in the app's index.html). */
  var I = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    ccheck: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    cl: '<path d="m15 18-6-6 6-6"/>', cr: '<path d="m9 18 6-6-6-6"/>', cd: '<path d="m6 9 6 6 6-6"/>',
    book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
    flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.3 2.6a4 4 0 0 0 4.3-1.1.5.5 0 0 1 .4-.1.5.5 0 0 1 .4.5v9.7a1 1 0 0 1-.4.8A6 6 0 0 1 16 15c-3 0-5-2-7.3-2.6A4 4 0 0 0 4 13.6"/>',
    pin: '<path d="M12 17v5M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    play: '<path d="M6 4.5v15a1 1 0 0 0 1.5.9l12.5-7.5a1 1 0 0 0 0-1.7L7.5 3.6A1 1 0 0 0 6 4.5z"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
    star: '<path d="M11.5 2.3a.5.5 0 0 1 1 0l2.3 4.7a2.1 2.1 0 0 0 1.6 1.2l5.2.7a.5.5 0 0 1 .3.9l-3.8 3.7a2.1 2.1 0 0 0-.6 1.8l.9 5.2a.5.5 0 0 1-.8.5l-4.6-2.4a2.1 2.1 0 0 0-2 0L6.4 21a.5.5 0 0 1-.8-.5l.9-5.2a2.1 2.1 0 0 0-.6-1.8L2.2 9.8a.5.5 0 0 1 .3-.9l5.1-.8A2.1 2.1 0 0 0 9.2 7z"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    pen: '<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 0 1 3 3L7.4 18.6l-4.2 1.2 1.2-4.2z"/>',
    spark: '<path d="M9.9 15.5A2 2 0 0 0 8.5 14l-6.1-1.6a.5.5 0 0 1 0-1L8.5 10A2 2 0 0 0 9.9 8.5l1.6-6.1a.5.5 0 0 1 1 0L14 8.5a2 2 0 0 0 1.5 1.4l6.1 1.6a.5.5 0 0 1 0 1L15.5 14a2 2 0 0 0-1.4 1.4l-1.6 6.1a.5.5 0 0 1-1 0z"/>',
    vol: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    msgs: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    /* 2. Not in the app's map: current Lucide drawings, same markup style. */
    arrowL: '<path d="m12 19-7-7 7-7M19 12H5"/>',                                                 /* arrow-left */
    place: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>', /* map-pin */
    map: '<path d="M14.1 5.6a2 2 0 0 0 1.8 0l3.7-1.9A1 1 0 0 1 21 4.6v12.8a1 1 0 0 1-.6.9l-4.5 2.3a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.7 1.8A1 1 0 0 1 3 19.4V6.6a1 1 0 0 1 .6-.9l4.5-2.3a2 2 0 0 1 1.8 0z"/><path d="M15 5.8v15M9 3.2v15"/>',
    sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>', /* sliders-horizontal */
    eye: '<path d="M2.1 12.3a1 1 0 0 1 0-.7 10.8 10.8 0 0 1 19.8 0 1 1 0 0 1 0 .7 10.8 10.8 0 0 1-19.8 0"/><circle cx="12" cy="12" r="3"/>',
    scale: '<path d="m16 16 3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1zM2 16l3-8 3 8c-.9.7-1.9 1-3 1s-2.1-.3-3-1zM7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    type: '<path d="M12 4v16M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2M9 20h6"/>',
    alert: '<path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3"/><path d="M12 9v4M12 17h.01"/>', /* triangle-alert */
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    key: '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4M21 2l-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
    buoy: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.3 4.3M14.8 9.2l4.3-4.3M14.8 14.8l4.3 4.3M9.2 14.8l-4.3 4.3"/>', /* life-buoy */
    rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1zM12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2zM9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8"/>', /* file-text */
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z"/>',
    rules: '<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',                     /* list-checks */
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>', /* share-2 */
    layers: '<path d="M12.8 2.2a2 2 0 0 0-1.7 0L2.6 6.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.7 0l8.6-3.9a1 1 0 0 0 0-1.8z"/><path d="M2 12a1 1 0 0 0 .6.9l8.6 3.9a2 2 0 0 0 1.7 0l8.6-3.9A1 1 0 0 0 22 12M2 17a1 1 0 0 0 .6.9l8.6 3.9a2 2 0 0 0 1.7 0l8.6-3.9A1 1 0 0 0 22 17"/>',
    retry: '<path d="M3 12a9 9 0 1 0 9-9 9.8 9.8 0 0 0-6.7 2.7L3 8"/><path d="M3 3v5h5"/>',      /* rotate-ccw */
    shuffle: '<path d="m18 14 4 4-4 4M18 2l4 4-4 4"/><path d="M2 18h2a4 4 0 0 0 3.3-1.7l5.4-8.6a4 4 0 0 1 3.3-1.7H22M2 6h2a4 4 0 0 1 3.6 2.2M22 18h-6a4 4 0 0 1-3.3-1.8l-.4-.4"/>',
    flip: '<path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3"/>', /* repeat */
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    list: '<path d="M10 12h11M10 18h11M10 6h11M4 10h2M4 6h1v4M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>', /* list-ordered */
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>', /* message-circle-question */
    edit: '<path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5"/><path d="m9 11 3 3L22 4"/>' /* square-check-big */
  };
  /* 3. Kit names that point at an app name (explicit, so the two never drift). */
  var ICON_ALIAS = {
    arrowR: 'arrow', pencil: 'pen', checkc: 'ccheck', sound: 'vol', listen: 'vol',
    'map-pin': 'place', hint: 'bulb', close: 'x', question: 'help'
  };
  function icon(name, size) {
    var d = I[ICON_ALIAS[name] || name] || '';
    return '<svg' + (size ? ' width="' + size + '" height="' + size + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + '</svg>';
  }
  LK.icon = icon;
  LK.icons = I; LK.iconAlias = ICON_ALIAS;

  /* which component gets which label and icon */
  var COMPONENTS = {
    'lk-connect': ['connect', 'link'], 'lk-scenario': ['scenario', 'map'], 'lk-opening': ['opening', 'chat'], 'lk-wonder': ['wonder', 'chat'],
    'lk-investigate': ['investigate', 'search'], 'lk-sim': ['sim', 'sliders'], 'lk-steps': ['steps', 'list'],
    'lk-notice': ['notice', 'eye'], 'lk-concept': ['concept', 'book'], 'lk-rule': ['rule', 'scale'],
    'lk-vocab': ['vocab', 'type'], 'lk-example': ['example', 'pencil'], 'lk-practice': ['practice', 'edit'],
    'lk-mistake': ['mistake', 'alert'], 'lk-remember': ['remember', 'bookmark'], 'lk-key': ['key', 'key'],
    'lk-support': ['support', 'buoy'], 'lk-stretch': ['stretch', 'rocket'], 'lk-reading': ['reading', 'file'],
    'lk-context': ['context', 'place'], 'lk-reflect': ['reflect', 'cloud'], 'lk-keyrules': ['keyrules', 'rules'],
    'lk-mindmap': ['mindmap', 'share'], 'lk-flashcards': ['flashcards', 'layers'], 'lk-ican': ['ican', 'checkc'],
    'lk-finish': ['finish', 'flag']
  };

  /* ---------- helpers ---------- */
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s == null ? '' : s).trim().toLowerCase(); }
  function visible(e) { return !e.closest('[data-lk-off]'); }
  function readJSON(host) {
    var s = host.querySelector(':scope > script[type="application/json"]');
    if (!s) return {};
    try { return JSON.parse(s.textContent); } catch (err) { console.warn('[lesson-kit] bad JSON in', host, err); return {}; }
  }
  function math(root) {
    root = root || document.body;
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(root, {
          delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
          throwOnError: false, ignoredClasses: ['lk-nomath']
        });
      } catch (e) { /* keep the raw text */ }
    }
  }
  LK.math = math;

  /* ---------- palette ---------- */
  function hexToRgb(h) {
    h = String(h || '').trim().replace(/^#/, '');
    if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
    if (!/^[0-9a-f]{6}$/i.test(h)) return null;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgbToHex(c) { return '#' + c.map(function (v) { v = Math.round(Math.max(0, Math.min(255, v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function lum(c) { var a = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  /* one accent in, four tokens out; deep keeps 4.5:1 on white and on soft */
  function derive(hex) {
    var c = hexToRgb(hex); if (!c) return null;
    var white = [255, 255, 255], ink = [20, 28, 46];
    var soft = mix(c, white, 0.88), line = mix(c, white, 0.6), deep = c, i = 0;
    while ((contrast(deep, white) < 4.6 || contrast(deep, soft) < 4.5) && i++ < 40) deep = mix(deep, ink, 0.06);
    return { accent: rgbToHex(c), soft: rgbToHex(soft), line: rgbToHex(line), deep: rgbToHex(deep) };
  }
  LK.derive = derive;

  function applyPalette() {
    var root = document.documentElement;
    var s = ALIASES[norm(config.subject)] || norm(config.subject);
    if (SUBJECTS[s]) root.setAttribute('data-lk-subject', s); else root.removeAttribute('data-lk-subject');
    var p = config.accent ? derive(config.accent) : null;
    ['accent', 'accent-soft', 'accent-line', 'accent-deep'].forEach(function (k) { root.style.removeProperty('--lk-' + k); });
    if (p) {
      root.style.setProperty('--lk-accent', p.accent); root.style.setProperty('--lk-accent-soft', p.soft);
      root.style.setProperty('--lk-accent-line', p.line); root.style.setProperty('--lk-accent-deep', p.deep);
    }
    if (config.dir === 'rtl' || config.dir === 'ltr') root.setAttribute('dir', config.dir);
  }

  /* ---------- flags: data-show-if="key=a,b; other=c" (all clauses must pass) ---------- */
  function passes(cond) {
    return String(cond).split(';').every(function (clause) {
      clause = clause.trim(); if (!clause) return true;
      var neg = clause.indexOf('!=') > -1, parts = clause.split(neg ? '!=' : '=');
      var key = norm(parts[0]), want = String(parts[1] || '').split(',').map(norm).filter(Boolean);
      var have = norm(config[key]);
      var hit = !!have && want.indexOf(have) > -1;
      return neg ? !hit : hit;
    });
  }
  LK.passes = passes;
  function applyFlags() {
    $all('[data-show-if]').forEach(function (e) {
      if (passes(e.getAttribute('data-show-if'))) e.removeAttribute('data-lk-off'); else e.setAttribute('data-lk-off', '');
    });
  }

  /* ---------- labels ---------- */
  function addLabels(root) {
    Object.keys(COMPONENTS).forEach(function (cls) {
      $all('.' + cls, root).forEach(function (box) {
        if (box.lkLabelled || box.getAttribute('data-label') === 'none') return;
        box.lkLabelled = true;
        box.classList.add('lk-box');
        var def = COMPONENTS[cls], text = box.getAttribute('data-label') || T[def[0]];
        var lab = el('div', 'lk-label', '<span class="lk-ico">' + icon(box.getAttribute('data-icon') || def[1]) + '</span><span>' + text + '</span>');
        if (cls === 'lk-practice') lab.appendChild(el('span', 'lk-tag'));
        if (cls === 'lk-context' && box.firstElementChild && box.firstElementChild.classList.contains('lk-figure')) box.insertBefore(lab, box.firstElementChild.nextSibling);
        else box.insertBefore(lab, box.firstChild);
      });
    });
    $all('.lk-goal', root).forEach(function (g) {
      if (g.lkLabelled) return; g.lkLabelled = true; g.classList.add('lk-box');
      var body = el('div'); while (g.firstChild) body.appendChild(g.firstChild);
      body.insertBefore(el('span', 'lk-goal-k', g.getAttribute('data-label') || T.goal), body.firstChild);
      g.appendChild(el('span', 'lk-goal-ico', icon('target'))); g.appendChild(body);
    });
  }

  /* ---------- parts and paging ---------- */
  var pager = { on: false, i: 0, parts: [], seen: {} };
  function partTitle(p) { var h = p.querySelector('.lk-part-head h2'); return p.getAttribute('data-title') || (h ? h.textContent : ''); }
  /* the keyword on a part pill: data-tag wins; else the kicker's word after "·" (Example,
     Practice → Your turn, Simulation → Try it, Reflection → Think back, Step N); else the
     part's main block decides (sim → Try it, example → Example, questions → Your turn …) */
  var KICK = { example: 'example', examples: 'example', practice: 'practice', 'your turn': 'practice', simulation: 'sim', sim: 'sim',
    reflection: 'reflect', 'think back': 'reflect', challenge: 'stretch', stretch: 'stretch', 'extra help': 'support', support: 'support', concept: 'learn', learn: 'learn' };
  function partTag(p) {
    var t = (p.getAttribute('data-tag') || '').trim(); if (t) return t === 'none' ? '' : t;
    var k = (p.getAttribute('data-kicker') || '').split('·'), word = k.length > 1 ? k[k.length - 1].trim() : k[0].trim(), key = norm(word);
    if (KICK[key]) return T.tags[KICK[key]];
    if (/^step\s*\d+$/.test(key)) return word;
    if (k.length > 1 && word) return word;
    function has(sel) { return $all(sel, p).some(visible); }
    var qs = $all('.lk-q', p).filter(function (q) { return visible(q) && !q.closest('.lk-support, .lk-stretch, .lk-reflect'); });
    if (has('.lk-sim')) return T.tags.sim;
    if (has('.lk-example')) return T.tags.example;
    if (has('.lk-practice') || qs.length > 1) return T.tags.practice;
    if (has('.lk-flashcards')) return T.tags.flashcards;
    if (has('.lk-ican')) return T.tags.ican;
    if (has('.lk-keyrules')) return T.tags.keyrules;
    if (has('.lk-mindmap')) return T.tags.mindmap;
    if (has('.lk-concept, .lk-rule, .lk-vocab, .lk-goal')) return T.tags.learn;
    if (has('.lk-reflect')) return T.tags.reflect;
    if (has('.lk-stretch')) return T.tags.stretch;
    if (has('.lk-support')) return T.tags.support;
    if (has('.lk-scenario, .lk-context, .lk-wonder, .lk-opening')) return T.tags.story;
    return '';
  }
  LK.partTag = partTag;
  function setupParts() {
    $all('.lk-part').forEach(function (p, i) {
      /* the app's Explain / Save-to-notes toolbar works inside section.part[data-part] */
      p.classList.add('part'); if (!p.hasAttribute('data-part')) p.setAttribute('data-part', 'p' + i);
      if (p.querySelector(':scope > .lk-part-head') || !p.getAttribute('data-title')) return;
      var head = el('header', 'lk-part-head');
      if (p.getAttribute('data-kicker')) head.appendChild(el('span', 'lk-crumb', p.getAttribute('data-kicker')));
      head.appendChild(el('h2', null, p.getAttribute('data-title')));
      p.insertBefore(head, p.firstChild);
    });
  }
  function buildPager() {
    var page = document.querySelector('.lk-page'); if (!page) return;
    var bar = page.querySelector(':scope > .lk-partsbar'), foot = page.querySelector(':scope > .lk-foot');
    if (!bar) { bar = el('nav', 'lk-partsbar'); bar.setAttribute('aria-label', 'Parts'); page.insertBefore(bar, page.firstChild); }
    if (!foot) { foot = el('div', 'lk-foot'); page.appendChild(foot); }
    pager.parts = $all('.lk-part', page).filter(visible);
    if (pager.i >= pager.parts.length) pager.i = 0;
    bar.innerHTML = '';
    pager.parts.forEach(function (p, i) {
      /* "1 Learn": the number in a small circle (a check once done), the keyword as the label */
      var tag = partTag(p);
      var b = el('button', 'lk-partbtn', '<span class="lk-pn" aria-hidden="true"><span>' + (i + 1) + '</span></span><span class="lk-pt">' + (tag || T.part + ' ' + (i + 1)) + '</span>'); b.type = 'button';
      b.lkTag = tag; b.title = partTitle(p); b.setAttribute('aria-label', partLabel(i, p));
      b.addEventListener('click', function () { goPart(i); });
      bar.appendChild(b);
    });
    foot.innerHTML = '<button type="button" class="lk-btn lk-back">' + icon('arrowL') + '<span>' + T.back + '</span></button>' +
      '<div class="lk-foot-info" aria-live="polite"></div>' +
      '<button type="button" class="lk-btn lk-btn--primary lk-next"><span>' + T.nextPart + '</span>' + icon('arrowR') + '</button>';
    foot.querySelector('.lk-back').addEventListener('click', function () { goPart(pager.i - 1); });
    foot.querySelector('.lk-next').addEventListener('click', function () {
      if (pager.i < pager.parts.length - 1) goPart(pager.i + 1); else askFinish(this);
    });
    renderPager(false);
  }
  function renderPager(scroll) {
    var page = document.querySelector('.lk-page'); if (!page) return;
    var on = pager.on, n = pager.parts.length;
    document.body.classList.toggle('lk-paged', on);
    $all('.lk-part', page).forEach(function (p) { p.removeAttribute('data-lk-hide'); });
    if (!on || !n) return;
    pager.parts.forEach(function (p, i) { if (i !== pager.i) p.setAttribute('data-lk-hide', ''); });
    pager.seen[pager.i] = true;
    updatePills();
    /* on a narrow screen the pills scroll: keep the current one in view */
    var pbar = page.querySelector(':scope > .lk-partsbar'), cb = pbar && pbar.children[pager.i];
    if (cb && pbar.scrollWidth > pbar.clientWidth && getComputedStyle(pbar).direction !== 'rtl') pbar.scrollLeft = Math.max(0, cb.offsetLeft - (pbar.clientWidth - cb.offsetWidth) / 2);
    var foot = page.querySelector('.lk-foot');
    foot.querySelector('.lk-back').disabled = pager.i === 0;
    var cp = pager.parts[pager.i], ct = partTag(cp), title = partTitle(cp);
    foot.querySelector('.lk-foot-info').innerHTML = '<b>' + T.partOf(pager.i + 1, n) + (ct ? ' · ' + ct : '') + '</b>' + (title && norm(title) !== norm(ct) ? ' · ' + title : '');
    var next = foot.querySelector('.lk-next'), last = pager.i === n - 1;
    next.className = 'lk-btn lk-next ' + (last ? 'lk-btn--success' : 'lk-btn--primary');
    next.innerHTML = last ? icon('check') + '<span>' + (finished ? T.finished : T.finish) + '</span>' : '<span>' + T.nextPart + '</span>' + icon('arrowR');
    if (scroll) window.scrollTo({ top: 0, behavior: 'auto' });
    post({ type: 'lesson-progress', file: fileName(), part: pager.i + 1, parts: n, done: finished });
    lmsStore();
  }
  function goPart(i) { if (i < 0 || i >= pager.parts.length) return; pager.i = i; renderPager(true); var h = pager.parts[i].querySelector('h2'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  LK.setPaged = function (on) { pager.on = !!on; buildPager(); };
  LK.goPart = goPart;

  /* ---------- progress to the parent app (progress only, never a score) ---------- */
  var finished = false;
  function fileName() { var m = document.querySelector('meta[name="lk-file"]'); return (m && m.content) || config.file || decodeURIComponent(location.pathname.split('/').pop() || 'lesson'); }
  function post(msg) { try { if (window.parent && window.parent !== window) window.parent.postMessage(msg, '*'); } catch (e) { /* ignore */ } }
  function finish() {
    finished = true;
    post({ type: 'lesson-progress', file: fileName(), done: true });
    post({ type: 'lms:go_next' }); lmsStore();
    $all('.lk-finish').forEach(function (f) {
      f.classList.add('is-done');
      var b = f.querySelector('.lk-finish-btn'); if (b) { b.disabled = true; b.innerHTML = icon('check') + '<span>' + T.finished + '</span>'; }
      var p = f.querySelector('.lk-finish-msg'); if (p) p.textContent = T.finishDone;
    });
    if (pager.on) renderPager(false);
    document.dispatchEvent(new CustomEvent('lk-finished'));
  }
  LK.finish = finish;
  function setupFinish(root) {
    $all('.lk-finish', root).forEach(function (f) {
      if (f.lkReady) return; f.lkReady = true;
      var msg = el('p', 'lk-finish-msg'); msg.setAttribute('aria-live', 'polite');
      var b = el('button', 'lk-btn lk-btn--success lk-finish-btn', icon('check') + '<span>' + T.finishBtn + '</span>'); b.type = 'button';
      b.addEventListener('click', function () { askFinish(b); });
      f.appendChild(msg); f.appendChild(b);
    });
  }

  /* ---------- "Mark as done" check: open questions per part (never a score) ----------
     A question counts until it is tried: answered right, or checked wrong twice, or
     "Show me how" opened, or "Show the answer" tapped (a reflect question: any choice).
     Questions hidden by a flag, the optional Extra help / Challenge blocks, and the optional
     questions after the first 2 of a "Your turn" set (.lk-q-opt) are never counted. */
  function counted(q) { return visible(q) && !q.classList.contains('lk-q-opt') && !q.closest('.lk-support, .lk-stretch, details:not([open])'); }
  function tried(q) { return q.classList.contains('is-done') || (q.lkTries || 0) >= 2 || !!q.lkHow; }
  function openIn(scope) { return $all('.lk-q', scope).filter(function (q) { return counted(q) && !tried(q); }); }
  function partList() {
    if (pager.on && pager.parts.length) return pager.parts;
    var ps = $all('.lk-part').filter(visible);
    return ps.length ? ps : [document.querySelector('.lk-page') || document.body];
  }
  function openQuestions() {
    return partList().map(function (p, i) {
      return { part: i + 1, title: p.classList.contains('lk-part') ? partTitle(p) : '', open: openIn(p).length, opened: !pager.on || !!pager.seen[i] };
    });
  }
  LK.openQuestions = openQuestions;

  /* part pills: green check once a seen part has nothing left to try; an amber dot if it has */
  function partLabel(i, p) { var t = partTag(p); return T.partOf(i + 1, pager.parts.length) + (t ? ' · ' + t : '') + ': ' + partTitle(p); }
  function updatePills() {
    if (!pager.on) return;
    $all('.lk-page > .lk-partsbar .lk-partbtn').forEach(function (b, i) {
      var p = pager.parts[i]; if (!p) return;
      var cur = i === pager.i, left = openIn(p).length, passed = !!pager.seen[i] && !cur;
      var done = passed && !left, todo = passed && left > 0;
      if (cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('is-seen', done); b.classList.toggle('is-todo', todo);
      var pn = b.querySelector('.lk-pn'), mark = pn.querySelector('svg'), dot = pn.querySelector('.lk-todo');
      if (done && !mark) pn.insertAdjacentHTML('beforeend', icon('check', 13)); else if (!done && mark) mark.remove();
      if (todo && !dot) pn.insertAdjacentHTML('beforeend', '<i class="lk-todo"></i>'); else if (!todo && dot) dot.remove();
      b.setAttribute('aria-label', partLabel(i, p) + (todo ? ', ' + T.toTry(left) : ''));
    });
  }
  document.addEventListener('lk-q-done', updatePills);
  document.addEventListener('lk-q-tried', updatePills);

  /* the gentle check: finish at once if nothing is left, otherwise a small dialog that
     lists the parts with questions waiting; the student can still mark it as done */
  var dlg = null;
  function reduced() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function askFinish(opener) {
    if (finished) { finish(); return; }
    if (pager.on) pager.seen[pager.i] = true;
    var rows = openQuestions().filter(function (r) { return r.open > 0; });
    if (!rows.length) { finish(); return; }
    var parts = partList(), hasParts = parts[0] && parts[0].classList.contains('lk-part');
    var back = el('div', 'lk-dlg-back'), box = el('div', 'lk-dlg');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'lk-dlg-t'); box.setAttribute('aria-describedby', 'lk-dlg-d');
    box.innerHTML = '<h2 id="lk-dlg-t">' + T.askTitle + '</h2><p id="lk-dlg-d">' + T.askLead + '</p><ul class="lk-dlg-list"></ul>' +
      '<div class="lk-dlg-act"><button type="button" class="lk-btn lk-dlg-no">' + T.askBack + '</button>' +
      '<button type="button" class="lk-btn lk-btn--success lk-dlg-yes">' + icon('check') + '<span>' + T.askAnyway + '</span></button></div>';
    var list = box.querySelector('.lk-dlg-list');
    rows.forEach(function (r) {
      var name = hasParts ? T.part + ' ' + r.part : T.thisPage;
      var li = el('li', null, '<span><b>' + name + '</b> ' + (r.opened ? T.askLeft(r.open) : T.askUnopened) + '</span>');
      var go = el('button', 'lk-btn lk-btn--small lk-btn--quiet', '<span>' + T.askGo(name) + '</span>' + icon('arrowR')); go.type = 'button';
      go.addEventListener('click', function () {
        close(false);
        if (pager.on) { goPart(r.part - 1); return; }
        var q = openIn(parts[r.part - 1])[0] || parts[r.part - 1];
        q.setAttribute('tabindex', '-1'); q.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); q.focus({ preventScroll: true });
      });
      li.appendChild(go); list.appendChild(li);
    });
    back.appendChild(box); document.body.appendChild(back);
    var page = document.querySelector('.lk-page'); if (page) page.inert = true;
    dlg = back;
    function close(refocus) {
      if (!back.parentNode) return;
      back.remove(); dlg = null; if (page) page.inert = false; document.removeEventListener('keydown', key, true);
      if (refocus && opener && opener.focus) opener.focus();
    }
    function key(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
      if (e.key !== 'Tab') return;
      var fs = $all('button', box), x = fs.indexOf(document.activeElement); e.preventDefault();
      fs[(x + (e.shiftKey ? -1 : 1) + fs.length) % fs.length].focus();
    }
    document.addEventListener('keydown', key, true);
    back.addEventListener('click', function (e) { if (e.target === back) close(true); });
    box.querySelector('.lk-dlg-no').addEventListener('click', function () { close(true); });
    box.querySelector('.lk-dlg-yes').addEventListener('click', function () { close(false); finish(); if (opener && opener.focus && !opener.disabled) opener.focus(); });
    box.querySelector('.lk-dlg-no').focus();
  }
  LK.askFinish = function () { askFinish(document.activeElement); };

  /* ---------- worked example: one step at a time ---------- */
  function stepper(list, opts) {
    var items = $all(':scope > li', list);
    items.forEach(function (li, i) {
      var ans = li.classList.contains('lk-ex-answer');
      li.setAttribute('data-n', String(i + 1));
      if (!li.querySelector(':scope > .lk-step-k')) {
        var inner = el('div'); while (li.firstChild) inner.appendChild(li.firstChild);
        li.appendChild(el('span', 'lk-step-k', ans ? T.answer : T.step + ' ' + (i + 1))); li.appendChild(inner);
      }
    });
    if (opts && opts.all) return;
    var shown = 1, bar = el('div', 'lk-ex-bar');
    var next = el('button', 'lk-btn lk-btn--primary lk-btn--small', '<span>' + T.nextStep + '</span>' + icon('arrowR'));
    var all = el('button', 'lk-btn lk-btn--small', T.allSteps), count = el('span', 'lk-ex-count');
    next.type = all.type = 'button';
    bar.appendChild(next); bar.appendChild(all); bar.appendChild(count);
    list.parentNode.insertBefore(bar, list.nextSibling);
    function show(n, focus) {
      shown = Math.min(n, items.length);
      items.forEach(function (li, i) { var was = li.hidden; li.hidden = i >= shown; if (was && !li.hidden) { li.classList.add('is-new'); if (focus) { li.setAttribute('tabindex', '-1'); li.focus({ preventScroll: false }); } } });
      count.textContent = T.step + ' ' + shown + ' / ' + items.length;
      var end = shown >= items.length; next.hidden = end; all.hidden = end;
    }
    next.addEventListener('click', function () { show(shown + 1, true); });
    all.addEventListener('click', function () { show(items.length); });
    show(1);
  }
  function setupExamples(root) {
    $all('.lk-example .lk-ex-steps', root).forEach(function (ol) { if (ol.lkReady) return; ol.lkReady = true; stepper(ol, { all: ol.hasAttribute('data-all') }); });
  }

  /* ---------- number line drawing (shared by the diagram and the question) ---------- */
  function nlGeom(min, max, w) { var pad = 28; return { x: function (v) { return pad + (v - min) / (max - min) * (w - 2 * pad); }, v: function (x) { return min + (x - pad) / (w - 2 * pad) * (max - min); } }; }
  function fmt(v) { v = Math.round(v * 1000) / 1000; return v < 0 ? '−' + Math.abs(v) : String(v); }
  function numberLineSVG(o) {
    var w = 640, h = o.h || 74, g = nlGeom(o.min, o.max, w), y = 30, s = '', ly = y + (o.labelGap || 26);
    s += '<line class="lk-nl-axis" x1="10" x2="' + (w - 10) + '" y1="' + y + '" y2="' + y + '"/>';
    s += '<path class="lk-nl-axis" d="M' + (w - 18) + ' ' + (y - 6) + 'L' + (w - 8) + ' ' + y + 'L' + (w - 18) + ' ' + (y + 6) + 'M18 ' + (y - 6) + 'L8 ' + y + 'L18 ' + (y + 6) + '" fill="none"/>';
    var step = o.tick || 1, every = o.labelEvery || 1, k = 0;
    for (var v = o.min; v <= o.max + 1e-9; v += step, k++) {
      var x = g.x(v).toFixed(1); s += '<line class="lk-nl-tick" x1="' + x + '" x2="' + x + '" y1="' + (y - 7) + '" y2="' + (y + 7) + '"/>';
      if (k % every === 0) s += '<text class="lk-nl-lab' + (Math.abs(v) < 1e-9 ? ' lk-nl-zero' : '') + '" x="' + x + '" y="' + ly + '">' + fmt(v) + '</text>';
    }
    (o.marks || []).forEach(function (m) {
      var mx = g.x(m.v).toFixed(1);
      s += '<circle class="lk-nl-dot" cx="' + mx + '" cy="' + y + '" r="7"/><text class="lk-nl-mark" x="' + mx + '" y="' + (y - 14) + '">' + (m.label || fmt(m.v)) + '</text>';
    });
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + (o.alt || ('Number line from ' + fmt(o.min) + ' to ' + fmt(o.max))) + '">' + s + '</svg>';
  }
  function setupNumberLines(root) {
    $all('.lk-numline', root).forEach(function (d) {
      if (d.lkReady) return; d.lkReady = true;
      var marks = (d.getAttribute('data-marks') || '').split(',').filter(function (x) { return x.trim() !== ''; }).map(function (x) { var p = x.split(':'); return { v: parseFloat(p[0]), label: p[1] }; });
      d.innerHTML = numberLineSVG({ min: +d.getAttribute('data-min'), max: +d.getAttribute('data-max'), tick: +(d.getAttribute('data-tick') || 1), labelEvery: +(d.getAttribute('data-label-every') || 1), marks: marks, alt: d.getAttribute('aria-label') });
    });
  }

  /* ================= QUESTIONS ================= */
  var Q = {};          // renderers by type
  LK.questionTypes = Q;
  var dragging = null; // chip being dragged (mouse only; taps work everywhere)

  var hintN = 0;
  function setupQuestion(host) {
    if (host.lkReady) return; host.lkReady = true;
    var data = readJSON(host), type = (host.getAttribute('data-type') || data.type || 'mcq').toLowerCase();
    host.classList.add('lk-q'); host.lkData = data;
    var head = el('div', 'lk-q-head', '<span class="lk-qn" aria-hidden="true">?</span><div class="lk-q-prompt"></div>');
    head.querySelector('.lk-q-prompt').innerHTML = (data.prompt || '') + (data.note ? '<small>' + data.note + '</small>' : '');
    var body = el('div', 'lk-q-body'), bar = el('div', 'lk-q-bar'), fb = el('div', 'lk-fb');
    fb.setAttribute('role', 'status'); fb.setAttribute('aria-live', 'polite');
    host.appendChild(head); host.appendChild(body); host.appendChild(bar); host.appendChild(fb);
    var q = {
      host: host, data: data, body: body, bar: bar, fb: fb, tries: 0,
      right: function (extra) { done(q, extra); },
      /* tries are never reset (not even by "Try again"); two wrong checks count as "tried" for Mark as done */
      wrong: function (msg) {
        q.tries++; host.lkTries = q.tries; say(fb, 'try', pick(T.notYet), msg || data.tryAgain || '');
        /* with worked steps: "Show me how" after any wrong check; after two, the steps open by themselves (never the Answer) */
        if (hasSteps(q)) { if (q.tries >= 2) { if (q.showHint) q.showHint(); openHow(q, Infinity, false); } else howBtn(q); }
        else if (q.tries >= 2) offerHow(q);
        host.dispatchEvent(new CustomEvent('lk-q-tried', { bubbles: true }));
      },
      info: function (msg) { say(fb, 'info', T.thanks, msg); markDone(q); }
    };
    if (data.hint) {
      /* a quiet "Hint" button beside Check; it opens the app's soft yellow hint panel */
      var hid = 'lk-hint-' + (++hintN), hint = el('div', 'lk-q-hint', icon('bulb') + '<div><b>' + T.hint + '</b><div>' + data.hint + '</div></div>');
      hint.id = hid; hint.hidden = true; hint.setAttribute('role', 'note');
      var hb = el('button', 'lk-btn lk-btn--small lk-hintbtn', icon('bulb') + '<span>' + T.hint + '</span>'); hb.type = 'button';
      hb.setAttribute('aria-expanded', 'false'); hb.setAttribute('aria-controls', hid);
      function setHint(on) {
        if (on && hint.hidden) { hint.classList.remove('is-new'); void hint.offsetWidth; hint.classList.add('is-new'); math(hint); }
        hint.hidden = !on; hb.setAttribute('aria-expanded', String(on));
      }
      hb.addEventListener('click', function () { setHint(hint.hidden); });
      bar.appendChild(hb); host.insertBefore(hint, fb); q.showHint = function () { setHint(true); };
    }
    (Q[type] || Q.mcq)(q);
    host.setAttribute('role', 'group');
    host.setAttribute('aria-label', head.querySelector('.lk-q-prompt').textContent.slice(0, 120));
  }
  LK.setupQuestion = setupQuestion;

  function say(fb, kind, title, msg) {
    fb.className = 'lk-fb is-' + kind;
    fb.innerHTML = '<b>' + title + '</b>' + (msg ? '<div>' + msg + '</div>' : '');
    math(fb);
  }
  /* ---------- worked steps ("How to get there") ----------
     A wrong check offers "Show me how": it opens the panel with Step 1 only, and the options
     stay answerable. "Next step" shows the next one. The Answer step waits until the student
     answers right, or taps "Show the answer" (offered once every other step is showing).
     Two wrong checks open every step except the Answer. A right answer without the panel
     open folds the steps into a closed "See how" toggle. */
  var solN = 0;
  function hasSteps(q) { return !!(q.data.steps && q.data.steps.length) && !q.data.any; }
  function markTried(q) {
    if (q.host.lkHow) return; q.host.lkHow = true;
    q.host.dispatchEvent(new CustomEvent('lk-q-tried', { bubbles: true }));
  }
  function solution(q) {
    if (q.sol) return q.sol;
    var d = q.data, ansI = d.lastIsAnswer !== false ? d.steps.length - 1 : -1;
    var box = el('div', 'lk-solution', '<span class="lk-step-k">' + T.seeHow + '</span>');
    box.id = 'lk-sol-' + (++solN); box.hidden = true;
    var ol = el('ol', 'lk-ex-steps'); ol.setAttribute('aria-live', 'polite');
    d.steps.forEach(function (s, i) { var li = el('li', null, s); if (i === ansI) li.className = 'lk-ex-answer'; ol.appendChild(li); });
    box.appendChild(ol); stepper(ol, { all: true });
    var items = $all(':scope > li', ol), work = ansI < 0 ? items.length : ansI, shown = 0, ansOn = false;
    items.forEach(function (li) { li.hidden = true; });
    var bar = el('div', 'lk-ex-bar lk-sol-bar');
    var next = el('button', 'lk-btn lk-btn--small', '<span>' + T.nextStep + '</span>' + icon('arrowR'));
    var ans = el('button', 'lk-btn lk-btn--small lk-btn--quiet', icon('eye') + '<span>' + T.showAnswer + '</span>');
    next.type = ans.type = 'button'; bar.appendChild(next); bar.appendChild(ans); box.appendChild(bar);
    q.host.appendChild(box); math(box);
    function set(n, withAns, focus) {
      var first = null; shown = Math.max(0, Math.min(n, work)); ansOn = withAns;
      items.forEach(function (li, i) {
        var on = i === ansI ? withAns : i < shown;
        if (on && li.hidden) { li.classList.remove('is-new'); void li.offsetWidth; li.classList.add('is-new'); if (!first) first = li; }
        li.hidden = !on;
      });
      next.hidden = shown >= work; ans.hidden = ansI < 0 || ansOn || shown < work; bar.hidden = next.hidden && ans.hidden;
      if (focus) {
        var to = first || (!ans.hidden ? ans : null);
        if (to) { if (to === first) to.setAttribute('tabindex', '-1'); to.focus({ preventScroll: true }); to.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'nearest' }); }
      }
    }
    next.addEventListener('click', function () { set(shown + 1, false, true); });
    ans.addEventListener('click', function () { set(work, true, true); markTried(q); });
    q.sol = {
      box: box,
      /* open the panel with at least n working steps (never adds the Answer) */
      open: function (n, focus) { box.hidden = false; set(Math.max(shown, n), ansOn, focus); },
      all: function () { set(work, true, false); }
    };
    return q.sol;
  }
  function openHow(q, n, focus) {
    if (q.host.classList.contains('is-done')) return;
    solution(q).open(n, focus);
    if (q.howBtn) { q.howBtn.remove(); q.howBtn = null; }
    markTried(q);
  }
  function howBtn(q) {
    if (q.howBtn || q.host.classList.contains('is-done') || (q.sol && !q.sol.box.hidden)) return;
    var b = el('button', 'lk-btn lk-btn--small lk-btn--quiet lk-howbtn', icon('eye') + '<span>' + T.showHow + '</span>'); b.type = 'button';
    b.setAttribute('aria-controls', solution(q).box.id); b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function () { openHow(q, 1, true); });
    q.bar.appendChild(b); q.howBtn = b;
  }
  /* right answer: an open panel shows the Answer in place; otherwise a closed "See how" toggle */
  function stepsOnRight(q) {
    if (q.howBtn) { q.howBtn.remove(); q.howBtn = null; }
    var s = solution(q), wasOpen = !s.box.hidden; s.all();
    if (wasOpen) return;
    var t = el('button', 'lk-btn lk-btn--small lk-btn--quiet lk-seehow', icon('list') + '<span>' + T.seeHowLink + '</span>'); t.type = 'button';
    t.setAttribute('aria-expanded', 'false'); t.setAttribute('aria-controls', s.box.id);
    t.addEventListener('click', function () { var on = s.box.hidden; s.box.hidden = !on; t.setAttribute('aria-expanded', String(on)); });
    q.host.insertBefore(t, s.box);
  }
  /* questions without steps: after two tries, "Show me how" shows the answer */
  function offerHow(q) {
    if (q.howBtn || q.host.classList.contains('is-done')) return;
    if (q.showHint) q.showHint();
    if (!q.reveal || q.data.any) return;
    var b = el('button', 'lk-btn lk-btn--small lk-btn--quiet', icon('eye') + '<span>' + T.showHow + '</span>'); b.type = 'button';
    b.addEventListener('click', function () { if (q.reveal) q.reveal(); say(q.fb, 'info', T.answer, q.data.explain || ''); markDone(q); b.remove(); });
    q.bar.appendChild(b); q.howBtn = b;
  }
  function markDone(q) {
    if (q.host.classList.contains('is-done')) return;
    q.host.classList.add('is-done');
    var hb = q.host.querySelector(':scope > .lk-q-bar > .lk-hintbtn'); if (hb && hb.getAttribute('aria-expanded') !== 'true') hb.hidden = true;
    q.host.dispatchEvent(new CustomEvent('lk-q-done', { bubbles: true }));
  }
  function done(q, extra) {
    say(q.fb, 'ok', pick(T.right), [extra, q.data.explain].filter(Boolean).join(' '));
    if (hasSteps(q)) stepsOnRight(q); else if (q.howBtn) q.howBtn.remove();
    markDone(q);
  }
  function checkBtn(q, fn) {
    var b = el('button', 'lk-btn lk-btn--primary lk-btn--small', icon('check') + '<span>' + T.check + '</span>'); b.type = 'button';
    b.addEventListener('click', fn); q.bar.insertBefore(b, q.bar.firstChild); q.check = b; return b;
  }
  function retryBtn(q, fn) {
    var b = el('button', 'lk-btn lk-btn--small', icon('retry') + '<span>' + T.tryAgain + '</span>'); b.type = 'button';
    b.addEventListener('click', function () { b.remove(); q.fb.className = 'lk-fb'; q.fb.innerHTML = ''; fn(); if (q.check) q.check.hidden = false; });
    q.bar.insertBefore(b, q.bar.firstChild); if (q.check) q.check.hidden = true;
  }
  function lockAll(q) { $all('button', q.body).forEach(function (b) { b.disabled = true; }); if (q.check) q.check.remove(); }

  /* the mark at the end of an option row: a check and "Correct", or "Not this one" */
  function mk(b, ok) { var m = b.querySelector('.lk-mk'); if (m) m.innerHTML = ok ? icon('check', 18) + '<span>' + T.rightMark + '</span>' : '<span>' + T.wrongMark + '</span>'; }
  /* --- multiple choice (one answer) and reflection (any answer) --- */
  Q.mcq = function (q) {
    var d = q.data, opts = el('div', 'lk-opts' + (d.columns ? ' lk-cols' : '')), btns = [];
    var multi = Array.isArray(d.answer);
    if (multi) return Q.multi(q);
    (d.options || []).forEach(function (o, i) {
      var b = el('button', 'lk-opt', '<span class="lk-let" aria-hidden="true">' + String.fromCharCode(65 + i) + '</span><span class="lk-txt">' + o + '</span><span class="lk-mk"></span>');
      b.type = 'button'; btns.push(b); opts.appendChild(b);
      b.addEventListener('click', function () {
        var fbk = d.feedback && d.feedback[i];
        if (d.any) { btns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); q.info(fbk || d.explain || ''); return; }
        if (i === d.answer) {
          b.classList.add('is-right'); mk(b, true); lockAll(q); q.right(fbk);
        } else {
          b.classList.add('is-wrong'); b.disabled = true; mk(b, false); q.wrong(fbk);
        }
      });
    });
    q.reveal = function () { var b = btns[d.answer]; if (b) { b.classList.add('is-right'); mk(b, true); } lockAll(q); };
    q.body.appendChild(opts);
  };
  Q.reflect = function (q) { q.data.any = true; Q.mcq(q); };
  Q.poll = Q.reflect;

  /* --- multiple choice (several answers) --- */
  Q.multi = function (q) {
    var d = q.data, ans = d.answer || [], opts = el('div', 'lk-opts'), btns = [];
    q.host.querySelector('.lk-q-prompt').insertAdjacentHTML('beforeend', '<span class="lk-q-type">Choose all that fit.</span>');
    (d.options || []).forEach(function (o, i) {
      var b = el('button', 'lk-opt', '<span class="lk-let" aria-hidden="true">' + String.fromCharCode(65 + i) + '</span><span class="lk-txt">' + o + '</span><span class="lk-mk"></span>');
      b.type = 'button'; b.setAttribute('data-multi', ''); b.setAttribute('aria-pressed', 'false'); btns.push(b); opts.appendChild(b);
      b.addEventListener('click', function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); });
    });
    q.body.appendChild(opts);
    function mark(all) {
      btns.forEach(function (b, i) {
        var on = b.getAttribute('aria-pressed') === 'true', should = ans.indexOf(i) > -1;
        if (all ? should : on) { b.classList.add(should ? 'is-right' : 'is-wrong'); mk(b, should); }
      });
    }
    checkBtn(q, function () {
      var picked = btns.map(function (b, i) { return b.getAttribute('aria-pressed') === 'true' ? i : -1; }).filter(function (i) { return i > -1; });
      if (!picked.length) return say(q.fb, 'info', 'Pick at least one answer.');
      var ok = picked.length === ans.length && picked.every(function (i) { return ans.indexOf(i) > -1; });
      mark(false);
      if (ok) { lockAll(q); q.right(); return; }
      var missing = ans.filter(function (i) { return picked.indexOf(i) < 0; }).length;
      q.wrong(missing && picked.every(function (i) { return ans.indexOf(i) > -1; }) ? 'You are on the right track. There is at least one more.' : '');
      retryBtn(q, function () { btns.forEach(function (b) { b.classList.remove('is-right', 'is-wrong'); b.querySelector('.lk-mk').innerHTML = ''; }); });
    });
    q.reveal = function () { btns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(ans.indexOf(i) > -1)); }); mark(true); lockAll(q); };
  };

  /* --- true / false --- */
  Q.tf = function (q) {
    var d = q.data, opts = el('div', 'lk-opts lk-tf'), btns = [];
    [[true, T.trueW, 'check'], [false, T.falseW, 'x']].forEach(function (o) {
      var b = el('button', 'lk-opt', icon(o[2]) + '<span>' + o[1] + '</span>'); b.type = 'button'; btns.push(b); opts.appendChild(b);
      b.addEventListener('click', function () {
        if (o[0] === !!d.answer) { b.classList.add('is-right'); lockAll(q); q.right(); }
        else { b.classList.add('is-wrong'); b.disabled = true; q.wrong(d.feedbackWrong); }
      });
    });
    q.reveal = function () { btns[d.answer ? 0 : 1].classList.add('is-right'); lockAll(q); };
    q.body.appendChild(opts);
  };

  /* chip with tap + mouse drag */
  function chip(text, id) {
    var c = el('button', 'lk-chip', text); c.type = 'button'; c.setAttribute('data-id', id); c.setAttribute('aria-pressed', 'false'); c.draggable = true;
    c.addEventListener('dragstart', function (e) { dragging = c; c.classList.add('is-dragging'); try { e.dataTransfer.setData('text/plain', id); e.dataTransfer.effectAllowed = 'move'; } catch (x) { } });
    c.addEventListener('dragend', function () { c.classList.remove('is-dragging'); dragging = null; });
    return c;
  }
  function dropZone(zone, onDrop) {
    zone.addEventListener('dragover', function (e) { if (dragging) { e.preventDefault(); zone.classList.add('lk-drop-on'); } });
    zone.addEventListener('dragleave', function () { zone.classList.remove('lk-drop-on'); });
    zone.addEventListener('drop', function (e) { e.preventDefault(); zone.classList.remove('lk-drop-on'); if (dragging) onDrop(dragging); });
  }

  /* --- put in order: tap cards in order to fill the slots --- */
  Q.order = function (q) {
    var d = q.data, items = d.items || [], n = items.length, slots = [], bank = el('div', 'lk-bank'), list = el('ol', 'lk-slots');
    bank.setAttribute('data-empty', T.empty);
    if (d.from || d.to) q.body.appendChild(el('div', 'lk-ends', '<span>' + (d.from || '') + '</span><span>' + (d.to || '') + '</span>'));
    for (var i = 0; i < n; i++) {
      var li = el('li', 'lk-slot'); li.setAttribute('data-sep', d.separator || '');
      var empty = el('button', 'lk-slot-empty', String(i + 1)); empty.type = 'button'; empty.setAttribute('aria-label', 'Place ' + (i + 1));
      li.appendChild(empty); list.appendChild(li); slots.push({ li: li, chip: null, empty: empty });
      (function (s) {
        empty.addEventListener('click', function () { var sel = bank.querySelector('[aria-pressed=true]'); if (sel) place(sel, s); });
        dropZone(li, function (c) { place(c, s); });
      })(slots[i]);
    }
    var chips = shuffle(items.map(function (t, i) { return { t: t, i: i }; })).map(function (o) {
      var c = chip(o.t, String(o.i)); c.lkIndex = o.i;
      c.addEventListener('click', function () {
        if (c.parentNode === bank) { var s = slots.filter(function (x) { return !x.chip; })[0]; if (s) place(c, s); }
        else back(c);
      });
      bank.appendChild(c); return c;
    });
    dropZone(bank, function (c) { back(c); });
    function place(c, s) {
      if (c.lkSlot) { c.lkSlot.chip = null; c.lkSlot.empty.hidden = false; }
      if (s.chip) back(s.chip);
      s.chip = c; c.lkSlot = s; s.empty.hidden = true; s.li.appendChild(c); c.setAttribute('aria-pressed', 'false'); next();
    }
    function back(c) { if (c.lkSlot) { c.lkSlot.chip = null; c.lkSlot.empty.hidden = false; c.lkSlot = null; } c.classList.remove('is-wrong', 'is-right'); bank.appendChild(c); next(); }
    function next() { var first = true; slots.forEach(function (s) { s.empty.classList.toggle('is-next', !s.chip && first); if (!s.chip) first = false; }); }
    q.body.appendChild(list); q.body.appendChild(el('span', 'lk-bank-k', T.tapItem)); q.body.appendChild(bank); next();
    checkBtn(q, function () {
      if (slots.some(function (s) { return !s.chip; })) return say(q.fb, 'info', T.placeAll);
      var ok = true; slots.forEach(function (s, i) { var r = s.chip.lkIndex === i; s.chip.classList.add(r ? 'is-right' : 'is-wrong'); if (!r) ok = false; });
      if (ok) { lockAll(q); q.right(); return; }
      q.wrong('The green cards are in the right place.');
      retryBtn(q, function () { slots.forEach(function (s) { if (s.chip && s.chip.classList.contains('is-wrong')) back(s.chip); }); });
    });
    q.reveal = function () { chips.slice().sort(function (a, b) { return a.lkIndex - b.lkIndex; }).forEach(function (c, i) { place(c, slots[i]); c.classList.remove('is-wrong'); c.classList.add('is-right'); }); lockAll(q); };
  };

  /* --- fill the gaps with word chips: "text with {{0}} and {{1}}" --- */
  Q.fill = function (q) {
    var d = q.data, answers = (d.answers || []).map(String), blanks = [], active = null;
    var p = el('p', 'lk-fill-text'), bank = el('div', 'lk-bank');
    bank.setAttribute('data-empty', T.empty);
    var parts = String(d.text || '').split(/\{\{(\d+)\}\}/);
    parts.forEach(function (part, i) {
      if (i % 2 === 0) { p.appendChild(document.createTextNode(part)); return; }
      var b = el('button', 'lk-blank is-empty'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Gap ' + (blanks.length + 1) + ', empty');
      var k = +part; b.lkAnswer = answers[k]; blanks.push(b); p.appendChild(b);
      b.addEventListener('click', function () {
        if (b.lkChip) { back(b.lkChip); return; }
        active = (active === b) ? null : b; blanks.forEach(function (x) { x.setAttribute('aria-pressed', String(x === active)); });
      });
      dropZone(b, function (c) { put(c, b); });
    });
    var words = d.bank || answers.filter(function (v, i, a) { return a.indexOf(v) === i; });
    words = d.keepOrder ? words : shuffle(words);
    words.forEach(function (w, i) {
      var c = chip(w, 'w' + i); c.lkWord = w; bank.appendChild(c);
      c.addEventListener('click', function () {
        if (c.lkBlank) { back(c); return; }
        var target = active || blanks.filter(function (b) { return !b.lkChip; })[0]; if (target) put(c, target);
      });
    });
    dropZone(bank, function (c) { back(c); });
    function put(c, b) {
      if (b.lkChip) back(b.lkChip);
      if (c.lkBlank) { c.lkBlank.lkChip = null; resetBlank(c.lkBlank); }
      if (d.reuse) { var copy = chip(c.lkWord, c.getAttribute('data-id') + '-' + Date.now()); copy.lkWord = c.lkWord; copy.lkCopy = true; copy.addEventListener('click', function () { back(copy); }); c = copy; }
      b.lkChip = c; c.lkBlank = b; b.textContent = c.lkWord; b.classList.remove('is-empty', 'is-wrong', 'is-right'); b.setAttribute('aria-label', 'Gap: ' + c.lkWord + '. Tap to clear.');
      if (!c.lkCopy) c.hidden = true;
      active = null; blanks.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
    }
    function resetBlank(b) { b.textContent = ''; b.classList.add('is-empty'); b.classList.remove('is-wrong', 'is-right'); b.setAttribute('aria-label', 'Gap, empty'); }
    function back(c) { var b = c.lkBlank; if (b) { b.lkChip = null; resetBlank(b); } c.lkBlank = null; if (!c.lkCopy) { c.hidden = false; bank.appendChild(c); } }
    q.body.appendChild(p); q.body.appendChild(el('span', 'lk-bank-k', T.tapWord)); q.body.appendChild(bank);
    checkBtn(q, function () {
      if (blanks.some(function (b) { return !b.lkChip; })) return say(q.fb, 'info', T.fillAll);
      var ok = true; blanks.forEach(function (b) { var r = norm(b.lkChip.lkWord) === norm(b.lkAnswer); b.classList.add(r ? 'is-right' : 'is-wrong'); if (!r) ok = false; });
      if (ok) { lockAll(q); bank.hidden = true; q.right(); return; }
      q.wrong();
      retryBtn(q, function () { blanks.forEach(function (b) { if (b.classList.contains('is-wrong')) back(b.lkChip); }); });
    });
    q.reveal = function () { blanks.forEach(function (b) { if (b.lkChip) back(b.lkChip); b.textContent = b.lkAnswer; b.classList.remove('is-empty'); b.classList.add('is-right'); }); bank.hidden = true; lockAll(q); };
  };

  /* --- match pairs: tap one on the left, then its partner on the right --- */
  Q.match = function (q) {
    var d = q.data, pairs = d.pairs || [], wrap = el('div', 'lk-match'), L = el('div', 'lk-match-col'), R = el('div', 'lk-match-col');
    var sel = null, links = {}, no = 0, left = [], right = [];
    pairs.forEach(function (p, i) { var c = chip(p[0], 'l' + i); c.draggable = false; c.lkSide = 'L'; c.lkIndex = i; left.push(c); L.appendChild(c); });
    shuffle(pairs.map(function (p, i) { return i; })).forEach(function (i) { var c = chip(pairs[i][1], 'r' + i); c.draggable = false; c.lkSide = 'R'; c.lkIndex = i; right.push(c); R.appendChild(c); });
    function badge(c, n) { var b = c.querySelector('.lk-pairno'); if (b) b.remove(); if (n) c.insertAdjacentHTML('afterbegin', '<span class="lk-pairno" aria-hidden="true">' + n + '</span>'); }
    function unpair(c) { var o = c.lkMate; if (!o) return; [c, o].forEach(function (x) { x.lkMate = null; x.classList.remove('is-paired', 'is-right', 'is-wrong'); badge(x); x.setAttribute('aria-label', x.textContent); }); }
    function pair(a, b) {
      no++; [a, b].forEach(function (x) { x.classList.add('is-paired'); x.setAttribute('aria-pressed', 'false'); badge(x, no); });
      a.lkMate = b; b.lkMate = a; a.setAttribute('aria-label', a.textContent.replace(/^\d+/, '') + ', matched with ' + b.textContent.replace(/^\d+/, ''));
    }
    left.concat(right).forEach(function (c) {
      c.addEventListener('click', function () {
        if (c.lkMate) { unpair(c); return; }
        if (!sel || sel.lkSide === c.lkSide) { if (sel) sel.setAttribute('aria-pressed', 'false'); sel = (sel === c) ? null : c; if (sel) sel.setAttribute('aria-pressed', 'true'); return; }
        var a = sel.lkSide === 'L' ? sel : c, b = sel.lkSide === 'L' ? c : sel; sel = null; pair(a, b);
      });
    });
    wrap.appendChild(L); wrap.appendChild(R); q.body.appendChild(wrap);
    checkBtn(q, function () {
      if (left.some(function (c) { return !c.lkMate; })) return say(q.fb, 'info', T.pairAll);
      var ok = true; left.forEach(function (c) { var r = c.lkMate.lkIndex === c.lkIndex; [c, c.lkMate].forEach(function (x) { x.classList.add(r ? 'is-right' : 'is-wrong'); }); if (!r) ok = false; });
      if (ok) { lockAll(q); q.right(); return; }
      q.wrong('The green pairs are right. Tap a red one to undo it.');
      retryBtn(q, function () { left.forEach(function (c) { if (c.classList.contains('is-wrong')) unpair(c); }); });
    });
    q.reveal = function () { left.concat(right).forEach(unpair); no = 0; left.forEach(function (c) { var m = right.filter(function (r) { return r.lkIndex === c.lkIndex; })[0]; pair(c, m); c.classList.add('is-right'); m.classList.add('is-right'); }); lockAll(q); };
  };

  /* --- sort into groups: tap a card, then tap its group --- */
  Q.sort = function (q) {
    var d = q.data, groups = d.groups || [], items = d.items || [], sel = null, zones = [];
    var bank = el('div', 'lk-bank'); bank.setAttribute('data-empty', T.empty);
    var grid = el('div', 'lk-groups');
    var chips = shuffle(items.map(function (it, i) { return { it: it, i: i }; })).map(function (o) {
      var c = chip(o.it.text, 's' + o.i); c.lkGroup = o.it.group; bank.appendChild(c);
      c.addEventListener('click', function () {
        if (c.parentNode !== bank) { c.classList.remove('is-right', 'is-wrong'); bank.appendChild(c); return; }
        if (sel) sel.setAttribute('aria-pressed', 'false');
        sel = (sel === c) ? null : c; if (sel) sel.setAttribute('aria-pressed', 'true');
        zones.forEach(function (z) { z.box.classList.toggle('is-ready', !!sel); });
      });
      return c;
    });
    groups.forEach(function (g, gi) {
      var box = el('div', 'lk-group'), head = el('button', 'lk-group-head', g), list = el('div', 'lk-group-items');
      head.type = 'button'; head.setAttribute('aria-label', 'Put the selected card in: ' + g);
      box.appendChild(head); box.appendChild(list); grid.appendChild(box);
      var z = { box: box, list: list, gi: gi }; zones.push(z);
      function drop(c) { c.setAttribute('aria-pressed', 'false'); c.classList.remove('is-right', 'is-wrong'); c.lkIn = gi; list.appendChild(c); sel = null; zones.forEach(function (x) { x.box.classList.remove('is-ready'); }); }
      head.addEventListener('click', function () { if (sel) drop(sel); });
      dropZone(box, drop);
    });
    dropZone(bank, function (c) { c.classList.remove('is-right', 'is-wrong'); bank.appendChild(c); });
    q.body.appendChild(el('span', 'lk-bank-k', T.tapItem)); q.body.appendChild(bank); q.body.appendChild(grid);
    checkBtn(q, function () {
      if (bank.children.length) return say(q.fb, 'info', T.placeAll);
      var ok = true; chips.forEach(function (c) { var r = c.lkIn === c.lkGroup; c.classList.add(r ? 'is-right' : 'is-wrong'); if (!r) ok = false; });
      if (ok) { lockAll(q); q.right(); return; }
      q.wrong('The green cards are in the right group.');
      retryBtn(q, function () { chips.forEach(function (c) { if (c.classList.contains('is-wrong')) { c.classList.remove('is-wrong'); bank.appendChild(c); } }); });
    });
    q.reveal = function () { chips.forEach(function (c) { c.lkIn = c.lkGroup; zones[c.lkGroup].list.appendChild(c); c.classList.remove('is-wrong'); c.classList.add('is-right'); }); lockAll(q); };
  };

  /* --- number line: tap or drag on the line, or use the arrow keys --- */
  Q.numberline = function (q) {
    var d = q.data, min = +d.min, max = +d.max, step = +(d.step || 1), w = 640, h = 84, y = 30;
    var g = nlGeom(min, max, w), val = d.start != null ? +d.start : null;
    var box = el('div', 'lk-nlq');
    box.innerHTML = numberLineSVG({ min: min, max: max, tick: +(d.tick || step), labelEvery: +(d.labelEvery || 1), h: h, labelGap: 40 });
    var svg = box.querySelector('svg'); svg.removeAttribute('role'); svg.setAttribute('aria-hidden', 'false');
    var ns = 'http://www.w3.org/2000/svg', handle = document.createElementNS(ns, 'g');
    handle.setAttribute('role', 'slider'); handle.setAttribute('tabindex', '0'); handle.setAttribute('aria-label', d.label || T.value);
    handle.setAttribute('aria-valuemin', min); handle.setAttribute('aria-valuemax', max);
    /* the dot sits on the line; the labels sit clear below it. Two rings draw the focus ring (white, then blue) */
    handle.innerHTML = '<circle class="lk-nl-ring" r="15"/><circle class="lk-nl-ring2" r="13"/><circle class="lk-nl-handle" r="11"/>';
    svg.appendChild(handle);
    var out = el('div', 'lk-nl-val'); out.setAttribute('aria-live', 'polite');
    function set(v) {
      v = Math.round((v - min) / step) * step + min; v = Math.max(min, Math.min(max, v)); v = Math.round(v * 1000) / 1000; val = v;
      handle.setAttribute('transform', 'translate(' + g.x(v).toFixed(1) + ' ' + y + ')'); handle.style.display = '';
      handle.setAttribute('aria-valuenow', v); handle.setAttribute('aria-valuetext', fmt(v));
      box.classList.remove('is-right', 'is-wrong');
      if (moved) out.innerHTML = T.value + ': <b>' + fmt(v) + '</b>';
    }
    /* the dot waits at "start" (or 0, or the middle when 0 is off the line). Until the student moves it,
       the readout shows how to move it, never an answer, and Check asks for a move first */
    var moved = false;
    set(val != null ? val : (min <= 0 && max >= 0 ? 0 : (min + max) / 2)); out.textContent = T.nlHelp;
    function fromEvent(e) { var r = svg.getBoundingClientRect(); return g.v((e.clientX - r.left) / r.width * w); }
    var down = false;
    svg.addEventListener('pointerdown', function (e) { if (q.locked) return; down = true; try { svg.setPointerCapture(e.pointerId); } catch (x) { } moved = true; set(fromEvent(e)); handle.focus({ preventScroll: true }); });
    svg.addEventListener('pointermove', function (e) { if (down && !q.locked) { moved = true; set(fromEvent(e)); } });
    svg.addEventListener('pointerup', function () { down = false; });
    handle.addEventListener('keydown', function (e) {
      if (q.locked) return;
      var k = e.key, v = val == null ? (min + max) / 2 : val;
      if (k === 'ArrowRight' || k === 'ArrowUp') v += step; else if (k === 'ArrowLeft' || k === 'ArrowDown') v -= step;
      else if (k === 'Home') v = min; else if (k === 'End') v = max; else return;
      e.preventDefault(); moved = true; set(v);
    });
    box.appendChild(out); q.body.appendChild(box);
    checkBtn(q, function () {
      if (!moved) return say(q.fb, 'info', T.nlFirst);
      var ok = Math.abs(val - d.answer) < step / 2 + 1e-9;
      box.classList.add(ok ? 'is-right' : 'is-wrong');
      if (ok) { q.locked = true; q.check.remove(); q.right(); } else q.wrong(d.feedbackWrong);
    });
    q.reveal = function () { moved = true; set(+d.answer); box.classList.add('is-right'); q.locked = true; if (q.check) q.check.remove(); };
  };

  /* ---------- practice sets: number the visible questions, count progress ---------- */
  function refreshSets() {
    /* questions outside a practice set are numbered among their visible siblings */
    var seen = [];
    $all('.lk-q').filter(function (q) { return !q.closest('.lk-practice'); }).forEach(function (q) {
      var par = q.parentNode; if (seen.indexOf(par) > -1) return; seen.push(par);
      var sib = $all(':scope > .lk-q', par).filter(visible);
      sib.forEach(function (x, i) { var n = x.querySelector('.lk-qn'); if (n) { n.textContent = String(i + 1); n.hidden = sib.length === 1; } });
    });
    $all('.lk-practice').forEach(function (set) {
      var all = $all('.lk-q', set).filter(visible);
      /* only the first data-show (default 2) questions show; the rest wait behind a quiet
         "Want more practice?" button and are optional: never counted by Mark as done */
      var lim = showLimit(set), opt = all.slice(lim), qs = all.slice(0, lim);
      $all('.lk-q', set).forEach(function (q) { var o = opt.indexOf(q) > -1; q.classList.toggle('lk-q-opt', o); var t = q.querySelector(':scope > .lk-q-head .lk-opt-tag'); if (t) t.hidden = !o; else if (o) { var h = q.querySelector(':scope > .lk-q-head > .lk-q-prompt'); if (h) h.insertBefore(el('span', 'lk-opt-tag', T.optional), h.firstChild); } });
      var more = set.querySelector(':scope > .lk-more');
      if (opt.length && !set.lkMore) {
        if (!more) {
          more = el('div', 'lk-more');
          var mb = el('button', 'lk-btn lk-btn--quiet lk-btn--small', icon('plus') + '<span>' + T.morePrompt + '</span> <span class="lk-more-n"></span>'); mb.type = 'button';
          mb.addEventListener('click', function () {
            set.lkMore = true; set.classList.add('is-more'); more.remove(); refreshSets();
            var first = set.querySelector('.lk-q-opt'); if (first) { first.setAttribute('tabindex', '-1'); first.focus({ preventScroll: false }); }
          });
          more.appendChild(mb);
        }
        var at = opt[0].parentNode === set ? opt[0] : null;
        if (more.parentNode !== set || more.nextElementSibling !== at) set.insertBefore(more, at);
        more.querySelector('.lk-more-n').textContent = T.moreN(opt.length);
      } else if (more) more.remove();
      var doneN = qs.filter(function (q) { return q.classList.contains('is-done'); }).length;
      /* numbers run on through the optional ones; one question alone shows no badge */
      all.forEach(function (q, i) { var n = q.querySelector('.lk-qn'); if (n) { n.textContent = String(i + 1); n.hidden = all.length === 1; } });
      var tag = set.querySelector(':scope > .lk-label .lk-tag');
      if (tag) tag.textContent = doneN ? T.done(doneN, qs.length) : T.questions(qs.length);
      var msg = set.querySelector(':scope > .lk-practice-done');
      if (qs.length && doneN === qs.length) {
        if (!msg) { msg = el('div', 'lk-practice-done', icon('checkc') + '<span>' + (set.getAttribute('data-done') || T.setDone) + '</span>'); msg.setAttribute('role', 'status'); }
        /* the "well done" line sits right under the questions the student was asked to do */
        var after = set.querySelector(':scope > .lk-more') || (opt[0] && opt[0].parentNode === set ? opt[0] : null);
        if (msg.parentNode !== set || msg.nextElementSibling !== after) set.insertBefore(msg, after);
      } else if (msg) msg.remove();
    });
  }
  /* data-show="3" (or "all") on a .lk-practice changes how many questions show at first; default 2 */
  function showLimit(set) {
    var v = (set.getAttribute('data-show') || '').trim().toLowerCase();
    if (v === 'all') return Infinity;
    var n = parseInt(v, 10); return n > 0 ? n : 2;
  }
  document.addEventListener('lk-q-done', refreshSets);
  LK.refreshSets = refreshSets;

  /* ---------- flashcards ---------- */
  function setupFlashcards(box) {
    if (box.lkReady) return; box.lkReady = true;
    var data = readJSON(box), all = data.cards || [];
    var ui = el('div', 'lk-fc');
    ui.innerHTML =
      '<div class="lk-fc-top"><div class="lk-piles">' +
      '<div class="lk-pile lk-pile--learn"><span class="lk-stack" aria-hidden="true">' + icon('layers') + '</span><span>' + T.fcToLearn + ' <b class="lk-n-learn">0</b></span></div>' +
      '<div class="lk-pile lk-pile--known"><span class="lk-stack" aria-hidden="true">' + icon('layers') + '</span><span>' + T.fcKnown + ' <b class="lk-n-known">0</b></span></div></div>' +
      '<div class="lk-fc-progress"><span class="lk-fc-ptext"></span><div class="lk-bar" role="progressbar" aria-valuemin="0"><i></i></div></div></div>' +
      '<div class="lk-fc-play"><div class="lk-fc-stage"><button type="button" class="lk-fc-card"><span class="lk-fc-face lk-fc-front"></span><span class="lk-fc-face lk-fc-back"></span></button></div>' +
      '<div class="lk-fc-actions"><button type="button" class="lk-btn lk-fc-learn">' + icon('retry') + '<span>' + T.fcLearn + '</span></button>' +
      '<button type="button" class="lk-btn lk-fc-flip">' + icon('flip') + '<span>' + T.fcFlip + '</span></button>' +
      '<button type="button" class="lk-btn lk-btn--success lk-fc-know">' + icon('check') + '<span>' + T.fcKnow + '</span></button></div></div>' +
      '<div class="lk-fc-done" hidden role="status"><div class="lk-cheer" aria-hidden="true">' + icon('check') + '<i></i><i></i><i></i><i></i><i></i></div><h4></h4><p>' + T.fcAllSub + '</p>' +
      '<div class="lk-btnrow" style="justify-content:center"><button type="button" class="lk-btn lk-btn--primary lk-fc-again">' + icon('shuffle') + '<span>' + T.fcAgain + '</span></button></div></div>';
    box.appendChild(ui);
    var card = ui.querySelector('.lk-fc-card'), front = ui.querySelector('.lk-fc-front'), back = ui.querySelector('.lk-fc-back');
    var bar = ui.querySelector('.lk-bar'), play = ui.querySelector('.lk-fc-play'), doneBox = ui.querySelector('.lk-fc-done');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cards, queue, known, busy = false;
    function reset() {
      cards = all.filter(function (c) { return !c.showIf || passes(c.showIf); });
      queue = shuffle(cards.map(function (c, i) { return i; })); known = []; busy = false;
      play.hidden = false; doneBox.hidden = true; show();
    }
    function counts() {
      ui.querySelector('.lk-n-learn').textContent = queue.length; ui.querySelector('.lk-n-known').textContent = known.length;
      var pct = cards.length ? known.length / cards.length * 100 : 0;
      bar.firstChild.style.width = pct + '%'; bar.setAttribute('aria-valuemax', cards.length); bar.setAttribute('aria-valuenow', known.length);
      ui.querySelector('.lk-fc-ptext').textContent = T.fcProgress(known.length, cards.length);
      bar.setAttribute('aria-label', T.fcProgress(known.length, cards.length));
    }
    function show() {
      counts(); card.style.transition = 'none'; card.classList.remove('is-flipped'); void card.offsetWidth; card.style.transition = '';
      if (!queue.length) { celebrate(); return; }
      var c = cards[queue[0]], pos = cards.length - queue.length + 1;
      front.innerHTML = '<small>' + T.fcOf(Math.min(pos, cards.length), cards.length) + '</small><span class="lk-fc-t">' + c.front + '</span><em>' + T.fcTap + '</em>';
      back.innerHTML = '<small>' + T.fcBack + '</small><span class="lk-fc-t">' + c.back + '</span>';
      card.setAttribute('aria-label', T.fcOf(Math.min(pos, cards.length), cards.length) + '. ' + front.querySelector('.lk-fc-t').textContent + '. ' + T.fcTap);
      back.setAttribute('aria-hidden', 'true'); front.removeAttribute('aria-hidden');
      math(card);
    }
    function flip() {
      var on = card.classList.toggle('is-flipped');
      front.setAttribute('aria-hidden', String(on)); back.setAttribute('aria-hidden', String(!on));
      card.setAttribute('aria-label', (on ? T.fcBack + ': ' + back.querySelector('.lk-fc-t').textContent : front.querySelector('.lk-fc-t').textContent) + '. ' + T.fcTap);
    }
    function move(toKnown) {
      if (busy || !queue.length) return; busy = true;
      var i = queue.shift(); if (toKnown) known.push(i); else queue.push(i);
      if (toKnown) { var p = ui.querySelector('.lk-pile--known'); p.classList.remove('is-bump'); void p.offsetWidth; p.classList.add('is-bump'); }
      /* a copy flies to its pile; the next card is shown at once underneath, so the stage is never empty */
      if (!reduce) {
        var ghost = el('div', 'lk-fc-ghost ' + (toKnown ? 'is-out-known' : 'is-out-learn')), copy = card.cloneNode(true);
        copy.removeAttribute('aria-label'); copy.classList.remove('is-in'); copy.tabIndex = -1; ghost.setAttribute('aria-hidden', 'true'); ghost.appendChild(copy);
        card.parentNode.appendChild(ghost); setTimeout(function () { ghost.remove(); }, 460);
      }
      show(); busy = false;
      if (queue.length && !reduce) { card.classList.remove('is-in'); void card.offsetWidth; card.classList.add('is-in'); }
    }
    function celebrate() {
      play.hidden = true; doneBox.hidden = false; doneBox.querySelector('h4').textContent = T.fcAll(cards.length);
      box.dispatchEvent(new CustomEvent('lk-flashcards-done', { bubbles: true }));
    }
    card.addEventListener('animationend', function () { card.classList.remove('is-in'); });
    card.addEventListener('click', flip);
    ui.querySelector('.lk-fc-flip').addEventListener('click', flip);
    ui.querySelector('.lk-fc-know').addEventListener('click', function () { move(true); });
    ui.querySelector('.lk-fc-learn').addEventListener('click', function () { move(false); });
    ui.querySelector('.lk-fc-again').addEventListener('click', function () { reset(); card.focus(); });
    box.lkReset = reset; reset();
  }

  /* ---------- I can ... self-check (no right or wrong) ---------- */
  function setupICan(box) {
    if (box.lkReady) return; box.lkReady = true;
    var items = $all(':scope > ul > li', box), note = el('p', 'lk-fb is-ok'); note.setAttribute('role', 'status');
    items.forEach(function (li) {
      var text = el('span', 'lk-ican-t'); while (li.firstChild) text.appendChild(li.firstChild); li.appendChild(text);
      var row = el('div', 'lk-btnrow'), yes = el('button', 'lk-btn lk-btn--small lk-yes', icon('check') + '<span>' + T.yes + '</span>'), no = el('button', 'lk-btn lk-btn--small lk-notyet', '<span>' + T.notYet2 + '</span>');
      yes.type = no.type = 'button'; yes.setAttribute('aria-pressed', 'false'); no.setAttribute('aria-pressed', 'false');
      row.appendChild(yes); row.appendChild(no); li.appendChild(row);
      var tip = el('div', 'lk-ican-tip', icon('bookmark') + '<span>' + (li.getAttribute('data-review') || 'Look back at this part of the lesson, then try again.') + '</span>'); tip.hidden = true; li.appendChild(tip);
      function set(v) { yes.setAttribute('aria-pressed', String(v)); no.setAttribute('aria-pressed', String(!v)); li.classList.toggle('is-yes', v); tip.hidden = v; li.lkSet = true; update(); }
      yes.addEventListener('click', function () { set(true); }); no.addEventListener('click', function () { set(false); });
    });
    function update() {
      var vis = items.filter(visible);
      if (vis.length && vis.every(function (li) { return li.lkSet; })) { note.innerHTML = '<b>' + T.icanAll + '</b>'; if (!note.parentNode) box.appendChild(note); }
    }
  }

  /* ---------- standalone hints: add the bulb to the summary row ---------- */
  function setupHints(root) {
    $all('details.lk-hint', root).forEach(function (h) {
      var sm = h.querySelector(':scope > summary'); if (!sm || sm.querySelector('svg')) return;
      if (!sm.textContent.trim()) sm.textContent = T.hint;
      var t = el('span'); while (sm.firstChild) t.appendChild(sm.firstChild);
      sm.innerHTML = icon('bulb'); sm.appendChild(t);
    });
  }

  /* ---------- figures: tap to enlarge ---------- */
  function setupFigures(root) {
    /* pictures and inline SVG drawings both open full size */
    $all('.lk-figure img, .lk-figure > svg', root).forEach(function (pic) {
      if (pic.lkReady || pic.closest('button')) return; pic.lkReady = true;
      var isSvg = pic.tagName.toLowerCase() === 'svg';
      var name = isSvg ? (pic.getAttribute('aria-label') || '') : pic.alt;
      var b = el('button', 'lk-zoom'); b.type = 'button'; b.setAttribute('aria-label', T.enlarge + (name ? ': ' + name : ''));
      pic.parentNode.insertBefore(b, pic); b.appendChild(pic);
      b.addEventListener('click', function () {
        var lb = el('div', 'lk-lightbox'); lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', name || T.enlarge);
        var close = el('button', 'lk-btn', icon('x') + '<span>' + T.close + '</span>'); close.type = 'button';
        var big;
        if (isSvg) { big = pic.cloneNode(true); big.removeAttribute('id'); $all('[id]', big).forEach(function (n) { n.removeAttribute('id'); }); }
        else { big = el('img'); big.src = pic.currentSrc || pic.src; big.alt = pic.alt; }
        lb.appendChild(big); lb.appendChild(close); document.body.appendChild(lb); close.focus();
        function shut() { lb.remove(); document.removeEventListener('keydown', key); b.focus(); }
        function key(e) { if (e.key === 'Escape') shut(); if (e.key === 'Tab') { e.preventDefault(); close.focus(); } }
        close.addEventListener('click', shut); lb.addEventListener('click', function (e) { if (e.target === lb) shut(); });
        document.addEventListener('keydown', key);
      });
    });
  }

  /* ---------- listen (read aloud with the device voice) ---------- */
  function setupListen(root) {
    $all('.lk-listen', root).forEach(function (b) {
      if (b.lkReady) return; b.lkReady = true;
      if (!('speechSynthesis' in window)) { b.hidden = true; return; }
      b.classList.add('lk-btn'); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
      if (!b.textContent.trim()) b.innerHTML = icon('vol') + '<span>' + T.listen + '</span>';
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-pressed') === 'true'; speechSynthesis.cancel();
        $all('.lk-listen[aria-pressed=true]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        if (on) return;
        var sel = b.getAttribute('data-say'), target = sel ? document.querySelector(sel) : b.closest('.lk-box');
        var text = b.getAttribute('data-text') || (target ? target.innerText.replace(/\s+/g, ' ') : '');
        var u = new SpeechSynthesisUtterance(text); u.lang = document.documentElement.lang || 'en';
        u.onend = u.onerror = function () { b.setAttribute('aria-pressed', 'false'); };
        b.setAttribute('aria-pressed', 'true'); speechSynthesis.speak(u);
      });
    });
  }

  /* ---------- simulations get the same config ---------- */
  function forwardToSims() {
    $all('.lk-sim iframe').forEach(function (f) { try { f.contentWindow.postMessage(Object.assign({ type: 'lesson-config', subject: document.body.getAttribute('data-lk-subject') || undefined }, config), '*'); } catch (e) { } });
  }
  function setupSims(root) {
    $all('.lk-sim iframe', root).forEach(function (f) {
      if (f.lkReady) return; f.lkReady = true;
      if (f.getAttribute('data-height')) f.style.setProperty('--lk-sim-h', f.getAttribute('data-height') + 'px');
      f.addEventListener('load', forwardToSims);
      /* The simulation lives in this same file, in <template id="…"> named by data-sim.
         It runs in its own frame (its styles and ids stay apart from the page), from a
         blob URL: no separate file, no srcdoc, nothing external. */
      var tpl = f.getAttribute('data-sim') && document.getElementById(f.getAttribute('data-sim'));
      if (tpl && !f.getAttribute('src')) {
        var doc = '<!DOCTYPE html><html lang="' + (document.documentElement.lang || 'en') + '"><head><meta charset="utf-8">' +
          '<meta name="viewport" content="width=device-width, initial-scale=1"></head><body>' + tpl.innerHTML + '</body></html>';
        f.src = URL.createObjectURL(new Blob([doc], { type: 'text/html' }));
      }
    });
  }

  /* ---------- "Think about it" without a question (lk-wonder): a wondering, a short
     "have a think" line, then a friendly button that opens a warm explanation.
     Nothing to answer, nothing right or wrong, never counted by Mark as done. ---------- */
  var wonderN = 0;
  function setupWonder(root) {
    $all('.lk-wonder', root).forEach(function (w) {
      if (w.lkReady) return; w.lkReady = true;
      var more = w.querySelector(':scope > .lk-wonder-more'); if (!more) return;
      more.id = more.id || 'lk-wonder-' + (++wonderN); more.hidden = true;
      var b = el('button', 'lk-btn lk-btn--small lk-wonder-btn', icon(more.getAttribute('data-icon') || 'eye') + '<span>' + (more.getAttribute('data-button') || T.wonderBtn) + '</span>'); b.type = 'button';
      b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', more.id);
      var row = el('div', 'lk-btnrow'); row.appendChild(b); w.insertBefore(row, more);
      b.addEventListener('click', function () {
        more.hidden = false; row.remove(); more.classList.add('is-new');
        more.setAttribute('tabindex', '-1'); more.focus({ preventScroll: true });
      });
    });
  }

  /* ---------- public: configure (URL, postMessage or direct call) ---------- */
  function refresh() {
    applyPalette(); applyFlags(); refreshSets();
    $all('.lk-flashcards').forEach(function (b) { if (b.lkReset) b.lkReset(); });
    if (document.querySelector('.lk-page')) buildPager();
    forwardToSims();
    document.dispatchEvent(new CustomEvent('lk-config', { detail: Object.assign({}, config) }));
  }
  LK.configure = function (obj) {
    Object.keys(obj || {}).forEach(function (k) {
      if (k === 'type') return;
      var v = obj[k], key = k.toLowerCase();
      if (v == null || v === '') delete config[key]; else config[key] = String(v);
    });
    if ('paged' in (obj || {})) pager.on = /^(1|true|yes)$/i.test(String(obj.paged));
    if (ready) refresh();
  };
  LK.config = function () { return Object.assign({}, config); };
  LK.init = function (root) {
    root = root || document;
    addLabels(root); setupExamples(root); setupNumberLines(root);
    $all('.lk-q', root).forEach(setupQuestion);
    $all('.lk-flashcards', root).forEach(setupFlashcards);
    $all('.lk-ican', root).forEach(setupICan);
    setupHints(root); setupFigures(root); setupListen(root); setupSims(root); setupFinish(root); setupWonder(root);
  };

  /* ---------- the app's LMS bridge: ready, store/restore, go_next, prompt_ai ---------- */
  function lmsStore() { if (ready) post({ type: 'lms:store', state: { v: 1, i: pager.i, seen: Object.keys(pager.seen).map(Number), done: finished } }); }
  function lmsRestore(st) {
    if (!st || st.v !== 1) return;
    (st.seen || []).forEach(function (k) { pager.seen[k] = true; });
    if (st.done) { finished = true; $all('.lk-finish').forEach(function (f) { f.classList.add('is-done'); var b = f.querySelector('.lk-finish-btn'); if (b) { b.disabled = true; b.innerHTML = icon('check') + '<span>' + T.finished + '</span>'; } }); }
    if (pager.on && typeof st.i === 'number' && st.i < pager.parts.length) { pager.i = st.i; renderPager(false); }
  }
  /* "Ask the tutor": LessonKit.askTutor('...') or any [data-ask-ai="prompt"] button */
  LK.askTutor = function (prompt) { if (typeof prompt === 'string' && prompt.trim()) post({ type: 'lms:prompt_ai', prompt: prompt.trim() }); };
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-ask-ai]'); if (b) LK.askTutor(b.getAttribute('data-ask-ai')); });
  window.addEventListener('message', function (e) {
    if (e.source === window.parent && e.data && e.data.type === 'lms:restore') lmsRestore(e.data.state);
  });

  window.addEventListener('message', function (e) {
    var d = e.data; if (!d || typeof d !== 'object' || d.type !== 'lesson-config') return;
    if (e.source && e.source !== window.parent && e.source !== window) return;
    LK.configure(d);
  });

  var ready = false;
  function start() {
    document.body.classList.add('lk');
    var u = new URLSearchParams(location.search), init = {};
    u.forEach(function (v, k) { init[k] = v; });
    if (document.body.hasAttribute('data-lk-paged') && !('paged' in init)) init.paged = '1';
    LK.configure(init);
    setupParts(); LK.init(document); math(document.body);
    ready = true; refresh();
    post({ type: 'lesson-ready', file: fileName() });
    post({ type: 'lms:ready' });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
