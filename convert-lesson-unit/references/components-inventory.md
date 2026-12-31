> In this skill: the kit is in `assets/kit/`, `components.html` is in `assets/`, and the scripts are in `scripts/`. Older paths below such as `_kit/…` or `../components.html` mean those.

# Component inventory

This inventory covers the three source units:

- **MA** = `MA-BI01-NSd-G6-T4` (Maths)
- **SC** = `SC-BI05-ESSa-G6_8-T1` (Science)
- **EN** = `L-G6-T6-Digital` (Language)

File short names: **Inq** = Inquiry, **CU** = Conceptual Understanding, **RL** = Authentic Real-Life Contexts, **Sum** = Summary, **P1/P2** = Practice-1/2 html.

The kit names are the classes in `lesson-kit.css` and `lesson-kit.js`. `components.html` shows every one of them.

## New file structure (what each kit component belongs to)

| New file | Components |
|---|---|
| 1. Warm-up and simulation | `lk-scenario`, `lk-figure`, `lk-opening` (one question), `lk-connect` ("Link to the lesson"), `lk-investigate`, `lk-sim`, `lk-steps`, `lk-notice`, `lk-key` |
| 2. Explanation, one file per LO | `lk-connect` (first), `lk-goal`, `lk-vocab`, `lk-concept`, `lk-figure` / `lk-numline`, `lk-rule`, `lk-example`, `lk-mistake`, `lk-remember`, `lk-key`, `lk-practice` (guided), `lk-support`, `lk-stretch`, `lk-reading` + `lk-split` (EN) |
| 3. Practice CSV | (not HTML; unchanged) |
| 4. Real life | `lk-context`, `lk-table`, `lk-practice` ("The task"), `lk-reflect` |
| 5. Summary | `lk-keyrules`, `lk-mindmap`, `lk-mistake` (list), `lk-practice` ("Examples to try"), `lk-flashcards`, `lk-reveal`, `lk-ican`, `lk-finish` |

## Inventory

| # | Source component (class) | Where | Purpose | Kit component | Notes |
|---|---|---|---|---|---|
| 1 | Hero + sticky parts strip (`.hero`, `.sticky`, `.steps`, `.pbar`) | all MA/SC html; EN `header`+`nav` | Title, part buttons, progress bar | `lk-part` + paged mode (`lk-partsbar`, `lk-foot`, built by JS) | The app shows the title, so the kit has no hero. The progress bar is dropped; the parts row shows the student's place. |
| 2 | Part head (`.part-head .pn h2`) / EN `.heading h2` "Activity n of N — …" | all | Part number and title | `lk-part` with `data-title`, `data-kicker` | "Activity n of N" text dropped (the parts row does it). |
| 3 | Next/previous peek cards (`.peek.next/.prev`) / EN `.paging` | all | Move between parts | Footer Back / Next part / Finish (paged mode) | |
| 4 | Scenario card (`.card` kicker "Scenario") + Listen button | MA/SC Inq part 1 | Story hook | `lk-scenario` + `lk-listen` | |
| 5 | Figure (`.figure .fimg`, "Tap to enlarge", `.fcap`, `details.altlong` image description, "Listen to description") | MA/SC Inq, Sum | Picture with caption and alt text | `lk-figure` (img zooms; `details` for the long description) | Images must be JPEG/PNG/GIF/WebP or inline SVG. |
| 6 | Lightbox (`.lightbox`) | all MA/SC | Enlarged picture | built by `lk-figure` JS | |
| 7 | Goal card (`.card.goalcard`, kicker "Goal", "I can …") | MA/SC Inq, CU, P1, P2 (every LO part) | States the LO as "I can…" | `lk-goal` | Use the friendlier LO wording. |
| 8 | Opening question (`.act` "Opening question" with one `.ex` pick) | MA/SC Inq part 2 | Activate prior knowledge | `lk-opening` holding one `lk-q` (`mcq`, or `reflect` when any answer is fine, like SC `data-any`) | |
| 9 | "Link to the lesson" card | MA/SC Inq part 2 | Bridge from warm-up to LOs | `lk-connect` with `data-label="Link to the lesson"` | |
| 10 | "Question to investigate" card | MA/SC Inq | The inquiry question | `lk-investigate` | |
| 11 | "What you can change" card | MA Inq | Simulation controls | `ul.lk-changes` inside `lk-sim` | |
| 12 | Simulation (`.card.simcard iframe.simframe`, srcdoc) + description | MA/SC Inq; MA CU ("Interactive") | Explore | `lk-sim` with `<iframe data-sim>` + `<template>` in the same page | No srcdoc and no separate sim file. |
| 13 | "What to do" / SC "Steps" list | MA/SC Inq | Instructions | `lk-steps` | SC's six-step outline mapped to LOs fits here. |
| 14 | "What you should notice" (`.wxcard`) + `.rule` "Rule:" | MA Inq | Observations, then the rule | `lk-notice` + `lk-rule` | |
| 15 | Per-LO "Explanation" (`.wxcard .wx` = `.wq` title, `.ww` text, `.wa` "Example") | MA/SC Inq parts 4+ | Mini explanations with an example | `lk-concept` (h3 + p + `p.lk-eg`) | Moves into the LO explanation file. |
| 16 | "Takeaway" card / SC `.keyidea` "★ Takeaway" / EN "Key idea" | MA/SC/EN Inq | One-line summary | `lk-key` | |
| 17 | EN explore activity (`section.explore`: question, "Text" A/B, Explanation, Example, Key idea) | EN Inq activities 6–10 | Compare two sentences | `lk-reading` (the two texts) + `lk-concept` + `lk-key` | |
| 18 | Concept and rule card (`.card.rulecard`, text + `.rule`) | MA/SC CU | Explain the concept, state the rule | `lk-concept` + `lk-rule` (split into two components) | Today these look the same. Now the concept has a side bar and the rule has a frame and tab. |
| 19 | EN rule card (`.card.rule-design` with `.doc-table` Figure / What it does / Example) | EN CU each activity | Rule plus reference table | `lk-rule` + `lk-table` (or `lk-vocab` when it defines terms) | |
| 20 | Worked example (`.card.wcard .wtitle` + `.mcar` step carousel, Back/Next, `.step-answer`) | MA/SC CU; MA/SC Sum exam examples | Step-by-step solution | `lk-example` (`p.lk-ex-task` + `ol.lk-ex-steps`, last `li.lk-ex-answer`) | Step timeline with "Next step" / "Show all steps" instead of a carousel. |
| 21 | Common mistake (`.mistake`, kicker "Common mistake") | MA/SC CU (per LO) | Warn about a misconception | `lk-mistake` with `ul.lk-mis > li > p.lk-wrong + p.lk-fix` | |
| 22 | Guided exercises (`.act` "Guided exercises", "Do 4", `.ex` items) | MA/SC CU per LO | Practise with help | `lk-practice` containing `lk-q`s | "Do 4" becomes "4 questions", counted from the questions that are showing. |
| 23 | MCQ (`.ex[data-kind=pick] .opts .opt`, A–D) / EN `form fieldset label.option input[radio]` "Check my answer" | everywhere | Choose one | `lk-q` `data-type="mcq"` | Instant feedback on tap. |
| 24 | Hint (`.xhint` via "Hint" button) / EN `details.hint-toggle` "💡 Stuck?" | MA/SC CU, P1/P2; EN CU | Nudge | `hint` field in the question JSON; standalone `details.lk-hint` | |
| 25 | Feedback (`.fb`, `.why` "If you wrote …") | everywhere | Explain the choice | per-option `feedback[]` + `explain` in the question JSON | Wrong options are greyed out, and the student tries again. After two tries the hint opens and "Show me how" appears. |
| 26 | Model answer (`.model` with `.mcar` steps) | MA/SC CU, RL, Sum | Full solution | `steps[]` in the question JSON (shown after a right answer or "Show me how") | |
| 27 | "Well done! You have finished…" (`.done-msg`) | all | Set completion | built by `lk-practice` (`data-done` to change the text) | |
| 28 | Match (`data-kind=match`) | MA P1/P2, SC P1 | Pair items | `lk-q` `data-type="match"` | |
| 29 | Order (`data-kind=order`) | MA P2 | Order numbers | `lk-q` `data-type="order"` | |
| 30 | Fill (`data-kind=fill`) / EN `.dnd-exercise` "Drop word here" + `.dnd-chip` bank | SC P1/P2; EN CU | Fill a gap from a word bank | `lk-q` `data-type="fill"` | |
| 31 | EN `select` inside a sentence (`.q-inline select`, "Choose a word", "Save choice") | EN Inq act. 3, EN CU | Choose a word in context | `lk-q` `data-type="fill"` (chips instead of a dropdown) | |
| 32 | EN sort board (`.card.sort-board`, `.sort-pair`, `.sort-zone`, "Drag each pair to a category, or select the pair and then the category") | EN Inq act. 2 | Sort into groups | `lk-q` `data-type="sort"` | |
| 33 | EN "Name the figure. Tick one box for each phrase." (`.match-stem` + several one-line radio forms) | EN CU | Classify several items | `lk-q` `data-type="sort"` (groups = figures) or several `mcq` | |
| 34 | EN reading text + questions side by side (`.split.reading-pair`, `.reading-text` with numbered paragraphs) | EN CU each activity | Read, then answer | `lk-split` > `lk-reading` + `lk-practice` | |
| 35 | EN "Fun task: Be the writer" (`h3.part-title-std`) | EN CU | Apply in a creative frame | `lk-practice data-label="Be the writer"` with `mcq`s | |
| 36 | EN "Independent transfer" / "Exit Check" (`article[data-independent]`) | EN CU | New text, no hints | `lk-practice` + `lk-reading`, with no `hint` in the JSON | Not an exit ticket; the exit ticket stays in its CSV. |
| 37 | Support and stretch part ("Extra practice", "Support 1 · LO4 · Support 2 · LO2 · Stretch · LO5") | MA/SC CU last part | Extra help or challenge | `lk-support` (each in the LO file it supports), `lk-stretch` | Split per LO. Flag them if they belong to one curriculum. |
| 38 | Restart buttons (`.restart-exercise`, `.restart-activity` "↻") / footer "Start over" | EN all; proto | Reset | dropped | "Try again" sits on each question. |
| 39 | Real-life context card (kicker "Context", title, text, `.ptable`) | MA/SC RL part 1 | Real situation with data | `lk-context` (+ `lk-figure`, `.lk-place`, `lk-table`) | |
| 40 | "The task" (`.act` with picks and model answers) | MA/SC RL part 2 | Apply to the context | `lk-practice data-label="The task"` | |
| 41 | "Reflection after the task" (one pick) | MA RL part 3 | Reflect | `lk-reflect` with `data-type="reflect"` (any answer is fine) | MA's UAE-emirates quiz is off-topic; rewrite it or drop it. |
| 42 | Key rules (`.rgrp` groups of `.rcard` "Term: meaning") + "Remember the Number Line" card | MA/SC Sum part 1 | Revise rules | `lk-keyrules` (`h3` groups + `.lk-rules > .lk-krule > b + p (+ p.lk-eg)`) + `lk-remember` | Numbered cards with the term on top; easier to scan. |
| 43 | EN summary: big idea sentence with tap-to-open highlights (`.ix-hint`, `.ix-key`), "Answer to the inquiry question" | EN Sum act. 1 | Big idea | `lk-key` + `lk-reveal` | |
| 44 | EN skills table (`.doc-table .ix-row .ix-skill` "tap a skill to see its example", "Show all examples") | EN Sum act. 2 | Strategies | `lk-keyrules` (strategy = term, example in `.lk-eg`) | Examples are visible straight away, with no tapping. |
| 45 | EN "Reminder" recall list (`.ix-recall .ix-key` "Say what each one means, then tap to check") | EN Sum act. 2 | Self-recall | `lk-flashcards` | |
| 46 | Exam examples (`.act` "Exam examples", "Work first, then show the model answer") | MA/SC Sum part 2 | Try a full example | `lk-practice data-label="Examples to try"` with `mcq` + `steps` | The word "exam" is avoided. |
| 47 | Worked example recap (EN "Worked example recap") | EN Sum act. 3 | Recap | `lk-example` (with `data-all`) or `lk-concept` | |
| 48 | Mind map (`.mmwrap .mm2 .nd .lab .leaf`, tap branch to open, "Swipe sideways") | MA/SC Sum part 3 | Big picture | `lk-mindmap` (root + branch cards, all open, wraps on phones) | Fixes "the drawing is hard to see": nothing is collapsed and there is no sideways scrolling. |
| 49 | Common exam mistakes list (`aside.mist`) / EN "Remember to avoid" (`.ix-mistake` "Instead: …") | MA/SC Sum part 3; EN Sum act. 3 | Misconceptions | `lk-mistake` (several `li`, each wrong → fix) | |
| 50 | Flashcards (`.fcstage .fc .face.front/.back`, Flip, Prev/Next, "↻ Review again", "✓ I know it", Shuffle, `#fstat`) | MA/SC Sum part 4 | Recall | `lk-flashcards` (JSON) | "I know it" now moves the card to a Known pile. A progress bar and a celebration show when every card is known. |
| 51 | I can self-check (`data-kind=self`, "I can do this" / "I need to review", "Be honest: this is only for you and it is not marked") / EN `.summary-check` checkboxes | MA/SC Sum part 5; EN Sum act. 4 | Self-assessment | `lk-ican` ("I can do this" / "Not yet" + where to look again) | "Not marked" wording dropped. |
| 52 | "When to use this again", "Review and practice → see Prac" | EN Sum act. 4 | Transfer | `lk-remember` | |
| 53 | "Link back to the essential question" (`.ix-reveal` "Think first, then reveal the answer") | EN Sum act. 4 | Retrieval | `lk-reveal` | |
| 54 | "Task complete!" banner (`.complete`) | all | End | `lk-finish` (posts `lesson-progress`, done) | |
| 55 | Dirham symbol (`svg.dhs`) | MA CU, RL | Currency | `svg.lk-dirham` (inline path; see components.html) | |
| 56 | Math (KaTeX with embedded fonts, MathML) | MA all | Formulas | `\( … \)` / `$$ … $$` while building, then MathML (`tex_to_mathml.js`) | No CDN, no data-URI fonts. |
| 57 | Lesson-Start page ("Today you will", "Activities in this lesson") | all units | Lesson overview | not in the kit (the app shows it); its "Today you will" lines are the friendly LO names | Use them for `lk-goal` and the metadata. |
| 58 | Practice-1 html | MA/SC P1 | Practice | **dropped** (per the user) | |
| 59 | Practice-2 html | MA/SC P2 | Practice | Becomes the practice CSV (not HTML) | |
| 60 | AI-tutor shell styles/scripts (`#ai-tutor-shell`, `#embedded-flag`, `#design-palette`, `#qa-a11y-fixes`) | EN, MA | Old embedding layers | dropped | The kit replaces them. |

## Dropped or changed on purpose

- **Grading language:**
  - "not marked", "Do N", "0 of 8 done" progress bars, "Correct"-style scores and points.
  - Feedback is now encouraging: "Nice work!", "Not quite yet."
- **Open-ended items:** EN Inq act. 3 "Explain…" and any free-text prompts become choices, chips or sorting.
- **Overwhelming question counts:** the warm-up keeps one opening question; inquiry per-LO explanations move to the LO files.
- **Duplicate controls:** restart buttons, the "Listen to description" on every figure (keep one Listen per scenario), the "Tap image to zoom" hint text.

## Unsure how to map (decide per lesson)

- **The Inquiry per-LO parts (Goal + Explanation + Takeaway):**
  - I placed them at the top of each LO explanation file (`lk-concept` + `lk-key`). They could also stay in file 1 as a short "preview".
- **MA CU "Interactive" simulation (`sim-conceptual`):**
  - It belongs to one LO (ordering/comparing), so it goes into that LO file as an `lk-sim`, not into file 1.
- **SC Inquiry simulation:** its six steps cover LO1–LO4 at once. Kept in file 1. Each LO file can point back to it in `lk-connect`.
- **EN units have no simulation, scenario image or worked-example stepper:**
  - EN warm-up = `lk-opening` and its reading pairs.
  - EN "worked example recap" = `lk-example` with `data-all`.
- **EN Practice:** there is no Practice-1/2 HTML (only `L-G6-T6-Prac.csv`), so nothing to drop.
- **"Exit Check / Independent transfer" inside EN CU:**
  - Kept as a final `lk-practice` without hints in the LO file.
  - It could also be dropped, since there is an Exit-ticket CSV.
- **The MA real-life "Reflection" about the UAE emirates** is unrelated to the LO. I suggest replacing it with a `reflect` question about the maths.
