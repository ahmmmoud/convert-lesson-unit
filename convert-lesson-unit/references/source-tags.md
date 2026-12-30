# Source tags (shared spec for every lesson)

Purpose: reviewers see where each block of a rebuilt (v2) lesson came from, and where each item of an ORIGINAL file went.
The style and script are in `assets/tags/`; add them with:  python -I "<scratch folder> <file.html> ...
(It replaces older lk-src-style / lk-src-script blocks and puts the new ones just before </head>.) Never paste kit CSS by hand; never edit the lesson-kit blocks.

## In v2 files: one tag at the start of every block (each component inside each lk-part, not each single question)
- <span class="lk-src is-kept">Kept · SOURCE</span>   same content, only restyled or moved (blue)
- <span class="lk-src is-edited" data-edits="Bullet one|Bullet two|Bullet three">Edited · SOURCE</span>   rewritten, shortened, merged, or question type changed (orange)
- <span class="lk-src is-new">New · what</span>   no source (green)
data-edits: 1-4 short bullets separated by |, plain text, each under ~70 characters, saying WHAT changed (e.g. "Open answer → 4-option choice|Hint and feedback added|Sentences shortened"). Required on every is-edited tag. Hover or keyboard focus shows them in a dark tooltip titled "What changed".
SOURCE is short: source file + section + sub-heading, e.g. "Inquiry · LO2", "CU · A1 · Rule", "Prac 1 · Q3", "Sum · Mind map". Merged: "Inquiry · A1 + CU · A1".
Legend at the top of the first lk-part (or right after <body> if that's cleaner): <div class="lk-src-legend"><span class="lk-src is-kept">Kept</span><span class="lk-src is-edited">Edited</span><span class="lk-src is-new">New</span></div>

## In ORIGINAL files: a tag on EVERY item (each section, card, table, text, example, question and its retry/replay round, game, self-assessment, reflect, etc.)
- <span class="lk-src is-moved">Moved · v2 FILE · Part N NAME</span>   essentially unchanged in v2 (blue)
- <span class="lk-src is-edited" data-edits="...">Edited · v2 FILE · Part N NAME</span>   rewritten/merged/type changed; data-edits bullets as above (orange)
- <span class="lk-src is-removed">Removed · short reason</span>   not in v2 (red)
FILE short names: Lesson start, Warm-up, LO1..LO5, Real life, Summary, Practice CSV, etc. Legend at the top of the body: Moved / Edited / Removed.
Items inside an iframe srcdoc: tag the iframe's container from outside (one tag listing what it held).
Insert ONLY tags, legend and the injected block; everything else in an original stays byte-for-byte the same. Back up first if no backup exists.

## Checks
Headless Chrome (playwright-core from <scratch folder> args ['--allow-file-access-from-files']) at 760px and 375px: no new console errors, no sideways scroll, tags visible, hovering an Edited tag shows the tooltip, ?sources=off hides everything.
