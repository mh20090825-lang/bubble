#!/usr/bin/env python3
"""Stamp captions.txt lines onto a bubble-wrap background (same look as the Caption Batch Maker defaults:
Classic/Figtree, auto size, 11% outline, centered). Backgrounds are the Gemini photos one/src/01_*.png..10_*.png (two-slide format since Dec 1 2026): photos 001-090 use v((N-1)%10+1), photos 091-180 use v((N+4)%10+1) so the two
pools never share a color on the same day. Usage: render.py START END  (1-based, inclusive).
Writes two/NNN.jpg (1024x1024, quality 95). Needs google-chrome and Pillow."""
import json, os, subprocess, sys, tempfile
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tpl = open(os.path.join(ROOT, "render", "template.html"), encoding="utf-8").read()
caps = [l.strip() for l in open(os.path.join(ROOT, "captions.txt"), encoding="utf-8") if l.strip()]
start, end = int(sys.argv[1]), int(sys.argv[2])
os.makedirs(os.path.join(ROOT, "two"), exist_ok=True)
GEM = sorted(os.path.join(ROOT, "one", "src", f) for f in os.listdir(os.path.join(ROOT, "one", "src")) if f[:2].isdigit() and f.endswith(".png"))
def bg_for(n):
    v = (n - 1) % 10 + 1 if n <= 90 else (n + 4) % 10 + 1
    return GEM[v - 1]
for n in range(start, end + 1):
    html = tpl.replace("__CAPTION__", json.dumps(caps[n - 1])).replace("__BASE__", "file://" + bg_for(n))
    for attempt in range(4):
      with tempfile.TemporaryDirectory() as d:
        hp, png = os.path.join(d, "r.html"), os.path.join(d, "o.png")
        open(hp, "w", encoding="utf-8").write(html)
        subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                        "--allow-file-access-from-files", "--window-size=1024,1024", "--virtual-time-budget=8000",
                        "--screenshot=" + png, "file://" + hp], check=True, capture_output=True, timeout=120)
        im = Image.open(png).convert("RGB").crop((0, 0, 1024, 1024))
        if im.getextrema()[0][1] < 40 and im.getextrema()[1][1] < 40:  # blank/black frame: render did not finish, retry
            continue
        im.save(os.path.join(ROOT, "two", "%03d.jpg" % n), quality=95)
        break
    else:
        sys.exit("failed to render %03d" % n)
    print("rendered %03d %s" % (n, caps[n - 1]))
