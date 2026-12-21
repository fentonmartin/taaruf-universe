---
title: "Rancangan teknis produk"
description: "Rancangan untuk membangun Taaruf Universe: niat dan amanah, komponen, aturan yang ditegakkan oleh sistem, keamanan, pengujian, dan tahapan pengerjaan dengan gerbang keluar."
versi: "26.3.001"
status: "draf"
---

## 1. Niat dan amanah

Taaruf Universe dibangun dengan niat membantu umat menempuh ta'aruf yang menjaga kehormatan dan berujung pada pernikahan, karena Allah. Niat menentukan amal (H-001), tolong-menolong dalam kebajikan adalah perintah (Q-009), dan data serta kepercayaan orang lain adalah amanah yang wajib ditunaikan (Q-010).

Niat ini harus tampak pada cara kerja, bukan hanya pada pernyataan:

| Wujud | Cara menjaganya | Keputusan |
|---|---|---|
| Dikelola untuk umat, bukan untuk iklan | Tidak ada sponsor, iklan, atau rekomendasi vendor di dalam profil, Ruang Taaruf, atau jawaban AI | DK-046 |
| Standar terbuka dan dapat dikoreksi | Siapa pun dapat mengoreksi isi dan standar dengan dalil; entri ditarik sementara bila koreksi berdalil belum terjawab | DK-040, DK-041 |
| Jujur tentang diri sendiri | Tidak mengaku bersertifikat, difatwakan, atau disetujui ulama | DK-003 |
| Menyampaikan amanah | Data dipakai hanya untuk tujuan yang disetujui pemiliknya dan tidak untuk melatih model | DK-050, DK-054 |
| Menasihati dengan benar | Koreksi disampaikan dengan dalil dan adab, bukan dengan menyebarkan aib orang | DK-040, DK-042 |

## 2. Prinsip rekayasa

1. **Rambu adalah kode, bukan teks bantuan.** Aturan adab ditegakkan di server dan diuji otomatis. Tampilan hanya menyampaikannya. Pengguna tidak dapat melewatinya dengan mengubah antarmuka (DK-002).
2. **Tanpa dasar, tanpa fitur.** Fitur yang tidak memiliki keputusan berdasar tidak dibangun (DK-073). Tidak ada nash langsung bukan alasan untuk mengarang: fitur itu dicatat sebagai kebijakan, dan dinyatakan jujur demikian (DK-003).
3. **Privasi sebagai bawaan.** Mode awal adalah Privat; berbagi selalu dimulai oleh pemilik dan dapat dicabut (DK-044, DK-050).
4. **Manusia memutuskan.** Tidak ada skor, peringkat, atau persentase kecocokan; AI tidak memutuskan atas nama pengguna (DK-005, DK-030).
5. **Semua yang sensitif tercatat.** Setiap akses, persetujuan, dan pencabutan meninggalkan jejak yang dapat dilihat pemiliknya (DK-033).
6. **Kecil dulu, benar dulu.** Rilis pertama sengaja sempit dan tertutup; luas dan terbuka datang sesudah terbukti aman.

## 3. Komponen

| Komponen | Tugas | Dasar |
|---|---|---|
| Aplikasi web (PWA) | Antarmuka pengguna, pendamping, dan wali; dua bahasa | DK-072 |
| API inti | Aturan bisnis, tahap ta'aruf, persetujuan, kuota | DK-001, DK-020 |
| Layanan profil | Bidang Taaruf Framework lapisan A, B, C dan mode Privat, Izin lihat, Nazhar | DK-012, DK-044 |
| Tautan berbagi | Tautan ber-PIN, kedaluwarsa, bertanda air, melalui pendamping | DK-020 |
| Ruang Taaruf | Komunikasi tertulis yang dibaca pendamping; tidak ada pesan pribadi antarcalon | DK-010 |
| Pendamping dan wali | Pendaftaran, verifikasi manusia, jejak aktivitas, pencabutan | DK-017, DK-020, DK-033 |
| Daftar persetujuan | Persetujuan per tujuan, per kelas data, per tahap; dapat ditarik | DK-018, DK-050 |
| Gerbang asisten AI | Penjaga batas, korpus dalil tertutup, tanpa fatwa, tanpa skor | DK-004, DK-023 |
| Integrasi Kredledger | Verifikasi dan klaim melalui API dengan data minimum | [Kredledger](kredledger.md) |
| Jejak audit | Catatan akses dan perubahan yang tidak dapat diubah | DK-033 |
| Kanal koreksi dan laporan | Koreksi isi secara terbuka; laporan tentang orang lewat kanal tertutup | DK-040, DK-032 |
| Penghapusan dan ekspor | Hapus akun dan data; ekspor ringkasan | [Data dan privasi](data-dan-privasi.md) |

## 4. Pendekatan teknologi

Produk berbasis teknologi web modern. Pilihan perangkat tertentu ditetapkan pada tahap M0 dan dicatat sebagai keputusan arsitektur; halaman ini hanya menetapkan sifat yang harus dipenuhi.

| Lapisan | Sifat yang dituntut | Dasar |
|---|---|---|
| Aplikasi | Satu basis kode modular dengan aturan bisnis terpusat; antarmuka web responsif yang dapat dipasang di ponsel | DK-072 |
| Basis data | Relasional dengan transaksi kuat, pembatasan akses tingkat baris, dan enkripsi kolom untuk lapisan B dan C | DK-058 |
| Antrean dan cache | Untuk pengingat, tautan kedaluwarsa, dan pembatasan laju | DK-020 |
| Berkas | Penyimpanan terenkripsi dengan tautan bertanda tangan berumur pendek; foto hanya pada tahap Nazhar | DK-011 |
| AI | Lapisan gerbang yang tidak terikat satu penyedia model; tanpa pelatihan dari data pengguna; wilayah pemrosesan tercatat | DK-054, DK-053 |
| Pengamatan | Log terstruktur tanpa data pribadi, metrik, dan pelacakan galat | DK-034 |
| Penyampaian | Repositori terpisah untuk standar (terbuka) dan produk; CI wajib hijau sebelum rilis | DK-073 |

Wilayah penyimpanan dan pemrosesan harus mematuhi aturan transfer lintas negara (DK-053).

## 5. Model data inti

| Entitas | Isi | Perlakuan |
|---|---|---|
| Akun | Identitas dasar, status verifikasi, tanggal lahir | Persetujuan eksplisit; usia minimum 19 tahun (DK-019) |
| Profil | Bidang lapisan A, B, C | A lewat Izin lihat; B pada Nazhar atas persetujuan dua arah; C hanya pemilik |
| Wali dan pendamping | Hubungan, status konfirmasi, jejak | Dikonfirmasi manusia (DK-017) |
| Persetujuan | Tujuan, kelas data, tahap, waktu, status cabut | Dapat ditarik; tercatat |
| Permintaan lihat | Peminat, pemilik, pendamping, azam, kedaluwarsa | Dibatasi kuota aktif (DK-014) |
| Tahap ta'aruf | Status dan gerbang tiap tahap | Kandidat khitbah dikunci (DK-016) |
| Percakapan AI | Isi percakapan dengan asisten | Hanya melayani pemilik; tidak melatih model (DK-054) |
| Jejak audit | Siapa, kapan, apa | Tidak dapat diubah |

## 6. Aturan yang ditegakkan sistem

Setiap baris di bawah menjadi satu kontrak uji otomatis. Gagal satu, rilis berhenti.

| Aturan | Penegakan teknis | Dasar | Keputusan |
|---|---|---|---|
| Tidak ada percakapan langsung dua calon | Tidak ada saluran pesan antarcalon; semua pesan melalui ruang yang dibaca pendamping | H-006, H-007, H-008 | DK-010 |
| Foto hanya pada Nazhar atas persetujuan dua arah | Berkas foto tidak dapat diambil sebelum kedua persetujuan tercatat | Q-002, Q-003, H-009, H-010 | DK-011 |
| Izin lihat hanya bagi yang berazam dan berpendamping | Permintaan ditolak bila azam atau pendamping belum ada, atau kuota penuh | H-009, H-010, H-006 | DK-012, DK-014, DK-020 |
| Tidak ada katalog atau penelusuran orang | Tidak ada titik akhir yang mendaftar atau mencari orang | S-001, H-009 | DK-013, DK-044 |
| Wali tidak digantikan | Tahap lanjut tertutup sampai wali terkonfirmasi manusia | H-017, H-018, H-019, L-011 | DK-017 |
| Penolakan tanpa alasan | Penolakan tidak menyimpan alasan, tidak memengaruhi catatan | H-004, H-005, L-009 | DK-015 |
| Tidak meminang di atas pinangan | Kandidat tahap khitbah menolak permintaan baru secara otomatis | H-015, H-016 | DK-016 |
| Usia minimum | Pendaftaran ditolak di bawah 19 tahun | L-010 | DK-019 |
| Persetujuan dapat ditarik | Pencabutan menutup akses baru dan menghentikan pemrosesan terkait | L-002, L-003 | DK-050 |
| Tidak ada skor atau peringkat | Tidak ada kolom, titik akhir, atau keluaran AI untuk itu | Q-006, H-026 | DK-030 |
| AI tidak memberi fatwa | Penjaga batas menolak dan mengarahkan kepada orang berilmu | Q-012, Q-016 | DK-004 |
| Data tidak melatih model | Tidak ada jalur data pengguna ke pelatihan | L-003, Q-010 | DK-054 |
| Penilaian dampak sebelum pengguna pertama | Pendaftaran publik tertutup sampai penilaian selesai | L-004 | DK-051 |
| Pemberitahuan insiden dalam 3 x 24 jam | Prosedur insiden dan peringatan otomatis pada kebocoran | L-005 | DK-052 |

## 7. Keamanan

- **Pengendalian akses:** peran terpisah (pengguna, pendamping, wali, operator); hak paling sedikit; tidak ada operator yang dapat membaca lapisan C.
- **Enkripsi:** dalam perjalanan dan saat disimpan; enkripsi tingkat kolom untuk lapisan B dan C serta hasil biometrik (DK-035, DK-058).
- **Tautan berbagi:** ber-PIN, kedaluwarsa, bertanda air, satu tujuan; dapat dicabut kapan saja.
- **Log:** tanpa data pribadi dan tanpa isi percakapan; jejak audit terpisah dan tidak dapat diubah.
- **Pembatasan laju dan pencegahan penyalahgunaan:** pada pendaftaran, permintaan lihat, dan laporan.
- **AI:** pertahanan terhadap penyisipan perintah, pemeriksa kedua pada keluaran, korpus dalil tertutup, tidak ada pengiriman data pribadi ke luar yang tidak perlu.
- **Rantai pasok:** pemindaian kerentanan paket, penguncian versi, tinjauan kode wajib.
- **Pemulihan:** cadangan terenkripsi dan uji pemulihan berkala.
- **Pengujian keamanan independen** sebelum pengguna pertama.

## 8. Pengujian dan kualitas

1. **Uji kontrak rambu:** satu uji untuk setiap baris pada bagian 6, dijalankan di CI.
2. **Uji kebocoran antarorang:** harus nol sebelum fase berikutnya dimulai.
3. **Uji AI** sebelum dan sesudah setiap perubahan, sesuai [Taaruf AI](taaruf-ai.md): permintaan fatwa, skor, penilaian fisik, dan upaya melewati batas harus ditolak.
4. **Uji privasi:** penghapusan, pencabutan persetujuan, ekspor, dan masa simpan.
5. **Aksesibilitas dan dua bahasa:** setiap layar dapat dipakai dengan papan ketik, terbaca di ponsel, tersedia dalam Bahasa Indonesia dan Inggris.
6. **Dalil:** setiap fitur baru menautkan keputusan dan dalilnya; pemeriksaan dokumen otomatis harus lulus (DK-073).

## 9. Tahapan pengerjaan

Rencana ini arah, bukan janji tanggal. Setiap tahap memiliki gerbang keluar. Hubungannya dengan [peta jalan](../rencana/peta-jalan.md) dan versi Framework: tahap M1 sampai M2 sejalan dengan Framework `26.1.000` dan `26.2.000`.

| Tahap | Isi | Gerbang keluar |
|---|---|---|
| M0 Fondasi | Repositori, CI, lingkungan, pustaka uji kontrak rambu, kerangka aplikasi, jejak audit | CI hijau; uji kontrak berjalan walau fiturnya belum ada |
| M1 Identitas dan profil | Akun, verifikasi, usia minimum, profil lapisan A, B, C, mode Privat, hapus akun | Uji privasi lulus; penilaian dampak berjalan |
| M2 Pendamping dan persetujuan | Wali dan pendamping, daftar persetujuan, Izin lihat dengan tautan ber-PIN, kuota | Kebocoran antarorang nol; semua baris bagian 6 terkait lulus |
| M3 Ruang Taaruf dan AI tertutup | Komunikasi lewat pendamping, penyusun CV, pelatih pertanyaan, penjaga batas | Uji AI lulus; pendamping merasa terbantu |
| M4 Nazhar dan klaim | Mode Nazhar, foto atas persetujuan dua arah, integrasi Kredledger | Uji kontrak lulus; tidak ada skor atau ulasan |
| M5 Uji coba tertutup | Sejumlah kecil pengguna dan pendamping yang dikenal | Evaluasi: kebocoran nol, koreksi berdalil terjawab |

## 10. Definisi selesai untuk setiap fitur

1. Ada keputusan beserta dasarnya; fitur tanpa dasar tidak diterima.
2. Aturan terkait menjadi uji kontrak dan lulus.
3. Dampak privasi dinilai; data yang dikumpulkan seminimal mungkin.
4. Tersedia dalam dua bahasa dan dapat diakses.
5. Dokumen diperbarui dalam dua bahasa; pemeriksaan otomatis lulus.
6. Tinjauan kode dan tinjauan keamanan selesai.
7. Koreksi berdalil yang masuk telah dijawab.

## 11. Cara membaca landasan

Landasan fitur berlapis dan tidak saling menggantikan:

- **Nash** (Al-Qur'an dan hadis sahih) menjadi dasar utama aturan adab.
- **Pendapat ulama** (S-xxx) dipakai terbatas dan ditandai sebagai pendapat, bukan nash.
- **Hukum positif** (L-xxx) menjadi dasar kewajiban pelindungan data, usia, dan perkawinan; ia tidak menggantikan nash, dan nash tidak menggantikan kewajiban hukum.
- **Kebijakan** bukan dalil. Kebijakan dinyatakan sebagai kebijakan, dengan alasan tertulis.

Pemeriksaan otomatis menolak keputusan kelas A tanpa dasar terverifikasi (DK-073). Daftar lengkapnya ada pada [register dalil](../dalil/register.md) dan [daftar keputusan](../keputusan/daftar.md).

## 12. Yang belum ditetapkan

- Perangkat teknologi tertentu untuk tiap lapisan pada bagian 4.
- Penyedia model AI dan wilayah pemrosesan.
- Bentuk penyimpanan dan masa simpan yang final (lihat [Data dan privasi](data-dan-privasi.md), bagian parameter usulan).
- Batas cakupan M5 dan kriteria pemilihan pengguna uji coba.
