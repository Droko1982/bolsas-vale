"""
Plásticos JR — versiones livianas de las fotos (imágenes responsivas)
Uso:  python scripts/imagenes.py

Para cada foto .webp de assets/img/bolsas y assets/img/fotos crea:
  • nombre-480.webp  (celulares y tarjetas pequeñas)
  • nombre-800.webp  (solo si la original mide más de 1000 px de ancho)
y escribe js/media.js con el ancho y alto de cada foto, que usan las
plantillas para el srcset y para reservar el espacio (sin saltos al cargar).

Si agregas o cambias una foto: pon la .webp original en la carpeta, corre este
script y después  node scripts/build.mjs.
"""
import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"
VARIANT = re.compile(r"-(480|800)$")
media = {}

for folder in ("bolsas", "fotos"):
    for f in sorted((IMG / folder).glob("*.webp")):
        if VARIANT.search(f.stem):
            continue
        with Image.open(f) as im:
            w, h = im.size
            widths = [v for v in (480, 800) if w > v * 1.25 or (v == 480 and w > 520)]
            for v in widths:
                out = f.with_name(f"{f.stem}-{v}.webp")
                im.convert("RGB").resize((v, round(h * v / w)), Image.LANCZOS).save(out, "WEBP", quality=78, method=6)
        media[f"{folder}/{f.stem}"] = {"w": w, "h": h, "v": widths}

js = ("/* Generado por scripts/imagenes.py — no editar a mano.\n"
      "   Medidas de cada foto y versiones livianas disponibles (ancho en px). */\n"
      f"window.BV_MEDIA = {json.dumps(media, ensure_ascii=False, separators=(',', ':'))};\n")
(ROOT / "js" / "media.js").write_text(js, encoding="utf-8")
print(f"{len(media)} fotos · js/media.js actualizado")
