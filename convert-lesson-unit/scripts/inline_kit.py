"""Inline the lesson kit into lesson HTML files (in place).

Usage:  python inline_kit.py path/to/lesson.html [more.html ...]

Each file must contain these two empty-or-filled blocks:
    <style id="lesson-kit"></style>          (in <head>)
    <script id="lesson-kit"></script>        (last thing in <body>)
Whatever is inside them is replaced by the current lesson-kit.css / .js,
so re-running after a kit change updates every lesson.

The simulation-steps add-on (lesson-kit-sim.css / .js) is inlined too:
  - into its own blocks, if the file has them:
        <style id="lesson-kit-sim"></style>      (after the lesson-kit style)
        <script id="lesson-kit-sim"></script>    (after the lesson-kit script)
  - otherwise it is appended inside the lesson-kit blocks, after the core kit.
"""
import pathlib
import re
import sys

KIT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "kit"
CSS = (KIT / "lesson-kit.css").read_text(encoding="utf-8")
JS = (KIT / "lesson-kit.js").read_text(encoding="utf-8")
SIM_CSS = (KIT / "lesson-kit-sim.css").read_text(encoding="utf-8")
SIM_JS = (KIT / "lesson-kit-sim.js").read_text(encoding="utf-8")
for _s in (JS, SIM_JS):
    if "</script" in _s.lower():
        sys.exit("kit contains a closing tag; cannot inline safely")
for _s in (CSS, SIM_CSS):
    if "</style" in _s.lower():
        sys.exit("kit contains a closing tag; cannot inline safely")
# the add-on must not quote its own block tags, or a re-run would find them inside the inlined code
if '<script id="lesson-kit' in SIM_JS or '<style id="lesson-kit' in SIM_CSS:
    sys.exit("lesson-kit-sim quotes a lesson-kit block tag; cannot inline safely")


def _fill(html, tag, block_id, body):
    return re.subn(r'(<%s id="%s">).*?(</%s>)' % (tag, block_id, tag),
                   lambda m: m.group(1) + "\n" + body + "\n" + m.group(2), html, count=1, flags=re.S)


def inline(path):
    p = pathlib.Path(path)
    html = p.read_text(encoding="utf-8")
    own_css = '<style id="lesson-kit-sim">' in html
    own_js = '<script id="lesson-kit-sim">' in html
    html, n1 = _fill(html, "style", "lesson-kit", CSS if own_css else CSS + "\n" + SIM_CSS)
    html, n2 = _fill(html, "script", "lesson-kit", JS if own_js else JS + "\n" + SIM_JS)
    if not (n1 and n2):
        sys.exit(f"{p}: missing <style id=\"lesson-kit\"> or <script id=\"lesson-kit\"> block")
    if own_css:
        html, _ = _fill(html, "style", "lesson-kit-sim", SIM_CSS)
    if own_js:
        html, _ = _fill(html, "script", "lesson-kit-sim", SIM_JS)
    p.write_text(html, encoding="utf-8")
    print(f"inlined kit into {p} ({len(html) // 1024} KB)")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for f in sys.argv[1:]:
        inline(f)
