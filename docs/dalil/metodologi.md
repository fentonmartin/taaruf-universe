---
title: "Metodologi sumber"
description: "Sumber yang diterima, aturan derajat hadis, cara membaca dan memeriksa ulang dalil, dan batas metodologi."
versi: "26.3.001"
status: "draf"
---

## 1. Prinsip

Setiap keputusan kelas A bersandar pada sumber yang dapat diperiksa pembaca. Metodologi ini menjelaskan apa yang dianggap sumber, bagaimana derajat dinilai, dan di mana batasnya.

## 2. Sumber yang diterima

| Tingkat | Sumber | Pemakaian |
|---|---|---|
| **Primer** | Al-Qur'an (equran.id, terjemahan Kemenag); matan hadis dan penilaian derajat dari dataset hadith-api; teks peraturan dari JDIH BPK dan salinan resmi | Dapat menjadi dasar tunggal |
| **Sekunder** | Situs kajian, uraian ulama yang dikutip pihak lain, basis data peraturan pihak ketiga | Hanya menguatkan; keputusan yang bersandar hanya pada sekunder berstatus *perlu penguatan* |
| **Tidak diterima** | Kutipan tanpa sumber, nomor hadis tanpa teks, kutipan dari ingatan | Ditolak |

## 3. Aturan derajat hadis

1. Hadis dari **Shahih al-Bukhari** dan **Shahih Muslim** dicatat sebagai "termuat dalam kitab Shahih (kriteria penyusun)".
2. Hadis dari kitab **Sunan** dicatat bersama penilaian setiap penilai yang tersedia pada dataset (misalnya Al-Albani, Ahmad Shakir, Zubair Ali Zai, Syu'aib al-Arna'uth).
3. Hadis hanya dimuat sebagai dasar bila **semua** penilai yang tersedia menilainya sahih atau hasan.
4. Hadis yang dinilai daif oleh salah satu penilai **tidak dimuat** sebagai dasar, dan pemeriksaan otomatis menolaknya.

Dua contoh yang diuji dan **dikecualikan** karena perbedaan penilaian pada dataset:

| Hadis | Penilaian pada dataset | Keputusan |
|---|---|---|
| Jami' at-Tirmidzi no. 1084 (agama dan akhlak peminang) | Ahmad Shakir: hasan; Al-Albani: hasan; Zubair Ali Zai: daif | Tidak dipakai. Diganti dengan dasar lain (H-022) |
| Sunan Ibnu Majah no. 2340 (tidak ada bahaya dan tidak membalas bahaya) | Al-Albani: sahih; Fuad Abdul Baqi: sahih; Syu'aib al-Arna'uth: sahih lighairihi; Zubair Ali Zai: daif | Tidak dipakai |

Penilai yang tersedia pada dataset bukan seluruh ulama hadis. Aturan ini adalah aturan kehati-hatian produk, bukan putusan final tentang derajat hadis.

## 4. Cara teks dibaca

| Jenis | Cara |
|---|---|
| Ayat | Diambil dari API equran.id (teks Arab dan terjemahan Kemenag) |
| Hadis | Diambil dari dataset hadith-api (fawazahmed0) lewat jsDelivr: teks Arab, terjemahan Indonesia, terjemahan Inggris, dan penilaian derajat. Penomoran mengikuti Sunnah.com |
| Muslim | Dataset memberi nomor dengan subnomor (misalnya 1480.01). Dokumen menulis nomor dasar dan nomor riwayat |
| Peraturan | PDF resmi dari JDIH BPK diekstrak menjadi teks; kutipan dibersihkan dari galat pengenalan huruf dan hasilnya ditandai pada kolom verifikasi |

Tiap entri memiliki kolom verifikasi yang menjelaskan apa yang dibaca dan apa yang belum. Pemeriksaan otomatis memastikan entri hadis memuat kata kunci yang sesuai dengan topiknya pada teks Inggris, agar nomor yang keliru tidak lolos.

## 5. Cara memeriksa ulang

1. Buka tautan pada entri (equran.id, Sunnah.com, JDIH BPK).
2. Bandingkan teks pada [korpus](register.md) dengan sumber.
3. Untuk hadis Sunan, bandingkan penilaian dengan karya penilai atau portal yang memuatnya.
4. Bila ada perbedaan, kirim [koreksi berdalil](../tata-kelola/koreksi-terbuka.md).

## 6. Batas

- Sunnah.com menolak akses otomatis sehingga pembandingan langsung belum dilakukan oleh penyusun. Pembaca disarankan memeriksanya.
- Terjemahan hadis dalam bahasa Indonesia berasal dari dataset (bukan terjemahan resmi lembaga) dan memuat nama rawi pada sanad. Beberapa hadis belum memiliki terjemahan Indonesia dan memakai teks Inggris.
- Ringkasan pada beberapa entri (misalnya S-002 dan L-007) adalah ringkasan penyusun dan ditandai.
- Perbedaan pendapat ulama tidak diurai di sini kecuali bila memengaruhi keputusan; perbedaan itu dicatat pada [pertanyaan terbuka](../rencana/pertanyaan-terbuka.md).

## 7. Menambah dalil

1. Tambahkan entri pada `data/dalil.json` dengan ID berikutnya.
2. Isi seluruh kolom, termasuk `verifikasi`.
3. Tautkan dari keputusan yang memakainya pada `data/keputusan.json`.
4. Jalankan `npm run render` lalu `npm run check`.
5. Ajukan permintaan perubahan yang menjelaskan hubungan dalil dengan keputusan.

## 8. Transparansi penyusunan

Dokumen ini disusun oleh pemilik proyek dengan bantuan alat kecerdasan buatan untuk merancang, menulis, dan menyunting. Agar bantuan itu tidak menggantikan sumber:

- Kutipan ayat, hadis, dan peraturan diambil dari sumbernya (bagian 4), bukan dari ingatan model, dan diperiksa otomatis.
- Keputusan kelas A tanpa dasar terverifikasi ditolak oleh pemeriksaan otomatis (DK-073).
- Pemilik proyek meninjau isi sebelum terbit, dan siapa pun dapat mengoreksinya dengan dalil (DK-040).
- Gambar pada situs hanya logo dan ikon turunannya; tidak ada ilustrasi buatan AI.

Penyebutan ini dibuat karena kejujuran tentang diri sendiri menjadi prinsip proyek ini (DK-003).
