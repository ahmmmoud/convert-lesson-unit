# Writing and questions

## Voice
- Write for the student's age. Grade 6 is about 11 years old: short sentences, one idea each, everyday words. Older grades can take a little more, but stay plain.
- Keep reading texts, quotes, data and figures word for word; this applies to English texts especially, with paragraph numbers. Rewrite only instructions and explanations, and only for clarity.
- Use local, real contexts from the source (Abu Dhabi, Jebel Hafeet, dirhams…), and keep them.
- Feedback encourages, and uses the same words everywhere: **"Nice work!"**, **"Not quite, try again"** and **"Show me how"**. A wrong answer gets a nudge ("Look again at the sign."), never a verdict.
- Sentence case for titles and buttons. The last button of every page says **"Mark as done"**.

## Banned words (students never see them)
score, scored, points, marks, marked, graded, grade (meaning a mark; the school year is fine), "not scored", "not marked", exam, test (as an assessment; use "check"), pass, fail, "correct answers: 3/5", percentages of right answers.
`scripts/check_v2.py` flags them in HTML. CSV import columns such as `points` are allowed.

## LO names
Each LO gets three names. Write them in the brief and use them everywhere.

| Name | Rule | Example |
|---|---|---|
| Friendly title | A plain statement of the skill, 3–9 words. It is used in titles, the Lesson Start and the metadata | "Order positive and negative numbers" |
| Chip label | 1–3 words, for the path chips | "Ordering" |
| Original wording | The source's "I can" or objective, kept for reference | "Order positive and negative integers, decimals and fractions" |

The LO page's `lk-goal` is an "I can …" sentence built from the original wording, in simpler words.

## Turning open questions into interactive ones
Never use free-text boxes. Pick the type that keeps the thinking:

| Open prompt | Becomes |
|---|---|
| "Explain why …" | `mcq` with distractors built from real misconceptions, plus a feedback line for each option |
| "Describe the steps …" | `order` (put the steps in order) |
| "Compare A and B" | `sort` (A vs B) or `match` |
| "Write a sentence using …" | `fill` with a chip bank |
| "Summarise the text" | `mcq` (pick the best summary) or `order` (order the summary sentences) |
| "Which words show opinion?" | `sort` (opinion vs objective) or `multi` |
| "Where on the line is …" | `numberline` |
| "What do you think / how did you feel" | `reflect` (every choice is fine; each gets a reply) |
| Drawing or a long project | Keep it as a non-graded task in Real-life (`lk-practice` "The task" with guided choices), or drop it and say why |

Every question has a `hint` and an `explain`. Add `steps` ("Show me how") where a worked solution helps, especially in maths. The JSON fields for every type are in `kit.md` §3.

## How many questions
- **Warm-up:** an `lk-wonder` prompt, and one quick check after the simulation.
- **LO page:** 3–5 guided questions. The first 2 show, and the rest are optional. Extra-help and challenge questions go last. **8 questions at most on the whole page**, readings included. Everything beyond that goes to the Practice CSV (see `structure.md`). `check_v2.py` warns above 8 and fails above 12.
- **Real-life:** a few task questions.
- **Summary:** "Examples to try" (3–5), flashcards, and the "I can" check.
- The Diagnostic, Practice and Exit ticket sets come from the CSVs.

## Flags and variants
Wrap curriculum-specific content in `data-show-if="curriculum=UK"` (or US, or any key). **Any text that mentions flagged content goes inside the same flagged element**, for example a count ("2 extra questions"), a reference or a link. With no flag set, only unflagged content shows. See `kit.md` §4.

## Accessibility
- Every `img` has `alt`. Every inline `svg` has `role="img"` and `aria-label`, or `aria-hidden="true"`. Every `iframe` has a `title`.
- Meaning never relies on colour alone.
- For Arabic, set `lang="ar" dir="rtl"` (or `?dir=rtl`). The kit uses logical properties.
