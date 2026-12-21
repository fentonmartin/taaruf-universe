# Taaruf Universe

[![License: MIT](https://img.shields.io/badge/license-MIT-111111?style=flat-square)](LICENSE)
[![Docs](https://img.shields.io/badge/docs-26.3.001-111111?style=flat-square)](CHANGELOG.md)
[![Check](https://github.com/fentonmartin/taaruf-universe/actions/workflows/check.yml/badge.svg)](https://github.com/fentonmartin/taaruf-universe/actions/workflows/check.yml)
[![Deploy](https://github.com/fentonmartin/taaruf-universe/actions/workflows/pages.yml/badge.svg)](https://github.com/fentonmartin/taaruf-universe/actions/workflows/pages.yml)
![Node](https://img.shields.io/badge/node-%3E%3D20-339933?style=flat-square&logo=node.js&logoColor=white)
[![Live](https://img.shields.io/badge/live-fen.my.id%2Ftaaruf--universe-111111?style=flat-square)](https://fen.my.id/taaruf-universe/)

*A non-profit digital ecosystem empowering dignified taaruf through open frameworks, trusted partnerships, and privacy-first technology.*

Spesifikasi, register dalil, dan rencana ekosistem pra-nikah yang berpegang pada syariat dan adab Islam.

**Baca:** https://fen.my.id/taaruf-universe/ (alamat `fentonmartin.github.io/taaruf-universe` mengarah ke sana)

> **Status: tahap perancangan.** Belum ada layanan yang berjalan; yang tertulis adalah rancangan. Repositori ini berisi dokumen, data sumber, dan alat pemeriksa dokumen, bukan produk jadi. Dokumen ini bukan fatwa dan bukan nasihat hukum.

## Apa ini

Taaruf Universe membayangkan ekosistem yang membantu orang yang serius menikah menjalani ta'aruf dengan cara yang terjaga: profil berstandar, izin lihat lewat pendamping, asisten AI yang tidak berfatwa, dan catatan kepercayaan yang hanya memuat klaim terverifikasi. Seluruh rancangan tunduk pada rambu Islam dan adab yang **tidak dapat ditawar**.

## Tiga aturan yang mengikat repositori ini

1. **Setiap fitur dan keputusan wajib bersumber.** Dasarnya Al-Qur'an, hadis yang terverifikasi derajatnya, dan peraturan perundang-undangan. Keputusan kelas A tanpa dasar terverifikasi tidak dapat ditetapkan; pemeriksaan otomatis menolaknya.
2. **Rambu Islam dan adab tidak dapat ditawar.** Fitur yang bertentangan dibuang.
3. **Koreksi terbuka, dengan landasan hukum.** Siapa pun dapat mengoreksi isi dan standar. Koreksi wajib menyertakan landasan agar dapat dikaji. Lihat [CONTRIBUTING.md](CONTRIBUTING.md).

## Isi repositori

```
docs/            Dokumen (Bahasa Indonesia): prinsip, arsitektur, tata kelola, rencana, dalil, keputusan
data/            Sumber kebenaran: dalil.json (59 dalil), keputusan.json (45 keputusan)
scripts/         Pembuat register dan pemeriksa dokumen (Node, tanpa dependensi)
site/            Situs dokumentasi (Astro Starlight) yang dibangun dari docs/
.github/         Alur CI, templat isu koreksi, templat permintaan perubahan
```

Halaman `docs/dalil/*` dan `docs/keputusan/daftar.md` **dihasilkan otomatis** dari `data/`. Ubah datanya, bukan halamannya.

## Mulai cepat

Memerlukan Node 20 atau lebih baru.

```bash
git clone https://github.com/fentonmartin/taaruf-universe.git
cd taaruf-universe
npm test            # memeriksa data, tautan, ID sumber, gerbang sumber, dan kebersihan
npm run render      # menghasilkan ulang register dari data/
npm run site:build  # membangun situs (memerlukan: npm ci --prefix site)
```

## Gerbang sumber

`npm test` menolak perubahan bila:

- keputusan kelas A tidak memiliki dasar, atau dasarnya tidak sesuai jenisnya (misalnya "nash" tanpa ayat atau hadis);
- keputusan kelas A berstatus *ditetapkan* hanya bersandar pada kebijakan desain atau pendapat sekunder;
- sebuah hadis dinilai daif oleh salah satu penilai pada dataset;
- sebuah entri hadis tidak memuat kata kunci yang sesuai topiknya (nomor hadis mungkin keliru);
- tautan rusak, ID sumber tidak dikenal, register tidak mutakhir, atau ada rahasia atau nomor telepon.

## Versi

Format `[XX].[Y].[ZZZ]`, misalnya `26.1.000`. Penjelasan: [docs/tentang/versi.md](docs/tentang/versi.md). Riwayat: [CHANGELOG.md](CHANGELOG.md).

## English summary

*Taaruf Universe* is a specification and plan (not yet a running product) for a pre-marriage ecosystem bound by Islamic law and etiquette. Documentation is in Indonesian. Every feature and decision must cite a verifiable source (Qur'an, graded hadith, Indonesian statute); decisions are stored in `data/keputusan.json` with their sources in `data/dalil.json`, and `npm test` enforces a source gate. Corrections are welcome from anyone but must include their legal or textual basis. The documents are not a fatwa and not legal advice.

## Keamanan dan kontribusi

Lihat [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), dan [AGENTS.md](AGENTS.md).

## Lisensi

MIT. Lihat [LICENSE](LICENSE). Hak cipta (c) 2026 Fenton Martin. Teks dalil yang dikutip tetap tunduk pada ketentuan sumbernya; lihat [NOTICE.md](NOTICE.md).
