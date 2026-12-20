# Berkontribusi

Terima kasih telah membantu. Repositori ini menyusun ketentuan yang menyangkut agama dan data pribadi, sehingga aturannya lebih ketat daripada repositori biasa.

## Aturan dasar

1. **Setiap perubahan pada keputusan kelas A wajib menyertakan dasarnya**: ayat (surat dan ayat), hadis (kitab, nomor, derajat), atau peraturan (nama, nomor, tahun, pasal, tautan resmi). Tanpa dasar, perubahan tidak dapat digabung.
2. **Kutip dari sumber primer.** Kutipan dari kutipan orang lain berstatus sekunder dan hanya menguatkan.
3. **Sebutkan perbedaan.** Bila derajat hadis diperselisihkan atau ulama berbeda pendapat, tuliskan.
4. **Jangan mengklaim fatwa, sertifikasi, atau persetujuan ulama** atas dokumen ini.
5. **Jangan memasukkan data pribadi** (nama, nomor telepon, alamat, tangkapan layar percakapan) atau rahasia.
6. **Tanpa tanda pisah panjang** pada dokumen; pemeriksa otomatis menolaknya.

## Mengoreksi isi

Gunakan templat isu **Koreksi berdalil**. Isi:

- bagian yang dikoreksi (halaman, ID keputusan DK-xxx, atau ID dalil);
- apa yang menurut Anda keliru;
- landasan Anda, sesuai tabel pada [koreksi terbuka](docs/tata-kelola/koreksi-terbuka.md);
- bila ada, pendapat lain yang berbeda.

Koreksi tanpa landasan tetap dibaca sebagai saran, tetapi tidak wajib dijawab. Jawaban tim dicatat bersama alasannya.

## Mengubah dokumen

```bash
git clone https://github.com/fentonmartin/taaruf-universe.git
cd taaruf-universe
git checkout -b perbaikan-singkat
# sunting docs/ (halaman buatan tangan) atau data/ (sumber dalil dan keputusan)
npm run render      # bila data/ berubah
npm test
```

- Halaman `docs/dalil/*.md` dan `docs/keputusan/daftar.md` dihasilkan otomatis. Jangan disunting langsung.
- Menambah dalil: lihat bagian terakhir [metodologi sumber](docs/dalil/metodologi.md).
- Menambah keputusan: tambahkan pada `data/keputusan.json` dengan ID berikutnya, tetapkan kelas, jenis dasar, dan status. Status *ditetapkan* hanya bila pemilik produk menetapkannya.
- Perubahan yang menaikkan versi ditulis pada [CHANGELOG.md](CHANGELOG.md) (format `[XX].[Y].[ZZZ]`).

## Pesan komit

Bahasa Inggris, singkat, bentuk perintah: `docs: correct hadith grade for H-009`. Awalan: `docs`, `data`, `fix`, `feat`, `chore`, `ci`.

## Keamanan

Jangan melaporkan kerentanan lewat isu publik. Lihat [SECURITY.md](SECURITY.md).

## Lisensi kontribusi

Dengan berkontribusi, Anda setuju kontribusi Anda berlisensi MIT.
