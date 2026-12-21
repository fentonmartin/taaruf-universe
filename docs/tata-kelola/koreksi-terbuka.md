---
title: "Koreksi terbuka"
description: "Cara siapa pun mengoreksi isi dan standar dengan landasan hukum, serta batas koreksi atas orang."
versi: "26.2.000"
status: "draf"
---

## 1. Prinsip

Karena tidak ada dewan pengawas syariah (DK-043), kebenaran dijaga dengan keterbukaan. **Siapa pun boleh mengirim koreksi, sanggahan, atau kritik** atas konten pengetahuan, korpus dalil, Taaruf Framework, standar Kredledger, standar adab, dan kebijakan (DK-040).

Landasannya hadis bahwa agama adalah nasihat (H-014) dan perintah saling menasihati untuk kebenaran dan kesabaran (Q-013). Koreksi diterima dengan terbuka dan dikerjakan sebagai amanah (Q-010).

## 2. Syarat koreksi: landasan hukum wajib

Koreksi yang diproses adalah koreksi yang menyertakan landasan agar dapat dikaji. Landasan yang diterima:

| Jenis | Yang harus disertakan |
|---|---|
| Ayat Al-Qur'an | Nomor surat dan ayat, dan bagian yang dimaksud |
| Hadis | Kitab dan nomor, derajat menurut penilai yang dirujuk, dan sumber teksnya |
| Pendapat ulama | Nama ulama, karya dan halaman atau tautan asli, dan apakah ada pendapat lain |
| Hukum positif | Nama peraturan, nomor, tahun, dan pasal, beserta tautan naskah resmi |
| Bukti teknis | Langkah reproduksi atau data yang dapat diperiksa |

Pengirim juga diminta menjelaskan hubungan antara landasan itu dan bagian yang dikoreksi. Masukan tanpa landasan tetap dibaca sebagai saran, tetapi tidak menjadi koreksi yang wajib dijawab.

Pedoman bagi pengirim:

1. Kutip dari sumber primer, bukan dari kutipan orang lain.
2. Sebutkan bila ada perbedaan derajat hadis atau perbedaan pendapat ulama.
3. Sebutkan keputusan (DK) atau dalil (Q, H, L, S) yang terdampak.

## 3. Proses

1. **Penyampaian.** Melalui isu berformat "Koreksi berdalil" pada repositori, atau permintaan perubahan yang menyunting `data/` dan dokumen.
2. **Pemeriksaan.** Tim memeriksa landasan pada sumber primer. Pemeriksaan mengikuti [metodologi sumber](../dalil/metodologi.md).
3. **Jawaban.** Jawaban diberikan dalam jangka tetap (usulan 14 hari) dan dicatat pada log publik: diterima, diterima sebagian, ditolak, atau dalam proses, **beserta alasan**.
4. **Penarikan sementara.** Bila koreksi berdalil menyangkut entri korpus dan belum terjawab, entri itu ditarik dari jawaban AI sampai ada putusan beralasan (DK-041). Ini menjaga larangan mengikuti sesuatu yang tidak diketahui (Q-012) dan perintah memeriksa berita (Q-004).
5. **Perubahan.** Perubahan yang diterima menaikkan nomor versi, masuk catatan perubahan, dan menyebut pengirim bila bersedia.

Perubahan pada keputusan kelas A hanya dapat disahkan bila dasarnya terverifikasi, sesuai gerbang sumber (DK-073).

## 4. Pengganti dewan pengawas

| Tanpa peninjau | Gantinya |
|---|---|
| Tidak ada yang memeriksa dalil sebelum terbit | Setiap entri memuat sumber, nomor, dan derajat; korpus kecil dan dapat diperiksa siapa pun; masa koreksi terbuka sebelum masuk AI |
| Tidak ada yang menyatakan "sesuai syariat" | Produk tidak mengklaimnya; hanya "disusun mengikuti dalil berikut" dan mengundang koreksi (DK-003) |
| AI dapat keliru | AI menjawab dari korpus tertutup, menolak di luar korpus, dan diuji sebelum dan sesudah tiap perubahan |
| Tidak ada penengah bila ulama berbeda pendapat | Perbedaan dicatat sebagai perbedaan; rambu memilih pendapat yang paling berhati-hati dan menuliskan alternatifnya |

Risiko yang diterima: tanpa peninjau independen, kesalahan dalil lebih mungkin lolos. Karena itu keputusan ini ditinjau ulang bila koreksi berdalil menuntutnya.

## 5. Batas: koreksi atas isi, bukan atas orang

Koreksi terbuka berlaku untuk **isi dan standar**, bukan untuk individu. Sanggahan atau laporan tentang seseorang (profil, perilaku, pendamping) **tidak dipublikasikan**. Tidak ada kolom komentar pada profil dan tidak ada ulasan publik (DK-042).

Laporan tentang orang masuk kanal tertutup. Alasannya, membuka aib seseorang di ruang terbuka bertentangan dengan larangan menggunjing dan mencari-cari kesalahan (Q-006), dengan perintah menutupi aib (H-023, H-024), dan membuka pintu fitnah. Laporan diperiksa kebenarannya sebelum tindakan (Q-004; DK-032). Hasilnya berupa pembatasan atau penutupan akun, bukan label yang tampil.

## 6. Kanal

- Isu koreksi: gunakan templat **Koreksi berdalil** pada repositori.
- Kerentanan keamanan: jangan dilaporkan melalui isu terbuka; ikuti [kebijakan keamanan](https://github.com/fentonmartin/taaruf-universe/blob/master/SECURITY.md).
