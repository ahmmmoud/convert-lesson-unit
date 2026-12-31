# English lesson v2 (RI-G7-T2): shared brief for every builder

Source unit (read only): `<units folder>\RI-G7-T2-Digital\RI-G7-T2-Digital\`
Output folder: `<units folder>\RI-G7-T2 (v2)\`
Plain-text dumps of the source HTML (for quick reading only): `<scratch folder>`

Pages open inside the student app (Grade 7 English, students about 12), in a lesson panel about 700px wide beside the tutor chat.

Topic: Main ideas and summary: two or more central ideas and an objective summary. Core only (no UK/US extension), so nothing is flagged.

## How this unit is organised (respect it)
The source teaches two sections, and says each is ONE routine that should not be split:
- **Section A1** (O1, O2, O3): find two central ideas, track where each is introduced, extended and restated, explain how each grows. Main text: "Screen Time vs. Real Life: Who Is in Control?"; worked example "Learning to Cook at Home"; independent "Failure as the First Draft: The Hope Probe".
- **Section A2** (O4, O5): write a short objective summary that reports the central ideas fairly, and remove opinion words.
So v2 has **two LO files**, one per section (not five). Every source file (Warm-up, Inquiry, Conceptual-understanding, Sum) is split into these same two parts; map by part.

## What this subject does NOT have (don't force it)
No simulation, no worked-example stepper, no number line, no Authentic Real-Life Contexts file, no metadata xlsx, no Practice-1/2 html, no Lesson-Start source (don't invent one). English uses readings: `lk-reading`, `lk-split` (reading + questions side by side), `lk-concept`, `lk-rule` + `lk-table`, `lk-vocab`, `lk-key`, `lk-example data-all`, `lk-practice`, `lk-mistake`.
The Warm-up has a game ("Headline Auction"). If it works well and teaches the skill, keep it inside the Warm-up as a `<template>` run by `<iframe data-sim>` (modelled on `sample-sim.html`: posts sim-state / sim-size, steps tick). If it is weak or needs open writing, drop it and say why.

## Files in v2

| # | File | Built by |
|---|---|---|
| 02 | `RI-G7-T2_02_Diagnostic.csv` (unchanged copy of RI-G7-T2-Diag.csv) | E |
| 03 | `RI-G7-T2_03_Warm-up.html` (+ optional `_03_Warm-up_game.html`): from the source Warm-up (Grade 6 review: central idea vs topic, best supporting detail, with the "Try another one" rounds as extra items) plus the Inquiry hooks (`lk-wonder` with the inquiry question, "Questions to think about" as a short list or reflect), `lk-connect`, the key words as `lk-vocab`, then `lk-key`. Keep it short: a minimum of quick tap checks. Turn open items into choices or drop them. The Inquiry's explanation parts move to the LO files. | E |
| 04 | `RI-G7-T2_04_LO1.html`: Section A1 (O1–O3) | F |
| 05 | `RI-G7-T2_05_LO2.html`: Section A2 (O4–O5) | G |
| 06 | `RI-G7-T2_06_Practice.csv` (unchanged copy of RI-G7-T2-Prac.csv) | E |
| 07 | `RI-G7-T2_07_Summary.html` from RI-G7-T2-Sum.html, both sections (big idea = `lk-key` + `lk-reveal`, rule/strategy steps = `lk-keyrules` with examples visible, idea journey / recall cards = `lk-flashcards` with "I know it" + all-known state, common mistakes = `lk-mistake`, checklist = `lk-ican`, essential-question link = `lk-reveal`). The mind map: rebuild as inline SVG or `lk-reveal` list if it helps; no srcdoc. | E |
| 08 | `RI-G7-T2_08_Exit-Ticket.csv` (unchanged copy of RI-G7-T2-Exit.csv) | E |

## LO names (use exactly these, everywhere)

| LO | Friendly name (titles) | Short chip label | Original "I can" |
|---|---|---|---|
| LO1 | Find and track central ideas | Central ideas | I can find two central ideas in a text, show where each one is introduced, extended and restated, and explain how each idea grows. |
| LO2 | Write an objective summary | Objective summary | I can write a short summary that reports a text’s central ideas fairly, and I can remove opinion words so my summary stays objective. |

Each file's `lk-connect` path chips read: Warm-up · Central ideas · Objective summary · Practice. Mark the current one.

LO file content comes from that section of the Conceptual-understanding file (Rule, Worked example text, Worked example, Check after the rule, Guided practice, Independent practice) plus that section's explanation / key idea from the Inquiry. Keep the rule cards and reference tables, the reading texts with numbered paragraphs (`lk-split` > `lk-reading` + `lk-practice`), and the independent practice as a final `lk-practice` without hints. Self-assessment ("Not yet / Almost / Yes") becomes `lk-ican`. Summary-writing tasks must not be open-ended: use order (put summary sentences in order), mcq (pick the most objective summary), sort (opinion vs objective words/sentences), fill with chips (replace the opinion word), or `reflect`.

## Shared rules (same as the earlier v2 builds)
- **Reference:** the finished English v2 at `<units folder>\L-G6-T6 (v2)\` (closest match: open its LO, Warm-up and Summary files and copy their structure, component order and tone) and Maths v2 at `MA-BI01-NSd-G6-T4 (v2)\`. Kit docs: `_kit\KIT.md`, `_kit\COMPONENTS.md`, `_kit\UNIFY.md`; live examples in `components.html`.
- **Respect the subject.** Build only what the source supports; never invent filler to match Maths.
- **Content:** keep the original texts, facts and examples accurate (the reading texts word for word, with paragraph numbers). Rewrite instructions and explanations for clarity only, in short, simple sentences.
- **Questions:** never open-ended. Each with hint + friendly explanation. No grading words at all: score, points, marks, graded, "not scored", "not marked", exam.
- **Files:** self-contained. Start from the kit skeleton with empty `<style id="lesson-kit">` and `<script id="lesson-kit">` blocks, `<meta name="lk-file" content="...">`, `<body data-lk-subject="english" data-lk-paged>`, then run `python -I "<units folder>\_kit\inline_kit.py" <file>`. Don't copy kit CSS/JS by hand. No KaTeX.
- One file per page, nothing external (only the LMS bridge). No `srcdoc`, no data: URI fonts, no Google Fonts or CDN links. Images are embedded as `data:` URIs (JPEG/PNG/GIF/WebP) or inline SVG; reuse good original figures. Keep the source's base64 images embedded, never as separate files.
- **Paging:** `lk-part` sections, 2–5 per file.

## Check before reporting
- Open each file in headless Chrome (`Chrome`) via playwright-core in `<scratch folder>` (require it from there), launched with `args:['--allow-file-access-from-files']`. Widths 760px and 375px; small JPEG screenshots.
- Confirm: no console errors; every question can be answered right and wrong; a game posts state and steps tick; no sideways scroll; grep shows no grading words (score|points|marks|graded|exam) in your HTML.
- Scratch files only under `<scratch folder> letter>\`.
- Write only your own files in the output folder. Never touch the originals, the kit, components.html, other lesson folders, other builders' files or anything outside these folders.
- Report briefly: files made, what you dropped or merged and why, anything unsure.
