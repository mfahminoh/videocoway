"""Batch 1 projek wp-semua-01 (pakej video semua penapis air): ICON ICE, AIS, Lucy Plus x 3 = 9 video.

Jana videos/<ID>/{lines.json, spec.json} dari skrip yang diluluskan (projek/wp-semua-01/skrip.md).
Halaman index.html setiap video ialah konfigurasi kecil untuk enjin bersama videos/lib/wp.js
(struktur A-I dalam projek/wp-semua-01/brief.md, rujukan Pinterest D1 E3 F1 G1 H1).

    python3 videos/wp_batch.py            # tulis lines.json + spec.json
    python3 videos/build_video.py IC01 --tts
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VOICE, STYLE = "Orus", ("Say in Malaysian Malay, as a friendly and confident young man on TikTok, "
                        "relaxed and fairly quick, smiling")
PROMO_VO = "Promo bulan ni, dua puluh ringgit dah boleh pasang. WhatsApp saya."
PROMO_CAP = "*Promo bulan ni*, *RM20* dah boleh pasang. WhatsApp saya."

V = {
    "IC01": ("tak-payah-beli-ais", "D", [
        ("Tak payah beli ais lagi.", "*Tak payah beli ais* lagi."),
        ("Coway ICON ICE ada dua saiz ais.", "Coway *ICON ICE* ada *2 saiz ais*."),
        ("Ais kecil siap lebih kurang dua belas minit.", "Ais kecil siap *±12 minit*."),
        ("Simpan ais sampai satu point satu kilogram, lebih kurang lima belas gelas.",
         "Simpan ais sampai *1.1 kg*, lebih kurang *15 gelas*."),
        ("Dua puluh ringgit dah boleh pasang, siap pasang dalam tiga hari bekerja. WhatsApp saya.",
         "*RM20* dah boleh pasang, siap pasang dalam *3 hari bekerja*. WhatsApp saya."),
    ]),
    "IC02": ("empat-warna-ais", "C", [
        ("Empat warna. Ais keluar sekali tekan.", "*4 warna*. Ais keluar *sekali tekan*."),
        ("Pilih Ice White, Ice Gray, Ice Blue, atau Ice Pink.", "Pilih *Ice White*, *Ice Gray*, *Ice Blue*, atau *Ice Pink*."),
        ("Air panas pun ada, dari empat puluh lima sampai sembilan puluh darjah.",
         "Air panas pun ada, dari *45* sampai *90°C*."),
        ("Nak sejuk atau suhu bilik, tekan ikut masa.", "Nak *sejuk* atau *suhu bilik*, tekan ikut masa."),
        (PROMO_VO, PROMO_CAP),
    ]),
    "IC03": ("panas-sejuk-ais-callout", "E", [
        ("Panas, sejuk, ais. Satu mesin je.", "*Panas, sejuk, ais*. Satu mesin je."),
        ("Tekan air panas, suhu boleh pilih ikut keperluan.", "Tekan air panas, *suhu boleh pilih* ikut keperluan."),
        ("Tekan ais kecil atau besar, terus jatuh dalam gelas.", "Tekan ais *kecil* atau *besar*, terus jatuh dalam gelas."),
        ("Air biasa pun ada, dengan isipadu seratus dua puluh lima hingga seribu mililiter.",
         "Air biasa pun ada, isipadu *125 hingga 1000 ml*."),
        (PROMO_VO, PROMO_CAP),
    ]),
    "AI01": ("panas-nak-ais", "D", [
        ("Panas macam ni, nak ais kan?", "Panas macam ni, *nak ais kan?*"),
        ("Coway Ice buat ais, air panas, sejuk, dan suhu bilik.", "Coway *AIS* buat *ais*, air *panas*, *sejuk*, dan *suhu bilik*."),
        ("Ais kosong perpuluhan tujuh kilogram, semua dalam satu.", "Ais *0.7 kg*, semua dalam satu."),
        ("Penapis RO, ada UV, dan dua warna pilihan.", "Penapis *RO*, ada *UV*, dan *2 warna* pilihan."),
        (PROMO_VO, PROMO_CAP),
    ]),
    "AI02": ("ais-sejuk-panas-premium", "H", [
        ("Ais, sejuk, panas. Satu mesin.", "*Ais, sejuk, panas*. Satu mesin."),
        ("Suhu bilik pun ada, jadi tak payah tukar mesin.", "*Suhu bilik* pun ada, jadi tak payah tukar mesin."),
        ("Coway Ice gabungkan penapis RO, UV, dan pembuat ais.", "Coway AIS gabungkan *RO*, *UV*, dan *pembuat ais*."),
        ("Pilih Pebble Gray atau Porcelain White untuk dapur.", "Pilih *Pebble Gray* atau *Porcelain White* untuk dapur."),
        (PROMO_VO, PROMO_CAP),
    ]),
    "AI03": ("tiga-sebab-ais-sendiri", "G", [
        ("Tiga sebab ais sendiri lagi senang.", "*3 sebab* ais sendiri lagi senang."),
        ("Satu, ais kosong perpuluhan tujuh kilogram bila nak minum sejuk.", "*Satu*, ais *0.7 kg* bila nak minum sejuk."),
        ("Dua, air panas, sejuk, dan suhu bilik ada sekali.", "*Dua*, air *panas, sejuk*, dan *suhu bilik* ada sekali."),
        ("Tiga, penapis RO dan UV dalam satu mesin.", "*Tiga*, penapis *RO* dan *UV* dalam satu mesin."),
        (PROMO_VO, PROMO_CAP),
    ]),
    "LP01": ("kenduri-ais-ada", "D", [
        ("Kenduri? Ais dah ada sendiri.", "*Kenduri?* Ais dah ada sendiri."),
        ("Coway Lucy Plus, satu kilogram ais ready setiap masa.", "Coway *Lucy Plus*, *1 KG ais* ready setiap masa."),
        ("Air panas, sejuk, dan suhu bilik pun ada sekali.", "Air *panas*, *sejuk*, dan *suhu bilik* pun ada sekali."),
        ("Penapis RO pun ada, ngam untuk rumah ramai orang.", "Penapis *RO* pun ada, ngam untuk *rumah ramai orang*."),
        (PROMO_VO, PROMO_CAP),
    ]),
    "LP02": ("tiga-sebab-rumah-besar", "G", [
        ("Tiga sebab Lucy Plus ngam untuk rumah besar.", "*3 sebab* Lucy Plus ngam untuk *rumah besar*."),
        ("Satu, ais satu kilogram untuk minuman sejuk.", "*Satu*, ais *1 kg* untuk minuman sejuk."),
        ("Dua, panas, sejuk, suhu bilik ada dalam satu mesin.", "*Dua*, *panas, sejuk, suhu bilik* dalam satu mesin."),
        ("Tiga, bentuk berdiri dan penapis RO untuk kegunaan rumah.", "*Tiga*, bentuk *berdiri* dan penapis *RO*."),
        (PROMO_VO, PROMO_CAP),
    ]),
    "LP03": ("dulu-beli-ais", "F", [
        ("Dulu, beli ais seplastik. Sekarang, tekan je.", "*Dulu*: beli ais seplastik. *Sekarang*: tekan je."),
        ("Lucy Plus buat ais satu kilogram bila nak minum sejuk.", "Lucy Plus buat ais *1 kg* bila nak minum sejuk."),
        ("Air panas, sejuk, dan suhu bilik semua ada.", "Air *panas*, *sejuk*, dan *suhu bilik* semua ada."),
        ("Berdiri, guna penapis RO, dan sesuai untuk rumah besar.", "*Berdiri*, guna penapis *RO*, sesuai untuk *rumah besar*."),
        (PROMO_VO, PROMO_CAP),
    ]),
}

STRUKTUR = {"C": "cincin-warna", "D": "minuman-ais", "E": "callout", "F": "dulu-sekarang",
            "G": "listicle", "H": "reveal-premium"}


def cues():
    c = {}
    for n in range(1, 6):
        c[f"l{n}"] = f"@0{n}"
        c[f"m{n}"] = f"@0{n}%45"
    c.update({"slam": "@01%25", "price": "@05%10", "badge": "@05%30", "btn": "@05%60"})
    return c


SFX = [["whoosh", "l1-0.1", .22], ["impact", "slam", .32],
       ["whoosh", "l2-0.12", .2], ["pop", "m2", .22, 900],
       ["whoosh", "l3-0.12", .2], ["pop", "m3", .22, 1000],
       ["whoosh", "l4-0.12", .2], ["pop", "m4", .22, 1100],
       ["whoosh", "l5-0.12", .24], ["impact", "price", .3], ["chaching", "badge", .3], ["pop", "btn", .3, 800]]


def main():
    for vid, (slug, st, rows) in V.items():
        d = ROOT / vid
        d.mkdir(exist_ok=True)
        lines = [{"id": f"0{i + 1}", "text": t, "cap": c} for i, (t, c) in enumerate(rows)]
        (d / "lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1) + "\n")
        spec = {"slug": slug, "player": "mg", "mg": f"wp-{STRUKTUR[st]}", "voice": VOICE, "style": STYLE,
                "bpm": 118, "cues": cues(), "sfx": SFX}
        sp = d / "spec.json"
        if sp.exists():  # kekalkan cue tambahan yang ditulis tangan
            old = json.loads(sp.read_text())
            spec["cues"] = {**spec["cues"], **old.get("cues", {})}
        sp.write_text(json.dumps(spec, ensure_ascii=False, indent=1) + "\n")
        print(vid, slug, st)


# ---------------- halaman index.html: konfigurasi babak untuk videos/lib/wp.js ----------------
IC = {k: {"src": f"../../assets/img/wp-semua-01/iconice-{k}.png", "h": 760} for k in ("white", "pink", "blue", "gray")}
AIS = {"src": "../../assets/img/wp-semua-01/ais-gray.png", "h": 800}
LUCY = {"src": "../../assets/img/wp-semua-01/lucyplus-full.png", "h": 1080}
BLUE = ["#7FD7FF", "#0B6FC0"]
RED, BLU, TEAL, YEL = "#F0533F", "#1E88E5", "#12A89A", "#F5A623"
ICLINE = [{**IC[k], "h": 470} for k in ("white", "pink", "blue", "gray")]

CFG = {
    "IC01": {"bg": BLUE, "product": IC["blue"], "lineup": ICLINE, "splat": [1], "scenes": [
        {"type": "hookIce", "text": "TAK PERLU|BELI AIS"},
        {"type": "hero", "title": "AIS KECIL|AIS BESAR", "sub": "Coway ICON ICE"},
        {"type": "timer", "title": "AIS KECIL SIAP", "to": 12, "prefix": "±", "unit": "MINIT", "bg": ["#9BE3FF", "#1593E6"]},
        {"type": "stat", "big": "1.1 KG", "sub": "±15 GELAS", "n": 15, "bg": ["#7FD7FF", "#0A63B5"]},
        {"type": "promo", "extra": "Siap pasang dalam 3 hari bekerja", "gap": 250, "uy": 1080}]},
    "IC02": {"bg": BLUE, "product": IC["gray"], "lineup": ICLINE, "scenes": [
        {"type": "ring", "span": 2, "title": "4 WARNA|SEKALI TEKAN", "h": 700, "at": ["@01", "@02%22", "@02%44", "@02%66"],
         "colors": [{"src": IC["white"]["src"], "name": "ICE WHITE", "bg": ["#FFFFFF", "#C9D3DE"], "ink": "#1F2A37"},
                    {"src": IC["gray"]["src"], "name": "ICE GRAY", "bg": ["#9AA3AD", "#3E454E"]},
                    {"src": IC["blue"]["src"], "name": "ICE BLUE", "bg": ["#CFE7FF", "#5C9EE0"], "ink": "#0B3F7A"},
                    {"src": IC["pink"]["src"], "name": "ICE PINK", "bg": ["#FFE1E6", "#E99AAA"], "ink": "#7A1F35"}]},
        {"type": "words", "words": [["AIR PANAS", RED], ["45–90°C", RED]], "product": IC["pink"], "bg": ["#FFB199", "#D9412B"], "wx": 380, "size": 96},
        {"type": "words", "words": [["SEJUK", BLU], ["SUHU BILIK", TEAL]], "product": IC["white"], "bg": ["#A8E6FF", "#1E88E5"], "wx": 380, "size": 96},
        {"type": "promo", "gap": 250, "uy": 1080}]},
    "IC03": {"bg": ["#6B7682", "#262C33"], "product": {**IC["gray"], "h": 900}, "lineup": ICLINE, "scenes": [
        {"type": "callout", "stay": True, "y": 800, "labels": [
            {"text": "PANAS", "ax": -.02, "ay": -.28, "lx": 170, "ly": 300, "col": RED, "ink": "#fff"},
            {"text": "SEJUK", "ax": .14, "ay": -.28, "lx": 900, "ly": 300, "col": BLU, "ink": "#fff"},
            {"text": "AIS", "ax": .0, "ay": .06, "lx": 870, "ly": 1330, "col": "#fff"}]},
        {"type": "callout", "stay": True, "keep": True, "y": 800, "labels": [
            {"text": "45 · 70 · 80 · 90°C", "ax": -.02, "ay": -.28, "lx": 540, "ly": 230, "col": RED, "ink": "#fff", "at": .2}]},
        {"type": "callout", "stay": True, "keep": True, "y": 800, "labels": [
            {"text": "AIS KECIL", "ax": -.06, "ay": .06, "lx": 230, "ly": 1330, "col": "#fff", "at": .15},
            {"text": "AIS BESAR", "ax": .06, "ay": .06, "lx": 850, "ly": 1330, "col": "#fff", "at": .6}]},
        {"type": "callout", "stay": True, "keep": True, "y": 800, "labels": [
            {"text": "AIR BIASA", "ax": .05, "ay": -.28, "lx": 840, "ly": 230, "col": TEAL, "ink": "#fff", "at": .1},
            {"text": "125–1000 ML", "ax": .2, "ay": -.28, "lx": 540, "ly": 1330, "col": "#fff", "at": .6}]},
        {"type": "promo", "gap": 250, "uy": 1080, "bg": ["#4FC3F7", "#0B4DA2"]}]},
    "AI01": {"bg": ["#5A6472", "#1D2229"], "product": AIS, "splat": [1], "scenes": [
        {"type": "hookIce", "text": "NAK AIS|KAN?", "bg": ["#FFC46B", "#F0592A"]},
        {"type": "words", "words": [["AIS", "#29B6F6"], ["PANAS", RED], ["SEJUK", BLU], ["BILIK", TEAL]], "gap": 175, "wy": 470, "size": 100, "h": 744, "px": 790},
        {"type": "hero", "title": "AIS 0.7 KG", "sub": "semua dalam satu"},
        {"type": "words", "words": [["RO", "#0B4DA2"], ["UV", "#6A3FD8"], ["2 WARNA", "#37474F"]], "size": 104},
        {"type": "promo", "lineup": [{**AIS, "h": 700}], "uy": 1050, "bg": ["#5A6472", "#151A20"]}]},
    "AI02": {"bg": ["#2B3038", "#0E1114"], "product": AIS, "scenes": [
        {"type": "photo", "src": "ais-ice-glass.jpg", "words": ["AIS · SEJUK · PANAS", "satu mesin"], "w": 700, "size": 78, "kb": [80, 0, 1.15, -60, 0, 1.3]},
        {"type": "photo", "src": "ais-ice-hand.jpg", "words": ["SUHU BILIK", "pun ada"], "kb": [0, 0, 1.1, -80, -40, 1.25]},
        {"type": "photo", "src": "ais-filters.jpg", "words": ["RO · UV", "PEMBUAT AIS"], "kb": [0, 60, 1.05, 0, -40, 1.2]},
        {"type": "photo", "src": "ais-duo.jpg", "words": ["PEBBLE GRAY", "PORCELAIN WHITE"], "at": [.1, .55], "kb": [620, 0, 1.0, -620, 0, 1.0]},
        {"type": "promo", "lineup": [{**AIS, "h": 700}], "uy": 1050, "bg": ["#5A6472", "#151A20"]}]},
    "AI03": {"bg": BLUE, "product": {**AIS, "h": 720}, "scenes": [
        {"type": "card", "title": "3 SEBAB|AIS SENDIRI|LAGI SENANG", "bg": ["#FFD36B", "#F08A1C"], "ty": 1320, "tsize": 100, "y": 700, "h": 600},
        {"type": "photo", "src": "ais-ice-glass.jpg", "words": ["1 · AIS 0.7 KG", "bila nak minum sejuk"], "w": 950, "size2": 62, "size": 84, "kb": [0, 0, 1.06, 0, -50, 1.2]},
        {"type": "photo", "src": "ais-flow-panel-close.jpg", "words": ["2 · PANAS · SEJUK", "SUHU BILIK"], "w": 950, "size2": 62, "size": 84, "kb": [-30, 60, 1.1, 30, 0, 1.22]},
        {"type": "photo", "src": "ais-filters.jpg", "words": ["3 · RO + UV", "dalam satu mesin"], "w": 950, "size2": 62, "size": 84, "kb": [0, 60, 1.05, 0, -40, 1.2]},
        {"type": "promo", "lineup": [{**AIS, "h": 700}], "uy": 1050}]},
    "LP01": {"bg": ["#F3D9C8", "#B98C72"], "product": LUCY, "splat": [1], "scenes": [
        {"type": "hookIce", "text": "KENDURI?", "sub": "Ais dah ada sendiri", "size": 170},
        {"type": "photo", "src": "lucy-flow-dining.jpg", "words": ["1 KG AIS", "ready setiap masa"], "w": 950, "size2": 62, "size": 96, "kb": [0, 40, 1.06, 0, -40, 1.2]},
        {"type": "photo", "src": "lucy-flow-glass.jpg", "words": ["PANAS · SEJUK", "SUHU BILIK"], "w": 950, "size2": 62, "size": 88, "kb": [30, 0, 1.15, -30, -40, 1.28]},
        {"type": "photo", "src": "lucy-flow-dining2.jpg", "words": ["PENAPIS RO", "ngam rumah ramai orang"], "w": 950, "size2": 62, "size": 84, "kb": [0, 0, 1.08, 0, -50, 1.22]},
        {"type": "promo", "lineup": [{**LUCY, "h": 1000}], "ux": 270, "uy": 1000, "tx": 710, "ts": .68, "ty": 90}]},
    "LP02": {"bg": BLUE, "product": {**LUCY, "h": 900}, "scenes": [
        {"type": "card", "title": "3 SEBAB|RUMAH BESAR", "tag": "COWAY LUCY PLUS", "bg": ["#FFD36B", "#F08A1C"], "y": 760, "x": 540, "ty": 1340},
        {"type": "card", "n": "1", "title": "AIS 1 KG", "bg": ["#8FE3FF", "#1593E6"], "x": 700, "y": 760, "seed": 1},
        {"type": "card", "n": "2", "title": "3 SUHU", "chips": ["PANAS", "SEJUK", "SUHU BILIK"], "bg": ["#FF9F7A", "#E0432E"], "ink": "#C2321F",
         "x": 760, "y": 760, "cx": 270, "cy": 560, "ice": 4, "seed": 2},
        {"type": "card", "n": "3", "title": "BERDIRI + RO", "bg": ["#A99BFF", "#4B32C8"], "ink": "#4B32C8", "x": 700, "y": 760, "seed": 3},
        {"type": "promo", "lineup": [{**LUCY, "h": 1000}], "ux": 270, "uy": 1000, "tx": 710, "ts": .68, "ty": 90}]},
    "LP03": {"bg": ["#9BE3FF", "#1B7FD0"], "product": {**LUCY, "h": 900}, "scenes": [
        {"type": "split", "y": 860, "leftSub": "beli ais seplastik", "rightSub": "tekan je"},
        {"type": "hero", "x": 330, "y": 830, "h": 1120, "title": "AIS|1 KG", "sub": "bila nak sejuk", "tx": 760, "ty": 760, "tsize": 130},
        {"type": "words", "words": [["PANAS", RED], ["SEJUK", BLU], ["SUHU BILIK", TEAL]], "px": 820, "py": 830, "h": 900, "wx": 380, "size": 96,
         "bg": ["#FFE7D6", "#E3A07C"]},
        {"type": "words", "words": [["BERDIRI", "#6D4C41"], ["RO", "#0B4DA2"], ["RUMAH BESAR", YEL]], "px": 820, "py": 830, "h": 900, "wx": 380, "size": 92},
        {"type": "promo", "lineup": [{**LUCY, "h": 1000}], "ux": 270, "uy": 1000, "tx": 710, "ts": .68, "ty": 90}]},
}

PAGE = """<!DOCTYPE html>
<html lang="ms"><head><meta charset="utf-8"><title>{vid} · {mg}</title>
<!-- Dijana oleh videos/wp_batch.py (jangan edit tangan). Enjin: videos/lib/wp.js -->
<style>
@font-face {{ font-family: Pop; font-weight: 500; src: url(../../assets/fonts/Poppins-Medium.ttf); }}
@font-face {{ font-family: Pop; font-weight: 600; src: url(../../assets/fonts/Poppins-SemiBold.ttf); }}
@font-face {{ font-family: Pop; font-weight: 700; src: url(../../assets/fonts/Poppins-Bold.ttf); }}
@font-face {{ font-family: Pop; font-weight: 800; src: url(../../assets/fonts/Poppins-ExtraBold.ttf); }}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #0B4DA2; }}
#stage {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #0B4DA2; }}
.layer, .bgl {{ position: absolute; inset: 0; }}
.bgl {{ opacity: 0; }}
.a {{ position: absolute; left: 0; top: 0; white-space: nowrap; will-change: transform, opacity; }}
#chrome .el {{ position: absolute; }}
#logo {{ left: 60px; top: 70px; width: 210px; }}
#cap {{ left: 0; width: 1080px; top: 1520px; height: 170px; display: flex; align-items: center; justify-content: center; padding: 0 70px; }}
#capText {{ display: inline-block; background: rgba(255,255,255,.96); color: #10233F; font: 800 50px/1.18 Pop; text-align: center;
  padding: 12px 30px 16px; border-radius: 18px; box-shadow: 0 10px 30px rgba(0,0,0,.18); }}
#capText b {{ color: #0B8FD8; font-weight: 800; }}
#fine {{ left: 0; width: 1080px; top: 1790px; text-align: center; font: 500 26px Pop; color: rgba(255,255,255,.9); text-shadow: 0 2px 8px rgba(0,0,0,.35); }}
</style></head>
<body><div id="stage">
<svg width="0" height="0" style="position:absolute"><defs id="defs"></defs></svg>
<div id="chrome" class="layer">
  <img id="logo" class="el" src="../../assets/img/neon-mg-01/coway-logo-white.png">
  <div class="el" id="cap"><div id="capText"></div></div>
  <div class="el" id="fine"></div>
</div>
</div>
<script src="timing.js"></script>
<script src="../lib/engine.js"></script>
<script src="../lib/mg.js"></script>
<script src="../lib/wp.js"></script>
<script>
const CFG = {cfg};
window.READY = Promise.all([
  document.fonts.load('800 100px Pop'), document.fonts.load('700 60px Pop'), document.fonts.load('600 40px Pop'), document.fonts.load('500 24px Pop'),
]).then(() => WP.start(CFG));
</script>
</body></html>
"""


def pages():
    for vid, cfg in CFG.items():
        cfg = {**cfg, "fine": "*Promo bulan ni. Tertakluk terma & syarat."}
        mg = json.loads((ROOT / vid / "spec.json").read_text())["mg"]
        (ROOT / vid / "index.html").write_text(PAGE.format(vid=vid, mg=mg, cfg=json.dumps(cfg, ensure_ascii=False, indent=1)))


if __name__ == "__main__":
    main()
    pages()
