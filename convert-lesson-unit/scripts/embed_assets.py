"""Make lesson HTML files fully self-contained (in place).

Usage:  python -I embed_assets.py path/to/lesson.html [more.html ...]

For each file it:
  - embeds every local image (<img src="x.jpg">, also .png/.gif/.webp/.svg) as a data: URI
  - moves every simulation or game file (<iframe src="x_sim.html">) into the page as
    <template id="sim-..."> and points the iframe at it with data-sim="sim-..."
    (lesson-kit.js runs it from a blob URL: no separate file, no srcdoc)
  - removes Google Fonts and CDN links (Inter falls back to the system font;
    maths must already be MathML - see tex_to_mathml.js)
Then delete the embedded image and sim files. check_v2.py reports anything left.
"""
import base64
import pathlib
import re
import sys

MIME = {"jpg": "jpeg", "jpeg": "jpeg", "png": "png", "gif": "gif", "webp": "webp", "svg": "svg+xml"}


def sim_id(name):
    stem = re.sub(r"\.html$", "", name)
    m = re.search(r"_(\d\d_[A-Za-z0-9-]+_(?:sim|game)\w*)$", stem)
    return "sim-" + (m.group(1) if m else stem).lower().replace("_", "-")


def embed(path):
    p = pathlib.Path(path)
    html = p.read_text(encoding="utf-8")
    used = []

    def img(m):
        src = m.group(2)
        f = p.parent / src
        if not f.exists():
            return m.group(0)
        used.append(src)
        data = base64.b64encode(f.read_bytes()).decode()
        return f'{m.group(1)}src="data:image/{MIME[m.group(3).lower()]};base64,{data}"'

    html = re.sub(r'(<img\b[^>]*?)src="(?!data:|https?:)([^"?#]+\.(jpe?g|png|gif|webp|svg))"', img, html, flags=re.I)

    def sim(m):
        src = m.group(2)
        f = p.parent / src
        if not f.exists():
            return m.group(0)
        used.append(src)
        s = f.read_text(encoding="utf-8")
        styles = "\n".join(re.findall(r"<style[\s\S]*?</style>", s))
        bm = re.search(r"<body[^>]*>([\s\S]*)</body>", s)
        body = bm.group(1).strip() if bm else s
        if re.search(r"</template", body, re.I):
            sys.exit(f"{src}: contains </template>; cannot embed")
        sid = sim_id(src)
        tag = m.group(1) + f'data-sim="{sid}"' + m.group(3) + "</iframe>"
        return tag + f'\n<template id="{sid}"><!-- simulation, runs in the iframe above -->\n{styles}\n{body}\n</template>'

    html = re.sub(r'(<iframe\b[^>]*?)src="(?!https?:|data:|blob:)([^"?#]+\.html)(?:\?[^"]*)?"([^>]*>)\s*</iframe>', sim, html, flags=re.I)
    html = re.sub(r'[ \t]*<link[^>]*(fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr|cdnjs|unpkg)[^>]*>\r?\n?', "", html)
    html = re.sub(r'[ \t]*<script[^>]*src="https?:[^"]*"[^>]*></script>\r?\n?', "", html)
    p.write_text(html, encoding="utf-8")
    print(f"{p.name}: embedded {len(used)} file(s)" + (": " + ", ".join(sorted(set(used))) if used else ""))


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for a in sys.argv[1:]:
        embed(a)
