---
title: "Taaruf Framework"
description: "Skema data berversi untuk profil ta'aruf: tiga lapisan, tiga mode akses, dan peta versi."
versi: "26.3.000"
status: "draf, spesifikasi bidang belum ditulis"
---

> **Status.** Halaman ini menetapkan kerangka: lapisan, mode akses, aturan keterbukaan, dan peta versi. **Spesifikasi bidang data** (nama bidang, tipe, validasi, format ekspor) belum ditulis dan menjadi pekerjaan versi `26.1.000` berikutnya. Lihat [peta jalan](../rencana/peta-jalan.md).

## 1. Tiga lapisan data

| Lapisan | Isi | Siapa yang dapat melihat |
|---|---|---|
| **A** (ringkasan) | Usia, kota domisili, pendidikan, pekerjaan umum, ringkasan agama dan ibadah pokok, kesiapan dan visi rumah tangga, kriteria, status perkawinan | Peminat yang diberi Izin lihat |
| **B** (lampiran) | Rincian keluarga, kondisi kesehatan yang relevan (keadaan sekarang saja), gambaran keuangan ringkas, foto | Kedua pihak pada tahap lanjut atas persetujuan dua arah |
| **C** (pribadi) | Catatan kerja, penilaian diri, hal yang tidak dibagikan | Pemilik saja; tidak pernah masuk tautan atau ekspor |

Lapisan C tidak pernah keluar dari tangan pemilik. Data kesehatan dan keuangan pribadi termasuk data spesifik menurut UU PDP (L-001) dan menjadi yang paling dibatasi (DK-058).

## 2. Aturan keterbukaan

1. **Hanya keadaan sekarang yang menghalangi tujuan pernikahan yang perlu disampaikan.** Kesalahan masa lalu yang telah Allah tutupi tidak ditanyakan dan tidak disimpan. Dasarnya perintah menutupi aib sesama Muslim (H-023, H-024) dan batas informasi pada S-002.
2. **Kejujuran.** Pengguna berkewajiban jujur dalam hal yang diisikannya (Q-007, H-027). Profil memuat pernyataan kejujuran yang disetujui pemilik.
3. **Tidak ada bidang skor.** Skema tidak menyediakan bidang untuk skor, peringkat, atau penilaian atas orang lain (DK-030).

## 3. Tiga mode akses

| Mode | Lapisan terlihat | Siapa | Dasar |
|---|---|---|---|
| **Privat** | A, B, C | Pemilik | DK-044 |
| **Izin lihat** | A saja; tanpa kontak langsung; tautan ber-PIN, kedaluwarsa, bertanda air, melalui pendamping | Peminat yang memiliki pendamping terdaftar dan azam yang dinyatakan | DK-012, DK-020 |
| **Nazhar** | A dan B; foto atas persetujuan dua arah | Dua pihak yang telah saling menyetujui | DK-011 |

Tidak ada mode publik (DK-044). Alur lengkap Izin lihat ada pada [matchmaking beradab](matchmaking-beradab.md).

Penanda air tidak menghalangi tangkapan layar. Penanda air hanya mempersulit dan menambah jejak. Produk tidak menjanjikan data "tidak mungkin bocor"; yang dijanjikan adalah kontrol, kedaluwarsa, dan jejak akses.

## 4. Peta versi

Penomoran mengikuti [format `[XX].[Y].[ZZZ]`](../tentang/versi.md). Peta berikut adalah rencana dan dapat berubah.

| Versi | Nama | Isi |
|---|---|---|
| `26.1.000` | Inti | Skema bidang lapisan A, B, C; mode Privat dan Izin lihat; pernyataan kejujuran |
| `26.2.000` | Privasi dan berbagi | Tautan ber-PIN dan kedaluwarsa, penanda air, daftar persetujuan per kelas data dan per tahap, mode Nazhar |
| `26.3.000` | Kontrak asisten | Aturan tertulis tentang apa yang boleh dibaca dan ditulis asisten pada tiap lapisan; format artefak yang boleh berpindah antarorang |
| `26.4.000` | Interoperabilitas dan klaim | Klaim terverifikasi dari [Kredledger](kredledger.md), ekspor standar, kontak wali atau pendamping |

Bila arsitektur berganti generasi pada tahun berikutnya, nomor tahun naik (misalnya `27.1.000`) dan nomor versi kembali ke 1.

## 5. Yang belum ditentukan

- Daftar bidang rinci dan validasinya.
- Format ekspor (usulan: JSON bertanda versi dan PDF ringkas).
- Aturan kedaluwarsa tautan dan lama penyimpanan (parameter usulan; lihat [data dan privasi](data-dan-privasi.md)).
