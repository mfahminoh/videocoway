"""Tukar cutout NeoN 3/4 (neon-rm20-01, dari gambar rasmi) kepada 5 warna rasmi.
Warna badan disampel dari gambar rasmi coway.com.my (24 Nov 2026)."""
from PIL import Image, ImageFilter
import numpy as np
SRC = "projek/neon-rm20-01/poster/img/neon-ciel-34.png"
OUT = "assets/img/neon-mg-01/neon-%s.png"
WARNA = {"peach-pink": "#f0d4d9", "mint-green": "#cbd8c8", "ciel-blue": "#bdd6e2",
         "pebble-gray": "#48494e", "porcelain-white": "#f1f1f1"}
im = Image.open(SRC).convert("RGBA")
a = np.asarray(im).astype(float)
rgb, al = a[..., :3], a[..., 3]
L = rgb @ [0.299, 0.587, 0.114]
Lref = np.median(L[al > 250])
blur = np.asarray(Image.fromarray(L.astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))).astype(float)
for nama, hx in WARNA.items():
    t = np.array([int(hx[i:i+2], 16) for i in (1, 3, 5)], float)
    if nama == "pebble-gray":
        detail = L - blur                       # teks panel: gelap → cerah
        out = t * (blur / Lref)[..., None] - 1.6 * detail[..., None]
    else:
        out = t * (L / Lref)[..., None]
    o = np.dstack([np.clip(out, 0, 255), al]).astype(np.uint8)
    Image.fromarray(o, "RGBA").save(OUT % nama)
    print(OUT % nama)
