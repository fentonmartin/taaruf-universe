# Riwayat perubahan

Format versi `[XX].[Y].[ZZZ]`. Lihat [docs/tentang/versi.md](docs/tentang/versi.md).

## 26.4.000 (2026-12-21)

- Keputusan wajib verifikasi Kredledger (DK-074): semua pengguna Taaruf harus terverifikasi sebelum layanan inti; pembuat dan moderator komunitas wajib terverifikasi.
- Satu klaim Kredledger saja, "Profil individu terverifikasi"; wali, pendamping, lembaga, dan edukasi tetap klaim platform Taaruf.
- Batas data: hanya identitas/usia dan bukti minimum ke Kredledger; data lain tetap di Taaruf.
- Checklist integrasi Kredledger baru, Indonesia dan Inggris.
- Update arsitektur, data dan privasi, peta jalan, risiko, dan pertanyaan terbuka.

## 26.3.001 (2026-12-21)

- Deskripsi situs dipendekkan di bawah 160 karakter.
- Tautan kebijakan di footer diberi judul bahasa Inggris (Privacy Policy, Terms of Service, Security Policy) untuk pembaca dan alat bantu.

## 26.3.000 (2026-12-21)

- Halaman baru: rancangan teknis produk (niat dan amanah, komponen, aturan yang ditegakkan sistem, keamanan, pengujian, tahapan pengerjaan).
- Halaman baru: privasi dan cookie, dan syarat penggunaan, untuk situs dokumentasi.
- Metodologi: bagian transparansi penyusunan (bantuan AI, sumber, tinjauan).
- Prinsip: pernyataan niat dan amanah.
- Situs: footer seragam dengan tautan kebijakan, peta situs, llms.txt, kebijakan referrer dan CSP lewat meta, deskripsi tanpa tanda petik, kartu bagikan (og.png) diperbaiki agar teks tidak terpotong.

## 26.2.003 (2026-12-21)

- Menyembunyikan menu kiri atau daftar isi kanan hanya menyembunyikan isinya; tata letak, konten, dan panel lainnya tidak bergeser.

## 26.2.002 (2026-12-21)

- Perbaikan situs: menyembunyikan menu kiri tidak lagi merusak kolom daftar isi di kanan, dan konten kini bergeser ke kiri dengan benar.
- Tombol terang atau gelap kini paling kanan pada bilah atas (desktop dan menu ponsel).
- Tombol sembunyikan menu tidak lagi muncul di ponsel.

## 26.2.001 (2026-12-21)

- Seluruh penyebutan nama domain dihapus dari dokumen dan data; ekosistem kini dijelaskan sebagai empat ranah layanan (Yayasan, Produk, Pengetahuan, Kemitraan).
- Beranda memuat deskripsi organisasi: "Ekosistem digital nirlaba yang memberdayakan ta'aruf yang bermartabat melalui kerangka kerja terbuka, kemitraan tepercaya, dan teknologi yang mengutamakan privasi."
- Situs dapat diterbitkan dari dua repositori (pribadi dan organisasi) dengan isi yang sama; alamat dan nama repositori dibaca dari variabel lingkungan dengan nilai bawaan masing-masing repositori.

## 26.2.000 (2026-12-21)

- Versi English untuk seluruh halaman, register dalil, dan daftar keputusan, dengan tombol bahasa (ID | EN) pada situs.
- Situs: logo dan favicon, ikon mode terang atau gelap, tombol sembunyikan menu kiri dan daftar isi, tabel penuh lebar, pencarian di tengah.
- Teks Arab ditampilkan dengan fon Naskh dan harakat, dalam bagian lipat; terjemahan juga dalam bagian lipat.
- Bahasa Indonesia dirapikan; istilah "uji merah" diganti "pengujian"; catatan keputusan dirapikan (DK-001 sampai DK-072).

## 26.1.000 (2026-12-21)

Rilis awal kumpulan dokumen.

- 22 halaman dokumen: prinsip, glosarium, versi, ekosistem, Framework, Kredledger, Taaruf AI, matchmaking beradab, pendamping, data dan privasi, koreksi terbuka, yayasan dan kemitraan, peta jalan, risiko, pertanyaan terbuka, metodologi sumber, serta empat halaman hasil otomatis.
- `data/dalil.json`: 59 dalil (16 ayat, 29 hadis, 12 sumber hukum positif, 2 pendapat ulama sekunder).
- `data/keputusan.json`: 45 keputusan kelas A dan B dengan jenis dasar dan status.
- Gerbang sumber otomatis (`npm test`) dan situs dokumentasi (Astro Starlight).
- Dua hadis diuji dan dikecualikan karena penilaian derajat yang diperselisihkan (lihat metodologi sumber).
