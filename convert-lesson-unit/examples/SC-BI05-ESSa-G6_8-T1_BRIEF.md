# Science lesson v2: shared brief for every builder

Source unit (read only): `<units folder>\SC-BI05-ESSa-G6_8-T1_digital-unit\`
Output folder: `<units folder>\SC-BI05-ESSa-G6_8-T1 (v2)\`

Pages open inside the student app (grade 6–8 science), in a lesson panel about 700px wide beside the tutor chat.

## Files in v2

| # | File | Built by |
|---|---|---|
| 00 | `SC-BI05-ESSa-G6_8-T1_00_Lesson-Start.html` (restyled like the Maths v2 one; "Activities in this lesson" lists the new files) | A |
| 01 | `SC-BI05-ESSa-G6_8-T1_01_Metadata.xlsx` (copy of the original + a friendly-LO-name column + the new Files sheet; do as the Maths v2 metadata did. Use the `python` that has openpyxl — not `-I`) | A |
| 02 | `SC-BI05-ESSa-G6_8-T1_02_Diagnostic.csv` (unchanged copy) | A |
| 03 | `SC-BI05-ESSa-G6_8-T1_03_Warm-up.html` (+ `_03_Warm-up_sim.html`): scenario (Jebel Hafeet) + wonder + connect + investigate + the Inquiry simulation with self-ticking steps + notice + key. Drop the heavy question sets; at most 1–2 quick tap checks. | A |
| 04–05 | `_04_LO1.html`, `_05_LO2.html` | B |
| 06–07 | `_06_LO3.html`, `_07_LO4.html` (+ `_sim.html` only if the source has a sim for that LO) | C |
| 08 | `SC-BI05-ESSa-G6_8-T1_08_Practice.csv` (the original Practice-2 CSV; Practice 1 html+csv dropped). A: check it covers all 4 LOs and report if not. | A |
| 09 | `SC-BI05-ESSa-G6_8-T1_09_Real-Life.html` (same content as Authentic Real-Life Contexts, kit design; optional activity) | D |
| 10 | `SC-BI05-ESSa-G6_8-T1_10_Summary.html` (keyrules, mindmap, mistakes, examples to try, working flashcards, reveal, ican) | D |
| 11 | `SC-BI05-ESSa-G6_8-T1_11_Exit-Ticket.csv` (unchanged copy) | A |

## LO names (use exactly these, everywhere)

| LO | Friendly name (titles, metadata) | Short chip label | Original "Today you will" |
|---|---|---|---|
| LO1 | The geologic time scale puts Earth's history in order | Time scale | Explain how the geologic time scale puts events in Earth's history in order |
| LO2 | Older and younger rock layers | Older or younger | Use rock layers and fossils to tell which layers are older or younger |
| LO3 | The evidence for a timeline | The evidence | Name the evidence a timeline needs: rock layers, fossils and major events |
| LO4 | Build a timeline of events | Build a timeline | Use the rules of layering and cutting to build a timeline of events |

Each LO file's `lk-connect` path chips read: Warm-up · Time scale · Older or younger · The evidence · Build a timeline · Practice. Mark the current one.

LO file content comes from that LO's parts of Conceptual Understanding, the Inquiry's per-LO goal/explanation/takeaway, and the CU "Support and stretch" items (each support item goes at the end of the practice list of the LO it supports; stretch the same). The source tags items with LO numbers — follow them. The Inquiry sim covers several LOs and stays in the warm-up; LO files can point back to it in `lk-connect`.

## Shared rules (same as the Maths v2 build — the reference)
- **Reference:** the finished Maths v2 at `<units folder>\MA-BI01-NSd-G6-T4 (v2)\` and its `_BRIEF.md`. Open the matching Maths file before building yours and copy its structure, component order and tone. Kit docs: `_kit\KIT.md`, `_kit\COMPONENTS.md`, `_kit\UNIFY.md`; live examples in `components.html`.
- **Respect the subject.** Build only what this subject's source supports. If Maths has something this subject has no content for (a simulation, a number line, worked-example steppers, a real-life task), leave it out; never invent filler content to match Maths. Use the components that suit the subject (e.g. `lk-reading` / `lk-split` for English texts).
- **Content:** keep the original teaching content, facts and examples accurate. Rewrite for clarity only, in short, simple sentences (students about 11).
- **Questions:** never open-ended (turn "Explain…"/"Write…" into mcq, sort, match, fill-with-chips, order, or `reflect`). Each with hint + friendly explanation. No grading words at all: score, points, marks, graded, "not scored", "not marked", exam.
- **Flags:** this unit's LOs are all Core, so normally nothing is flagged. If something is curriculum-specific, wrap it in `data-show-if` with any text about it inside the same element.
- **Files:** self-contained. Start from the kit skeleton with empty `<style id="lesson-kit">` and `<script id="lesson-kit">` blocks, `<meta name="lk-file" content="...">`, `<body data-lk-subject="science" data-lk-paged>`, then run `python -I "<units folder>\_kit\inline_kit.py" <file>`. Don't copy kit CSS/JS by hand. Science needs no KaTeX unless the source has formulas.
- No `<iframe srcdoc>`: a simulation goes in its own `_sim.html` loaded with `<iframe src>`, modelled on `_kit\sample-sim.html` and the Maths `_sim.html` files (sim-state / sim-size messages, steps that tick). No data: URI fonts. Images only JPEG/PNG/GIF/WebP (next to the HTML or inlined) or inline SVG; reuse good original figures. Extract embedded base64 images from the source into real files if needed.
- **Paging:** `lk-part` sections, 2–5 per file.

## Check before reporting
- Open each file in headless Chrome (`Chrome`) via playwright-core in `<scratch folder>` (require it from there), launched with `args:['--allow-file-access-from-files']`. Widths 760px and 375px; small JPEG screenshots.
- Confirm: no console errors; every question can be answered right and wrong; sims post state and steps tick; no sideways scroll; grep shows no grading words (score|points|marks|graded|exam).
- Scratch files only under `<scratch folder> letter>\`.
- Write only your own files in the output folder. Never touch the originals, the kit, components.html, the Maths folders, other builders' files or anything outside these folders.
- Report briefly: files made, what you dropped or merged and why, anything unsure.
