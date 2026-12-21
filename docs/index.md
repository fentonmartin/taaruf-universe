---
title: "Taaruf Universe"
description: "Spesifikasi, register dalil, dan rencana ekosistem pra-nikah yang berpegang pada syariat dan adab Islam."
versi: "26.2.000"
status: "draf, tahap perancangan"
---

**Taaruf Universe** adalah rancangan ekosistem pra-nikah yang berpegang pada syariat dan adab Islam. Ekosistem ini dibangun di sekitar satu tujuan: membantu orang yang serius menikah menjalani proses ta'aruf dengan cara yang terjaga, jujur, dan terdampingi.

> **Status.** Proyek ini berada pada tahap perancangan. Keempat domain (`taaruf.org`, `taaruf.me`, `taaruf.co`, `taaruf.xyz`) sudah dimiliki, tetapi layanan di atasnya belum berjalan. Dokumen ini adalah spesifikasi dan rencana, bukan klaim tentang produk yang sudah ada.

## Tiga hal yang membedakan dokumen ini

1. **Setiap fitur dan keputusan wajib bersumber.** Tidak ada ketentuan yang berdiri tanpa dasar. Dasar yang dipakai adalah Al-Qur'an, hadis yang terverifikasi derajatnya, dan peraturan perundang-undangan Indonesia. Lihat [register dalil](dalil/register.md) dan [daftar keputusan](keputusan/daftar.md).
2. **Rambu Islam dan adab tidak dapat ditawar.** Bila sebuah fitur bertentangan dengan rambu, fiturnya yang dibuang. Lihat [prinsip](tentang/prinsip.md).
3. **Terbuka untuk koreksi, dengan dalil.** Siapa pun dapat mengoreksi isi dan standar. Syaratnya satu: sampaikan landasan hukumnya agar dapat dikaji. Lihat [koreksi terbuka](tata-kelola/koreksi-terbuka.md).

## Gambaran singkat

| Lapisan | Peran | Dokumen |
|---|---|---|
| Kepercayaan | Yayasan nirlaba yang menjaga standar, kebijakan, dan laporan transparansi | [Yayasan dan kemitraan](tata-kelola/yayasan-dan-kemitraan.md) |
| Identitas dan proses | Profil berstandar Taaruf Framework, Izin lihat, Ruang Taaruf, asisten AI | [Framework](arsitektur/framework.md), [Taaruf AI](arsitektur/taaruf-ai.md) |
| Pengetahuan | Artikel dan alat edukasi yang menjadi sumber korpus dalil | [Ekosistem](arsitektur/ekosistem.md) |
| Kemitraan | Lembaga, murabbi, dan komunitas pendamping | [Pendamping](arsitektur/pendamping.md) |
| Mesin kepercayaan | Catatan klaim terverifikasi (Kredledger) | [Kredledger](arsitektur/kredledger.md) |

## Alur membaca

- **Pembaca umum:** [Prinsip](tentang/prinsip.md), lalu [Matchmaking beradab](arsitektur/matchmaking-beradab.md).
- **Ulama dan penuntut ilmu:** [Metodologi sumber](dalil/metodologi.md), [Register dalil](dalil/register.md), lalu [Daftar keputusan](keputusan/daftar.md). Periksa dan koreksi bila ada yang tidak tepat.
- **Praktisi hukum dan data:** [Data dan privasi](arsitektur/data-dan-privasi.md).
- **Insinyur dan perancang produk:** [Framework](arsitektur/framework.md), [Kredledger](arsitektur/kredledger.md), [Taaruf AI](arsitektur/taaruf-ai.md), dan [Peta jalan](rencana/peta-jalan.md).

## Batasan yang perlu diketahui

- Dokumen ini bukan fatwa dan bukan nasihat hukum. Dokumen ini menghimpun dalil beserta penerapannya pada rancangan produk, dan setiap penerapan terbuka untuk dikoreksi.
- Beberapa rujukan masih berupa sumber sekunder dan ditandai jelas. Daftarnya ada pada [pertanyaan terbuka](rencana/pertanyaan-terbuka.md).
- Versi dokumen mengikuti format `[XX].[Y].[ZZZ]`. Lihat [versi dan penomoran](tentang/versi.md).
