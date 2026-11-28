# wp-semua-01 · Semua penapis air Coway × 3 video

Pakej video untuk dijual kepada ejen. 11 model × 3 video = 33 video (NeoN dah ada: neon-mg-01, NE14–NE16).
**Tempat baca & review skrip (tetap): Google Sheet** https://docs.google.com/spreadsheets/d/1lLHro8CYoWJkrvjxJr2yS7u39cOEoUwZ2mLqnxBbYjo/edit (satu baris satu video; user isi lajur "Keputusan awak" dan "Komen awak"). Setiap kali `skrip.md` berubah, kemas kini sheet ni juga.
Doc pelan (rujukan lama): https://claude.ai/artifact/STEoMCRGQdwwHXk6EZ9AJk

| Langkah | Status | Fail | Nota |
|---|---|---|---|
| Brief | ✅ | `brief.md` | 12 model dari laman Coway (24 Nov), struktur A–I |
| Rujukan Pinterest | ✅ 24 Nov | doc seksyen 6 | D1, E3, F1, G1, H1 (I1 belum diguna dalam batch 1) |
| Skrip | ✅ lulus 24 Nov | `skrip.md` | user edit dalam doc; harga semua video = promo RM20 dah boleh pasang; lulus `semak_gaya.py`. 25 Nov: 28 baris VO dihaluskan ikut second opinion Codex (`skrip-codex.md`), dalam `skrip.md` dan doc; hook CN03 kekal asal (keputusan user) |
| Skrip gaya rujukan TikTok | ⏳ draf 28 Nov | `skrip-gaya-rujukan.md` | NP01–03 & OM01–03 ditulis semula ikut 5 video TikTok rujukan (ayat ±13 perkataan, kata hubung kalau/sebab/so/tapi, "korang" + "ni"). 54–63 perkataan setiap video, jadi TTS perlu laju (±3.5 perkataan sesaat) untuk kekal ≤ 20 s. Review dalam tab "Gaya rujukan TikTok (draf)" dalam Google Sheet. Rujukan tidak disimpan (hak cipta). 28 Nov: panjang boleh lebih 20 s (keputusan user) |
| Video gaya rujukan | ⏳ NP01 sahaja (ujian) | `videos/wp_np_batch.py`, `out/wp-semua-01/NP01_*` | User minta 1 video dulu. VO 20.6 s (Orus), video 23.1 s. Render guna `/Users/Fahmi/Claude/VideoCoway/.venv/bin/python` (ada Playwright). Sebutan belum disemak (transkripsi Gemini 403) |
| Bank motion graphic MG21–MG30 | ⏳ review 28 Nov | `videos/wp_bank_batch.py`, `videos/lib/wp2.js`, `out/wp-semua-01/` | 10 video, setiap satu gaya baru: NP02 bandul, OM01 teks keluar, OM02 ledakan, NP03 kira kos, V313 paperclip, OM03 objek dalam kata, DZ01 kolaj, V312 aurora, CN03 HUD, GZ01 line art. Skrip gaya rujukan TikTok (`skrip-gaya-rujukan.md`); V312, V313, DZ01, CN03, GZ01 ditulis semula, belum diluluskan. Katalog: `.claude/skills/coway-video/formats/bank-mg.md`. Review: https://claude.ai/artifact/7vL7X2HeSb1mzQ9ACYo1VR. Bank: https://claude.ai/artifact/GSjWSfH2p5YpDScU4x1Jq3 |
| Video batch 1 | ⏳ review 2 | `out/wp-semua-01/` | IC01–03, AI01–03, LP01–03 (9 video). Review 1 (24 Nov): IC02, IC03, LP02, LP03 lulus; IC01, AI01–03, LP01 dibaiki. Review: https://claude.ai/artifact/VV5MjAMSTsQhAjyPoFXzA1 |

## Perlu disahkan
- Harga bulanan AIS, Core Slim, Lucy Plus (tak perlu untuk skrip sekarang, sebab semua video guna promo RM20).
- Video sebut "promo bulan ni". Kalau pakej dijual selepas promo tamat, baris harga perlu dijana semula.
- Gambar rasmi ICON ICE belum ada dalam brand brain.
- Batch 9 video (3 model) dan bukan 10.

## Nota pengeluaran batch 1
- Enjin bersama `videos/lib/wp.js` (babak: hookIce, hero, words, stat, timer, callout, ring, card, split, photo, promo). Konfigurasi setiap video dalam `videos/wp_batch.py` (`CFG`), yang menjana `index.html`. Batch 2–4 cuma tambah konfigurasi.
- Gambar dalam `assets/img/wp-semua-01/`: ICON ICE 4 warna dipotong dari gambar rasmi coway.com.my (s14-bg), Lucy Plus dipotong dari gambar rasmi (bahagian bawah terpotong pada sumber), AIS dari `assets/img/ais.png`.
- Transkrip Gemini gagal (HTTP 403) pada 24 Nov. Sebutan "Coway", "ICON ICE" dan "Lucy Plus" perlu didengar semasa review.
- LP03 dijana semula TTS sekali (take pertama 28 s, terlalu perlahan).
- Review 1: AIS disebut "Ice" (teks TTS "Coway Ice"). VO IC01, AI01, AI02, LP01 dijana semula.
- Gambar variasi AI03 & LP01 dijana di Google Flow (Nano Banana Pro, 9:16, rujukan `ais-gray.png` / `lucyplus-full.png`), disemak satu demi satu dengan gambar rasmi; disimpan hanya yang sama dengan produk sebenar: `ais-flow-panel-close.jpg`, `lucy-flow-dining.jpg`, `lucy-flow-dining2.jpg`, `lucy-flow-glass.jpg`, `lucy-flow-glass2.jpg`. Ditolak: AIS "ais jatuh ke gelas" (bentuk mesin lain) dan AIS dari sisi (muncung krom tersembul, AIS sebenar muncung rata).
