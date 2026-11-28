"""wp-semua-01: Neo Plus & Ombak ikut gaya rujukan TikTok (projek/wp-semua-01/skrip-gaya-rujukan.md).

Guna enjin & templat halaman yang sama dengan batch 1 (videos/wp_batch.py, videos/lib/wp.js).
Enjin wp.js terima 5 baris VO, jadi baris CTA skrip (baris 5 + 6 dalam NP01) digabung jadi satu.

    python3 videos/wp_np_batch.py            # tulis lines.json, spec.json, index.html
    python3 videos/build_video.py NP01 --tts
"""
import json

from wp_batch import PAGE, ROOT, SFX, VOICE, cues

# Arahan suara: nada borak macam video rujukan (bukan baca iklan), laju sederhana.
STYLE = ("Say in Malaysian Malay, as a friendly young man casually telling a friend on TikTok, "
         "conversational and fairly quick, smiling, natural pauses at commas")

V = {
    "NP01": ("panas-boleh-sejuk-boleh", "A", [
        ("Nak air panas boleh, air sejuk boleh.", "Nak air *panas* boleh, air *sejuk* boleh."),
        ("Air suhu bilik pun boleh, semua dari satu mesin je.", "Air *suhu bilik* pun boleh, semua dari *satu mesin* je."),
        ("Sebab Coway Neo Plus ni memang dah ada tiga suhu, and dia guna penapis RO.",
         "Sebab Coway *Neo Plus* ni memang dah ada *3 suhu*, and dia guna penapis *RO*."),
        ("Lagi satu, dia ada Eco Mode untuk masa mesin tak guna.", "Lagi satu, dia ada *Eco Mode* untuk masa mesin tak guna."),
        ("So kalau nak pasang, promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya, saya uruskan sampai siap pasang.",
         "So kalau nak pasang, promo bulan ni *RM20* dah boleh pasang. *WhatsApp saya*, saya uruskan sampai siap pasang."),
    ]),
}

NEO = {"src": "../../assets/img/wp-semua-01/neoplus-front.png", "h": 900}
RED, BLU, TEAL, GREEN, NAVY = "#F0533F", "#1E88E5", "#12A89A", "#2E9E5B", "#0B4DA2"

CFG = {
    "NP01": {"bg": ["#7FD7FF", "#0B6FC0"], "product": NEO, "scenes": [
        {"type": "words", "words": [["PANAS BOLEH", RED], ["SEJUK BOLEH", BLU]], "at": ["@%5", "@%50"],
         "wx": 540, "wy": 330, "gap": 200, "size": 100, "px": 540, "py": 1060, "h": 760},
        {"type": "photo", "src": "neoplus-dapur.jpg", "words": ["BILIK PUN BOLEH", "satu mesin je"], "w": 950, "size": 96, "size2": 66,
         "at": [.1, .5], "kb": [60, 0, 1.08, -40, -30, 1.2]},
        {"type": "photo", "src": "neoplus-panel.jpg", "words": ["3 SUHU", "PENAPIS RO"], "w": 950, "size": 110, "size2": 96,
         "at": [.25, .7], "kb": [0, 40, 1.05, 0, -40, 1.18]},
        {"type": "words", "words": [["ECO MODE", GREEN], ["MASA TAK GUNA", "#37474F"]], "at": ["@%25", "@%55"],
         "wx": 540, "wy": 330, "gap": 200, "size": 96, "px": 540, "py": 1060, "h": 760, "bg": ["#C8F2D4", "#2E9E5B"]},
        {"type": "promo", "lineup": [{**NEO, "h": 680}], "uy": 1030, "ice": 0}]},
}


def main():
    for vid, (slug, st, rows) in V.items():
        d = ROOT / vid
        d.mkdir(exist_ok=True)
        lines = [{"id": f"0{i + 1}", "text": t, "cap": c} for i, (t, c) in enumerate(rows)]
        (d / "lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1) + "\n")
        spec = {"slug": slug, "player": "mg", "mg": "wp-rujukan-tiktok", "voice": VOICE, "style": STYLE,
                "bpm": 118, "cues": cues(), "sfx": SFX}
        sp = d / "spec.json"
        if sp.exists():
            spec["cues"] = {**spec["cues"], **json.loads(sp.read_text()).get("cues", {})}
        sp.write_text(json.dumps(spec, ensure_ascii=False, indent=1) + "\n")
        cfg = {**CFG[vid], "fine": "*Promo bulan ni. Tertakluk terma & syarat."}
        (d / "index.html").write_text(PAGE.format(vid=vid, mg=spec["mg"], cfg=json.dumps(cfg, ensure_ascii=False, indent=1)))
        print(vid, slug, st)


if __name__ == "__main__":
    main()
