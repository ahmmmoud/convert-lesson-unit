# English lesson v2: shared brief for every builder

Source unit (read only): `<units folder>\L-G6-T6-Digital\`
Output folder: `<units folder>\L-G6-T6 (v2)\`

Pages open inside the student app (grade 6 English), in a lesson panel about 700px wide beside the tutor chat.

## What this subject does NOT have (don't force it)
No simulation, no scenario photo, no worked-example stepper, no number line, no Authentic Real-Life Contexts file, no metadata xlsx, no Practice-1/2 html. Don't create these. English uses readings: `lk-reading`, `lk-split` (reading + questions side by side), `lk-concept`, `lk-rule` + `lk-table`, `lk-vocab`, `lk-key`, `lk-example data-all` for a recap, `lk-practice`, `lk-mistake`.

## Files in v2

| # | File | Built by |
|---|---|---|
| 00 | `L-G6-T6_00_Lesson-Start.html` (restyled like the Maths v2 one; "Activities in this lesson" lists the new files) | E |
| 02 | `L-G6-T6_02_Diagnostic.csv` (unchanged copy of L-G6-T6-Diag.csv) | E |
| 03 | `L-G6-T6_03_Warm-up.html`: from the Inquiry. A hook (`lk-wonder` with the inquiry question), `lk-connect`, `lk-investigate`, and the explore pairs as short `lk-reading` comparisons with at most 1–2 quick tap checks, then `lk-key`. The Inquiry's per-LO explanation parts move to the LO files. Turn the open "Explain…" items into choices or drop them. | E |
| 04–06 | `L-G6-T6_04_LO1.html`, `_05_LO2.html`, `_06_LO3.html` | F |
| 07–08 | `L-G6-T6_07_LO4.html`, `_08_LO5.html` | G |
| 09 | `L-G6-T6_09_Practice.csv` (unchanged copy of L-G6-T6-Prac.csv) | E |
| 10 | `L-G6-T6_10_Summary.html` from L-G6-T6-Sum.html (big idea = `lk-key` + `lk-reveal`, skills table = `lk-keyrules` with examples visible, recall list = `lk-flashcards`, recap = `lk-example data-all`, "Remember to avoid" = `lk-mistake`, checklist = `lk-ican`, essential-question link = `lk-reveal`) | E |
| 11 | `L-G6-T6_11_Exit-Ticket.csv` (unchanged copy of L-G6-T6-Exit.csv) | E |

## LO names (use exactly these, everywhere)

| LO | Friendly name (titles) | Short chip label | Original "Today you will" |
|---|---|---|---|
| LO1 | Work out figures of speech | Figures of speech | Work out what a figure of speech means from the words around it |
| LO2 | Use word links to understand new words | Word links | Use synonyms, antonyms, word families and part–whole links to understand new words |
| LO3 | Meaning and feeling | Meaning and feeling | Tell a word's dictionary meaning from the feeling it carries |
| LO4 | Choose words for a purpose | Choosing words | Choose the word whose feeling fits the writer's purpose |
| LO5 | Same meaning, different message | Different messages | Explain how two words with the same meaning can send different messages |

Each LO file's `lk-connect` path chips read: Warm-up · Figures of speech · Word links · Meaning and feeling · Choosing words · Different messages · Practice. Mark the current one.

LO file content comes from the Conceptual-understanding activity (or activities) for that LO — it has five parts ("Five ways to understand a word"); map them by their LO tags/content — plus that LO's explanation/key idea from the Inquiry. Keep the rule cards and their reference tables, the reading texts with numbered paragraphs (`lk-split` > `lk-reading` + `lk-practice`), "Be the writer" (`lk-practice data-label="Be the writer"`) and the "Independent transfer" check as a final `lk-practice` without hints. If the CU activities don't map one-to-one onto these five LOs, map by content and say so in your report. Inline select/drag-word items become `fill` with chips; "tick one box for each phrase" becomes `sort` or several `mcq`.

## Shared rules (same as the Maths v2 build — the reference)
- **Reference:** the finished Maths v2 at `<units folder>\MA-BI01-NSd-G6-T4 (v2)\` and its `_BRIEF.md`. Open the matching Maths file before building yours and copy its structure, component order and tone. Kit docs: `_kit\KIT.md`, `_kit\COMPONENTS.md`, `_kit\UNIFY.md`; live examples in `components.html`.
- **Respect the subject.** Build only what this subject's source supports. If Maths has something this subject has no content for (a simulation, a number line, worked-example steppers, a real-life task), leave it out; never invent filler content to match Maths. Use the components that suit the subject (e.g. `lk-reading` / `lk-split` for English texts).
- **Content:** keep the original teaching content, facts and examples accurate. Rewrite for clarity only, in short, simple sentences (students about 11).
- **Questions:** never open-ended (turn "Explain…"/"Write…" into mcq, sort, match, fill-with-chips, order, or `reflect`). Each with hint + friendly explanation. No grading words at all: score, points, marks, graded, "not scored", "not marked", exam.
- **Flags:** this unit's LOs are all Core, so normally nothing is flagged. If something is curriculum-specific, wrap it in `data-show-if` with any text about it inside the same element.
- **Files:** self-contained. Start from the kit skeleton with empty `<style id="lesson-kit">` and `<script id="lesson-kit">` blocks, `<meta name="lk-file" content="...">`, `<body data-lk-subject="english" data-lk-paged>`, then run `python -I "<units folder>\_kit\inline_kit.py" <file>`. Don't copy kit CSS/JS by hand. No KaTeX.
- No `<iframe srcdoc>`: a simulation goes in its own `_sim.html` loaded with `<iframe src>`, modelled on `_kit\sample-sim.html` and the Maths `_sim.html` files (sim-state / sim-size messages, steps that tick). No data: URI fonts. Images only JPEG/PNG/GIF/WebP (next to the HTML or inlined) or inline SVG; reuse good original figures. Extract embedded base64 images from the source into real files if needed.
- **Paging:** `lk-part` sections, 2–5 per file.

## Check before reporting
- Open each file in headless Chrome (`Chrome`) via playwright-core in `<scratch folder>` (require it from there), launched with `args:['--allow-file-access-from-files']`. Widths 760px and 375px; small JPEG screenshots.
- Confirm: no console errors; every question can be answered right and wrong; sims post state and steps tick; no sideways scroll; grep shows no grading words (score|points|marks|graded|exam).
- Scratch files only under `<scratch folder> letter>\`.
- Write only your own files in the output folder. Never touch the originals, the kit, components.html, the Maths folders, other builders' files or anything outside these folders.
- Report briefly: files made, what you dropped or merged and why, anything unsure.
