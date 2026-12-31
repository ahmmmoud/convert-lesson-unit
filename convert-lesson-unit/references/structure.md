# The v2 file set

Every v2 unit lives in its own folder, `<unit code> (v2)`, and its files are named `<unit code>_<NN>_<Name>.<ext>`.

## Order and numbering

The numbers 00–03 are fixed, even when a file doesn't exist; for example, a unit without a Lesson Start still starts at 02. After 03 the numbers run on without gaps.

| # | File | Required | What it is |
|---|---|---|---|
| 00 | `_00_Lesson-Start.html` | Only if the source has one | The cover: a short intro, **Today you will** (one goal per LO, each starting with its friendly name in bold), and **Activities in this lesson** (the path, in order, starting with Diagnostic) |
| 01 | `_01_Metadata.xlsx` | Only if the source has one | A copy of the original, plus a column with the friendly LO names and a "Files" sheet listing the v2 files |
| 02 | `_02_Diagnostic.csv` | **Yes: the first activity** | "What do you already know?" Normally an unchanged copy of the source diagnostic |
| 03 | `_03_Warm-up.html` (+ `_03_Warm-up_sim.html` or `_03_Warm-up_game.html`) | Yes | Scenario or hook, a "wonder" prompt, the simulation or game if the source has one, "what you'll notice", the key idea |
| 04… | `_04_LO1.html`, `_05_LO2.html`, … (+ `_NN_LOk_sim.html` if needed) | Yes, one per LO or per routine | The explanation and guided practice for that outcome |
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

**LO pages teach; practice lives in the Practice CSV.** The source's independent practice, extra readings, "Be the writer" tasks, transfer checks and second or third practice sets **don't** go in the LO page. They go to the Practice CSV (see below). For English, keep **one** short reading (`lk-split`) with 3–4 questions as the page's guided practice, and send the other readings to the Practice CSV. A self-assessment ("Not yet / Almost / Yes") becomes `lk-ican`.

### Real-life
`lk-context` (the situation), `lk-table` (the data), `lk-practice` ("The task"), `lk-reflect`. Keep the source's context, and say when the page is optional.

### Summary
`lk-keyrules` (with examples visible), `lk-mindmap` (inline SVG, or `lk-reveal` as a list), `lk-mistake` (list), `lk-practice` ("Examples to try"), `lk-flashcards` ("I know it" buttons and an all-known state), `lk-reveal`, `lk-ican`, `lk-finish`.

### Simulation and game files
They are separate pages loaded with `<iframe src>`, modelled on `assets/kit/sample-sim.html`:
- read `?subject` / `?accent`
- listen for `lesson-config`
- post `sim-state` / `sim-size` so the steps tick

## Page skeleton essentials
- `<meta name="lk-file" content="<file name>">`
- `<body data-lk-subject="math|science|english|…" data-lk-paged>`
- An empty `<style id="lesson-kit">` in `<head>` and `<script id="lesson-kit">` as the last thing in `<body>`; `inline_kit.py` fills them.
- Fonts: Inter from Google Fonts. KaTeX from jsdelivr, only when there is maths.
- 2 to 5 `lk-part` sections, each with `data-title` (and `data-kicker` / `data-tag` if useful).

## CSV format (Diagnostic, Practice, Exit ticket)
Header: `id,parent_id,alternative_of_id,question,type,options,answer,hint,explanation,difficulty,marking_scheme,points,image_path,learning_outcome_ids`
- `type` is MCQ, Matching, True/False, Fill in the blank, and so on. `options` is a JSON array. `explanation` is JSON with `correct_explanation` and `incorrect_explanations`.
- Maths uses `$…$` in the CSVs (the app renders it).
- The `marking_scheme` and `points` columns are part of the import format: keep them as they are. Never show their words to students.
- Copy CSVs unchanged by default. If the brief asks for changes (for example adding missing LO coverage), keep the same header, and list every changed row in the brief.

## Moving questions into the Practice CSV
When an LO page would go over 8 questions, the extra questions become new Practice CSV rows. Nothing is dropped.
- **Where:** add them after the existing rows, grouped by LO.
- **id:** `<CODE>-P-LO<n>-Q<k>`. Fill `learning_outcome_ids` with that LO.
- **Types:** use only the importer's types.

| Kit question | CSV `type` |
|---|---|
| mcq, multi | `MCQ` |
| tf | `True/False` |
| match, sort (two groups) | `Matching` |
| fill | `Fill-in-the-Blank` |
| order | `MCQ` (pick the right order), or keep it as a guided question on the LO page |
| numberline | `MCQ` with the values as options |

- **Hint and explanation:** copy them into `hint` and `explanation` (JSON with `correct_explanation` and `incorrect_explanations`), and keep the friendly wording.
- **Readings:** questions about a text carry the text in their `question` field. Keep questions on the same text together where you can:
  - **The first question on a text** shows it in full: a one-line instruction ("Read the text / story / two posts, then answer the question."), the word box (if any), the title, the numbered paragraphs, then a line with `---`, then the question.
  - **Every later question on the same text** wraps the text in a collapsible block, so the student can open it again without it filling the chat. The app shows it as "Show the text: <title>". This also applies when other questions come in between.
  - Keep the text word for word, with its paragraph numbers, so questions can say "(paragraph 2)".
  - The English unit L-G6-T6 uses this in its Diagnostic, Practice and Exit ticket CSVs: copy that pattern.
  - `check_v2.py` warns when a collapsible text was never shown in full in an earlier question.

````
Read the text, then answer the question.

Word box: Corniche - seafront path; fronds - palm leaves.

A Walk Along the Corniche

1 On a cool Friday morning, Mariam walked with her grandfather …
2 …

---

"The wind combed through the palm fronds" (paragraph 1). What is this phrase really telling you about the wind?
````

````
Read the text, then answer the question.

```collapsible
Word box: Corniche - seafront path; fronds - palm leaves.

A Walk Along the Corniche

1 On a cool Friday morning, Mariam walked with her grandfather …
2 …
```

Name the figure. Match each phrase to the figure of speech it uses.
````
  - Don't use `parent_id` for passages.
- **Record it:** list every moved question in the brief ("LO1 · The Desert at Dawn · 8 questions → Practice CSV, rows …").
