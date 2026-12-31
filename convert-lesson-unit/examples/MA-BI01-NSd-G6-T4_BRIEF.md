# Maths lesson v2: shared brief for every builder

Source unit (read only): `<units folder>\MA-BI01-NSd-G6-T4\`
Output folder (this folder): `<units folder>\MA-BI01-NSd-G6-T4 (v2)\`
Kit: `<units folder>\_kit\`. Read **KIT.md** and **COMPONENTS.md** first. `components.html` (one folder up) shows every component in use.

These pages open inside the student app (InstrucTwin AI tutor, grade 6), in a lesson panel about 700px wide next to the tutor chat.

## Files in v2

| # | File | Built by |
|---|---|---|
| 00 | `MA-BI01-NSd-G6-T4_00_Lesson-Start.html` | A |
| 01 | `MA-BI01-NSd-G6-T4_01_Metadata.xlsx` (copy of the original plus the new LO names and the new file list) | A |
| 02 | `MA-BI01-NSd-G6-T4_02_Diagnostic.csv` (unchanged copy) | A |
| 03 | `MA-BI01-NSd-G6-T4_03_Warm-up.html` (a simulation sits inside it as a `<template>`) | A |
| 04–08 | `MA-BI01-NSd-G6-T4_04_LO1.html` … `MA-BI01-NSd-G6-T4_08_LO5.html` | B (LO1–LO2), C (LO3–LO5) |
| 09 | `MA-BI01-NSd-G6-T4_09_Practice.csv` (the original Practice-2 CSV; Practice 1 is dropped) | A |
| 10 | `MA-BI01-NSd-G6-T4_10_Real-Life.html` | D |
| 11 | `MA-BI01-NSd-G6-T4_11_Summary.html` | D |
| 12 | `MA-BI01-NSd-G6-T4_12_Exit-Ticket.csv` (unchanged copy) | A |

## LO names (use exactly these, everywhere)

| LO | Friendly name (titles, metadata) | Short chip label | Original wording (meaning) |
|---|---|---|---|
| LO1 | Positive and negative show opposite directions | Opposite directions | Explain how positive and negative numbers together describe quantities with opposite directions or values (temperature, elevation) |
| LO2 | Signed numbers in real life | Money and charge | Use positive and negative numbers to represent quantities in real-world contexts (credits and debits, electric charge) |
| LO3 | What zero means | What zero means | Explain the meaning of 0 in each context where signed numbers are used |
| LO4 | Order positive and negative numbers | Ordering | Order positive and negative integers, decimals and fractions |
| LO5 | Compare numbers with < and > | Comparing | Compare numbers using the symbols <, > and = |

Each LO file's `lk-connect` "How this fits the lesson" path chips read: Warm-up · Opposite directions · Money and charge · What zero means · Ordering · Comparing · Practice. Mark the current one.

## Rules (from the user; all apply)
- **Structure**
  - Warm-up = scenario + opening question + simulation (taken from the Inquiry). Drop the heavy investigation question sets; keep at most 1–2 quick tap checks.
  - Each LO file = `lk-connect` (how this LO fits the lesson, at the top), then goal, key words, concepts, rules, worked examples, guided exercises (`lk-practice`, about 3–4 questions), common mistake, remember, optional Extra help / Challenge. The content comes from that LO's parts of Conceptual Understanding, Inquiry (goal/explanation/takeaway) and its "Support and stretch" items.
- **Content**
  - Keep the original teaching content, maths and examples accurate. Rewrite for clarity only, in short, simple sentences.
  - Every component must use its kit class, so it looks distinct.
- **Questions**
  - Never open-ended. Use the kit's interactive types (mcq, multi, tf, order, match, fill with chips, sort, numberline), each with a hint and a friendly explanation.
  - No grading language at all: no "score", "points", "marks", "graded", "not scored".
- **Flags**
  - Wrap anything curriculum-specific in `data-show-if="curriculum=UK"` (or US). Any text that mentions it ("2 extra questions") goes inside the same element.
  - In Maths every LO is Core, so normally nothing is flagged.
- **Files**
  - Self-contained: each file inlines the kit with the empty `<style id="lesson-kit">` and `<script id="lesson-kit">` blocks, then `python -I "<units folder>\_kit\inline_kit.py" <file>`. Re-run it last; the kit's visuals are being refreshed in parallel, so don't copy kit CSS into your file.
  - Add `<meta name="lk-file" content="...">` and `<body data-lk-subject="math">`.
  - One file per page, nothing external: a simulation is a `<template>` in its page run by `<iframe data-sim>` (no `_sim.html`, no `srcdoc`), modelled on `sample-sim.html`.
  - No fonts as data: URIs. Only JPEG/PNG/GIF/WebP or inline SVG images; reuse the original SVG figures where they are good.
  - Maths is written as TeX, then turned into MathML with `tex_to_mathml.js`. No KaTeX CDN.
- **Paging:** use `lk-part` sections (2–5 per file), paged by default (`data-lk-paged` on body).

## Check before reporting
- Open each file you made in headless Chrome:
  - `Chrome`, via playwright-core in `<scratch folder>`. Launch with `args:['--allow-file-access-from-files']`.
  - Use 760px and 375px widths, and screenshot small (JPEG).
- Confirm:
  - no console errors
  - Maths renders as MathML
  - every question can be answered right and wrong
  - no sideways scroll
  - no grading words (grep for score|points|marks|graded)
- Scratch files go under `<scratch folder> letter>\`.
- Don't touch other builders' files, the kit, or the originals.
- Report briefly: files made, what you dropped or merged, and anything unsure.
