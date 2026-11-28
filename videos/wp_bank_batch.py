"""Bank motion graphic MG21–MG30: 10 video sampel explainer (projek wp-semua-01, gaya skrip rujukan TikTok).

Setiap video = satu gaya baru dari .claude/skills/coway-video/formats/bank-mg.md.
Enjin: videos/lib/wp.js (masa, kapsyen, lapisan) + videos/lib/wp2.js (babak gaya baru).
Satu babak gaya (span 4) meliputi baris 01–04; baris 05 = kad promo gaya itu sendiri.

    python3 videos/wp_bank_batch.py              # tulis lines.json, spec.json, index.html
    python3 videos/build_video.py NP02 --tts     # VO (Gemini, suara Orus)
"""
import json

from wp_batch import ROOT, SFX, VOICE, cues

STYLE = ("Say in Malaysian Malay, as a friendly young man casually telling a friend on TikTok, "
         "conversational and fairly quick, smiling, natural pauses at commas")
PROMO = ("Promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya.",
         "Promo bulan ni *RM20* dah boleh pasang. *WhatsApp saya*.")

# id: (slug, kod MG, gaya, baris VO [(text, cap)])
V = {
    "NP02": ("check-tiga-benda-bandul", "MG21", "bandul", [
        ("Ada budak kecik kat rumah? Check tiga benda ni.", "Ada *budak kecik* kat rumah? Check *3 benda* ni."),
        ("Satu, air panas dia ada child lock tau, so kalau budak tertekan, air panas tak terus keluar.",
         "Satu, air panas dia ada *child lock* tau, so kalau budak tertekan, air panas *tak terus keluar*."),
        ("Dua, nak panas, sejuk ataupun suhu bilik, semua ada dalam satu mesin.",
         "Dua, nak *panas*, *sejuk* ataupun *suhu bilik*, semua ada dalam *satu mesin*."),
        ("Tiga, dia ada Eco Mode untuk masa mesin tak guna.", "Tiga, dia ada *Eco Mode* untuk masa mesin tak guna."),
        ("Coway Neo Plus ni, promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya.",
         "Coway *Neo Plus* ni, promo bulan ni *RM20* dah boleh pasang. *WhatsApp saya*."),
    ]),
    "OM01": ("panas-sejuk-bilik-teks-keluar", "MG22", "pancut", [
        ("Air panas Ombak ni tiga perpuluhan empat liter.", "Air panas *Ombak* ni *3.4 liter*."),
        ("Manakala air sejuk dia dua perpuluhan tiga liter, dan suhu bilik tujuh perpuluhan lapan liter.",
         "Manakala air sejuk dia *2.3 liter*, dan suhu bilik *7.8 liter*."),
        ("So nak bancuh kopi, isi botol, ataupun minum terus, semua dari satu mesin.",
         "So nak bancuh *kopi*, isi *botol*, ataupun *minum terus*, semua dari satu mesin."),
        ("Lagi satu, kalau korang nak, boleh tambah penapis mineral.", "Lagi satu, kalau korang nak, boleh tambah *penapis mineral*."),
        PROMO,
    ]),
    "OM02": ("air-panas-tak-cukup-ledakan", "MG23", "ledakan", [
        ("Air panas selalu tak cukup kat rumah?", "Air panas selalu *tak cukup* kat rumah?"),
        ("Kena cuba Coway Ombak ni. Sebab apa?", "Kena cuba Coway *Ombak* ni. *Sebab apa?*"),
        ("Sebab tangki air panas dia tiga perpuluhan empat liter, sekali isi.", "Sebab tangki air panas dia *3.4 liter*, sekali isi."),
        ("Air sejuk pun ada dua perpuluhan tiga liter, dan suhu bilik tujuh perpuluhan lapan liter.",
         "Air sejuk pun ada *2.3 liter*, dan suhu bilik *7.8 liter*."),
        ("So kalau rumah ramai orang, promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya.",
         "So kalau rumah ramai orang, promo bulan ni *RM20* dah boleh pasang. *WhatsApp saya*."),
    ]),
    "NP03": ("bajet-ketat-kira-kos", "MG24", "kirakos", [
        ("Nak penapis air tiga suhu, tapi bajet ketat?", "Nak penapis air *3 suhu*, tapi *bajet ketat?*"),
        ("Korang boleh tengok Coway Neo Plus ni, sebab promo bulan ni dua puluh ringgit dah boleh pasang.",
         "Korang boleh tengok Coway *Neo Plus* ni, sebab promo bulan ni *RM20* dah boleh pasang."),
        ("Dia ada panas, sejuk, suhu bilik, and guna penapis RO.", "Dia ada *panas*, *sejuk*, *suhu bilik*, and guna penapis *RO*."),
        ("Bila dah pasang, juruteknik HEART datang servis kat rumah ikut jadual.",
         "Bila dah pasang, juruteknik *HEART* datang *servis kat rumah* ikut jadual."),
        ("Kalau nak, WhatsApp saya sekarang, sebab promo ni untuk bulan ni je.",
         "Kalau nak, *WhatsApp saya* sekarang, sebab promo ni untuk *bulan ni je*."),
    ]),
    "V313": ("rumah-ramai-orang-paperclip", "MG25", "paperclip", [
        ("Rumah ramai orang, air minum cepat habis?", "Rumah *ramai orang*, air minum *cepat habis?*"),
        ("Kalau macam tu, korang kena tengok Coway Villaem 3 ni, sebab jumlah tangki dia sebelas perpuluhan empat liter.",
         "Kalau macam tu, korang kena tengok Coway *Villaem 3* ni, sebab jumlah tangki dia *11.4 liter*."),
        ("Air suhu bilik enam perpuluhan satu liter, air panas dua perpuluhan tujuh, and air sejuk dua perpuluhan enam liter.",
         "Air suhu bilik *6.1 liter*, air panas *2.7*, and air sejuk *2.6 liter*."),
        ("Lagi satu, dia guna penapis RO, dan ada UV sekali.", "Lagi satu, dia guna penapis *RO*, dan ada *UV* sekali."),
        ("So kalau rumah korang ramai orang, promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya.",
         "So kalau rumah korang ramai orang, promo bulan ni *RM20* dah boleh pasang. *WhatsApp saya*."),
    ]),
    "OM03": ("geng-kopi-objek-dalam-kata", "MG26", "objekkata", [
        ("Geng kopi, kena check tiga benda ni.", "*Geng kopi*, kena check *3 benda* ni."),
        ("Satu, air panas dia tiga perpuluhan empat liter, so bancuh banyak cawan pun boleh.",
         "Satu, air panas dia *3.4 liter*, so bancuh *banyak cawan* pun boleh."),
        ("Dua, nak kopi ais, air sejuk dia ada dua perpuluhan tiga liter.", "Dua, nak *kopi ais*, air sejuk dia ada *2.3 liter*."),
        ("Tiga, kalau nak, boleh tambah penapis mineral.", "Tiga, kalau nak, boleh tambah *penapis mineral*."),
        ("Coway Ombak ni, promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya.",
         "Coway *Ombak* ni, promo bulan ni *RM20* dah boleh pasang. *WhatsApp saya*."),
    ]),
    "DZ01": ("dapur-kecik-kolaj", "MG27", "kolaj", [
        ("Dapur kecik, tapi nak air panas?", "Dapur *kecik*, tapi nak *air panas?*"),
        ("Korang boleh tengok Coway Dazzie ni, sebab badan dia memang kecik, tak makan ruang.",
         "Korang boleh tengok Coway *Dazzie* ni, sebab badan dia memang *kecik*, tak makan ruang."),
        ("Tekan je, air panas terus keluar, tak payah tunggu cerek lagi.", "*Tekan je*, air panas *terus keluar*, tak payah tunggu cerek lagi."),
        ("Lagi satu, dia ada lima warna, Peach Pink, Mint Green, Ciel Blue, Pebble Gray dan Porcelain White.",
         "Lagi satu, dia ada *5 warna*, Peach Pink, Mint Green, Ciel Blue, Pebble Gray dan Porcelain White."),
        ("So kalau berkenan, promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya.",
         "So kalau berkenan, promo bulan ni *RM20* dah boleh pasang. *WhatsApp saya*."),
    ]),
    "V312": ("empat-puluh-lapan-tetapan-aurora", "MG28", "aurora", [
        ("Suhu air nak lain-lain setiap kali?", "Suhu air nak *lain-lain* setiap kali?"),
        ("Coway Villaem 3 ni ada empat puluh lapan tetapan suhu dan isipadu, korang pilih je kat panel sentuh.",
         "Coway *Villaem 3* ni ada *48 tetapan* suhu dan isipadu, korang pilih je kat *panel sentuh*."),
        ("Sebab tu nak bancuh kopi ke, isi botol ke, tak payah agak-agak lagi.",
         "Sebab tu nak bancuh *kopi* ke, isi *botol* ke, *tak payah agak-agak* lagi."),
        ("And dia guna penapis RO dengan UV, dalam dua warna, Pebble Gray dan Porcelain White.",
         "And dia guna penapis *RO* dengan *UV*, dalam *2 warna*, Pebble Gray dan Porcelain White."),
        PROMO,
    ]),
    "CN03": ("air-paip-rumah-sewa-hud", "MG29", "hud", [
        ("Air paip rumah sewa, berani minum?", "Air paip *rumah sewa*, *berani minum?*"),
        ("Kalau tak yakin, korang boleh pasang Coway Cinnamon ni, sebab dia guna penapis RO.",
         "Kalau tak yakin, korang boleh pasang Coway *Cinnamon* ni, sebab dia guna penapis *RO*."),
        ("Dia air suhu bilik je, dengan tangki lima liter.", "Dia air *suhu bilik* je, dengan tangki *5 liter*."),
        ("Nak ambil air pun senang, tekan butang dua ratus lima puluh, lima ratus ataupun seribu mililiter.",
         "Nak ambil air pun senang, tekan butang *250*, *500* ataupun *1000 ml*."),
        PROMO,
    ]),
    "GZ01": ("dapur-nampak-lain-line-art", "MG30", "lineart", [
        ("Nak dapur nampak lain sikit?", "Nak dapur nampak *lain sikit?*"),
        ("Coway Glaze ni badan dia rupa kaca berkilat, so letak kat mana pun nampak kemas.",
         "Coway *Glaze* ni badan dia rupa *kaca berkilat*, so letak kat mana pun nampak *kemas*."),
        ("Dalam tu, dia guna penapis RO, and ada air panas, sejuk dan suhu bilik.",
         "Dalam tu, dia guna penapis *RO*, and ada air *panas*, *sejuk* dan *suhu bilik*."),
        ("Jadi cantik dapat, nak minum air pun senang.", "Jadi *cantik* dapat, nak minum air pun *senang*."),
        PROMO,
    ]),
}

IMG = "../../assets/img/wp-semua-01/"
NEO = {"src": IMG + "neoplus-front.png", "h": 600}
OMB = {"src": IMG + "ombak-front.png", "h": 820}
V3 = {"src": IMG + "villaem3-front.png", "h": 640}
LIGHT_FINE = "#fine{color:#55617A;text-shadow:none}"
CFG = {
    "NP02": {"base": "#FFE8D6", "logo": "neon-mg-01/coway-logo-blue.png", "css": LIGHT_FINE, "product": NEO, "scenes": [
        {"type": "bandul", "span": 4, "swaps": ["@01", "@01%50", "@02", "@03", "@04"], "wy": 470,
         "words": ['<span style="color:#F0533F">ADA BUDAK</span><br>KECIK?', 'CHECK<br><span style="color:#F0533F">3 BENDA</span>',
                   '<span style="color:#F0533F">1</span> CHILD<br>LOCK', '<span style="color:#F0533F">2</span> · 3<br>SUHU',
                   '<span style="color:#F0533F">3</span> · ECO<br>MODE'],
         "colors": ["#FFE8D6", "#FFF1B8", "#D6EEFF", "#DDF5DC", "#EEE3FF"]},
        {"type": "end2", "product": {**NEO, "h": 640}, "theme": {"bg": "#FFE8D6", "ink": "#14213D", "rmFont": "400 300px/1 Anton",
         "pill": "#14213D", "pillInk": "#FFE8D6", "bar": "#F0533F"}}]},
    "OM01": {"base": "#9FDCF7", "logo": "neon-mg-01/coway-logo-blue.png", "css": LIGHT_FINE, "product": OMB, "scenes": [
        {"type": "pancut", "span": 4, "nx": -0.12, "ny": 0.15, "items": [
            {"s": "3.4 L", "col": "#FF6B4A", "deep": "#B8341C", "size": 230, "in": "@01%10", "out": "@02", "x": 540, "y": 360},
            {"s": "AIR PANAS", "col": "#FF6B4A", "deep": "#B8341C", "size": 110, "in": "@01%40", "out": "@02", "x": 540, "y": 560},
            {"s": "2.3 L", "col": "#3FA2F7", "deep": "#14599E", "size": 190, "in": "@02%8", "out": "@03", "x": 290, "y": 360},
            {"s": "SEJUK", "col": "#3FA2F7", "deep": "#14599E", "size": 100, "in": "@02%22", "out": "@03", "x": 290, "y": 530},
            {"s": "7.8 L", "col": "#16C2AE", "deep": "#0B7568", "size": 190, "in": "@02%55", "out": "@03", "x": 790, "y": 360},
            {"s": "BILIK", "col": "#16C2AE", "deep": "#0B7568", "size": 100, "in": "@02%68", "out": "@03", "x": 790, "y": 530},
            {"s": "KOPI", "col": "#B0743F", "deep": "#5E3A1A", "size": 140, "in": "@03%10", "out": "@04", "x": 270, "y": 380},
            {"s": "BOTOL", "col": "#3FA2F7", "deep": "#14599E", "size": 140, "in": "@03%35", "out": "@04", "x": 800, "y": 380},
            {"s": "MINUM", "col": "#16C2AE", "deep": "#0B7568", "size": 140, "in": "@03%60", "out": "@04", "x": 540, "y": 560},
            {"s": "+ MINERAL", "col": "#2FBF71", "deep": "#14743F", "size": 160, "in": "@04%15", "out": "@05", "x": 540, "y": 380},
            {"s": "PILIHAN", "col": "#2FBF71", "deep": "#14743F", "size": 100, "in": "@04%45", "out": "@05", "x": 540, "y": 560}]},
        {"type": "end2", "product": {**OMB, "h": 700}, "theme": {"bg": "radial-gradient(120% 80% at 50% 70%,#E9F8FF 0%,#9FDCF7 100%)",
         "ink": "#FF6B4A", "rmFont": "400 300px/1 Anton", "rmCss": "text-shadow:0 3px 0 #B8341C,0 6px 0 #B8341C,0 9px 0 #B8341C,0 12px 0 #B8341C,0 15px 0 #B8341C,0 30px 30px rgba(0,40,80,.25)",
         "pill": "#0B4DA2", "pillInk": "#fff", "bar": "#16C2AE"}}]},
    "OM02": {"base": "#24120B", "product": OMB, "scenes": [
        {"type": "ledakan", "span": 4, "h": 860},
        {"type": "end2", "product": {**OMB, "h": 700}, "theme": {"bg": "radial-gradient(110% 70% at 50% 45%,#8FDBFF 0%,#0B5FB0 100%)"}}]},
    "NP03": {"base": "#0A1F4D", "product": NEO, "scenes": [
        {"type": "kirakos", "span": 4, "h": 620},
        {"type": "end2", "product": {**NEO, "h": 640}, "theme": {"bg": "radial-gradient(110% 70% at 50% 40%,#2E6BD9 0%,#0A1F4D 100%)", "rmFont": "400 300px/1 Anton"}}]},
    "V313": {"base": "#F3EEE4", "logo": "neon-mg-01/coway-logo-blue.png", "css": LIGHT_FINE + "#capText{border-radius:4px;box-shadow:0 8px 0 rgba(28,42,68,.15)}", "product": V3, "scenes": [
        {"type": "paperclip", "span": 4, "photo": IMG + "villaem3-duo.jpg"},
        {"type": "end2", "photo": '<div style="background:#fff;padding:22px 22px 90px;box-shadow:0 30px 40px rgba(0,0,0,.2)"><div style="width:440px;height:440px;background:url(' + IMG + 'villaem3-duo.jpg) center/cover"></div><div style="font:52px/1 Pacifico;color:#1C2A44;text-align:center;margin-top:20px">Coway Villaem 3</div></div>',
         "pr": -3, "py": 975, "theme": {"bg": "#F3EEE4;background-image:linear-gradient(rgba(60,90,140,.09) 2px,transparent 2px),linear-gradient(90deg,rgba(60,90,140,.09) 2px,transparent 2px);background-size:60px 60px",
         "ink": "#D2402B", "rmFont": "400 300px/1 Anton", "pill": "#FFE98A", "pillInk": "#1C2A44", "bar": "#1C2A44", "r": 4}}]},
}

AURORA_STATIC = ('<div style="width:1080px;height:1920px;position:relative;overflow:hidden">'
  '<div style="position:absolute;left:-200px;top:150px;width:1300px;height:1300px;border-radius:50%;background:radial-gradient(#00E0C6,rgba(0,224,198,0) 65%);filter:blur(60px)"></div>'
  '<div style="position:absolute;left:250px;top:700px;width:1300px;height:1300px;border-radius:50%;background:radial-gradient(#7A5CFF,rgba(122,92,255,0) 65%);filter:blur(60px)"></div></div>')
GLASS = "background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.35);backdrop-filter:blur(28px)"
CFG.update({
    "OM03": {"base": "#ECECEC", "logo": "neon-mg-01/coway-logo-blue.png", "css": LIGHT_FINE, "product": OMB, "scenes": [
        {"type": "objekkata", "span": 4, "y0": 290, "gap": 190, "py": 1190, "items": [
            {"at": "@02%15", "a": "3.4 L panas", "b": "bancuh banyak cawan pun boleh"},
            {"at": "@03%10", "a": "2.3 L sejuk", "b": "untuk kopi ais"},
            {"at": "@04%15", "a": "penapis mineral", "b": "pilihan, kalau nak"}]},
        {"type": "end2", "product": {**OMB, "h": 700}, "theme": {"bg": "#ECECEC;background-image:linear-gradient(rgba(0,0,0,.05) 2px,transparent 2px),linear-gradient(90deg,rgba(0,0,0,.05) 2px,transparent 2px);background-size:120px 120px",
         "ink": "#111", "pill": "#111", "pillInk": "#ECECEC", "bar": "#04A4E4", "tilt": 0, "r": 999}}]},
    "DZ01": {"base": "#F4E4D4", "logo": "neon-mg-01/coway-logo-blue.png", "css": LIGHT_FINE + "#capText{font-family:Lilita;font-weight:400;border-radius:8px}",
             "scenes": [
        {"type": "kolaj", "span": 4, "photo1": IMG + "dazzie-pink.jpg", "photo2": IMG + "dazzie-blue.jpg",
         "swatches": [["PEACH PINK", "#F4C3C0"], ["MINT GREEN", "#BFE3CC"], ["CIEL BLUE", "#BCD6EC"], ["PEBBLE GRAY", "#8E949B"], ["PORCELAIN WHITE", "#F7F5F0"]]},
        {"type": "end2", "photo": '<div style="position:relative;background:#fff;padding:16px;box-shadow:0 24px 30px rgba(80,50,20,.25)"><div style="width:460px;height:520px;background:url(' + IMG + 'dazzie-pink.jpg) 35% center/cover"></div></div>',
         "pr": -4, "py": 1010, "theme": {"bg": "#F4E4D4;background-image:radial-gradient(rgba(120,80,40,.08) 2px,transparent 2.5px);background-size:26px 26px",
         "ink": "#23324D", "rmFont": "400 290px/1 Lilita", "preFont": "400 58px/1 Lilita", "barFont": "400 70px/1 Lilita", "pill": "#BFE3D0", "pillInk": "#23324D", "bar": "#F2A7B5"}}]},
    "V312": {"base": "#060A1C", "css": "#capText{background:rgba(255,255,255,.14);color:#fff;border:2px solid rgba(255,255,255,.35);backdrop-filter:blur(20px)}#capText b{color:#9AF7FF}", "product": V3, "scenes": [
        {"type": "aurora", "span": 4, "panel": IMG + "villaem3-panel.jpg", "duo": IMG + "villaem3-duo.jpg"},
        {"type": "end2", "photo": '<div style="' + GLASS + ';border-radius:40px;padding:18px"><div style="width:700px;height:470px;border-radius:26px;background:url(' + IMG + 'villaem3-duo.jpg) center/cover"></div></div>',
         "py": 1020, "theme": {"bg": "#060A1C", "deco": AURORA_STATIC, "tilt": 0,
         "rmCss": "background:linear-gradient(180deg,#fff 10%,#9AF7FF 55%,#B79BFF 100%);-webkit-background-clip:text;background-clip:text;color:transparent",
         "pill": "rgba(255,255,255,.14)", "pillInk": "#fff", "preCss": "border:2px solid rgba(255,255,255,.4)", "bar": "#7A5CFF", "r": 999}}]},
    "CN03": {"base": "#03141A", "css": "#capText{background:rgba(3,20,26,.85);color:#3DF5D2;border:3px solid #3DF5D2;border-radius:0;font-family:Bebas;font-weight:400;font-size:62px;letter-spacing:.05em}#capText b{color:#FFB547;font-weight:400}",
             "scenes": [
        {"type": "hud", "span": 4, "photo": IMG + "cinnamon-front.jpg"},
        {"type": "end2", "photo": '<div style="position:relative;width:560px;height:560px;padding:20px;border:0"><div style="width:520px;height:520px;background:url(' + IMG + 'cinnamon-front.jpg) center/cover;filter:saturate(.8)"></div><svg width="560" height="560" viewBox="0 0 560 560" style="position:absolute;inset:0"><g fill="none" stroke="#3DF5D2" stroke-width="6"><path d="M0 70 V0 H70"/><path d="M490 0 H560 V70"/><path d="M560 490 V560 H490"/><path d="M70 560 H0 V490"/></g></svg></div>',
         "py": 1030, "theme": {"bg": "radial-gradient(90% 60% at 50% 45%,#08303A 0%,#03141A 70%)", "ink": "#3DF5D2", "rmFont": "400 320px/1 Bebas", "preFont": "400 66px/1 Bebas", "barFont": "400 80px/1 Bebas",
         "rmCss": "text-shadow:0 0 40px rgba(61,245,210,.45)", "pill": "#FFB547", "pillInk": "#03141A", "bar": "#3DF5D2", "barInk": "#03141A", "tilt": 0, "r": 0}}]},
    "GZ01": {"base": "#FAFAF6", "logo": "neon-mg-01/coway-logo-blue.png", "css": LIGHT_FINE + "#capText{background:#fff;border:3px solid #1C1C1C;box-shadow:none;border-radius:999px;font-weight:600}#capText b{color:#B8892B}",
             "scenes": [
        {"type": "lineart", "span": 4},
        {"type": "end2", "photo": '<div style="padding:16px;border:3px solid #1C1C1C;background:#fff"><div style="width:520px;height:620px;background:url(' + IMG + 'glaze-dapur.jpg) 73% center/cover"></div></div>',
         "py": 1010, "theme": {"bg": "#FAFAF6", "ink": "#1C1C1C", "rmFont": "400 280px/1 Play", "tilt": 0, "r": 999,
         "pill": "transparent", "pillInk": "#1C1C1C", "preCss": "border:3px solid #1C1C1C", "bar": "#1C1C1C", "barInk": "#FAFAF6"}}]},
})

PAGE = """<!DOCTYPE html>
<html lang="ms"><head><meta charset="utf-8"><title>{vid} · {mg}</title>
<!-- Dijana oleh videos/wp_bank_batch.py (jangan edit tangan). Enjin: videos/lib/wp.js + videos/lib/wp2.js -->
<style>
@font-face {{ font-family: Pop; font-weight: 400; src: url(../../assets/fonts/Poppins-Regular.ttf); }}
@font-face {{ font-family: Pop; font-weight: 500; src: url(../../assets/fonts/Poppins-Medium.ttf); }}
@font-face {{ font-family: Pop; font-weight: 600; src: url(../../assets/fonts/Poppins-SemiBold.ttf); }}
@font-face {{ font-family: Pop; font-weight: 700; src: url(../../assets/fonts/Poppins-Bold.ttf); }}
@font-face {{ font-family: Pop; font-weight: 800; src: url(../../assets/fonts/Poppins-ExtraBold.ttf); }}
@font-face {{ font-family: Play; src: url(../../assets/fonts/PlayfairDisplay.ttf); }}
@font-face {{ font-family: Bebas; src: url(../../assets/fonts/BebasNeue-Regular.ttf); }}
@font-face {{ font-family: Anton; src: url(../../assets/fonts/Anton-Regular.ttf); }}
@font-face {{ font-family: Pacifico; src: url(../../assets/fonts/Pacifico-Regular.ttf); }}
@font-face {{ font-family: Lilita; src: url(../../assets/fonts/LilitaOne-Regular.ttf); }}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: {base}; }}
#stage {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; background: {base}; }}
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
{css}
</style></head>
<body><div id="stage">
<svg width="0" height="0" style="position:absolute"><defs id="defs"></defs></svg>
<div id="chrome" class="layer">
  <img id="logo" class="el" src="../../assets/img/{logo}">
  <div class="el" id="cap"><div id="capText"></div></div>
  <div class="el" id="fine"></div>
</div>
</div>
<script src="timing.js"></script>
<script src="../lib/engine.js"></script>
<script src="../lib/mg.js"></script>
<script src="../lib/wp.js"></script>
<script src="../lib/wp2.js"></script>
<script>
const CFG = {cfg};
window.READY = Promise.all(['800 100px Pop', '500 40px Pop', '400 40px Pop', '100px Play', '100px Bebas', '100px Anton', '60px Pacifico', '100px Lilita']
  .map(f => document.fonts.load(f))).then(() => WP.start(CFG));
</script>
</body></html>
"""


def main(only=None):
    for vid, (slug, code, gaya, rows) in V.items():
        if only and vid not in only:
            continue
        d = ROOT / vid
        d.mkdir(exist_ok=True)
        lines = [{"id": f"0{i + 1}", "text": t, "cap": c} for i, (t, c) in enumerate(rows)]
        (d / "lines.json").write_text(json.dumps(lines, ensure_ascii=False, indent=1) + "\n")
        spec = {"slug": slug, "player": "mg", "mg": f"wp-bank-{code.lower()}-{gaya}", "voice": VOICE, "style": STYLE,
                "bpm": 112, "cues": cues(), "sfx": SFX}
        sp = d / "spec.json"
        if sp.exists():
            spec["cues"] = {**spec["cues"], **json.loads(sp.read_text()).get("cues", {})}
            spec["sfx"] = json.loads(sp.read_text()).get("sfx", SFX)
        sp.write_text(json.dumps(spec, ensure_ascii=False, indent=1) + "\n")
        if vid in CFG:
            c = CFG[vid]
            cfg = {k: v for k, v in c.items() if k not in ("css", "base", "logo")}
            cfg["fine"] = "*Promo bulan ni. Tertakluk terma & syarat."
            (d / "index.html").write_text(PAGE.format(vid=vid, mg=spec["mg"], css=c.get("css", ""), base=c.get("base", "#0B4DA2"),
                                                      logo=c.get("logo", "neon-mg-01/coway-logo-white.png"),
                                                      cfg=json.dumps(cfg, ensure_ascii=False, indent=1)))
        print(vid, code, gaya, slug)


if __name__ == "__main__":
    import sys
    main(set(sys.argv[1:]) or None)
