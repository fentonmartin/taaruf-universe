---
title: "Versi dan penomoran"
description: "Format nomor versi tahun.versi.perbaikan dan aturan perubahan artefak."
versi: "26.2.002"
status: "draf"
---

## 1. Format

Seluruh artefak memakai format `[XX].[Y].[ZZZ]` (keputusan DK-070).

```
26 . 1 . 000
 |   |    |
 |   |    +-- Perbaikan: koreksi redaksi atau data tanpa mengubah maksud (tiga digit)
 |   +------- Versi: rilis fitur atau perubahan isi yang berarti (mulai dari 1)
 +----------- Tahun: dua digit tahun generasi arsitektur
```

Aturan:

- `XX` adalah tahun generasi arsitektur (`26` untuk 2026). Angka ini naik paling banyak sekali setahun, dan hanya bila arsitektur berganti generasi.
- `Y` dimulai dari 1. Tidak ada `.0`. Angka ini kembali ke 1 saat `XX` naik.
- `ZZZ` ditulis tiga digit (`000`, `017`) dan kembali ke `000` saat `Y` naik.

Format ini sengaja tidak memakai urutan sederhana 1, 2, 3, agar pembaca dapat segera mengetahui generasi arsitektur dan tingkat perubahannya. Format ini selaras dengan konvensi penomoran pada mesin kepercayaan yang dipakai (lihat [Kredledger](../arsitektur/kredledger.md)).

## 2. Artefak yang diberi versi

| Artefak | Contoh | Catatan |
|---|---|---|
| Kumpulan dokumen (repositori ini) | `26.2.002` | Nomor ada pada `package.json` dan setiap halaman |
| Taaruf Framework | `26.1.000` | Setiap versi yang terbit tidak diubah; koreksi menjadi versi baru |
| Korpus dalil asisten AI | `26.1.000` | Setiap jawaban dalil dapat ditelusuri ke versi korpus |
| Standar adab | `26.1.000` | Berubah hanya melalui koreksi terbuka |
| Standar klaim Kredledger | `26.1.000` | Klaim yang terbit mengunci versi standarnya |

## 3. Aturan perubahan

1. Versi yang sudah terbit **tidak diedit**. Koreksi adalah versi baru.
2. Setiap versi lama tetap dapat diakses, agar klaim atau keputusan yang pernah dibuat dengannya tetap dapat ditafsirkan.
3. Setiap perubahan dicatat pada [CHANGELOG](https://github.com/fentonmartin/taaruf-universe/blob/master/CHANGELOG.md) dan menyebut keputusan (DK) yang terdampak.
4. Perubahan pada keputusan kelas A wajib menyertakan dalil atau sumber hukumnya pada permintaan perubahan yang sama.
5. Koreksi redaksi atau data yang tidak mengubah maksud menaikkan angka ketiga (misalnya `26.2.000` menjadi `26.2.001`). Penambahan isi yang berarti menaikkan angka kedua (misalnya `26.3.000`).
