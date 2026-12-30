# One visual language for the app and the lesson kit

The student app and the lesson kit (`assets/kit/lesson-kit.css` / `lesson-kit.js`) must look like one product. The values below are decided. Apply them on both sides.

1. **Icons:** the app's icon set (the `P` map in index.html, Lucide drawings: viewBox 24, stroke 2, round caps and joins, fill none) is the single library.
   - The kit's `icon()` uses the app's exact drawings for every shared name (check, x, book, bulb, flag, pin, target, search, play, mic, star, lock, help, clock, arrow, plus, pen, spark…).
   - Icons the kit needs that the app lacks (map, sliders, eye, scale, type, alert, bookmark, key, buoy, rocket, file, cloud, rules, share, layers, retry, sound, shuffle, flip, link, list, chat) are redrawn as their current Lucide versions, in the same markup style as the app's `P` entries.
   - Name mapping must be explicit in the kit.
2. **Shapes**
   - Corner radius: outer cards and panels 20px; inner elements (options, inputs, inner boxes, buttons) 12px; pills and chips 999px; small badges 8px.
   - Shadow: the app's `--sh` value for raised cards. Inner elements get no shadow.
   - Borders: 1px only, using the line colours.
3. **Type**
   - Inter only.
   - Sizes only from 11, 12, 13, 14, 16, 18, 20, 24, 30px. No 15 or 17.
   - Body 16px in lessons and 14px in app chrome. Card titles 18px/700. Page titles 24px/800.
   - Section labels: 11–12px, 700, uppercase, letter-spacing .06em, muted colour.
4. **Buttons:** one spec.
   - Primary: app blue `--pri` #2a6cea, white text, 44px tall, 12px radius, 600 weight, 14–16px text, 18px side padding.
   - Secondary: white with a 1px strong line and blue text.
   - Quiet: text only.
   - Success (Mark as done): green.
   - Same hover, active and focus ring (2px white + 2px blue) everywhere.
5. **Answer options** (app chat practice cards and kit questions):
   - Full-width rows, min 48px tall, 16px text, 12px radius, 1px line border, white.
   - A 28px letter badge (A/B/C).
   - States: hover canvas; selected blue tint plus blue border; correct green tint plus green border plus check icon; try-again rose tint plus rose border.
   - True/false uses two equal option buttons.
6. **Hints and feedback**
   - Hint: soft yellow panel (#fffbea, line #f0d98c, text #6b4a00) with the bulb icon and a "Hint" summary row.
   - Correct feedback: green soft panel with the check icon.
   - Try again: amber/rose soft panel with the retry icon.
   - Explanations: blue info panel.
   - The same words in both places: "Nice work!" / "Not quite, try again" / "Show me how".
7. **Reading parts navigation**
   - The kit's part bar uses the app reader's pills ("Part 1", "Part 2", … with a check on seen parts, the current one filled).
   - The last step's button says "Mark as done" (success green) like the app; it was "Finish".
8. **Callouts in the app's own readings** (`.callout`, `.rtry`, etc. in the app's built-in reading parts) take the kit's Remember / Rule / Try card look.
9. **Listen button:** the same 40px pill with the app's `vol` icon and "Listen" label on both sides.
10. **Colours:** the subject accents stay as they are. Action colour is the app blue on both sides. Green, rose, yellow and info blue are shared tokens with the same hex values in the app and the kit.
