---
title: "Data dan privasi"
description: "Kelas data, dasar hukum pemrosesan, hak pengguna, penilaian dampak, insiden, dan kewajiban pada PP 33/2026."
versi: "26.3.000"
status: "draf, bukan nasihat hukum"
---

> Halaman ini merangkum penerapan peraturan pada rancangan produk. Halaman ini bukan nasihat hukum. Penerapannya perlu dipastikan dengan konsultan hukum sebelum pengguna pertama.

## 1. Kelas data

Menurut UU PDP, data pribadi spesifik meliputi data kesehatan, biometrik, genetika, catatan kejahatan, data anak, data keuangan pribadi, dan data lain sesuai peraturan; sedangkan data umum meliputi nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan data yang dikombinasikan untuk mengidentifikasi seseorang (L-001).

Dua hal penting bagi produk ini:

- **Agama dan status perkawinan adalah data umum**, bukan spesifik, menurut teks undang-undang. Produk tetap memperlakukannya dengan kehati-hatian tinggi sebagai kebijakan.
- **Biometrik (verifikasi wajah), kesehatan, dan keuangan pribadi adalah data spesifik.** Profil ta'aruf memuat sebagian dari ketiganya.

| Kelas produk | Contoh | Perlakuan |
|---|---|---|
| Identitas | Nama, usia, domisili, identitas terverifikasi | Persetujuan eksplisit; dibuka bertahap |
| Profil lapisan A | Pendidikan, pekerjaan, visi, kriteria | Dibuka lewat Izin lihat |
| Profil lapisan B | Keluarga, kesehatan yang relevan, keuangan ringkas, foto | Tahap lanjut, persetujuan dua arah (DK-058) |
| Lapisan C | Catatan pribadi | Tidak pernah dibagikan |
| Biometrik | Hasil verifikasi wajah | Data spesifik; persetujuan eksplisit; penilaian dampak (DK-035) |
| Percakapan dengan AI | Isi percakapan | Hanya untuk melayani pemilik; tidak dipakai melatih model (DK-054) |

### 1a. Batas data Kredledger

- Kredledger menerima hanya identitas/usia dan bukti verifikasi minimum untuk satu klaim profil.
- Data lain (lapisan CV A/B/C, kriteria, komunitas, pesan, referensi, kesehatan/keuangan) tetap di Taaruf; tidak dikirim atau disalin ke Kredledger.
- Taaruf menyimpan ID kredensial, metadata klaim, ID consent, dan log akses; evidence mentah tetap di Kredledger.
- Persetujuan terpisah: verifikasi in-system, koneksi API/pemenuhan hasil ke Taaruf, dan biometrik bila dipakai; disclaimer, pencabutan, dan retensi harus jelas (DK-074).
- Pembagian peran pengendali/pemroses dan DPIA/DPA masih perlu konsultasi hukum. Draf: Taaruf sebagai pengendali data profil, Kredledger sebagai pemroses verifikasi.

## 2. Dasar pemrosesan dan persetujuan

Pengendali data wajib memiliki dasar pemrosesan, dan salah satunya adalah persetujuan eksplisit yang sah untuk satu atau beberapa tujuan tertentu yang telah disampaikan kepada subjek data (L-003). Karena itu:

- Persetujuan diminta **per tujuan dan per tahap**, bukan satu kotak centang menyeluruh (DK-050).
- Persetujuan **dapat ditarik** kapan saja (L-002, Pasal 9).
- Tidak ada pencatatan diam-diam. Setiap catatan untuk pihak lain diberitahukan kepada pengguna.

## 3. Hak pengguna

| Hak | Dasar | Wujud |
|---|---|---|
| Mengakhiri pemrosesan, menghapus, dan memusnahkan data | L-002 (Pasal 8) | Tombol hapus akun dan data yang mudah dijalankan |
| Menarik kembali persetujuan | L-002 (Pasal 9) | Pencabutan per kelas data dan per tahap |
| Keberatan atas keputusan yang hanya didasarkan pada pemrosesan otomatis | L-002 (Pasal 10) | Tidak ada keputusan berdampak signifikan yang hanya diambil otomatis (DK-057) |

## 4. Penilaian dampak (DPIA)

Pemrosesan berisiko tinggi mewajibkan penilaian dampak. Daftarnya mencakup keputusan otomatis, data spesifik, skala besar, penskoran atau pemantauan sistematis, pencocokan data, teknologi baru, dan pemrosesan yang membatasi hak (L-004). Taaruf Universe memenuhi beberapa kriteria sekaligus: data spesifik, pencocokan (saran kandidat), teknologi baru (AI), dan biometrik.

Konsekuensi: penilaian dampak **selesai sebelum pengguna pertama** (DK-051). Penolakan skor (DK-030, DK-023) mengurangi satu pemicu risiko tinggi.

## 5. Insiden dan lintas negara

- **Kegagalan pelindungan data** diberitahukan secara tertulis kepada subjek data dan lembaga paling lambat 3 x 24 jam (L-005; DK-052).
- **Transfer ke luar negeri** (misalnya penyedia model AI di luar negeri) hanya bila negara penerima memiliki tingkat pelindungan yang setara atau lebih tinggi, atau ada pelindungan memadai yang mengikat, atau ada persetujuan subjek data (L-007; DK-053). Data disamarkan sebelum dikirim.

## 6. Petugas pelindungan data

Pejabat atau petugas pelindungan data wajib ditunjuk antara lain bila kegiatan inti memerlukan pemantauan teratur dan sistematis atas data skala besar, atau memproses data spesifik skala besar (L-006). PP 33/2026 menegaskan penunjukan itu (L-008, Pasal 142). Penunjukan dipertimbangkan sejak tahap uji coba (DK-055).

## 7. PP 33/2026

PP 33/2026 diundangkan 16 Juli 2026 dan mulai berlaku enam bulan kemudian (L-008, Pasal 225), yaitu **16 Januari 2027**. Produk dipetakan terhadap kewajibannya sebelum tanggal itu (DK-056). Naskah pada JDIH BPK belum ditemukan; dokumen ini membaca salinan yang dipublikasikan pemerintah daerah dan basis data pihak ketiga (lihat catatan verifikasi pada L-008).

## 8. Parameter yang masih usulan

| Parameter | Usulan | Catatan |
|---|---|---|
| Retensi setelah kasus ditutup | 30 hari, dapat diperpanjang atas permintaan pengguna | Belum disandarkan pada ketentuan tertentu; perlu dipastikan dengan konsultan hukum |
| Penyimpanan jejak akses | Selama kasus berjalan ditambah masa retensi | Tunduk pada hak penghapusan |

## 9. Yang belum diverifikasi

- Pendaftaran penyelenggara sistem elektronik (PSE) lingkup privat dan perizinan sektor (KBLI): teks aslinya belum dibaca.
- Kewajiban tambahan pada PP 33/2026 selain Pasal 142 dan 225: belum dibaca satu per satu.
- Daftar negara setara untuk transfer data: menunggu peraturan lembaga.
