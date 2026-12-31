# CSV question files (Diagnostic, Practice, Exit ticket)

The app imports these CSVs and asks the questions in the tutor chat. Follow the import format exactly: a row the importer can't read is lost. The rules below come from the real v2 units. `check_v2.py` checks each one.

## File
- UTF-8. Save with a BOM (`utf-8-sig`) if Excel will open the file. A broken character (�) is an error.
- One header row, exactly:
  `id,parent_id,alternative_of_id,question,type,options,answer,hint,explanation,difficulty,marking_scheme,points,image_path,learning_outcome_ids`
- Fields with commas, quotes or line breaks are quoted the normal CSV way. Line breaks inside `question` are kept.
- **Nothing external.** `image_path` stays empty: a CSV can't point at a separate file. If a question needs a picture, ask the platform team how to embed it, and note it in the brief. Don't add an image file.

## Columns

| Column | What goes in it |
|---|---|
| `id` | Unique in the file. Pattern `<CODE>-<Diag/Prac/P1/Exit>-Q<n>`, for example `L-G6-T6-Diag-Q1`. Parts of one item share a stem: `…-Q2A`, `…-Q2B` |
| `parent_id` | Empty. Reading texts go in the `question` field (see "Questions about a text") |
| `alternative_of_id` | Only for an easier or second version of another question: the `id` of that question, in the same file and of the same type. The id usually ends in `-R` |
| `question` | What the student reads. Plain text with line breaks. Maths uses `$…$` (the app renders it). Fill-in-the-Blank uses `{{BLANK_1}}`, `{{BLANK_2}}` … |
| `type` | Exactly one of: `MCQ`, `True/False`, `Matching`, `Fill-in-the-Blank`, `Open Ended Question` |
| `options` | JSON, by type (below). `[]` for open-ended |
| `answer` | By type (below) |
| `hint` | One short nudge, never the answer |
| `explanation` | By type (below) |
| `difficulty` | `easy`, `medium` or `hard` |
| `marking_scheme` | Only for `Open Ended Question` (below). Empty for the other types |
| `points` | A whole number. Usually 1; one per blank or pair in multi-part items; 0 only for an unmarked reflection |
| `image_path` | Empty |
| `learning_outcome_ids` | JSON list with the unit's LO ids, for example `["L-G6-T6-O1"]`. Use the same ids as the Metadata sheet |

## By type

| Type | `options` | `answer` | `explanation` |
|---|---|---|---|
| `MCQ` | JSON list of 2+ strings | The exact text of the right option (one answer) | JSON: `{"correct_explanation": "…", "incorrect_explanations": {"0": "…", "2": "…"}}`. Keys are 0-based indexes of the wrong options |
| `True/False` | `["True", "False"]` | `True` or `False` | JSON, as for MCQ (index 0 = True, 1 = False) |
| `Matching` | JSON list of pairs: `[{"left": "…", "right": "…"}, …]`. Each pair is a right match; the app shuffles the right side | The same as options, or empty | Plain text, one line per pair (`- "…" is a simile: …`) |
| `Fill-in-the-Blank` | JSON list: the word bank, with the right words and 1–2 extra | JSON: `{"{{BLANK_1}}": "risky", "{{BLANK_2}}": "swiftly"}`. Every blank in the question has a key, and every answer is in the word bank | JSON, as for MCQ (keys are indexes in the word bank) |
| `Open Ended Question` | `[]` | A model answer | Guidance for whoever reviews it ("Accept … ") |

### Open Ended Question and marking_scheme
CSV questions are answered in the tutor chat, so open-ended questions are allowed here, unlike on the HTML pages. `marking_scheme` is a JSON list of `{"name", "description", "percentage"}`, in one of two shapes:
- **Criteria** that add up to 100: `[{"name": "Meaning", …, "percentage": "50"}, {"name": "Clue", …, "percentage": "50"}]`
- **Levels** whose top level is 100: `[{"name": "Full response", …, "percentage": "100"}, {"name": "Partial response", …, "percentage": "50"}]`

`marking_scheme`, `points` and the explanation's reviewer guidance are for the platform. Students never see them, so the "no grading words" rule doesn't apply to those columns. It does apply to `question`, `options` and `hint`: never write "(not marked, 0 points)" in a question.

## Questions about a text
Questions about a text carry the text in their `question` field. Keep questions on the same text together where you can.
- **The first question on a text** shows it in full: a one-line instruction ("Read the text / story / two posts, then answer the question."), the word box if there is one, the title, the numbered paragraphs, then a line with `---`, then the question.
- **Every later question on the same text** wraps the text in a collapsible block, so the student can open it again without it filling the chat. The app shows it as "Show the text: <title>". This applies even when other questions come in between.
- Keep the text word for word, with its paragraph numbers, so questions can say "(paragraph 2)".
- Don't use `parent_id` for texts.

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

## Moving questions from an LO page into the Practice CSV
When an LO page would have more than 8 questions, the extra ones become new Practice rows. Nothing is dropped.
- Add them after the existing rows, grouped by LO. Ids: `<CODE>-P-LO<n>-Q<k>`. Fill `learning_outcome_ids` with that LO.
- Convert the kit question to a CSV type:

| Kit question | CSV `type` |
|---|---|
| mcq | `MCQ` |
| multi (several right answers) | Split into True/False rows, or `Matching`. `MCQ` takes one answer |
| tf | `True/False` |
| match, sort (two groups) | `Matching` |
| fill | `Fill-in-the-Blank` |
| order | `MCQ` (pick the right order), or keep it as a guided question on the LO page |
| numberline | `MCQ` with the values as options |
| reflect | Leave it on the LO page |

- Copy the hint into `hint` and the feedback into `explanation`, keeping the friendly wording. Convert the kit's `\(…\)` maths to `$…$`.
- A text the questions need goes into `question` as above.
- List every moved question in the brief ("LO1 · The Desert at Dawn · 8 questions → Practice CSV, rows …").

## Copying source CSVs
Copy the source's CSVs as they are, then fix only what breaks these rules (and list each fix in the brief): the header, types the importer doesn't know, broken characters, grading words in what students see, and the text pattern above.
