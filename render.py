#!/usr/bin/env python3
"""Renderiza _src/*.tpl.html -> HTML final. {{media:slug|img|alt|cls}} vira <video> em loop se loops/<slug>.mp4 existir, senão <img>.
Uso: python3 render.py <pasta-da-pagina> [tag-ilustrativa]"""
import re, sys, html
from pathlib import Path
root = Path(sys.argv[1]); tag = sys.argv[2] if len(sys.argv) > 2 else "Imagen ilustrativa"
def media(m):
    slug, img, alt, *cls = m.group(1).split("|"); cls = cls[0] if cls else "frame"
    if (root / "loops" / f"{slug}.mp4").exists():
        poster = f"/loops/{slug}.jpg" if (root / "loops" / f"{slug}.jpg").exists() else img
        return (f'<div class="{cls}"><video class="loop" muted loop playsinline preload="none" poster="{poster}" aria-label="{html.escape(alt)}">'
                f'<source data-src="/loops/{slug}.mp4" type="video/mp4"></video></div>')
    return f'<div class="{cls}"><img src="{img}" alt="{html.escape(alt)}" loading="lazy" decoding="async"></div>'
for tpl in (root / "_src").glob("**/*.tpl.html"):
    rel = tpl.relative_to(root / "_src"); out = root / str(rel).replace(".tpl.html", ".html")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(re.sub(r"\{\{media:([^}]+)\}\}", media, tpl.read_text(encoding="utf-8")), encoding="utf-8")
    print("ok", out.relative_to(root))
