---
name: coway-skrip
description: Tulis skrip video iklan Coway (10 setiap batch) daripada brief projek — pain point, hook, copywriting, bantahan, CTA — dalam projek/<kod>/skrip.md, dan dapatkan satu kelulusan user. Guna bila user minta tulis skrip, copywriting video, hook, "develop script", "batch skrip seterusnya", atau ubah skrip sebelum video dijana. Skill ini tidak menjana suara atau video.
---

# Skrip video Coway

Input: `projek/<kod>/brief.md` (dari `coway-persona-produk`), `research/persona.md` dan fail VoC produk dalam `research/` jika ada.
Output: `projek/<kod>/skrip.md` (batch 10 skrip) + kemas kini `projek/<kod>/README.md`.
Langkah seterusnya: `coway-video` (hanya selepas batch **DILULUSKAN**).

Tiada brief? Jalankan `coway-persona-produk` dulu, atau jika user dah beri produk + sudut dengan jelas, tulis brief ringkas sendiri.

## 1. Bahan

**Gaya bahasa:** ikut skill `coway-gaya-bahasa` (santai, pendek, bahasa pelanggan sebenar). Jalankan `python3 .claude/skills/coway-gaya-bahasa/semak_gaya.py <fail>` dan baiki semua 🔴 sebelum tunjuk kepada user. Lajur VO juga mesti lulus.


- Sudut, fakta, penafian dan "Jangan" dari `brief.md`. **Hanya** fakta dalam brief / `brand-brain/coway/products.md`.
- Bahasa pelanggan sebenar dari fail VoC (`research/<produk>-voc.md`, `research/peti-ais-coway-headline-research.md`, `tilam/padanan_pain_coway.md`). Guna frasa mereka dalam hook dan pain.
- Nada & ayat terbukti: `brand-brain/coway/brand-guide.md` §5. Formula hook dari video rujukan: `reference/README.md`.
- Skrip lama produk yang sama (`skrip/`, `projek/*/skrip.md`): elak hook berulang.

## 2. Pecahan batch 10

Agihkan 10 skrip ke sudut brief (2–3 skrip setiap sudut) dan variasikan **jenis hook**:

| Jenis hook | Contoh |
|---|---|
| Seru situasi | "Tilam dah 8 tahun, bangun pagi pinggang sakit?" |
| Soalan bantahan | "Coway mahal ke sebenarnya?" |
| Angka / kira | "Berapa kos air botol sebulan untuk family 5 orang?" |
| Cerita pertama | "Customer saya semalam cerita…" |
| Mitos vs fakta | "Coway semua RO ke? Tak." |
| Listicle | "3 tanda peti ais awak dah nak rosak" |
| Tarikh akhir (P3) | "Kalau dah lama survey, promo ni habis 31 hb." |

Setiap batch: sekurang-kurangnya 4 jenis hook berbeza dan 2 suara (lelaki/perempuan), supaya iklan boleh diuji.

## 3. Struktur satu skrip (5 baris, ±50–70 perkataan, ±16–25 s)

Panjang ikut kesesuaian skrip (keputusan user 28 Nov 2026). Jangan potong ayat semata-mata untuk kejar 20 s; kalau brief projek tetapkan panjang lain, ikut brief.
Lajur VO ikut **"Gaya skrip video (VO)"** dalam `coway-gaya-bahasa`: ayat bersambung macam borak TikTok (10–17 perkataan, kata hubung setiap ayat, "korang" + "ni"), bukan cebisan brosur.

1. **Hook (baris 1, ≤ 8 perkataan):** situasi/soalan/angka dalam bahasa persona. Bukan salam, bukan nama sendiri, bukan nama produk dulu.
2. **Produk + sebab (baris 2):** "Korang boleh tengok Coway X ni, sebab …" (fakta brief).
3. **Ciri / demo (baris 3–4):** satu ciri satu ayat, disambung "Lagi satu…", "Manakala…", atau listicle "Satu, … Dua, …". Soal-jawab sendiri ("Sebab apa?") bila sesuai.
4. **Tawaran + CTA (baris 5):** harga RM yang disahkan (tiada peratus diskaun), kemudian "WhatsApp saya".

Video panjang (30–45 s) hanya bila brief minta: tambah baris pain/agitate dan bukti/bantahan (servis HEART, lencana) antara langkah 1 dan 2.

Peraturan wajib:
- Kita **ejen sah Coway** ("saya", "customer saya"). Bukan Coway Malaysia; tiada Careline 1800-888-111.
- Penafian: UV 99.9% → "Berdasarkan ujian TÜV SÜD Korea dalam persekitaran terkawal."; promo → "*Tertakluk terma & syarat"; angka Silver Ion/deodoriser peti ais → nota kaki.
- Kesihatan (susu bayi, asma, resdung): "ikut nasihat doktor"; tiada dakwaan perubatan.
- Pakej untuk dijual: tiada nama/no ejen; CTA umum.

## 4. Format `skrip.md`

```markdown
# Skrip: <kod> — Batch 1 (01–10)

Status: DRAF | DILULUSKAN <tarikh> · Brief: brief.md · Harga disahkan: <tarikh>

| ID | Hook | Sudut | Jenis hook | Suara | Gaya (kod MG) | ±saat |
|---|---|---|---|---|---|---|

---
### <ID> · <tajuk pendek>
Sudut: <#> · Persona: <ID> · Kesedaran: <tahap> · Suara: <L/P, gaya>

| # | VO (apa disebut) | Kapsyen skrin | Visual |
|---|---|---|---|
| 01 | Tilam dah lapan tahun, bangun pagi pinggang sakit? | Tilam dah *8 tahun*? | close-up orang pegang pinggang |
| … |

CTA: … · Penafian: …
```

- Lajur **VO** = teks TTS: nombor dalam perkataan ("lima puluh empat ringgit"), "Kowei" jika sebutan Coway bermasalah.
- Lajur **Kapsyen** = teks skrin: angka, `*sorotan*`, "Coway".
- ID video ikut konvensyen `coway-video` (kod produk 2 huruf + nombor, sambung dari `ls videos/`).
- Lajur **Gaya (kod MG)** = satu kod dari bank motion graphic [`bank-mg.md`](../coway-video/formats/bank-mg.md) (MG01–MG30), ikut kod yang brief tetapkan. Dalam satu batch, variasikan gaya (jangan lebih 2 video satu kod) supaya iklan boleh diuji.
- **`skrip.md` sahaja sumber muktamad.** Second opinion (Codex) dan draf gaya lain ditulis dalam fail berasingan, tapi baris yang diterima mesti dimasukkan ke `skrip.md` sebelum video dijana.

## 5. Second opinion & kelulusan (sekali sebatch)

1. **Second opinion Codex (pilihan):** `codex exec --sandbox workspace-write "..." < /dev/null`, output dalam `projek/<kod>/skrip-codex.md`. Masukkan hanya baris yang user setuju ke `skrip.md`.
2. **Semak:** `semak_gaya.py` (tiada 🔴) dan fakta/harga ikut brief.
3. **Review dalam Google Sheet** (cara user baca skrip, 27 Nov 2026): satu baris satu video, lajur VO bernombor, teks skrin, visual, gaya MG, "Keputusan awak" (Belum baca / OK / Perlu ubah) dan "Komen awak". Satu tab sebatch. Pautan sheet dalam `projek/<kod>/README.md`. Setiap kali `skrip.md` berubah, kemas kini sheet.
4. **Kelulusan:** minta **satu** kelulusan dalam chat. Baca lajur keputusan & komen dalam sheet, ubah ikut komen, tukar status kepada `DILULUSKAN <tarikh>`, kemas kini papan status, commit.
5. **Jangan jana video untuk skrip yang belum diluluskan.** Jika user kata "terus buat video", itu kelulusan; catat dalam `skrip.md`.

Langkah seterusnya ialah `coway-video`, yang bermula dengan **1 video sampel** sebelum batch penuh.

Batch 2 (11–20) ditulis hanya selepas batch 1 siap video dan diluluskan. Gunakan keputusan review / data iklan batch 1: lebih banyak variasi untuk hook dan sudut yang menang.
