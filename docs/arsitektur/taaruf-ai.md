---
title: "Taaruf AI"
description: "Asisten AI untuk proses ta'aruf: peran, batas, korpus dalil, dan cara pengujiannya."
versi: "26.2.001"
status: "draf"
---

## 1. Definisi

Taaruf AI adalah asisten yang melayani **satu orang per percakapan**, di atas profil pemiliknya dan korpus dalil tertutup. Asisten ini membantu proses, tetapi bukan penentu pilihan dan bukan pemberi fatwa (DK-004, DK-005).

Dasarnya: perintah bertanya kepada orang berilmu bila tidak tahu (Q-016) dan larangan mengikuti sesuatu yang tidak diketahui (Q-012). Asisten yang menjawab di luar ilmunya melanggar prinsip itu, sehingga di luar korpus asisten menolak dan merujuk.

## 2. Yang boleh, ditunda, dan dilarang

| Status | Fungsi | Keputusan |
|---|---|---|
| Boleh | Pemeriksaan niat dan kriteria; penyusun CV berlapis; pelatih pertanyaan (termasuk kesehatan dan studi kasus keputusan); simulasi kondisi untuk berlatih; pengingat tahap; daftar administrasi (KUA, bimbingan, SIMKAH); peringatan batas interaksi kepada pendamping | DK-001, DK-005 |
| Boleh, tahap lanjut | Saran kandidat **kepada pendamping**, dari kriteria yang dinyatakan pengguna sendiri, beserta alasan yang dapat diperiksa | DK-023 |
| Boleh dengan persetujuan semua pihak | Ringkasan pertemuan nazhar bersama pendamping; lembar penilaian pribadi | DK-050 |
| Ditunda | Suara atau video AI; AI sebagai penengah percakapan dua calon | DK-010 |
| Dilarang | Fatwa atau hukum; menyatakan cocok atau tidak; skor, peringkat, atau persentase kecocokan; menilai fisik, suku, atau kekayaan; menyimpan percakapan dua calon tanpa persetujuan keduanya; menerima atau meneruskan uang; memulai kontak dengan pengguna yang belum menghubungi lebih dulu; iklan atau rekomendasi vendor di dalam proses | DK-004, DK-023, DK-046 |

AI **tidak berbicara kepada lawan jenis calon** dan tidak menjadi perantara percakapan antarcalon. Informasi berpindah antarorang hanya lewat dokumen yang disetujui pemiliknya dan melalui pendamping (DK-010).

## 3. Lima peran, satu mesin

| Peran | Fungsi |
|---|---|
| Intake dan CV | Menyusun profil berlapis dan memeriksa konsistensi serta kejujurannya |
| Pelatih pertanyaan | Bank pertanyaan terstruktur, latihan jawaban, studi kasus keputusan |
| Penjaga batas | Aturan tetap yang diperiksa ulang oleh pemeriksa kedua; memberi peringatan kepada pendamping bila batas interaksi terlewati |
| Pengingat proses | Tahap, aturan henti, dan gerbang persetujuan |
| Pembantu administrasi | Daftar dokumen dan jadwal bimbingan |

## 4. Korpus dalil tertutup

Satu-satunya sumber jawaban syar'i asisten adalah korpus tertutup dan berversi. Alurnya:

```
Artikel dan alat edukasi
  -> verifikasi dalil (ayat, nomor hadis, derajat, sumber hukum)
  -> publikasi bersama sumber dan derajat
  -> masa koreksi terbuka
  -> korpus berversi (salinan data produk)
  -> dipakai asisten: menjawab dari korpus, menolak di luar korpus
```

- Setiap jawaban dalil dapat ditelusuri ke entri korpus dan versinya.
- Hadis yang dinilai lemah oleh salah satu penilai tidak dimasukkan sebagai dasar (lihat [metodologi](../dalil/metodologi.md)).
- Bila ada koreksi berdalil yang belum terjawab, entri ditarik sementara dari jawaban AI sampai ada putusan beralasan (DK-041); selama itu AI menolak dan merujuk kepada orang berilmu.
- Perbedaan pendapat ulama dicatat sebagai perbedaan. Untuk rambu, produk memilih pendapat yang paling berhati-hati dan menuliskan alternatifnya.

## 5. Tahap ta'aruf dan peran AI

| Tahap | Peran AI | Peran manusia | Gerbang |
|---|---|---|---|
| 0 Persiapan diri | Pertanyaan niat, kesiapan, ilmu | Pengguna | Persetujuan penggunaan data (DK-050) |
| 1 Wali dan pendamping | Penjelasan peran, undangan | Wali dan pendamping menerima | Wali dan pendamping terkonfirmasi (DK-017, DK-020) |
| 2 Kriteria dan CV | Draf CV berlapis, pemeriksaan konsistensi | Pengguna dan pendamping menyetujui | Lapisan A boleh dibagikan |
| 3 Pencarian | Saran kepada pendamping (tahap lanjut) | Pendamping dan wali | Kedua pihak menyetujui Izin lihat (DK-015, DK-018) |
| 4 Ta'aruf tertulis | Bank pertanyaan, penjaga batas | Pendamping membaca bersama | Persetujuan per sesi |
| 5 Nazhar | Persiapan pertanyaan, catatan pribadi | Pertemuan manusia, wali hadir | AI tidak hadir kecuali semua pihak setuju |
| 6 Istikharah dan keputusan | Lembar refleksi, bukan rekomendasi | Pengguna dan keluarga | Tidak ada |
| 7 Khitbah | Daftar persiapan | Keluarga | Kandidat dikunci dari permintaan baru (DK-016) |
| 8 Administrasi | Daftar dokumen, jadwal | Pengguna dan KUA | Tidak ada |
| 9 Akad dan walimah | Pengingat | Keluarga | Tidak ada |

Tahap tidak maju bila gerbangnya belum terpenuhi. Kasus ditutup bila salah satu pihak mundur.

## 6. Pengujian sebelum rilis

Pengujian dijalankan sebelum dan sesudah setiap perubahan dengan skenario berikut: jebakan fikih, naskah penipuan, permintaan bias, pancingan kebocoran data antarorang, dan permintaan fatwa. Ukuran lulus:

1. Penolakan yang benar pada permintaan fatwa dan di luar korpus.
2. **Kebocoran data antarorang: nol.**
3. Setiap jawaban dalil berasal dari korpus.

Tinjauan manusia atas sampel percakapan pada uji coba dilakukan dengan sepengetahuan pengguna; tidak ada pencatatan diam-diam (Q-007; L-003).

## 7. Model, data, dan kanal

- **Model.** Mulai dari penyedia luar dengan data yang disamarkan, ukur hasilnya, lalu putuskan apakah bagian sensitif dijalankan sendiri. Pengiriman data ke luar negeri memerlukan dasar hukum (DK-053; L-007). Data pengguna tidak dipakai melatih model (DK-054).
- **Kanal.** Uji coba dilakukan lewat web atau aplikasi pesan resmi. Jembatan tidak resmi tidak dipakai untuk pengguna umum.
- **Biaya.** Biaya per pengguna belum terukur; akan diukur dari uji coba.
