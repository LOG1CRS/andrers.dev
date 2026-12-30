"""Bakes the outlines the scene turns into glass.

Extracts capitals from Anybody (SIL OFL 1.1) at its narrowest and widest widths.
Both share the same points, so the scene can interpolate any width in between.

  pip install fonttools brotli
  python scripts/bake-glyphs.py <anybody-latin-wdth-normal.woff2> src/prototype/gl/glyphs.json
"""
import json, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen

src, out = sys.argv[1:3]
CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÑ"


def master(wdth):
    f = instantiateVariableFont(TTFont(src), {"wdth": wdth, "wght": 800})
    gs, cmap, res = f.getGlyphSet(), f.getBestCmap(), {}
    for ch in CHARS:
        if ord(ch) not in cmap:
            continue
        pen = DecomposingRecordingPen(gs)
        gs[cmap[ord(ch)]].draw(pen)
        cmds, pts = "", []
        for op, args in pen.value:
            if op == "qCurveTo":
                # expand implied on-curve points
                for i in range(len(args) - 1):
                    c = args[i]
                    e = args[-1] if i == len(args) - 2 else (
                        (c[0] + args[i + 1][0]) / 2, (c[1] + args[i + 1][1]) / 2)
                    cmds += "Q"
                    pts += [*c, *e]
            elif op == "closePath":
                cmds += "Z"
            else:
                cmds += {"moveTo": "M", "lineTo": "L"}[op]
                pts += [*args[0]]
        res[ch] = (round(gs[cmap[ord(ch)]].width), cmds, [round(p) for p in pts])
    return res, f["OS/2"].sCapHeight


(narrow, cap), (wide, _) = master(50), master(150)
glyphs = {}
for ch, (w0, c0, p0) in narrow.items():
    w1, c1, p1 = wide[ch]
    assert c0 == c1, ch
    glyphs[ch] = {"w": [w0, w1], "c": c0, "a": p0, "b": p1}
json.dump({"cap": cap, "glyphs": glyphs}, open(out, "w"), separators=(",", ":"), ensure_ascii=False)
print(len(glyphs), "glyphs")
