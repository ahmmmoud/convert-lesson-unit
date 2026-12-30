# convert-lesson-unit: share and install

This skill turns old lesson content (HTML units, CSVs, PDFs, slides, Word documents, worksheets, videos) into the InstrucTwin v2 lesson format. The Diagnostic is always first. The kit and `components.html` are included.

## Install
- **Claude Code, just for you:** copy the `convert-lesson-unit` folder to `~/.claude/skills/`. On Windows that's `%USERPROFILE%\.claude\skills\`.
- **Claude Code, for a whole team:** put the folder in the repo at `.claude/skills/convert-lesson-unit/` and commit it. Everyone who pulls the repo gets it.
- **Claude apps (claude.ai or desktop):** upload `convert-lesson-unit.zip` under Settings › Capabilities › Skills. Each person uploads it once, or an admin shares it with the organisation.

Then ask: "Convert the unit in `<folder>` to v2."

## Needs
- Python 3, used for the scripts in `scripts/`; standard library only.
- A browser, for the visual checks.
- Openpyxl only if the Metadata xlsx is edited.

## Update it
- Edit the files in the folder; the next run uses them.
- If it lives in git, every change keeps its history and can be undone.
- After a kit change, replace `assets/kit/` and `assets/components.html`.
- For claude.ai, upload the new zip again.
- The shared copy doesn't update itself: people get changes when they pull the repo or re-upload the zip.
