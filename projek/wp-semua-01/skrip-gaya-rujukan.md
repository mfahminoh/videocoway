# Skrip Neo Plus & Ombak ikut gaya rujukan TikTok (draf, 28 Nov 2026)

**Status: DRAF, menunggu kelulusan user.** Jika lulus, baris di sini menggantikan NP01–NP03 dan OM01–OM03 dalam `skrip.md`.

Rujukan: 5 video TikTok yang user upload pada 28 Nov 2026 (4 Neo Plus, 1 Ombak). Transkrip dan video tak disimpan dalam repo kerana hak cipta orang lain. Di bawah hanya ukuran gaya, bukan ayat asal.

## Ukuran gaya rujukan

Ayat dibaca dari kapsyen setiap 0.2 s kerana transkripsi Gemini gagal (403). Ada 54 ayat dan 779 perkataan.

| Ukuran | Rujukan | Skrip kita sekarang |
|---|---|---|
| Perkataan setiap ayat | purata 14.4, median 13; 48% ayat 11–15 perkataan | ±6–9, dengan banyak cebisan ("Panas, sejuk, suhu bilik. Neo Plus.") |
| Ayat pendek (≤ 5 perkataan) | 4 daripada 54, semuanya soalan ("Sebab apa?", "Ha, menarik kan?") | kebanyakan ayat |
| Kelajuan | 3.4–4.0 perkataan sesaat (purata ±3.75) | ±2.4 perkataan sesaat |
| Kata hubung | yang 17, untuk 15, kalau 14, sebab 8, dan 8, so 7, dengan 7, and 6, tapi 4, ataupun 4, barulah 2 | hampir tiada |
| Pembuka ayat | Kalau 7, So 6, Korang 4, Tapi 3, Nak 3, And 3 | nama produk / ciri |
| Kata ganti | korang 32, aku 6 (testimoni je), saya 3 (CTA je) | awak, saya |
| Partikel | ni 35 (0.65 setiap ayat: "Neo Plus ni", "button ni", "macam ni"), memang 7, still 4, tau/tahu 6, just…je 3, sangat-sangat 3 | je, pun |

Corak ayat yang berulang:
1. **Kalau + keadaan, korang boleh + tindakan.** "Kalau nak X, korang boleh pilih Y."
2. **Tiga selari:** "Nak air panas boleh, air sejuk boleh, air biasa pun boleh."
3. **Soalan sendiri, jawab sendiri:** "Sebab apa? Sebab…"
4. **Penyambung bila tukar ciri:** "Lagi satu…", "1 lagi yang best…", "Manakala…"
5. **Harga diikat dengan servis guna "and":** "…serendah RMxx, and siap dapat servis…"
6. **CTA dua pilihan guna "ataupun"**, dan diikat pada khidmat: "…untuk saya bantu uruskan sampai siap pasang."

Peraturan yang dipakai dalam draf ini:
- Hook ≤ 8 perkataan (peraturan kita kekal). Kebanyakan ayat selepas hook 10–17 perkataan, dan setiap ayat selepas hook ada sekurang-kurangnya satu kata hubung.
- Guna "korang" dan "ni". "Saya" dalam CTA je. Tiada "aku", kerana video ni bukan testimoni sebenar.
- Fakta hanya dari `brief.md`. Dakwaan dalam video rujukan yang tiada dalam brief tak diambil.

**Kesan pada panjang video:** 54–63 perkataan setiap video. Pada kelajuan rujukan (±3.5 perkataan sesaat), video jadi ±16–18 s; pada kelajuan TTS kita sekarang (±2.4), jadi ±24 s. **Keputusan user (28 Nov 2026): panjang boleh lebih dari 20 s ikut kesesuaian**, jadi ayat tak dipotong untuk kejar had masa. Arahan suara (`style`) tetap minta nada borak santai, bukan baca iklan.

Ujian TTS (28 Nov 2026, NP01, gemini-3.8-flash-tts, suara Orus, `style` sama dengan IC01): **19.5 s untuk 63 perkataan (±3.2 perkataan sesaat)**. Jadi 6 video ni dijangka ±17–20 s. TTS berfungsi; hanya transkripsi yang ditolak (403).

## Neo Plus

### NP01 · Struktur A · Panas boleh, sejuk boleh
Dalam video, baris 05 dan 06 digabung jadi satu baris VO kerana enjin `videos/lib/wp.js` terima 5 baris (`videos/wp_np_batch.py`).

| # | VO | Teks skrin | Visual |
|---|---|---|---|
| 01 | Nak air panas boleh, air sejuk boleh. | PANAS BOLEH · SEJUK BOLEH | Kotak petikan di atas; Neo Plus masuk dari tepi atas gradien biru. |
| 02 | Air suhu bilik pun boleh, semua dari satu mesin je. | BILIK PUN BOLEH | Cip ikon PANAS → SEJUK → BILIK muncul satu-satu ikut suara. |
| 03 | Sebab Coway Neo Plus ni memang dah ada tiga suhu, and dia guna penapis RO. | 3 SUHU · PENAPIS RO | RO ditaip; produk berpusing perlahan. |
| 04 | Lagi satu, dia ada Eco Mode untuk masa mesin tak guna. | ECO MODE | Kilat putih, kemudian ikon suis berdenyut. |
| 05 | So kalau nak pasang, promo bulan ni dua puluh ringgit dah boleh pasang. | RM20 DAH BOLEH PASANG | RM20 hentak besar. |
| 06 | WhatsApp saya, saya uruskan sampai siap pasang. | WHATSAPP SAYA | Butang WhatsApp dan barisan produk. |

### NP02 · Struktur G · Ada budak kecik? Check tiga benda ni
| # | VO | Teks skrin | Visual |
|---|---|---|---|
| 01 | Ada budak kecik kat rumah? Check tiga benda ni. | ADA BUDAK KECIK? | Kotak soalan kuning; kad "3 BENDA" masuk. |
| 02 | Satu, air panas dia ada child lock tau, so kalau budak tertekan, air panas tak terus keluar. | 1 · CHILD LOCK | Close-up tangan kecil dekat pili panas (tanpa muka); ikon mangga merah. |
| 03 | Dua, nak panas, sejuk ataupun suhu bilik, semua ada dalam satu mesin. | 2 · 3 SUHU | Kad dua; tiga cip suhu muncul satu-satu. |
| 04 | Tiga, dia ada Eco Mode untuk masa mesin tak guna. | 3 · ECO MODE | Kad tiga; ikon suis berdenyut. |
| 05 | Coway Neo Plus ni, promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya. | RM20 DAH BOLEH PASANG · WHATSAPP SAYA | Neo Plus, promo RM20 dan butang CTA. |

### NP03 · Struktur I · Tiga suhu, bajet ketat
| # | VO | Teks skrin | Visual |
|---|---|---|---|
| 01 | Nak penapis air tiga suhu, tapi bajet ketat? | 3 SUHU, BAJET KETAT? | Pelekat merah condong di atas; muka tak ditunjuk. |
| 02 | Korang boleh tengok Coway Neo Plus ni, sebab promo bulan ni dua puluh ringgit dah boleh pasang. | RM20 DAH BOLEH PASANG | Angka berpusing hingga RM20; Neo Plus terapung. |
| 03 | Dia ada panas, sejuk, suhu bilik, and guna penapis RO. | 3 SUHU · RO | Tiga cip suhu berputar keliling produk. |
| 04 | Bila dah pasang, juruteknik HEART datang servis kat rumah ikut jadual. | SERVIS HEART | Garis masa servis bergerak dari produk ke ikon rumah. |
| 05 | Kalau nak, WhatsApp saya sekarang, sebab promo ni untuk bulan ni je. | PROMO BULAN NI · WHATSAPP SAYA | Promo RM20 dan butang WhatsApp tutup. |

## Ombak

### OM01 · Struktur E · Belah panas, belah sejuk
| # | VO | Teks skrin | Visual |
|---|---|---|---|
| 01 | Air panas Ombak ni tiga perpuluhan empat liter. | PANAS 3.4 L | "OMBAK" besar condong di belakang produk; garis label ke tangki panas. |
| 02 | Manakala air sejuk dia dua perpuluhan tiga liter, dan suhu bilik tujuh perpuluhan lapan liter. | SEJUK 2.3 L · BILIK 7.8 L | Bahagian sejuk dan bilik dipecah satu-satu ikut suara. |
| 03 | So nak bancuh kopi, isi botol, ataupun minum terus, semua dari satu mesin. | KOPI · BOTOL · MINUM | Tiga ikon muncul satu-satu di sisi produk. |
| 04 | Lagi satu, kalau korang nak, boleh tambah penapis mineral. | MINERAL · PILIHAN | Cip mineral masuk dengan label "pilihan". |
| 05 | Promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya. | RM20 DAH BOLEH PASANG · WHATSAPP SAYA | Bahagian bercantum; promo RM20 dan CTA. |

### OM02 · Struktur B · Air panas tak cukup? Sebab apa?
| # | VO | Teks skrin | Visual |
|---|---|---|---|
| 01 | Air panas selalu tak cukup kat rumah? | AIR PANAS TAK CUKUP? | Soalan masuk perkataan demi perkataan. |
| 02 | Kena cuba Coway Ombak ni. Sebab apa? | SEBAB APA? | Nama ×5; Ombak jatuh ke tengah; kotak kuning "SEBAB APA?". |
| 03 | Sebab tangki air panas dia tiga perpuluhan empat liter, sekali isi. | PANAS 3.4 L | Bulatan isipadu panas bercahaya. |
| 04 | Air sejuk pun ada dua perpuluhan tiga liter, dan suhu bilik tujuh perpuluhan lapan liter. | SEJUK 2.3 L · BILIK 7.8 L | Dua bulatan lagi muncul satu-satu. |
| 05 | So kalau rumah ramai orang, promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya. | RM20 DAH BOLEH PASANG · WHATSAPP SAYA | Produk terapung dengan percikan; promo dan CTA. |

### OM03 · Struktur G · Geng kopi, check tiga benda ni
| # | VO | Teks skrin | Visual |
|---|---|---|---|
| 01 | Geng kopi, kena check tiga benda ni. | GENG KOPI · 3 BENDA | Kad nombor masuk dengan ikon cawan. |
| 02 | Satu, air panas dia tiga perpuluhan empat liter, so bancuh banyak cawan pun boleh. | 1 · PANAS 3.4 L | Kad satu; cawan kopi bertambah satu-satu. |
| 03 | Dua, nak kopi ais, air sejuk dia ada dua perpuluhan tiga liter. | 2 · SEJUK 2.3 L | Kad dua; ais jatuh ke dalam gelas. |
| 04 | Tiga, kalau nak, boleh tambah penapis mineral. | 3 · MINERAL PILIHAN | Kad tiga; cip mineral. |
| 05 | Coway Ombak ni, promo bulan ni dua puluh ringgit dah boleh pasang. WhatsApp saya. | RM20 DAH BOLEH PASANG · WHATSAPP SAYA | Ombak penuh, promo RM20 dan CTA. |

## Bilangan perkataan VO

| Video | Ayat | Perkataan | Kata hubung yang dipakai |
|---|---|---|---|
| NP01 | 6 | 63 | sebab, and, lagi satu, so, kalau, sampai |
| NP02 | 5 | 63 | so, kalau, ataupun, untuk |
| NP03 | 5 | 58 | tapi, sebab, and, bila, kalau |
| OM01 | 5 | 56 | manakala, dan, so, ataupun, lagi satu, kalau |
| OM02 | 5 | 56 | sebab apa / sebab, dan, so, kalau |
| OM03 | 5 | 54 | so, kalau |

Video wajib ada `fine`: "*Tertakluk terma & syarat."
