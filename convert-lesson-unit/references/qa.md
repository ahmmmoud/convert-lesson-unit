# QA checklist

## Automatic
```
python -I scripts/check_v2.py "<output folder>"
```
It checks:
- file names and the 00–03 numbering
- that a Diagnostic exists and is the first activity
- that every HTML page has the kit blocks filled, `lk-file` meta and a subject
- nothing external and no separate files: no links to fonts, CDNs, websites or other files, no image or `_sim.html` files, no `srcdoc`, no `data:` fonts, no TeX left (it must be MathML)
- every CSV row follows `csv.md`: type, options, answer, explanation, difficulty, points, marking scheme, LO ids, empty `image_path`
- no banned words in the HTML
- path chips that start with Diagnostic and have exactly one current step
- question counts: LO pages above 8 questions get a warning, above 12 an error; a Warm-up above 3 gets a warning
- iframes with a `title`, and images with `alt`

Fix every **ERROR**. Read every **WARN**, and either fix it or explain it in the brief.

## In a browser
Open each page at **760px** and **375px** wide (Chrome or any modern browser; headless is fine):
- [ ] No console errors.
- [ ] No sideways scroll, apart from wide tables inside their own scroll box.
- [ ] Maths shows as MathML (no raw `\(` left), and nothing loads from outside: DevTools › Network lists only the page (and `blob:` for simulations).
- [ ] Every simulation runs inside its page, and its steps tick.
- [ ] Every question can be answered right and wrong. Hints open, and "Show me how" works where there are steps.
- [ ] Part pills page through. The last part shows "Mark as done".
- [ ] Simulations and games load in their iframe, post their state, and the steps tick.
- [ ] Flashcards flip, "I know it" works, and the all-known state shows.
- [ ] With `?curriculum=UK` (or each variant), the flagged blocks appear. Without it, nothing mentions them.
- [ ] With review tags on: the tags show, the Edited tooltips open, and `?sources=off` hides them all.

## Content
- [ ] Every row of the source inventory in the brief has a destination or a drop reason.
- [ ] The LO names match the brief everywhere: titles, chips, Lesson Start, metadata.
- [ ] The Lesson Start path lists Diagnostic first and matches the real files.
- [ ] Reading texts and data are unchanged. The maths and science are accurate.
- [ ] Every LO page has 8 questions or fewer. Extra practice was moved to the Practice CSV and listed in the brief.
- [ ] No open-ended questions, and no banned words.
- [ ] The CSVs are unchanged, or every change is listed in the brief.
- [ ] Questions about a text: the first one shows the full text then `---`, and the later ones wrap it in a ```` ```collapsible ```` block.

## Done when
All checks pass, the brief is complete, and the report lists the files, the merges and drops (with reasons) and any open questions.
