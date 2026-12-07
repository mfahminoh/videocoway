"""Video Convertible Zone, Coway Multi-Door 551L 4 pintu (projek/peti-ais-cz-01): sampel PA43.
-> videos/PA43/{lines.json, spec.json} dan projek/peti-ais-cz-01/skrip.md.

    python3 videos/peti-ais-cz-01_batch.py
    python3 videos/build_video.py PA43 --tts
    python3 videos/peti-ais-cz-01_batch.py          # jalan semula selepas VO: masa klip ikut segments.json
    python3 videos/build_video.py PA43 --render --review out/peti-ais-cz-01

Sumber copy: primary text user (7 Dis 2026). Konsep visual: gambar rujukan user (zon disorot biru + ikon tukar)
dan klip rasmi Coway fridgemode_freezemode (2560x1440, dipotong potret: assets/clips/peti-ais-cz-01_*.mp4).
Fakta suhu 4 mod dari coway.com.my (research/peti-ais-produk.md). Gaya: MG16 Callout (suhu sebagai label LED) atas klip rasmi.
"""
import importlib.util
import json
import pathlib

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent
_spec = importlib.util.spec_from_file_location("ex", HERE / "peti-ais-explainer-01_batch.py")
ex = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(ex)
L, banner, pill, photo, YEL, BRAND, resolve, cta, chips, grid, FINE = (
    ex.L, ex.banner, ex.pill, ex.photo, ex.YEL, ex.BRAND, ex.resolve, ex.cta, ex.chips, ex.grid, ex.FINE)
FINE = FINE.replace(" ¹Ujian makmal dalam persekitaran terkawal.", "")
KOD = "peti-ais-cz-01"
IMG = f"../../assets/img/{KOD}/"
VOICE_STYLE = ("Speak in Bahasa Melayu with a natural Malaysian (Kuala Lumpur) accent, like a friendly Malaysian guy sharing a "
               "tip on TikTok. Malaysian Malay pronunciation and intonation, not Indonesian. Relaxed, upbeat, fairly quick. Pronounce the English words Convertible Zone, fridge and freezer clearly in English, and read every word exactly as written")


def C(name):
    return {"_clip": f"{KOD}_{name}"}


def cta(at, model):
    return {"type": "cta", "in": at, "top": 700, "ticks": ex.TICKS[model], "button": "WhatsApp saya", "btnAt": f"{at}%40", "fine": FINE}


def led(a, o, num, label, top=1440):
    return {"type": "led", "in": a, "out": o, "top": top, "items": [{"num": num, "unit": "°C", "label": label, "at": a}]}


def img(a, o, src, top=360, w=900, h=923, **kw):
    e = photo(a, o, "x", top=top, w=w, h=h, **kw)
    e["src"] = IMG + src
    return e


V = {}
V["PA43"] = dict(tajuk="Convertible Zone: satu pintu, fridge atau freezer", slug="convertible-zone-551l", voice="Orus",
  style=VOICE_STYLE, lines=L(
    ("Pernah dengar Convertible Zone dalam peti ais?", "Pernah dengar *Convertible Zone*?", "Klip rasmi penuh: freezer → minuman → sayur"),
    ("Ni antara fungsi paling best dalam Coway Multi-Door empat pintu ni, sebab satu pintu ni boleh tukar fungsi ikut keperluan korang.",
     "Coway *Multi-Door* 4 pintu", "Rasmi 551_wide, pintu kanan bawah disorot biru + ikon tukar"),
    ("Kalau minggu ni banyak sayur dan buah-buahan, korang set je zone ni jadi fridge, lima hingga tiga darjah.",
     "Banyak sayur & buah? Jadi *fridge*", "Klip rasmi: laci sayur & buah + LED 3°C"),
    ("Tapi kalau ada hari korang borong ikan dekat TikTok, tukar je zone yang sama jadi freezer, sampai negatif dua puluh darjah.",
     "Borong ikan? Jadi *freezer*", "Klip rasmi: laci beku + LED −20°C"),
    ("Lagi satu, nak sejukkan air untuk tetamu pun boleh, kosong hingga dua darjah, so air memang sentiasa sedia.",
     "Air tetamu? *0→2°C*", "Klip rasmi: laci minuman + LED 0°C"),
    ("Manakala ayam untuk masak esok atau lusa, simpan je dalam mod negatif satu hingga negatif tujuh darjah.",
     "Masak esok? *−1→−7°C*", "Rasmi 551_drawers + LED −7°C"),
    ("So satu pintu ni ada empat mod, and korang yang pilih ikut apa yang ada dalam dapur minggu tu.",
     "1 pintu · *4 mod*", "Grid 4 mod + 551_wide disorot"),
    ("Kalau nak pasang, promo sekarang bayar dua puluh ringgit je sebulan untuk tujuh bulan pertama. WhatsApp saya untuk semak ruang dapur korang.",
     "RM20 × 7 bulan pertama* · *WhatsApp saya*", "CTA promo")),
  scenes=[(0, C("full")), ("@02", "navy"), ("@03", C("veg")), ("@04", C("freeze")), ("@05", C("drinks")), ("@06", "navy"), ("@08", "blue")],
  els=[banner(0, "@02", "PERNAH DENGAR<br><em>CONVERTIBLE ZONE?</em>"),
       banner("@02", "@03", "COWAY <em>MULTI-DOOR</em> 4 PINTU"),
       img("@02", "@03", "cz_plain.jpg", top=420),
       img("@02%45", "@03", "cz_highlight.jpg", top=420, float=False),
       chips("@02%10", "@03", 1400, ("4 PINTU", "@02%10", "#fff"), ("551L", "@02%25", "#fff"), ("1 PINTU TUKAR FUNGSI", "@02%50", YEL)),
       banner("@03", "@04", "MOD <em>FRIDGE</em>"),
       led("@03%30", "@04", "3", "SAYUR & BUAH · 5→3°C"),
       banner("@04", "@05", "MOD <em>FREEZER</em>"),
       led("@04%45", "@05", "-20", "BORONG IKAN · −8→−20°C"),
       banner("@05", "@06", "MOD <em>MINUMAN</em>"),
       led("@05%30", "@06", "0", "AIR TETAMU · 2→0°C"),
       banner("@06", "@07", "MOD <em>SIMPANAN SINGKAT</em>"),
       photo("@06", "@07", "551_drawers.jpg", top=380, w=640, h=640),
       led("@06%40", "@07", "-7", "MASAK ESOK / LUSA · −1→−7°C", top=1120),
       banner("@07", "@08", "1 PINTU · <em>4 MOD</em>"),
       img("@07", "@08", "cz_highlight.jpg", top=360, w=560, h=574),
       grid("@07%10", "@08", 1000, ("3°C", "SAYUR & BUAH", "@07%10"), ("0°C", "MINUMAN", "@07%25"),
            ("−7°C", "MASAK ESOK", "@07%40"), ("−20°C", "BORONG IKAN", "@07%55")),
       img("@08", None, "cz_highlight.jpg", top=170, w=480, h=492),
       cta("@08", "551")])


def skrip_md():
    out = ["# Skrip: peti-ais-cz-01 — Convertible Zone, Coway Multi-Door 551L (4 pintu)\n",
           "Status: **SAMPEL, menunggu kelulusan gaya & suara** · Sumber copy: primary text user (7 Dis 2026)",
           "Fakta suhu 4 mod dari coway.com.my (`research/peti-ais-produk.md`). Dijana daripada `videos/peti-ais-cz-01_batch.py`.",
           f"\nNota kaki CTA: {FINE.replace('&amp;', '&')}\n"]
    for vid, v in V.items():
        out.append(f"\n## {vid} · {v['tajuk']}\nSuara: {v['voice']} · Format cadangan: MG16 Callout atas klip rasmi Coway\n\n"
                   "| # | VO | Kapsyen | Visual |\n|---|---|---|---|\n" +
                   "\n".join(f"| {l['id']} | {l['text']} | {l['cap']} | {l['_vis']} |" for l in v["lines"]))
    return "\n".join(out) + "\n"


if __name__ == "__main__":
    for vid, v in V.items():
        d = HERE / vid
        d.mkdir(exist_ok=True)
        lines = [{k: x for k, x in l.items() if not k.startswith("_")} for l in v["lines"]]
        (d / "lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1))
        sp = d / "segments.json"
        seg = {s["id"]: (s["a"], s["b"]) for s in json.loads(sp.read_text())} if sp.exists() else None
        starts = [(0.0 if a == 0 else seg[a[1:3]][0]) if seg else None for a, _ in v["scenes"]]
        end = max(b for _, b in seg.values()) + 2.5 if seg else None
        scenes = [{"at": a, "bg": resolve(bg, starts[i], starts[i + 1] if i + 1 < len(starts) else end)}
                  for i, (a, bg) in enumerate(v["scenes"])]
        spec = {"slug": v["slug"], "voice": v["voice"], "style": v["style"], "scenes": scenes, "els": v["els"], "cap": False, **BRAND}
        (d / "spec.json").write_text(json.dumps(spec, ensure_ascii=False, indent=1))
        words = sum(len(l["text"].split()) for l in lines)
        print(f"{vid} {v['slug']:30s} {v['voice']:6s} {len(lines):2d} baris, {words} perkataan (~{words / 2.4:.0f}s)")
    (ROOT / "projek" / KOD).mkdir(parents=True, exist_ok=True)
    (ROOT / "projek" / KOD / "skrip.md").write_text(skrip_md())
