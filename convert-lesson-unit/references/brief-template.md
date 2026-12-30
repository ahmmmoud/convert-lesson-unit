# <Subject> lesson v2 (<UNIT CODE>): brief

Source (read only): `<path to the original unit>`
Output: `<path>/<UNIT CODE> (v2)/`
Students: Grade <n>, about <age> years old. Language: <en/ar>, direction: <ltr/rtl>.
Topic: <one line>. Curriculum variants: <none | UK, US …>.

## What this unit has, and doesn't have
- Has: <e.g. simulation in the Inquiry, real-life page, metadata>
- Doesn't have (don't invent it): <e.g. no simulation, no Lesson Start, no real-life>

## Files in v2
| # | File | From | Built by |
|---|---|---|---|
| 00 | `<CODE>_00_Lesson-Start.html` | Lesson Start | |
| 01 | `<CODE>_01_Metadata.xlsx` | Metadata (+ friendly LO names, Files sheet) | |
| 02 | `<CODE>_02_Diagnostic.csv` | Diagnostic (unchanged). **First activity** | |
| 03 | `<CODE>_03_Warm-up.html` (+ `_sim` / `_game`) | Inquiry hook + simulation | |
| 04… | `<CODE>_04_LO1.html` … | CU + Inquiry per-LO parts | |
| … | `<CODE>_NN_Practice.csv` | Practice-2 CSV | |
| … | `<CODE>_NN_Real-Life.html` | Authentic Real-Life Contexts | |
| … | `<CODE>_NN_Summary.html` | Summary | |
| … | `<CODE>_NN_Exit-Ticket.csv` | Exit ticket (unchanged) | |

## LO names (use exactly these, everywhere)
| LO | Friendly title | Chip label | Original wording |
|---|---|---|---|
| LO1 | | | |

Path chips on every LO page (and the Warm-up): Diagnostic · Warm-up · <chip 1> · <chip 2> · … · Practice. Mark the current one.

## Source inventory and destinations
| Source file | Item | LO | Goes to | Change |
|---|---|---|---|---|
| Inquiry | Scenario: … | all | Warm-up · Part 1 | Kept |
| Inquiry | Question set 2 (8 questions) | LO2 | Dropped | Too heavy; covered by Practice |

## Decisions
- <grouping, merges, drops, with reasons>

## Open questions
- <anything that needs the user's call>

## Builder rules
Follow the skill: `SKILL.md` golden rules, `references/structure.md`, `references/writing-and-questions.md` and `references/kit.md`. Inline the kit last. Run `scripts/check_v2.py` and the browser checks in `references/qa.md` before reporting.
