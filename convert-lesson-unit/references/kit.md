> In this skill: the kit is in `assets/kit/`, `components.html` is in `assets/`, and the scripts are in `scripts/`. Older paths below such as `_kit/…` or `../components.html` mean those.

# Lesson kit: how to build a lesson page

Lesson pages run inside the student app in an iframe. Each page is one self-contained HTML file. The kit is in this folder:

| File | What it is |
|---|---|
| `lesson-kit.css` | All styles |
| `lesson-kit.js` | All behaviour; `window.LessonKit` |
| `lesson-kit-sim.css` / `lesson-kit-sim.js` | Add-on: simulation steps that tick themselves (see "Simulation steps") |
| `inline_kit.py` | Copies the kit and the add-on into a lesson |
| `sample-sim.html` | The code that goes inside a simulation `<template>` |
| `../components.html` | Every component, live. Read its source for examples. |
| `COMPONENTS.md` | Where each old component went |

## 1. File skeleton

```html
<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="lk-file" content="MA-BI01-NSd-G6-T4_LO1.html">   <!-- name sent to the app -->
<title>LO 1 · Signed numbers show direction</title>
<!-- no font, CDN or file links: the page is one file -->
<style id="lesson-kit"></style>
</head>
<body data-lk-paged>            <!-- data-lk-paged = one part at a time, with "Part 1, Part 2 …" pills like the app reader -->
<main class="lk-page">
  <section class="lk-part" data-title="Signed numbers show direction" data-kicker="LO 1">
    …components…
  </section>
  <section class="lk-part" data-title="Your turn">…</section>   <!-- data-tag="…" sets the pill keyword -->
  <!-- outside paged mode, end the page with <div class="lk-finish"></div> -->
</main>
<script id="lesson-kit"></script>
</body>
</html>
```

Then inline the kit, and run it again whenever the kit changes:

```
python -I scripts/inline_kit.py path/to/lesson.html
```

Rules:

- **One file, nothing external.** No CSS, JS, font, image or page links, local or on the web. The only way out of the page is the LMS bridge (§ "Talking to the app"). `check_v2.py` reports anything else.
- **Fonts:** the kit asks for Inter and falls back to the system font. Don't link Google Fonts, and don't embed fonts as `data:` URIs.
- **Images:**
  - JPEG, PNG, GIF or WebP, embedded as a `data:` URI (`<img src="data:image/jpeg;base64,…" alt="…">`), or inline `<svg>`.
  - No image files next to the page, and no other formats. `embed_assets.py` embeds image files for you.
- **Simulations and games:**
  - The simulation's code sits in the same page, in a `<template id="sim-…">`, and runs in `<iframe data-sim="sim-…">`. The kit loads it from a blob URL, so it keeps its own styles and ids.
  - **Never** use `srcdoc`, and never a separate `_sim.html` in the finished unit. While building, a sim can be its own file; `embed_assets.py` moves it into the page.
  - Copy the pattern in `sample-sim.html`: the sim listens for `lesson-config` (which carries `subject`) and posts `sim-state` / `sim-size`.
- **Math:**
  - Write `\( … \)` inline and `$$ … $$` for display while building. Don't use single `$`, because it clashes with money.
  - In JSON, escape the backslashes: `"\\(-5\\)"`.
  - Don't put `^\circ` after `\,`. Write `−5 °C` as plain text.
  - Before you finish, run `node scripts/tex_to_mathml.js <page>`. It turns the TeX into MathML, which browsers show without KaTeX or any download.
- **Minus sign:** in plain text, use `−` (U+2212).

## 2. Components (one class per block; the kit adds the icon and label)

Every component is a plain app card (white, or a soft tint) with an icon and a label, so a student can tell them apart at a glance. There are no accent strips, dashed outlines, gradient borders or folded corners. To change the label, use `data-label="…"`. To hide it, use `data-label="none"`. To change the icon, use `data-icon="pen"`.

**Looks shared with the app** (see `UNIFY.md`):

- **Icons:** the app's icon set (Lucide, viewBox 24, stroke 2, round caps). `data-icon` takes an app name (`check`, `ccheck`, `x`, `book`, `bulb`, `flag`, `pin`, `target`, `search`, `play`, `mic`, `star`, `lock`, `help`, `clock`, `arrow`, `plus`, `pen`, `spark`, `vol`, `msgs`) or a kit name (`place`, `map`, `sliders`, `eye`, `scale`, `type`, `alert`, `info`, `bookmark`, `key`, `buoy`, `rocket`, `file`, `cloud`, `rules`, `share`, `layers`, `retry`, `shuffle`, `flip`, `link`, `list`, `chat`, `edit`, `arrowL`). Old names still work: `pencil`→`pen`, `arrowR`→`arrow`, `checkc`→`ccheck`, `sound`→`vol`. `pin` is the app's pushpin; use `place` for a map pin. `LessonKit.icon(name)` returns the SVG.
- **Shapes:** cards 20px corners with the app's shadow; inner elements (options, inputs, boxes, buttons) 12px; pills 999px; small badges 8px. Borders are 1px.
- **Type:** Inter. Sizes only 11, 12, 13, 14, 16, 18, 20, 24, 30px. Body 16px, card titles 18px, part titles 24px.
- **Buttons:** primary is the app blue, secondary white with blue text, quiet is text only, "Mark as done" is green. All 44px tall.

| Class | Label | Shape and colour | Markup inside |
|---|---|---|---|
| `lk-scenario` | Scenario | white card, map icon | `p`, `figure.lk-figure`, `button.lk-listen` |
| `lk-wonder` | Think about it | soft accent panel, no question | `p.lk-wonder-q` (the wondering, large), `p` ("Have a think…"), `div.lk-wonder-more` (the reveal; `data-button="…"` names its button, default "See what we’ll find out"). Nothing to answer, never counted by Mark as done. Use it for the warm-up. |
| `lk-opening` | Think about it | soft accent panel | one `div.lk-q`, only when the warm-up really needs a question |
| `lk-connect` | How this fits the lesson | canvas card, link icon | `p`, optional `ol.lk-path > li` (`aria-current="step"` on this LO) |
| `lk-investigate` | Question to investigate | white card, larger text | `p` |
| `lk-sim` | Try the simulation | canvas panel | optional `ul.lk-changes > li`, `iframe data-sim="sim-x" title="…" data-height="560"`, then `template#sim-x` with the sim's styles, markup and script |
| `lk-steps` | What to do | numbered steps on a thin line | `ol > li` |
| `lk-notice` | What to notice | white card, accent dots | `ul > li` |
| `lk-goal` | Your goal | accent tint, target icon | one `p` "I can …" |
| `lk-vocab` | Key words | term tiles | `dl > div > dt + dd` |
| `lk-concept` | Concept | white card, book icon | `h3`, `p`, `p.lk-eg` (example; `data-k="…"` renames it) |
| `lk-rule` | Rule | soft accent panel | first `p` = the rule (large), more `p` = notes |
| `lk-example` | Worked example | canvas panel, numbered steps, "Next step" | `p.lk-ex-task` + `ol.lk-ex-steps > li …` + `li.lk-ex-answer` (add `data-all` on the `ol` to show every step) |
| `lk-practice` | Your turn (shows "N questions") | white card, questions split by hairlines | optional `p`, then `div.lk-q` items. Only the first 2 show; the rest sit behind "Want more practice? N more questions" and are optional (see section 3). `data-show="3"` or `"all"` changes that. |
| `lk-hint` (`<details>`) | Hint | the app's yellow hint panel; the kit adds the bulb | `summary` + `div` (questions use the JSON `hint` field instead) |
| `lk-mistake` | Watch out | rose panel, warning icon | `ul.lk-mis > li > p.lk-wrong(<b>Mistake</b>…) + p.lk-fix(<b>Instead</b>…)` |
| `lk-remember` | Remember | soft info-blue panel | `p` |
| `lk-key` | Key idea | dark panel, white text | `p` |
| `lk-support` | Extra help | canvas card, life-buoy icon | `p` + `div.lk-q` |
| `lk-stretch` | Challenge | white card, rocket icon | `p` + `div.lk-q` |
| `lk-reading` | Read | paper, numbered paragraphs | `h3`, `ol > li` (paragraphs), `mark` for the phrase in focus |
| `lk-split` | — | reading and questions side by side on wide screens | `div.lk-reading` + `div.lk-practice` |
| `lk-table` | — | — | wrapper around a `table`; `td.lk-num` for values |
| `lk-figure` (`<figure>`) | — | canvas | `img` or `svg` (both tap to enlarge), `figcaption`, optional `details` for the long description |
| `lk-numline` | — | number-line diagram | `data-min`, `data-max`, `data-tick`, `data-marks="-4:−4 m,4"`, `aria-label` |
| `lk-context` | Real life | photo on top, map-pin icon | `figure.lk-figure` first, `span.lk-place`, `h3`, `p`, `div.lk-table` |
| `lk-reflect` | Think back | canvas card | one `div.lk-q data-type="reflect"` |
| `lk-reveal` (`<details>`) | — | white card, "Show" / "Hide" pill | `summary` (the question) + `div` (the answer) |
| `lk-keyrules` | Key rules | numbered tiles | `h3` group titles + `div.lk-rules > div.lk-krule > b + p (+ p.lk-eg)` |
| `lk-mindmap` | Mind map | dark root pill, branch tiles, nothing collapsed | `p.lk-mm-root` + `ul > li > b + ul > li` |
| `lk-flashcards` | Flashcards | flip card, piles, progress | JSON (below) |
| `lk-ican` | I can … | rows with "I can do this" / "Not yet" | `ul > li[data-review="Look again at …"]` |
| `lk-finish` | — | scroll mode only: one centred green "Mark as done" button, no card or text (hidden in paged mode, where the footer's "Mark as done" does it) | empty, or a `p` (not shown) |
| `lk-listen` (`<button>`) | Listen | the app's 40px pill with the speaker icon | `data-text="…"` or `data-say="#id"` (reads the device voice) |
| `svg.lk-dirham` | — | dirham sign, scales with text | copy it from `components.html` |

Suggested order:

- **Warm-up file:** scenario → wonder → connect ("Link to the lesson") → investigate → sim → steps → notice → key.
- **LO file:** connect → goal → vocab → concept → figure/numline → rule → example → mistake → remember → practice. Extra-help and challenge questions go at the **end of the practice list** as ordinary questions (a `note` can carry their lead-in line), not in their own block or part: they fall into the optional "more questions".
- **Summary file:** keyrules → mindmap → mistake → practice "Examples to try" → flashcards → reveal → ican → finish.

## Simulation steps

A simulation part uses three blocks: `lk-sim`, `lk-steps` and `lk-notice`. When the steps carry
conditions, the add-on (`lesson-kit-sim.css` / `.js`) makes them one family of white cards.

- Each step ticks itself when the simulation reaches its state.
- Each tick unlocks one idea in "What to notice", which is relabelled "What you found".
- The add-on turns on when a part has a `.lk-sim iframe` and a step with `data-when` or a `.lk-q`.
- Nothing is graded. A step never needs typing.

```html
<div class="lk-sim">
  <ul class="lk-changes" aria-label="What you can change"><li>Account A: −150 to +50</li></ul>
  <iframe data-sim="sim-lo5" title="Simulation: …" data-height="480"></iframe>
  <template id="sim-lo5">
    <style>/* the sim's own styles */</style>
    <div class="wrap">…the sim's markup…</div>
    <script>/* the sim's code: posts sim-state and sim-size to parent */</script>
  </template>
</div>
<div class="lk-steps"><ol>
  <li><div class="lk-q" data-type="mcq"><script type="application/json">
    {"prompt":"A student says B is greater. Is the student right?","options":["Yes","No"],"answer":1,
     "explain":"−75 is farther right than −120.","tryAgain":"Which point is farther right?"}</script></div></li>
  <li data-when="b>a" data-hint="Watch which point is farther right." data-done="So {b} &gt; {a}.">Make <b>B greater than A</b>.</li>
  <li data-when="pos>0; pos<0; pos=0" data-labels="a positive value; a negative value; zero">Try a positive value, a negative value and zero.</li>
</ol></div>
<div class="lk-notice"><ul>
  <li data-after="1">Between two negative balances, the one closer to zero is greater.</li>
  <li data-after="2">The balance farther right is always greater.</li>
</ul></div>
```

**Step attributes** (on each `li`):

| Attribute | Meaning |
|---|---|
| `data-when` | The condition. Clauses split by `;` must each be true at some moment, not all at once. Inside a clause, `\|` means "or" and `&` means "and". A test is `key op value`, with op `< <= > >= = !=`. The value is a number, `true`, `false` or another key, as in `b>a`. `moved(key)` means the key has left its starting value. |
| `data-labels` | One name per clause, for "Still to try: zero." |
| `data-hint` | The grey line under the step until it ticks. |
| `data-done` | Text after "Nice work!" when it ticks. `{key}` shows the value with its sign. |
| a `.lk-q` inside | A quick-tap question, using the normal question markup. The step ticks once the question is tried, and after `data-when` too if the step has one. Two short options (Yes / No) sit side by side. |

- A test only counts on a change by the student to one of the keys it names. So a starting value such as 0 counts only when the student comes back to it.
- **Ideas:** `data-after="N"` on a `lk-notice` item locks it ("Finish step N to see this.") until step N ticks. Items without it show from the start.
- **Several sims in one part:** give the steps `data-sim="iframeId"` and `data-notice="noticeId"`.
- **"Mark as done":** quick-tap questions count like any question. Condition steps don't block it.
- **Events:** each tick fires `lk-sim-step` (`detail: {step, all}`) on the `li`. `LessonKit.initSims(root)` sets up blocks added later. `LessonKit.simSet(iframe, {a: -75})` sends values to a sim.
- **Text:** `LessonKit.simText` holds the add-on's words.

**The sim's side** (the code inside the `<template>`; see `sample-sim.html`):

| Message | Direction | When |
|---|---|---|
| `{type:'sim-state', …values, user}` | sim → lesson | On load (`user:false`) and on every change. Use `user:true` only for the student's own changes. Values are numbers or booleans. Use a counter for a button, e.g. `flips`. |
| `{type:'sim-size', h}` | sim → lesson | When the height of the sim's content changes. The lesson sizes the iframe to fit, so the sim never scrolls. |
| `{type:'sim-hello'}` or `lesson-config` | lesson → sim | The sim answers by posting `sim-state` and `sim-size` again. |
| `{type:'sim-set', …values}` | lesson → sim | Optional. The sim applies the values and posts `sim-state` with `user:false`. |

SVG text in a sim must stay at least 11px on a 375px phone. Either size the viewBox to the real width, as the LO 5 sim does, or keep the scale near 1.

## 3. Questions

Every question is a `div.lk-q` with `data-type` and a JSON child. The kit builds the whole thing. Every type gives instant, friendly feedback and lets the student try again. The words match the app's practice cards: "Nice work!" (green panel, check icon) and "Not quite, try again" (rose panel, retry icon). The `hint` field becomes a quiet "Hint" button (bulb icon) beside Check; tapping it opens the soft yellow hint panel. After two tries the hint opens by itself and "Show me how" appears (for questions without `steps`, it shows the answer). A block with only one question shows no number badge.

**Worked steps ("How to get there").** When a question has `steps`:

- **Wrong answer:** "Not quite, try again", plus a quiet **"Show me how"** button. It opens the steps panel with **Step 1 only**. The options stay answerable, so the student can try again.
- **In the panel:** "Next step" shows the next step. The **Answer** step stays hidden. It appears when the student answers right, or taps **"Show the answer"**. That button shows only once every other step is showing.
- **Two wrong checks:** the hint and the panel open by themselves, with every step except the Answer.
- **Right answer:** "Nice work!" with the `explain` line. If the panel was open, the Answer appears in place. If not, the steps fold into a small **"See how"** toggle, closed by default, which opens all the steps with the Answer.
- **Accessibility:** the steps list is an `aria-live="polite"` region. A step revealed by a tap takes focus. Reduced motion turns off the reveal animation.
- The open steps are not saved between visits.

**There are never free-text boxes.** Common fields:

| Field | Meaning |
|---|---|
| `prompt` | Required. HTML is allowed. |
| `note` | Optional. Small helper line. |
| `hint` | Optional. Hint button. |
| `explain` | Optional. Shown when the answer is right. |
| `steps` | Optional. Array of solution steps; the last one is the answer (set `"lastIsAnswer": false` to change that). Shown one at a time after a wrong answer (see "Worked steps" above). |

```html
<div class="lk-q" data-type="mcq"><script type="application/json">{ … }</script></div>
```

| `data-type` | JSON |
|---|---|
| `mcq` | `"options": ["…","…"], "answer": 1, "feedback": ["why A is off", "", …]` (per option, optional). Add `"columns": true` for short options. |
| `multi` | `"options": […], "answer": [0, 2]` |
| `tf` | `"answer": true, "feedbackWrong": "…"` |
| `order` | `"items": [in the RIGHT order], "from": "Smallest", "to": "Greatest", "separator": "<"`. The kit shuffles them. |
| `match` | `"pairs": [["left","right"], …]`. Right side shuffled. |
| `fill` | `"text": "The {{0}} shows … {{1}} …", "answers": ["sign","number"], "bank": ["sign","number","unit"]`. Optional: `"reuse": true` lets a word be used twice; `"keepOrder": true`. |
| `sort` | `"groups": ["A","B"], "items": [{"text": "…", "group": 0}, …]` |
| `numberline` | `"min": -6, "max": 6, "step": 1, "answer": -3`. Optional: `"tick"`, `"labelEvery"`, `"start"`. Drag or tap; arrow keys. The point waits at `start` (or 0, or the middle). Until the student moves it, the line says how to move it instead of showing an answer, and Check asks for a move first. |
| `reflect` | Like `mcq` without `answer`. Every choice is fine; `feedback[i]` replies. Use it for opinions and reflection. |

Flashcards:

```html
<div class="lk-flashcards"><script type="application/json">{"cards": [
  {"front": "Which is greater, \\(-2\\) or \\(-7\\)?", "back": "\\(-2\\)", "showIf": "curriculum=US"}
]}</script></div>
```

`showIf` is optional and works like `data-show-if`.

In a `lk-practice`, questions are numbered and counted from the ones that are **showing**. Questions hidden by a flag are never counted.

**Two questions first.** A `lk-practice` shows its first 2 questions. Below them a quiet button, "Want more practice? N more questions", reveals the rest; each of those carries a small "Optional" tag. The card's tag and "You finished this set" count only the first 2. Optional questions never count as missing for "Mark as done"; once tried they still count as tried. Set `data-show="3"` (any number) or `data-show="all"` on the block to change it.

## 4. Flags (curriculum and more)

Any element can carry a flag:

```html
<div class="lk-practice" data-show-if="curriculum=UK" data-label="Your turn · 2 extra questions">
  <p>Your curriculum adds <b>2 extra questions</b> here.</p>
  …the 2 questions…
</div>
```

- **Syntax:**
  - `key=value`, or a comma list `curriculum=UK,US`.
  - `key!=value` for "everyone except".
  - `;` joins clauses that must all pass: `curriculum=UK; level=core`.
  - Any key works. Values are not case-sensitive.
- **Values come from:**
  - the URL (`?curriculum=UK`)
  - `postMessage({type:'lesson-config', curriculum:'UK'})` from the parent
  - `LessonKit.configure({curriculum:'UK'})`
- **With no value, only unflagged content shows.**
- **THE RULE:** any text that talks about flagged content belongs **inside** the flagged element. Examples: "2 extra questions", "your textbook calls this…", a count, a link to a UK-only part. Never put "finish the 2 extra questions" in shared text, an intro paragraph, a `data-done` message or a goal. Otherwise a student who can't see them is told to do them.
- **A whole part can be flagged** (`<section class="lk-part" data-show-if=…>`). The parts row skips it.

## 5. Palette (subject colour)

| Way | Example |
|---|---|
| URL: subject | `?subject=math` (or `science`, `english`, `ai`, `arabic`; `sci`, `eng`, `ar` also work) |
| URL: custom accent | `?accent=%23e53935`, any hex; it overrides the subject |
| Parent page | `postMessage({type:'lesson-config', subject:'science', accent:'#e53935', curriculum:'UK'}, '*')` |
| In-page JS | `LessonKit.configure({...})` |

**Tokens.** The tokens below drive every subject-coloured part. From one accent, the JS derives:

- `--lk-accent-soft`, a tint
- `--lk-accent-line`
- `--lk-accent-deep`, darkened until it reaches 4.5:1 on white and on the tint

So any colour stays readable. Rule for authors:

- Text, and fills under white text, use `--lk-accent-deep`.
- `--lk-accent` is for bars, rings and borders only.

**Action buttons** stay the app's blue (`--lk-action`) on every subject, as in the app.

**Other URL parameters:**

- `?paged=1` or `0` overrides `data-lk-paged`.
- `?dir=rtl` for Arabic layouts. The CSS uses logical properties.

## 6. Messages to the app (progress only)

| Message | When |
|---|---|
| `{type:'lesson-ready', file}` | On load. The parent can answer with `lesson-config`. |
| `{type:'lesson-progress', file, part, parts, done:false}` | On each part change, in paged mode. |
| `{type:'lesson-progress', file, done:true}` | When the student presses "Mark as done" (the footer on the last part, or `lk-finish`). |

### The "Mark as done" check

"Mark as done" (the footer on the last part, or the `lk-finish` button) never blocks the student. It only checks gently:

- **Every question tried:** it finishes at once, with no dialog.
- **Otherwise:** a small dialog, "Mark this as done?", lists each part with questions still waiting ("**Part 2** still has 2 questions", or "**Part 3** has not been opened yet"). Each row has "Go to Part N". In scroll mode that scrolls to the first open question. "Go back" closes the dialog; "Mark as done anyway" finishes.
- **Tried** means answered right, or checked wrong twice, or "Show me how" opened, or "Show the answer" tapped. "Try again" never resets the count. A `reflect` question counts once any choice is picked.
- **Never counted:** questions hidden by a flag, the optional questions after the first 2 of a `lk-practice`, and questions inside Extra help (`lk-support`), Challenge (`lk-stretch`) or a closed `<details>`. They are optional.
- **Part keywords:** each pill shows the part number in a small circle and a keyword: "1 Learn", "2 Example", "3 Your turn". The footer says "Part 3 of 3 · Your turn". The keyword comes from `data-tag` on the part (`data-tag="none"` hides it); else from the kicker's word after "·" (Example → Example, Practice → Your turn, Simulation → Try it, Reflection → Think back, Step N stays); else from the part's main block: `lk-sim` Try it, `lk-example` Example, `lk-practice` or several questions Your turn, `lk-flashcards` Flashcards, `lk-ican` Self-check, `lk-keyrules` Key rules, `lk-mindmap` Mind map, concept/rule/vocab/goal Learn, `lk-reflect` Think back, `lk-stretch` Challenge, `lk-support` Extra help, scenario/context/wonder Story. Keep keywords to one or two short words. `LessonKit.partTag(section)` returns it.
- **Part pills:** a part the student has left gets the green check only when nothing in it is left to try (a part with no questions, once seen). Otherwise it gets a small amber dot, and its label adds "2 questions to try".
- `LessonKit.openQuestions()` returns `[{part, title, open, opened}]`, one entry per part, for the app to use. `LessonKit.askFinish()` runs the check; `LessonKit.finish()` still finishes straight away.
- The dialog never shows a score or a count of right answers.

`file` is `<meta name="lk-file">`, or else the file name.

**There is never a score.**

## 7. Writing rules

- **No grading words:** score, marks, points, graded, "not scored", "not marked", "correct answers: 3/5", "exam". The platform helps; it does not grade. ("Reference point" is fine.)
- **No open-ended questions.** Turn "Explain why…" into `mcq` with good distractors, `sort`, `match` or `fill`. Use `reflect` for opinions.
- **Keep questions few:**
  - Warm-up: no opening question. Use `lk-wonder` to make the student curious; the warm-up's one quick check comes after the simulation.
  - Each LO file: about 3–5 guided questions (2 show, the rest are optional), with any extra-help or challenge questions at the end of the list.
- **Use friendly "I can…" LO wording,** taken from the Lesson-Start "Today you will" list.
- **Short sentences.** Students are about 11. Feedback encourages: "Not quite yet. Look again at the sign."
- **Accessibility:**
  - Every `img` needs `alt`; every inline `svg` needs `role="img"` + `aria-label`, or `aria-hidden="true"`.
  - Every iframe needs a `title`.
  - Don't put meaning in colour alone.

## Talking to the app (LMS bridge)
The kit speaks the app's LMS bridge, the same as the original lessons:
- `lms:ready` on load; the app answers `lms:restore` with the saved state (current part, seen parts, finished).
- `lms:store` with that state whenever the part changes or the lesson is finished.
- `lms:go_next` when the student taps "Mark as done" (marks the activity done in the app).
- `lms:prompt_ai`: `LessonKit.askTutor('...')`, or any element with `data-ask-ai="prompt"`, sends a question to the AI tutor.
- Every `.lk-part` also gets `class="part"` and `data-part="pN"`, so the app's Explain / Example / Ask / Save-to-notes toolbar works on selected text.
