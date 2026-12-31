"""Static checks for a v2 lesson unit folder.

Usage:  python -I check_v2.py "<path to unit (v2) folder>" [more folders]

Prints ERROR / WARN lines and exits with 1 if there are errors.
It doesn't replace the browser checks in references/qa.md.
"""
import csv
import io
import pathlib
import re
import sys

CSV_HEADER = ["id", "parent_id", "alternative_of_id", "question", "type", "options", "answer", "hint",
              "explanation", "difficulty", "marking_scheme", "points", "image_path", "learning_outcome_ids"]
NAME = re.compile(r"^(?P<code>.+?)_(?P<num>\d\d)_(?P<name>[A-Za-z0-9-]+?)(?:_(?P<extra>sim|game))?\.(?P<ext>html|csv|xlsx)$")
IMG = re.compile(r"^.+_img_[A-Za-z0-9-]+\.(jpe?g|png|gif|webp)$", re.I)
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
    if re.search(r"<iframe[^>]*srcdoc=", html, re.I):
        r.err(f, "uses srcdoc; put the content in its own file and load it with <iframe src>")
    if re.search(r"url\(\s*['\"]?data:(font|application/(x-)?font)", html, re.I):
        r.err(f, "has a font embedded as a data: URI")
    for m in re.finditer(r'<link[^>]+rel="stylesheet"[^>]*href="([^"]+)"', html):
        if not m.group(1).startswith("https://"):
            r.err(f, f"links a local stylesheet ({m.group(1)}); inline it with the kit instead")
    for m in re.finditer(r'<script[^>]+src="([^"]+)"', html):
        if not m.group(1).startswith("https://"):
            r.err(f, f"loads a local script ({m.group(1)})")
    markup = re.sub(r"<(style|script)\b[^>]*>.*?</\1>", " ", html, flags=re.S)
    for m in re.finditer(r"<img\b[^>]*>", markup):
        tag = m.group(0)
        if not re.search(r"\balt=", tag):
            r.err(f, "an <img> has no alt")
        src = re.search(r'src="([^"]+)"', tag)
        if src and not src.group(1).startswith("data:image/") and not re.search(r"\.(jpe?g|png|gif|webp)(\?|$)", src.group(1), re.I):
            r.warn(f, f"image format may not be allowed: {src.group(1)[:60]}")
    for m in re.finditer(r"<iframe\b[^>]*>", markup):
        if "title=" not in m.group(0):
            r.err(f, "an <iframe> has no title")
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
        if p.name == "_BRIEF.md" or IMG.match(p.name):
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
