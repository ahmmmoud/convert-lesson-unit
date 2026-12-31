# The v2 file set

Every v2 unit lives in its own folder, `<unit code> (v2)`, and its files are named `<unit code>_<NN>_<Name>.<ext>`.

## Order and numbering

The numbers 00–03 are fixed, even when a file doesn't exist; for example, a unit without a Lesson Start still starts at 02. After 03 the numbers run on without gaps.

| # | File | Required | What it is |
|---|---|---|---|
| 00 | `_00_Lesson-Start.html` | Only if the source has one | The cover: a short intro, **Today you will** (one goal per LO, each starting with its friendly name in bold), and **Activities in this lesson** (the path, in order, starting with Diagnostic) |
| 01 | `_01_Metadata.xlsx` | Only if the source has one | A copy of the original, plus a column with the friendly LO names and a "Files" sheet listing the v2 files |
| 02 | `_02_Diagnostic.csv` | **Yes: the first activity** | "What do you already know?" Normally an unchanged copy of the source diagnostic |
| 03 | `_03_Warm-up.html` (a simulation or game sits inside it) | Yes | Scenario or hook, a "wonder" prompt, the simulation or game if the source has one, "what you'll notice", the key idea |
| 04… | `_04_LO1.html`, `_05_LO2.html`, … | Yes, one per LO or per routine | The explanation and guided practice for that outcome |
| next | `_NN_Practice.csv` | Yes | Independent practice across all LOs |
| next | `_NN_Real-Life.html` | Only if the source has real-life content | Applying the lesson in an authentic context |
| next | `_NN_Summary.html` | Yes | Key rules, mind map, common mistakes, examples to try, flashcards, the "I can" check |
| last | `_NN_Exit-Ticket.csv` | Yes, if the source has one | A short closing check. Normally an unchanged copy |

Examples: the Maths unit runs 00–12 with 5 LOs and a Real-life page. The RI-G7-T2 English unit is 02–08, with 2 LO pages and no Lesson Start, Metadata or Real-life.

## What each HTML file contains

Use the kit classes. `assets/components.html` shows each one live, and `kit.md` §2 explains it.

### 00 Lesson Start
- Intro paragraph, which says what the lesson is about in one or two sentences.
- `lk-notice` "Today you will": one `<li>` per LO, with the friendly name in bold, then one plain sentence.
- `lk-steps` "Your path" in an "Activities in this lesson" part: **Diagnostic**, Warm-up, every LO by friendly name, Practice, Real life (if any), Summary, Exit ticket. Add a short "what it is" after each, with question counts where they help ("6 questions").

### 03 Warm-up
- `lk-scenario` and `lk-figure`: the hook from the source.
- `lk-wonder`: makes the student curious. There's nothing to answer yet; the source's opening question becomes the wonder prompt.
- `lk-connect`: the path chips with "Warm-up" marked current.
- `lk-investigate` + `lk-sim` + `lk-steps` (simulation steps tick themselves), if there's a simulation.
- `lk-notice` (what to notice) and `lk-key` (the big idea).
- One quick tap check after the simulation (at most two), as `lk-practice`.

### LO pages
Use this order, leaving out what the source doesn't support:
1. `lk-connect`: how this LO links to the previous step, and the path chips.
2. `lk-goal`: "I can …".
3. `lk-vocab`: the key words.
4. `lk-concept`, with `lk-figure` / `lk-numline` where useful.
5. `lk-rule` (with `lk-table` when there is one).
6. `lk-example`: worked examples (steps, or `data-all` for a recap).
7. `lk-practice`: guided exercises, 3–5 questions, each with a hint and a friendly explanation. **The whole LO page has 8 questions at most**, counting every `lk-practice`, reading and check on it.
8. `lk-mistake`: the common mistake.
9. `lk-remember` / `lk-key`.
10. Optional: `lk-support` (Extra help) and `lk-stretch` (Challenge). For English, `lk-reading` and `lk-split` (the reading beside the questions).

**LO pages teach; practice lives in the Practice CSV.** The source's independent practice, extra readings, "Be the writer" tasks, transfer checks and second or third practice sets **don't** go in the LO page. They go to the Practice CSV (see `csv.md`). For English, keep **one** short reading (`lk-split`) with 3–4 questions as the page's guided practice, and send the other readings to the Practice CSV. A self-assessment ("Not yet / Almost / Yes") becomes `lk-ican`.

### Real-life
`lk-context` (the situation), `lk-table` (the data), `lk-practice` ("The task"), `lk-reflect`. Keep the source's context, and say when the page is optional.

### Summary
`lk-keyrules` (with examples visible), `lk-mindmap` (inline SVG, or `lk-reveal` as a list), `lk-mistake` (list), `lk-practice` ("Examples to try"), `lk-flashcards` ("I know it" buttons and an all-known state), `lk-reveal`, `lk-ican`, `lk-finish`.

### Simulations and games
They live inside their page, in a `<template>` run by `<iframe data-sim>` (see `kit.md`), modelled on `assets/kit/sample-sim.html`:
- listen for `lesson-config` (it carries `subject` and `accent`)
- post `sim-state` / `sim-size` so the steps tick
- There are no `_sim.html` or `_game.html` files in the finished unit, and no image files. Every page is one file.

## Page skeleton essentials
- `<meta name="lk-file" content="<file name>">`
- `<body data-lk-subject="math|science|english|…" data-lk-paged>`
- An empty `<style id="lesson-kit">` in `<head>` and `<script id="lesson-kit">` as the last thing in `<body>`; `inline_kit.py` fills them.
- Nothing external: no Google Fonts, no CDN, no file links. Images are `data:` URIs, maths is MathML (`scripts/tex_to_mathml.js`).
- 2 to 5 `lk-part` sections, each with `data-title` (and `data-kicker` / `data-tag` if useful).

## CSV files (Diagnostic, Practice, Exit ticket)
The format, every question type, marking schemes, texts with the collapsible block, and moving questions from LO pages into Practice are all in `csv.md`.

