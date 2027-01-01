# Worked examples (real units)

These four units were converted by hand. Copy their patterns. Their briefs are in `examples/`.

## Maths: MA-BI01-NSd-G6-T4, "Positive and negative numbers in context" (Grade 6)
- **Files:** 00 Lesson Start · 01 Metadata · **02 Diagnostic** · 03 Warm-up (+ sim) · 04–08 LO1–LO5 (LO5 has its own sim) · 09 Practice · 10 Real-Life · 11 Summary · 12 Exit ticket.
- **Inquiry:** the scenario (a diver and a platform, both 3 m from sea level) and its simulation became the Warm-up. The heavy investigation question sets were dropped. The per-LO goal, explanation and takeaway moved to the top of each LO page.
- **Conceptual Understanding:** split by LO into five pages. The CU simulation for ordering and comparing moved into LO5 as `lk-sim`.
- **Practice:** Practice-1 (html + csv) was dropped. The Practice-2 CSV became Practice, because it covers all five LOs.
- **Real-life:** same content in the kit design. An off-topic reflection about the UAE emirates was replaced by a `reflect` question about the maths.
- **Summary:** now comes before the Exit ticket. Flashcards work, with "I know it" and an all-known state.
- **LO names:** "Positive and negative show opposite directions / Opposite directions", "Signed numbers in real life / Money and charge", "What zero means", "Order positive and negative numbers / Ordering", "Compare numbers with < and > / Comparing".
- **Path chips:** Diagnostic · Warm-up · Opposite directions · Money and charge · What zero means · Ordering · Comparing · Practice.

## Science: SC-BI05-ESSa-G6_8-T1, "The geologic time scale and rock strata" (Grades 6–8)
- **Files:** 00–03 as in Maths · 04–07 LO1–LO4 · 08 Practice · 09 Real-Life (optional) · 10 Summary · 11 Exit ticket.
- **Warm-up:** the Jebel Hafeet scenario, with wonder, connect, investigate, the Inquiry simulation with steps that tick themselves, notice and key.
- **The Inquiry simulation covers all four LOs**, so it stays in the Warm-up, and each LO page points back to it in `lk-connect`.
- **CU "Support and stretch":** each support item goes at the end of the practice list of the LO it supports, and each stretch item the same way.
- **Practice:** Practice-2 CSV. The builder was asked to check it covers all four LOs, and to report if it doesn't.

## English: L-G6-T6, "Figures of speech and connotations" (Grade 6)
- **This subject has no** simulation, scenario photo, worked-example stepper, number line, Real-life file, metadata or Practice html. None of them were invented.
- **Files:** 00 Lesson Start · 02 Diagnostic · 03 Warm-up · 04–08 LO1–LO5 · 09 Practice · 10 Summary · 11 Exit ticket. There's no 01.
- **Warm-up:** the inquiry question as `lk-wonder`, then the explore pairs as short `lk-reading` comparisons, with 1–2 quick checks.
- **LO pages:** the first build kept all of the source's Conceptual Understanding practice on the LO pages (two or three readings, "Be the writer", an independent transfer check: 18–27 questions per page). It was fixed: 78 questions moved into the Practice CSV, and each page now has 7–8.
- **The right pattern:** rule cards and a reference `lk-table`, then common mistake and remember, then 3–5 guided questions, then **one** reading in `lk-split` with 3–4 questions. That's 8 questions at most. The other readings, "Be the writer" and the transfer check go to the Practice CSV as new rows for that LO.
- **Inline items:** select or drag-word items became `fill` with chips. "Tick one box for each phrase" became `sort` or several `mcq`.

## English: RI-G7-T2, "Central ideas and objective summary" (Grade 7)
- **The source teaches two sections, each as ONE routine:** A1 covers outcomes O1–O3 and A2 covers O4–O5. So the unit has **two LO pages, not five**. Respect a source that says its outcomes belong together.
- **No Lesson Start in the source**, so none was invented. The files are 02 Diagnostic · 03 Warm-up · 04 LO1 · 05 LO2 · 06 Practice · 07 Summary · 08 Exit ticket.
- **Warm-up:** kept the source's own warm-up (a Grade 6 review), plus the Inquiry hooks. The "Headline Auction" game was judged on whether it teaches the skill without open writing: keep it as `_03_Warm-up_game.html` (iframe, posts state) if so, or drop it with a reason.
- **Summary writing is never open-ended:**
  - order the summary sentences
  - pick the most objective summary (`mcq`)
  - sort opinion words from objective ones
  - replace the opinion word (`fill` with chips)
- **Images:** the source's base64 images are now embedded in the pages as `data:` URIs. (The first build saved them as `RI-G7-T2_img_<name>.jpg` files; that broke the one-file rule.)
- **Same fix as L-G6-T6:** the first build had 19 and 27 questions on its two LO pages. 30 questions moved into the Practice CSV, and each page now has 8. The reflect and "I can" checks stayed on the pages.

## Lessons learned
- Decide the LO grouping from how the source teaches, not from the outcome count.
- Write "what this unit doesn't have" in the brief before building. It stops filler.
- Copy the CSVs unchanged, except to add rows moved from LO pages, and put the effort into the HTML pages.
- An LO page teaches. If it has more than 8 questions, the extra ones belong in the Practice CSV.
- Give parallel builders separate files and one brief. It kept four builders consistent.
- Diagnostic is always the first activity. The Lesson Start path and every set of path chips begin with it.
