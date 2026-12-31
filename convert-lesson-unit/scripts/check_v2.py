"""Static checks for a v2 lesson unit folder.

Usage:  python -I check_v2.py "<path to unit (v2) folder>" [more folders]

Prints ERROR / WARN lines and exits with 1 if there are errors.
It doesn't replace the browser checks in references/qa.md.
"""
import csv
import io
import json
import pathlib
import re
import sys

CSV_HEADER = ["id", "parent_id", "alternative_of_id", "question", "type", "options", "answer", "hint",
              "explanation", "difficulty", "marking_scheme", "points", "image_path", "learning_outcome_ids"]
NAME = re.compile(r"^(?P<code>.+?)_(?P<num>\d\d)_(?P<name>[A-Za-z0-9-]+?)(?:_(?P<extra>sim|game))?\.(?P<ext>html|csv|xlsx)$")
TYPES = {"MCQ", "True/False", "Matching", "Fill-in-the-Blank", "Open Ended Question"}
TEX = re.compile(r"\\\(|\\\[|\$\$")  # \( \[ $$ left in a page = maths not converted to MathML
BANNED = re.compile(r"(?<!question )(?<!exclamation )(?<!quotation )(?<!punctuation )(?<!speech )(?<!check )"
                    r"\b(scores?|scored|scoring|marks|marked|graded|exams?|not scored|not marked)\b", re.I)
MAYBE = re.compile(r"\b(points|test|tests|pass|fail)\b", re.I)  # fine in context (points on a line), so only warned


class Report:
    def __init__(self, folder):
        self.folder, self.errors, self.warns = folder, [], []

    def err(self, f, msg):
        self.errors.append(f"ERROR {f}: {msg}")

    def warn(self, f, msg):
        self.warns.append(f"WARN  {f}: {msg}")


def visible_text(html):
    """Text a student can read, including question JSON, without kit code, source tags or comments."""
    s = re.sub(r"<!--.*?-->", " ", html, flags=re.S)
    s = re.sub(r'<(style|script) id="(lesson-kit[^"]*|lk-src-[^"]*)">.*?</\1>', " ", s, flags=re.S)
    s = re.sub(r"<style[^>]*>.*?</style>", " ", s, flags=re.S)
    s = re.sub(r'<script(?![^>]*application/json)[^>]*>.*?</script>', " ", s, flags=re.S)
    s = re.sub(r'<span class="lk-src[^"]*"[^>]*>.*?</span>', " ", s, flags=re.S)
    s = re.sub(r'<div class="lk-src-legend">.*?</div>', " ", s, flags=re.S)
    s = re.sub(r"<[^>]+>", " ", s)
    return s


def check_html(r, p, kind):
    f, html = p.name, p.read_text(encoding="utf-8", errors="replace")
    html = re.sub(r"<!--.*?-->", " ", html, flags=re.S)
    if re.search(r"<iframe\b[^>]*\bsrcdoc=", html, re.I):
        r.err(f, "uses srcdoc; put the simulation in a <template> and use <iframe data-sim> (see kit.md)")
    if re.search(r"url\(\s*['\"]?data:(font|application/(x-)?font)", html, re.I):
        r.err(f, "has a font embedded as a data: URI")
    # one file, nothing external: the only way out of the page is the LMS bridge (postMessage)
    own = re.sub(r'<(style|script) id="(lesson-kit[^"]*|lk-src-[^"]*)">.*?</\1>', " ", html, flags=re.S)
    for m in re.finditer(r'\b(src|href|poster|action|srcset)\s*=\s*["\']([^"\']*)["\']', own, re.I):
        v = m.group(2).strip()
        if not v or v.startswith(("data:", "#", "blob:")) or v.lower() == "about:blank":
            continue
        r.err(f, f'{m.group(1)}="{v[:70]}" points outside this file: embed it (scripts/embed_assets.py) or remove it')
    for m in re.finditer(r"(@import|url\()\s*['\"]?(?!data:|#)([^'\")\s]+)", own, re.I):
        r.err(f, f"CSS loads {m.group(2)[:70]}: embed it or remove it")
    if TEX.search(visible_text(html)):
        r.err(f, "maths is still TeX: run scripts/tex_to_mathml.js (no KaTeX CDN)")
    markup = re.sub(r"<(style|script)\b[^>]*>.*?</\1>", " ", html, flags=re.S)
    for m in re.finditer(r"<img\b[^>]*>", markup):
        tag = m.group(0)
        if not re.search(r"\balt=", tag):
            r.err(f, "an <img> has no alt")
        src = re.search(r'src="([^"]+)"', tag)
        if src and src.group(1).startswith("data:") and not re.match(r"data:image/(jpeg|png|gif|webp|svg\+xml)[;,]", src.group(1)):
            r.err(f, f"image format not allowed: {src.group(1)[:30]} (JPEG, PNG, GIF, WebP or SVG)")
    for m in re.finditer(r"<iframe\b[^>]*>", markup):
        if "title=" not in m.group(0):
            r.err(f, "an <iframe> has no title")
        sid = re.search(r'data-sim="([^"]+)"', m.group(0))
        if not sid:
            r.err(f, "an <iframe> has no data-sim: simulations live in a <template> in this file")
        elif f'<template id="{sid.group(1)}"' not in html:
            r.err(f, f'no <template id="{sid.group(1)}"> for the simulation')
    if kind in ("sim", "game"):
        return
    for tag in ("style", "script"):
        m = re.search(r'<%s id="lesson-kit">(.*?)</%s>' % (tag, tag), html, re.S)
        if not m:
            r.err(f, f'missing <{tag} id="lesson-kit"> block')
        elif len(m.group(1).strip()) < 1000:
            r.err(f, f"lesson-kit {tag} is empty; run scripts/inline_kit.py")
    if 'name="lk-file"' not in html:
        r.warn(f, 'no <meta name="lk-file">')
    if not re.search(r"<body[^>]*data-lk-subject=", html):
        r.warn(f, "no data-lk-subject on <body>")
    nq = len(re.findall(r'class="lk-q"', html))
    if re.search(r"_\d\d_LO\d+\.html$", f):
        if nq > 12:
            r.err(f, f"{nq} questions on an LO page (max 8): move the extra practice to the Practice CSV")
        elif nq > 8:
            r.warn(f, f"{nq} questions on an LO page (aim for 3-5, max 8): move the extra practice to the Practice CSV")
    if "_03_Warm-up" in f and nq > 3:
        r.warn(f, f"{nq} questions in the Warm-up (aim for 1, max 2-3)")
    parts = len(re.findall(r'<section class="lk-part', html))
    if parts and not 2 <= parts <= 5:
        r.warn(f, f"{parts} lk-part sections (aim for 2-5)")
    text = visible_text(html)
    for m in BANNED.finditer(text):
        r.err(f, f'grading word "{m.group(0)}" (students must never see it)')
    maybe = sorted({m.group(0).lower() for m in MAYBE.finditer(text)})
    if maybe:
        r.warn(f, "check these words are not about grading: " + ", ".join(maybe))
    for ol in re.findall(r'<ol class="lk-path"[^>]*>(.*?)</ol>', html, re.S):
        items = re.findall(r"<li([^>]*)>(.*?)</li>", ol, re.S)
        if not items or re.sub(r"<[^>]+>", "", items[0][1]).strip() != "Diagnostic":
            r.err(f, "path chips must start with Diagnostic")
        cur = sum('aria-current="step"' in a for a, _ in items)
        if cur != 1:
            r.warn(f, f"path chips have {cur} current steps (expected 1)")
    if "Lesson-Start" in f:
        m = re.search(r'<div class="lk-steps".*?<ol>(.*?)</ol>', html, re.S)
        if not m:
            r.warn(f, "no lk-steps path in the Lesson Start")
        else:
            first = re.sub(r"<[^>]+>", "", re.findall(r"<li>(.*?)</li>", m.group(1), re.S)[0])
            if not first.strip().startswith("Diagnostic"):
                r.err(f, f'the path must start with Diagnostic (found "{first.strip()[:40]}")')


def check_csv(r, p):
    try:
        rows = list(csv.reader(io.StringIO(p.read_text(encoding="utf-8-sig"))))
    except Exception as e:  # noqa: BLE001
        r.err(p.name, f"can't read CSV ({e})")
        return
    head = rows[0] if rows else []
    if [h.strip() for h in head] != CSV_HEADER:
        r.warn(p.name, "CSV header differs from the standard import header")
        return
    f = p.name
    ids = {}
    recs = [dict(zip(CSV_HEADER, row + [""] * (len(CSV_HEADER) - len(row)))) for row in rows[1:] if any(c.strip() for c in row)]
    for n, d in enumerate(recs, start=2):
        ids.setdefault(d["id"], (n, d["type"]))

    def js(n, col, val, want):
        try:
            v = json.loads(val)
        except Exception:  # noqa: BLE001
            r.err(f, f"row {n}: {col} is not valid JSON")
            return None
        if not isinstance(v, want):
            r.err(f, f"row {n}: {col} should be a JSON {want.__name__}")
            return None
        return v

    seen_ids = set()
    for n, d in enumerate(recs, start=2):
        t, q = d["type"], d["question"]
        if "\ufffd" in "".join(d.values()):
            r.err(f, f"row {n}: broken character (U+FFFD); fix the file's encoding")
        if not d["id"]:
            r.err(f, f"row {n}: no id")
        elif d["id"] in seen_ids:
            r.err(f, f"row {n}: duplicate id {d['id']}")
        seen_ids.add(d["id"])
        if t not in TYPES:
            r.err(f, f"row {n}: type \"{t}\" is not an import type ({', '.join(sorted(TYPES))})")
            continue
        if not q.strip():
            r.err(f, f"row {n}: empty question")
        opts = js(n, "options", d["options"] or "[]", list)
        if t == "MCQ" and opts is not None:
            if len(opts) < 2:
                r.err(f, f"row {n}: MCQ needs at least 2 options")
            if d["answer"] not in opts:
                r.err(f, f"row {n}: MCQ answer must be the exact text of one option")
        if t == "True/False":
            if opts != ["True", "False"]:
                r.err(f, f'row {n}: True/False options must be ["True", "False"]')
            if d["answer"] not in ("True", "False"):
                r.err(f, f"row {n}: True/False answer must be True or False")
        if t == "Matching" and opts is not None:
            if not opts or not all(isinstance(o, dict) and set(o) >= {"left", "right"} for o in opts):
                r.err(f, f'row {n}: Matching options must be a list of {{"left", "right"}} pairs')
        if t == "Fill-in-the-Blank":
            blanks = set(re.findall(r"\{\{BLANK_\d+\}\}", q))
            ans = js(n, "answer", d["answer"] or "{}", dict)
            if not blanks:
                r.err(f, f"row {n}: Fill-in-the-Blank question has no {{{{BLANK_n}}}}")
            if ans is not None and set(ans) != blanks:
                r.err(f, f"row {n}: answer keys {sorted(ans)} don't match the blanks {sorted(blanks)}")
            if ans and opts and not set(ans.values()) <= set(opts):
                r.err(f, f"row {n}: every blank's answer must be one of the options (the word bank)")
        if t == "Open Ended Question":
            ms = js(n, "marking_scheme", d["marking_scheme"] or "[]", list)
            if not ms:
                r.err(f, f"row {n}: Open Ended Question needs a marking_scheme (name, description, percentage)")
            else:
                try:
                    pc = [float(x.get("percentage", 0)) for x in ms]
                    # either criteria that add up to 100, or levels whose top level is 100 (Full 100 / Partial 50)
                    if round(sum(pc)) != 100 and round(max(pc)) != 100:
                        r.err(f, f"row {n}: marking_scheme must be criteria adding up to 100, or levels topping at 100")
                except Exception:  # noqa: BLE001
                    r.err(f, f"row {n}: marking_scheme items need a numeric percentage")
            if not d["answer"].strip():
                r.warn(f, f"row {n}: Open Ended Question has no model answer")
        if t in ("MCQ", "True/False", "Fill-in-the-Blank"):
            ex = js(n, "explanation", d["explanation"] or "{}", dict)
            if ex is not None:
                if not ex.get("correct_explanation"):
                    r.err(f, f"row {n}: explanation needs correct_explanation")
                bad = [k for k in (ex.get("incorrect_explanations") or {}) if not (k.isdigit() and opts and int(k) < len(opts))]
                if bad:
                    r.err(f, f"row {n}: incorrect_explanations keys must be option indexes (0-based): {bad}")
        if d["difficulty"] not in ("easy", "medium", "hard"):
            r.err(f, f"row {n}: difficulty must be easy, medium or hard")
        if not re.fullmatch(r"\d+", d["points"].strip()):
            r.err(f, f"row {n}: points must be a whole number")
        elif int(d["points"]) == 0:
            r.warn(f, f"row {n}: points is 0")
        lo = js(n, "learning_outcome_ids", d["learning_outcome_ids"] or "[]", list)
        if lo is not None and not lo:
            r.warn(f, f"row {n}: no learning_outcome_ids")
        if d["alternative_of_id"]:
            o = ids.get(d["alternative_of_id"])
            if not o:
                r.err(f, f"row {n}: alternative_of_id {d['alternative_of_id']} is not in this file")
            elif o[1] != t:
                r.warn(f, f"row {n}: alternative has type {t}, the original is {o[1]}")
        if d["parent_id"]:
            r.warn(f, f"row {n}: parent_id is set; texts go in the question field (collapsible), not in parent rows")
        if d["image_path"]:
            r.err(f, f"row {n}: image_path points to a separate file; nothing may be external")
        words = sorted({m.group(0).lower() for m in BANNED.finditer(" ".join((q, d["options"], d["hint"])))})
        if words:
            r.warn(f, f"row {n}: check these words are not about grading (students see them): {', '.join(words)}")
    # questions about a text: the first shows it in full, the next ones on the same text use a collapsible block
    seen = set()
    for n, row in enumerate(rows[1:], start=2):
        q = row[3] if len(row) > 3 else ""
        m = re.search(r"\x60\x60\x60collapsible\n(.*?)\n\x60\x60\x60", q.replace("\r", ""), re.S)
        if m:
            if m.group(1).strip()[:120] not in seen:
                r.warn(p.name, f"row {n}: collapsible text was never shown in full in an earlier question")
        elif "\n---\n" in q.replace("\r", ""):
            body = q.replace("\r", "").split("\n---\n")[0]
            body = body.split("\n", 2)[-1] if body.startswith("Read ") else body
            seen.add(body.strip()[:120])


def check_folder(folder):
    folder = pathlib.Path(folder)
    r = Report(folder)
    files = sorted(x for x in folder.iterdir() if x.is_file())
    if not (folder / "_BRIEF.md").exists():
        r.warn(folder.name, "no _BRIEF.md")
    found, codes = {}, set()
    for p in files:
        if p.name == "_BRIEF.md":
            continue
        if not re.search(r"\.(html|csv|xlsx)$", p.name, re.I):
            r.err(p.name, "separate file: pages must be one file each (embed images with scripts/embed_assets.py, then delete it)")
            continue
        if re.search(r"_(sim|game)\w*\.html$", p.name, re.I):
            r.err(p.name, "separate simulation file: embed it in its page (scripts/embed_assets.py), then delete it")
            continue
        m = NAME.match(p.name)
        if not m:
            r.warn(p.name, "name doesn't follow <code>_<NN>_<Name>.<ext>")
            continue
        codes.add(m["code"])
        found.setdefault(int(m["num"]), []).append((m["name"], m["extra"], m["ext"], p))
    if len(codes) > 1:
        r.err(folder.name, f"more than one unit code: {sorted(codes)}")
    diag = [x for x in found.get(2, []) if x[0] == "Diagnostic" and x[2] == "csv"]
    if not diag:
        r.err(folder.name, "no _02_Diagnostic.csv: the Diagnostic must be the first activity")
    if not any(x[0] == "Warm-up" for x in found.get(3, [])):
        r.err(folder.name, "no _03_Warm-up.html")
    for n, label in ((0, "Lesson-Start"), (1, "Metadata")):
        for x in found.get(n, []):
            if x[0] != label:
                r.err(x[3].name, f"number {n:02d} is reserved for {label}")
    nums = sorted(n for n in found if n >= 3)
    if nums and nums != list(range(3, nums[-1] + 1)):
        r.warn(folder.name, f"numbers after 03 have gaps: {nums}")
    los = [x for n in nums for x in found[n] if x[0].startswith("LO") and not x[1]]
    if not los:
        r.err(folder.name, "no LO pages (_NN_LO1.html …)")
    for n in sorted(found):
        for name, extra, ext, p in found[n]:
            if ext == "html":
                check_html(r, p, extra)
            elif ext == "csv":
                check_csv(r, p)
    return r


def main(argv):
    if not argv:
        sys.exit(__doc__)
    bad = 0
    for d in argv:
        r = check_folder(d)
        print(f"== {r.folder}")
        for line in r.errors + r.warns:
            print("  " + line)
        print(f"  {len(r.errors)} error(s), {len(r.warns)} warning(s)")
        bad += len(r.errors)
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main(sys.argv[1:])
