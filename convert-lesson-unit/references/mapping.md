# Mapping old content to v2

## The usual source: a "digital unit"
Most old units have this shape:
- Lesson Start
- Metadata xlsx
- Diagnostic CSV
- Inquiry
- Practice-1 (html + csv)
- Conceptual Understanding (CU)
- Practice-2 (html + csv)
- Authentic Real-Life Contexts
- Exit ticket CSV
- Summary

| Old piece | Goes to | Notes |
|---|---|---|
| Lesson Start | 00 Lesson Start | Restyle. Rewrite "Today you will" with the friendly LO names. The "Activities" list becomes the v2 path, starting with Diagnostic |
| Metadata xlsx | 01 Metadata | Copy it, and add a friendly-name column and a "Files" sheet |
| Diagnostic CSV | 02 Diagnostic | Unchanged copy. It is the first activity |
| Inquiry: scenario, image, hook question, simulation | 03 Warm-up | The hook question becomes an `lk-wonder` prompt. The simulation, with steps that tick themselves, then one quick check |
| Inquiry: heavy investigation question sets | Dropped, or 1–2 kept as quick checks | Say what was dropped in the brief |
| Inquiry: per-LO goal, explanation, takeaway | Top of each LO page (`lk-concept` + `lk-key`) | |
| CU: rule, explanation, worked example, check, guided practice | That LO's page, in the LO page order | A CU simulation that belongs to one LO goes into that LO page. At most 8 questions on the page |
| CU: independent practice, extra readings, "Be the writer", transfer checks, second and third practice sets | Practice CSV, as new rows for that LO | See "Moving questions into the Practice CSV" in `structure.md`. For English, one reading with 3–4 questions stays on the LO page |
| CU: "Support and stretch" | `lk-support` / `lk-stretch` in that LO page | |
| Practice-1 (html + csv) | Dropped | When Practice-2 covers all LOs. Otherwise merge the missing LO coverage into the Practice CSV and record it |
| Practice-2 CSV | Practice CSV | Unchanged copy. Check it covers every LO, and report if not |
| Practice html pages | Dropped | The app asks the CSV questions in the chat |
| Authentic Real-Life Contexts | Real-Life | Same content, kit design. An off-topic reflection becomes a `reflect` question about the lesson |
| Summary | Summary | Flashcards that work, the mind map visible, key rules with examples |
| Exit ticket CSV | Exit ticket | Unchanged copy |

For the class-by-class mapping (hero strips, cards, quiz widgets, games and so on), see `components-inventory.md`.

## Other source formats
Treat each source item as "content plus intent", then pick the closest v2 home.

| Source | How to convert |
|---|---|
| **PDF or Word lesson plan** | Pull out the objectives, then name the LOs. Explanations and examples go to the LO pages. Teacher-only notes (timings, classroom management) are dropped and listed in the brief. Activities become `lk-practice` or Real-life |
| **Worksheet** | Each question becomes an interactive question (see `writing-and-questions.md`). Whole worksheets usually feed the Practice CSV. A few worked items go to the LO pages as `lk-example` |
| **Slides** | One slide is rarely one block: group slides by LO. Title or hook slides go to the Warm-up. Concept slides go to `lk-concept` / `lk-rule`. Diagrams go to `lk-figure` (export them as PNG or SVG). Speaker notes may hold the real explanation, so read them |
| **Video** | Keep it as `lk-figure` with the video, or link to it if the app can play it. Add a 2–4 sentence summary and 1–2 quick checks. Never make a video the only way to learn a rule: write the rule as `lk-rule` too |
| **Web page or article** | Reading text goes in word for word as `lk-reading` (with numbered paragraphs for English). The questions go beside it with `lk-split` |
| **Question bank (any format)** | Convert it to the CSV header in `structure.md`. Diagnostic items test what students know before the lesson; Practice items cover all LOs; Exit-ticket items are short and one per LO |
| **Game or interactive** | If it teaches the skill and works without free writing, keep it as its own `_game.html` or `_sim.html` (iframe, posts state). If not, drop it, say why, and keep its learning point as a question |
| **Teacher answer keys or rubrics** | Use them for hints, explanations and "Show me how" steps. Never show marks |
| **Anything else** | Take the nearest component, and add a line under "Open questions" in the brief. Never drop it silently |

## Rules when something doesn't fit
- Content that teaches one LO goes in that LO's page. Content that spans several LOs goes in the Warm-up or the Summary.
- Prefer moving content to dropping it. When you drop something, say why in one line: duplicate, open-ended with no good choice version, teacher-only, or off-topic.
- Keep the original order of ideas inside an LO unless it confuses students.
- Two sources teaching the same thing: merge them into one block, and record "merged" in the brief (and in the tags, if used).
