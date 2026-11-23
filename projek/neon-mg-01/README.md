# NeoN × remake 3 iklan motion graphic — neon-mg-01

**Tujuan:** pakej video untuk dijual kepada ejen (CTA umum "WhatsApp saya", tiada nama ejen). Pelanggan akhir sebagai audiens video.

Rujukan (user upload 24 Nov 2026, dianalisis frame demi frame pada 2 fps): iklan One A Day 50+ (10 s), Lacto Calamine body wash (29 s), Nike Perfumes "coming soon" (25 s).
Setiap rujukan dibina semula sebagai satu gaya `mg` tulisan tangan: struktur, tempo dan teknik animasi dikekalkan, manakala produk, copy dan warna ditukar ke NeoN. Audio asal tidak diguna.

| Langkah | Status | Fail | Nota |
|---|---|---|---|
| Analisis rujukan | ✅ | `skrip.md` | jadual babak setiap rujukan |
| Skrip (NE14–NE16) | ✅ | `skrip.md`, `videos/NE1{4,5,6}/lines.json` | draf dilulus user dengan pindaan 24 Nov |
| Gambar produk | ✅ | `assets/img/neon-mg-01/neon-<warna>.png` | cutout rasmi, warna ditukar (`warna.py`) |
| Gambar gaya hidup | ✅ | `assets/img/neon-mg-01/c_lifestyle.png` | Codex CLI, prompt `prompt-c_lifestyle.txt` |
| Video NE14 hero gradient | ✅ lulus 24 Nov | `out/neon-mg-01/NE14_satu-tekan-siap-hero-gradient.mp4` | VO Orus |
| Video NE15 kinetic green | ✅ lulus 24 Nov | `out/neon-mg-01/NE15_penat-jerang-air-kinetic-green.mp4` | VO Aoede |
| Video NE16 ring carousel | ✅ lulus 24 Nov | `out/neon-mg-01/NE16_pilih-warna-ring-carousel.mp4` | VO Orus |
| Threads / iklan pakej | — | | |

## Keputusan
- 24 Nov 2026 (user): promo ditulis "serendah RM20 sebulan" sahaja; pemasangan sepantas 3 hari bekerja; hantar & pasang percuma.
- 24 Nov 2026 (user): dakwaan logam berat (NEL08) diabaikan. Nanotrap disebut sebagai nama penapis sahaja.
- 24 Nov 2026 (user): gambar produk dari laman coway.com.my (semua dah ada dalam brand brain; 4 gambar baru ditambah), warna & fon ikut brand brain (Poppins; Pacifico untuk tulisan tangan NE15), gambar dijana dengan Codex CLI.
- 24 Nov 2026 (Claude): VO Gemini dikekalkan (user tak jawab soalan suara; aliran `mg` dikunci kepada VO). Tiada bar kapsyen, kerana rujukan bercerita dengan teks besar.

## Terbuka
- [ ] Sebutan VO belum disemak dengan transkripsi (Gemini audio 403 pada 24 Nov). Dengar "Neon", "Nanotrap", "HEART", nama warna.
- [x] Review 3 video oleh user (lulus 24 Nov 2026).
- [ ] Pebble Gray: cutout ditukar warna secara algoritma dari unit cerah; semak dengan gambar rasmi.

Review: https://claude.ai/artifact/442ZcBsJXTVzbzQ77B9FhX (peribadi)
