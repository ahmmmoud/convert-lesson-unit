---
name: convert-lesson-unit
description: Convert old lesson content into the InstrucTwin "v2" lesson format, built from the shared lesson kit and components.html. Every v2 lesson runs Diagnostic first, then one Warm-up, one explanation page per learning outcome, Practice, Real-life, Summary and Exit ticket. Use whenever someone asks to convert, rebuild, migrate, restyle, modernise or "make a v2 of" a lesson, unit or topic. That includes HTML lesson pages, CSV question banks, metadata sheets, PDFs, slides, Word documents, worksheets and videos. Also use it to check or fix a unit that was already converted.
---

# Convert a lesson unit to v2

This skill turns any old lesson content into a v2 lesson unit for the InstrucTwin student app. A v2 unit is a set of self-contained files that open in the app's lesson panel, which is about 700px wide and sits next to the AI tutor chat. Every unit follows one fixed order, uses one design kit, and keeps all of the original teaching.

The originals are never edited. The output goes into a new folder, `<unit code> (v2)`, next to the source.

## Golden rules

1. **Keep the teaching.** Every fact, example, text and figure in the source is either kept, deliberately moved, or dropped with a written reason. Nothing disappears silently.
2. **Diagnostic comes first.** It is the first activity of every lesson, before the Warm-up. The Lesson Start is the cover page, not an activity.
3. **One order for every unit:** Lesson Start, Diagnostic, Warm-up, one page per learning outcome (LO), Practice, Real-life, Summary, Exit ticket. Leave out only what the source really doesn't have.
4. **Respect the subject.** Build only what the source supports. Never invent filler, a simulation or a real-life page just to match another subject.
5. **LO pages teach; practice lives in the Practice CSV.** An LO page has 3–5 guided questions and **8 at most**, readings included. Independent practice, extra readings, "Be the writer" tasks and transfer checks become Practice CSV rows for that LO.
6. **On the pages, questions are interactive, never open-ended.** Use the kit's types: mcq, multi, tf, order, match, fill with chips, sort, numberline, and reflect for opinions. There are no free-text boxes. The CSVs follow the app's import format, which does allow `Open Ended Question` rows (see `references/csv.md`).
7. **No grading words.** Never write score, points, marks, graded, "not scored", "not marked" or exam. The platform helps; it doesn't grade.
8. **Everything comes from the kit.** Every block uses its kit class (`lk-*`), copied from `assets/components.html`. Never hand-write CSS or JavaScript for something the kit already has.
9. **One file per page, nothing external.** Each HTML page is complete on its own. The only way out of a page is the app's LMS bridge (`lms:*` messages).
   - The kit is inlined (`scripts/inline_kit.py`).
   - Images are embedded as `data:` URIs (JPEG, PNG, GIF, WebP) or inline SVG. No image files.
   - A simulation or game is a `<template>` in its page, run by `<iframe data-sim>`. No `_sim.html` files and no `srcdoc`.
   - No Google Fonts, no CDN, no links to other files. Inter is used if the device has it, else the system font. No `data:` fonts.
   - Maths is MathML, made from TeX by `scripts/tex_to_mathml.js`. No KaTeX CDN.
   - `scripts/embed_assets.py` does the images and simulations for you.
13. **CSVs follow the import format.** Types, options, answers, explanations and the collapsible text pattern are in `references/csv.md`. `image_path` stays empty.
10. **Short, simple sentences.** Write for the grade. Rewrite for clarity, never change the meaning. Reading texts stay word for word.
11. **One brief is the contract.** Write `_BRIEF.md` before building. Every file, LO name and decision lives there, and every builder follows it.
12. **Check before you report.** Run `scripts/check_v2.py` and open every page at 760px and 375px.

## What's in this skill

| Path | Use it for |
|---|---|
| `references/structure.md` | The v2 file set: names, numbering, what each file contains, which components it uses |
| `references/mapping.md` | Where each part of an old unit goes. Also covers sources in other formats (PDF, slides, Word, video, games, question banks) |
| `references/writing-and-questions.md` | Writing rules, LO names, turning open questions into interactive ones, banned words, feedback wording |
| `references/kit.md` | How to build a page with the kit: skeleton, every component, every question type, flags, palette, app messages |
| `references/components-inventory.md` | The component-by-component mapping worked out on the first three units |
| `references/design.md` | The shared visual rules (icons, radii, type, buttons, options, feedback) |
| `references/source-tags.md` | Optional review tags that show where every block came from (Kept / Edited / New and Moved / Edited / Removed) |
| `references/csv.md` | The CSV import format: columns, each question type, marking schemes, texts with the collapsible block, moving questions into Practice |
| `references/qa.md` | The checklist and the "done when" list |
| `references/examples.md` | Decisions made on real units (Maths, Science, two English units): copy these patterns |
| `references/brief-template.md` | The `_BRIEF.md` template |
| `assets/components.html` | Every component, live. Open it in a browser, and copy markup from its source |
| `assets/kit/` | `lesson-kit.css/.js`, the simulation add-on, and `sample-sim.html` (the code that goes inside a simulation `<template>`) |
| `assets/tags/` | The source-tag style and script |
| `scripts/inline_kit.py` | Inlines the kit into a page. Run it last, and again after any kit change |
| `scripts/inject_tags.py` | Adds the source-tag style and script to a page |
| `scripts/embed_assets.py` | Embeds images and simulation files into their pages, and removes font and CDN links |
| `scripts/tex_to_mathml.js` | Turns TeX maths into MathML (Node; `npm install katex@0.16` once in `scripts/`) |
| `scripts/check_v2.py` | Static checks for a v2 folder: naming, order, Diagnostic first, question counts, banned words, anything external or left as a separate file, TeX left over, kit blocks, path chips, and every CSV rule |

## Workflow

### 1. Set up
Collect these first. Ask the user for anything you can't find in the source:
- the source folder, and the output folder (default `<source parent>/<unit code> (v2)`)
- the subject, grade and age of the students, and the language and direction (`lang`, `dir`)
- curriculum variants, if any (for example UK and US)
- whether the user wants review tags (useful when someone will compare the result with the original)

### 2. Take an inventory of the source
List every file, then every item in it: each section, card, text, figure, example, question set, game, simulation and self-check. Note which LO each item teaches. This list becomes the "Source inventory" section of the brief. It is how you prove nothing was lost.

Read `references/mapping.md` now. If the source isn't the usual HTML-and-CSV digital unit, use its "Other source formats" section.

### 3. Decide the structure
Use `references/structure.md` to pick the v2 file list:
- **How many LO pages.** Normally one per LO. If the source says several outcomes are taught as one routine, make one page per routine, as the RI-G7-T2 English unit does in `references/examples.md`.
- **Which optional files exist.** Lesson Start, Metadata, simulations, a Warm-up game, Real-life.
- **What the subject doesn't have.** Write it down so nobody invents it.

### 4. Name the LOs
Give each LO three names: a friendly title, a short chip label of one to three words, and the original wording. The rules are in `references/writing-and-questions.md`. Use these names everywhere: titles, path chips, the Lesson Start and the metadata.

### 5. Write the brief
Copy `references/brief-template.md` to `<output>/_BRIEF.md` and fill it in: files, LO names, the source inventory with where each item goes, what is dropped and why, and the open questions.

**Stop and show the user the brief** when there are real choices to make, for example an LO grouping, dropping a game or merging files. Otherwise go ahead.

### 6. Build the files
Build them in order: Lesson Start, Diagnostic, Warm-up, LO pages, Practice, Real-life, Summary, Exit ticket.
- Start each HTML page from the skeleton in `references/kit.md` §1.
- Take each block's markup from `assets/components.html`.
- Fill each page with content from the source, following the brief's mapping.
- Put 2 to 5 `lk-part` sections in each page, and set `data-lk-paged` on `<body>`.
- Each LO page opens with `lk-connect`: one or two sentences on how it links to the previous step, then the path chips. The chips start with **Diagnostic**, then **Warm-up**, then each LO's chip label, then **Practice**. Mark the current one with `aria-current="step"`.
- Copy the CSVs (Diagnostic, Practice, Exit ticket), then make them follow `references/csv.md`. List every change in the brief.
- While building, an image or simulation can be its own file. Step 7 embeds it.
- If several builders or agents work in parallel, give each its own files and the same brief. Nobody edits another builder's files, the kit or the originals.

### 7. Make every page one file
```
python -I scripts/embed_assets.py "<output>/<file>.html" ...    # images and simulations into the page, font/CDN links out
node scripts/tex_to_mathml.js "<output>/<file>.html" ...        # maths pages only
python -I scripts/inline_kit.py "<output>/<file>.html" ...
python -I scripts/inject_tags.py "<output>/<file>.html" ...    # only if review tags are wanted
```
Then delete the image and `_sim.html` files that were embedded. Re-run `inline_kit.py` after any kit change.

### 8. Check
```
python -I scripts/check_v2.py "<output folder>"
```
Fix every error. Then go through `references/qa.md`:
- Open every page in a browser at 760px and 375px.
- Answer every question right once and wrong once.
- Check there's no sideways scroll, no console errors, that maths renders and the simulations run, and that the page loads nothing from outside (DevTools › Network shows only the page).

### 9. Report
Give a short report: the files made, what was merged or dropped and why, and anything you were unsure about. Point to `_BRIEF.md` for the details.

## Quick decisions

| Situation | Do this |
|---|---|
| An LO's source has lots of practice (several readings, a writing task, a transfer check) | Keep 3–5 guided questions and, for English, one reading with 3–4 questions. Move the rest into the Practice CSV as rows for that LO |
| Source has two practice sets | Keep the CSV that covers all LOs as "Practice" and drop the other set. Say which one in the brief |
| Heavy question sets in the Inquiry or Warm-up | Turn the opening question into an `lk-wonder` prompt. Keep one quick tap check after the simulation (two at most). Move the rest to Practice or drop them |
| Open-ended "Explain…" or "Write…" prompt | Turn it into mcq, order, sort, fill-with-chips or reflect (see `writing-and-questions.md`) |
| A simulation covers several LOs | Keep it in the Warm-up, and let each LO page point back to it |
| A simulation belongs to one LO | Put it in that LO page as `lk-sim`, with the simulation in a `<template>` in the same page |
| Curriculum-only content (UK or US) | Wrap it, and any text about it, in `data-show-if="curriculum=UK"` |
| Source images (files or base64) | Embed them in the page as `data:` URIs. Never leave an image file next to the page |
| The source links to a website or a file | Copy what the student needs into the page. If it can't be copied, drop the link and say so in the brief |
| Something fits nowhere | Choose the closest component, and list it under "Open questions" in the brief |

## Updating this skill
The skill is a folder. Edit any file in it and the next conversion uses the change.
- When the kit changes, replace `assets/kit/` and `assets/components.html`, then re-run `inline_kit.py` on any unit that should pick up the change.
- When a new unit teaches you a new pattern, add it to `references/examples.md` and, if it's a rule, to `references/mapping.md`.
