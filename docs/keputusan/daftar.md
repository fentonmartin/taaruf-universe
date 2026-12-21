---
title: "Daftar keputusan dan dasarnya"
description: "Seluruh keputusan dan fitur beserta dasar syar'i atau hukum, jenis dasar, dan statusnya."
versi: "26.4.000"
status: "dihasilkan otomatis dari data/"
---

> Halaman ini dihasilkan otomatis dari berkas `data/`. Jangan disunting langsung; ubah datanya lalu jalankan `npm run render`.

## Cara membaca

- **Kelas A** (normatif): menyangkut hukum syar'i, adab, hak pengguna, atau kewajiban hukum. Wajib berdasar dalil atau sumber hukum yang terverifikasi.
- **Kelas B** (teknis atau organisasi): tidak memerlukan dalil, tetapi alasannya dicatat dan tidak boleh bertentangan dengan keputusan kelas A.

**Jenis dasar**

- `nash`: Nash langsung (Al-Qur'an atau hadis)
- `penerapan`: Penerapan atas nash (ijtihad produk)
- `hukum-positif`: Hukum positif Indonesia
- `pendapat-ulama`: Pendapat ulama (sumber sekunder)
- `kebijakan`: Kebijakan rancangan (tanpa nash)

**Status**

- `ditetapkan`: Ditetapkan pemilik produk
- `kewajiban-hukum`: Kewajiban hukum
- `usulan`: Usulan, menunggu penetapan
- `perlu-penguatan`: Perlu penguatan dasar

Gerbang sumber: keputusan kelas A tidak boleh berstatus `ditetapkan` bila dasarnya hanya kebijakan rancangan atau pendapat sekunder. Pemeriksaan ini berjalan otomatis (`npm run check`).

**Ringkasan:** 46 keputusan; 11 ditetapkan pemilik produk; 25 usulan, menunggu penetapan; 2 perlu penguatan dasar; 8 kewajiban hukum.

## Ringkasan tabel

| ID | Keputusan | Kelas | Status | Dasar |
|---|---|---|---|---|
| [DK-001](#dk-001) | Tujuan produk | A | ditetapkan | [Q-001](../dalil/quran.md#q-001), [H-001](../dalil/hadis.md#h-001), [Q-014](../dalil/quran.md#q-014) |
| [DK-002](#dk-002) | Rambu Islam dan adab tidak dapat ditawar | A | ditetapkan | [Q-015](../dalil/quran.md#q-015), [Q-008](../dalil/quran.md#q-008) |
| [DK-003](#dk-003) | Batas klaim kesyariahan | A | ditetapkan | [Q-012](../dalil/quran.md#q-012), [Q-007](../dalil/quran.md#q-007) |
| [DK-004](#dk-004) | AI tidak memberi fatwa | A | usulan | [Q-012](../dalil/quran.md#q-012), [Q-016](../dalil/quran.md#q-016) |
| [DK-005](#dk-005) | Manusia memutuskan, AI membantu proses | A | usulan | [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005), [H-017](../dalil/hadis.md#h-017), [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011) |
| [DK-010](#dk-010) | Tidak ada percakapan langsung dua calon tanpa pendamping | A | usulan | [H-006](../dalil/hadis.md#h-006), [H-007](../dalil/hadis.md#h-007), [H-008](../dalil/hadis.md#h-008), [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003) |
| [DK-011](#dk-011) | Foto hanya pada tahap Nazhar dengan persetujuan dua arah | A | usulan | [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003), [H-009](../dalil/hadis.md#h-009), [H-010](../dalil/hadis.md#h-010) |
| [DK-012](#dk-012) | Izin lihat CV hanya bagi yang berazam meminang | A | perlu-penguatan | [H-009](../dalil/hadis.md#h-009), [H-010](../dalil/hadis.md#h-010), [S-001](../dalil/hukum.md#s-001) |
| [DK-013](#dk-013) | Tidak ada katalog atau penelusuran orang | A | perlu-penguatan | [S-001](../dalil/hukum.md#s-001), [H-009](../dalil/hadis.md#h-009) |
| [DK-014](#dk-014) | Kuota permintaan aktif | B | usulan | - |
| [DK-015](#dk-015) | Pemilik CV boleh menolak tanpa alasan | A | usulan | [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005), [H-002](../dalil/hadis.md#h-002), [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011) |
| [DK-016](#dk-016) | Calon yang sedang dikhitbah tidak menerima permintaan baru | A | usulan | [H-015](../dalil/hadis.md#h-015), [H-016](../dalil/hadis.md#h-016) |
| [DK-017](#dk-017) | Wali dikonfirmasi oleh manusia; sistem tidak menggantikan wali | A | usulan | [H-017](../dalil/hadis.md#h-017), [H-018](../dalil/hadis.md#h-018), [H-019](../dalil/hadis.md#h-019), [H-020](../dalil/hadis.md#h-020), [H-021](../dalil/hadis.md#h-021), [L-011](../dalil/hukum.md#l-011) |
| [DK-018](#dk-018) | Persetujuan kedua calon dicatat | A | kewajiban-hukum | [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011), [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005) |
| [DK-019](#dk-019) | Usia minimum 19 tahun | A | kewajiban-hukum | [L-010](../dalil/hukum.md#l-010) |
| [DK-020](#dk-020) | Pendamping wajib untuk Izin lihat | A | usulan | [H-006](../dalil/hadis.md#h-006), [H-007](../dalil/hadis.md#h-007), [H-002](../dalil/hadis.md#h-002), [Q-009](../dalil/quran.md#q-009) |
| [DK-021](#dk-021) | Pendamping sejenis kelamin sebagai pengaturan awal | B | usulan | [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003) |
| [DK-022](#dk-022) | Biaya layanan pendamping tetap, bukan komisi per pasangan | B | usulan | [Q-011](../dalil/quran.md#q-011), [H-029](../dalil/hadis.md#h-029) |
| [DK-023](#dk-023) | Saran kandidat hanya kepada pendamping | A | usulan | [L-004](../dalil/hukum.md#l-004), [Q-006](../dalil/quran.md#q-006), [H-022](../dalil/hadis.md#h-022) |
| [DK-030](#dk-030) | Kredledger hanya memuat klaim positif yang dapat diverifikasi | A | ditetapkan | [Q-006](../dalil/quran.md#q-006), [Q-005](../dalil/quran.md#q-005), [H-023](../dalil/hadis.md#h-023), [H-024](../dalil/hadis.md#h-024), [H-025](../dalil/hadis.md#h-025), [H-026](../dalil/hadis.md#h-026) |
| [DK-031](#dk-031) | Referensi atas permintaan | A | usulan | [H-011](../dalil/hadis.md#h-011), [H-012](../dalil/hadis.md#h-012), [H-013](../dalil/hadis.md#h-013), [H-028](../dalil/hadis.md#h-028), [S-002](../dalil/hukum.md#s-002) |
| [DK-032](#dk-032) | Laporan tentang individu melalui kanal tertutup | A | usulan | [Q-004](../dalil/quran.md#q-004), [Q-006](../dalil/quran.md#q-006), [H-023](../dalil/hadis.md#h-023), [H-025](../dalil/hadis.md#h-025) |
| [DK-033](#dk-033) | Klaim dapat dicabut; pemilik dapat melihat penerbit dan penampil | A | usulan | [L-002](../dalil/hukum.md#l-002), [Q-010](../dalil/quran.md#q-010) |
| [DK-034](#dk-034) | Tidak ada data pribadi pada rantai publik | A | usulan | [L-002](../dalil/hukum.md#l-002), [L-001](../dalil/hukum.md#l-001) |
| [DK-035](#dk-035) | Verifikasi wajah diperlakukan sebagai pemrosesan data biometrik | A | usulan | [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003), [L-004](../dalil/hukum.md#l-004), [Q-007](../dalil/quran.md#q-007) |
| [DK-040](#dk-040) | Koreksi terbuka atas isi dan standar | A | ditetapkan | [H-014](../dalil/hadis.md#h-014), [Q-013](../dalil/quran.md#q-013), [Q-009](../dalil/quran.md#q-009) |
| [DK-041](#dk-041) | Entri ditarik sementara bila ada koreksi berdalil yang belum terjawab | A | usulan | [Q-004](../dalil/quran.md#q-004), [Q-012](../dalil/quran.md#q-012) |
| [DK-042](#dk-042) | Koreksi atas orang tidak dilakukan secara terbuka | A | usulan | [Q-006](../dalil/quran.md#q-006), [H-025](../dalil/hadis.md#h-025), [H-023](../dalil/hadis.md#h-023) |
| [DK-043](#dk-043) | Tidak ada dewan pengawas syariah | B | ditetapkan | [Q-016](../dalil/quran.md#q-016) |
| [DK-044](#dk-044) | Profil tidak publik | A | ditetapkan | [H-023](../dalil/hadis.md#h-023), [Q-006](../dalil/quran.md#q-006), [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003) |
| [DK-045](#dk-045) | Yayasan sebagai penjaga standar | A | usulan | [L-012](../dalil/hukum.md#l-012) |
| [DK-046](#dk-046) | Pemisahan sosial dan komersial | A | usulan | [Q-010](../dalil/quran.md#q-010), [L-003](../dalil/hukum.md#l-003), [L-012](../dalil/hukum.md#l-012) |
| [DK-050](#dk-050) | Persetujuan eksplisit per tujuan, dapat ditarik | A | kewajiban-hukum | [L-003](../dalil/hukum.md#l-003), [L-002](../dalil/hukum.md#l-002), [Q-008](../dalil/quran.md#q-008) |
| [DK-051](#dk-051) | Penilaian dampak sebelum pengguna pertama | A | kewajiban-hukum | [L-004](../dalil/hukum.md#l-004) |
| [DK-052](#dk-052) | Pemberitahuan insiden dalam 3 x 24 jam | A | kewajiban-hukum | [L-005](../dalil/hukum.md#l-005) |
| [DK-053](#dk-053) | Transfer lintas negara memerlukan dasar hukum | A | kewajiban-hukum | [L-007](../dalil/hukum.md#l-007) |
| [DK-054](#dk-054) | Tidak melatih model dengan data pengguna | A | usulan | [L-003](../dalil/hukum.md#l-003), [Q-010](../dalil/quran.md#q-010) |
| [DK-055](#dk-055) | Pejabat atau petugas pelindungan data | A | kewajiban-hukum | [L-006](../dalil/hukum.md#l-006), [L-008](../dalil/hukum.md#l-008) |
| [DK-056](#dk-056) | Mematuhi PP 33/2026 | A | kewajiban-hukum | [L-008](../dalil/hukum.md#l-008) |
| [DK-057](#dk-057) | Hak keberatan atas keputusan otomatis | A | usulan | [L-002](../dalil/hukum.md#l-002) |
| [DK-058](#dk-058) | Data kesehatan dan keuangan dibatasi paling ketat | A | usulan | [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003), [H-023](../dalil/hadis.md#h-023) |
| [DK-070](#dk-070) | Format versi [XX].[Y].[ZZZ] | B | ditetapkan | - |
| [DK-071](#dk-071) | Kredledger sebagai mesin kepercayaan | B | ditetapkan | - |
| [DK-072](#dk-072) | Dokumen dalam dua bahasa | B | usulan | - |
| [DK-073](#dk-073) | Gerbang sumber | B | ditetapkan | - |
| [DK-074](#dk-074) | Wajib verifikasi Kredledger untuk pengguna Taaruf | B | ditetapkan | - |

## Rincian

<a id="dk-001"></a>

### DK-001 · Tujuan produk

Produk membantu proses ta'aruf yang bertujuan menuju pernikahan. Produk ini bukan layanan pacaran ataupun hiburan.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Ditetapkan pemilik produk
- Dasar: [Q-001](../dalil/quran.md#q-001), [H-001](../dalil/hadis.md#h-001), [Q-014](../dalil/quran.md#q-014)
- Catatan: Sesuai visi awal proyek.

<a id="dk-002"></a>

### DK-002 · Rambu Islam dan adab tidak dapat ditawar

Seluruh fitur harus sesuai dengan rambu Islam dan adab. Fitur yang bertentangan dihapus, bukan dijadikan pengecualian.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Ditetapkan pemilik produk
- Dasar: [Q-015](../dalil/quran.md#q-015), [Q-008](../dalil/quran.md#q-008)
- Catatan: Ditetapkan pemilik produk pada 21 Desember 2026.

<a id="dk-003"></a>

### DK-003 · Batas klaim kesyariahan

Produk tidak menyatakan diri bersertifikat, difatwakan, atau disetujui ulama. Klaim yang diizinkan hanya bahwa produk disusun mengikuti dalil yang tercantum dan terbuka untuk koreksi.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Ditetapkan pemilik produk
- Dasar: [Q-012](../dalil/quran.md#q-012), [Q-007](../dalil/quran.md#q-007)
- Catatan: Konsekuensi langsung dari keputusan tanpa dewan pengawas syariah (DK-043).

<a id="dk-004"></a>

### DK-004 · AI tidak memberi fatwa

Asisten AI hanya mengutip korpus dalil yang telah diverifikasi. Di luar korpus, asisten menolak menjawab dan merujuk pengguna kepada orang berilmu.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Usulan, menunggu penetapan
- Dasar: [Q-012](../dalil/quran.md#q-012), [Q-016](../dalil/quran.md#q-016)

<a id="dk-005"></a>

### DK-005 · Manusia memutuskan, AI membantu proses

Keputusan menerima, menolak, menikah, atau berhenti selalu pada manusia (calon, wali, pendamping). AI tidak menyatakan cocok atau tidak cocok.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Usulan, menunggu penetapan
- Dasar: [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005), [H-017](../dalil/hadis.md#h-017), [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011)

<a id="dk-010"></a>

### DK-010 · Tidak ada percakapan langsung dua calon tanpa pendamping

Seluruh komunikasi calon berlangsung melalui pendamping atau ruang yang dibaca pendamping. Tidak ada pesan pribadi antarcalon.

- Kelas: A
- Jenis dasar: Penerapan atas nash (ijtihad produk)
- Status: Usulan, menunggu penetapan
- Dasar: [H-006](../dalil/hadis.md#h-006), [H-007](../dalil/hadis.md#h-007), [H-008](../dalil/hadis.md#h-008), [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003)
- Catatan: Hadis melarang khalwat secara fisik. Penerapannya pada percakapan daring pribadi adalah ijtihad produk, sebagai langkah menutup jalan menuju larangan itu. Terbuka untuk koreksi berdalil.

<a id="dk-011"></a>

### DK-011 · Foto hanya pada tahap Nazhar dengan persetujuan dua arah

Foto tidak tampil pada Izin lihat. Foto baru tampil pada tahap Nazhar setelah kedua pihak menyetujui.

- Kelas: A
- Jenis dasar: Penerapan atas nash (ijtihad produk)
- Status: Usulan, menunggu penetapan
- Dasar: [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003), [H-009](../dalil/hadis.md#h-009), [H-010](../dalil/hadis.md#h-010)
- Catatan: Hadis membolehkan melihat bagi yang bertekad meminang. Pembatasan tahap adalah kebijakan kehati-hatian.

<a id="dk-012"></a>

### DK-012 · Izin lihat CV hanya bagi yang berazam meminang

Permintaan melihat CV mewajibkan pernyataan azam serius menikah dan pendamping yang terdaftar.

- Kelas: A
- Jenis dasar: Pendapat ulama (sumber sekunder)
- Status: Perlu penguatan dasar
- Dasar: [H-009](../dalil/hadis.md#h-009), [H-010](../dalil/hadis.md#h-010), [S-001](../dalil/hukum.md#s-001)
- Catatan: Syarat azam diambil dari satu pendapat ulama (sumber sekunder, S-001). Perlu dikuatkan dengan karya aslinya dan pendapat ulama lain.

<a id="dk-013"></a>

### DK-013 · Tidak ada katalog atau penelusuran orang

Individu tidak dapat menelusuri atau menjelajahi daftar orang. Peminat hanya dapat mengajukan permintaan atas calon yang dikenalkan melalui pendamping.

- Kelas: A
- Jenis dasar: Pendapat ulama (sumber sekunder)
- Status: Perlu penguatan dasar
- Dasar: [S-001](../dalil/hukum.md#s-001), [H-009](../dalil/hadis.md#h-009)
- Catatan: Dasar: syarat "bukan untuk mengetahui banyak perempuan" (S-001).

<a id="dk-014"></a>

### DK-014 · Kuota permintaan aktif

Setiap orang dibatasi jumlah permintaan Izin lihat yang aktif secara bersamaan (diusulkan 3).

- Kelas: B
- Jenis dasar: Kebijakan rancangan (tanpa nash)
- Status: Usulan, menunggu penetapan
- Dasar: tidak ada (kelas B)
- Alasan: Angka ini adalah parameter rancangan untuk menegakkan DK-013 dan dapat diubah berdasarkan hasil uji coba.

<a id="dk-015"></a>

### DK-015 · Pemilik CV boleh menolak tanpa alasan

Penolakan tidak memerlukan alasan, tidak diberi label, dan tidak memengaruhi catatan kepercayaan.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Usulan, menunggu penetapan
- Dasar: [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005), [H-002](../dalil/hadis.md#h-002), [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011)
- Catatan: Dasar: persetujuan calon (UU 1/1974 Pasal 6(1); KHI Pasal 16-17) dan teladan penolakan atau sikap diam tanpa penjelasan (H-002).

<a id="dk-016"></a>

### DK-016 · Calon yang sedang dikhitbah tidak menerima permintaan baru

Calon yang sedang berada dalam khitbah tidak dapat menerima permintaan Izin lihat baru dari pihak lain.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Usulan, menunggu penetapan
- Dasar: [H-015](../dalil/hadis.md#h-015), [H-016](../dalil/hadis.md#h-016)

<a id="dk-017"></a>

### DK-017 · Wali dikonfirmasi oleh manusia; sistem tidak menggantikan wali

Untuk perempuan, wali sudah terkonfirmasi sebelum permintaan diproses. Bila wali nasab tidak ada atau enggan, pengguna diarahkan ke jalur wali hakim sesuai ketentuan resmi.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Usulan, menunggu penetapan
- Dasar: [H-017](../dalil/hadis.md#h-017), [H-018](../dalil/hadis.md#h-018), [H-019](../dalil/hadis.md#h-019), [H-020](../dalil/hadis.md#h-020), [H-021](../dalil/hadis.md#h-021), [L-011](../dalil/hukum.md#l-011)
- Catatan: Detail kewenangan wali hakim (khususnya wali adhal) mengikuti putusan pengadilan agama menurut KHI Pasal 23(2).

<a id="dk-018"></a>

### DK-018 · Persetujuan kedua calon dicatat

Proses tidak berlanjut tanpa persetujuan kedua calon. Persetujuan dapat dicabut.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Kewajiban hukum
- Dasar: [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011), [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005)

<a id="dk-019"></a>

### DK-019 · Usia minimum 19 tahun

Pengguna calon pasangan berusia sekurang-kurangnya 19 tahun.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Kewajiban hukum
- Dasar: [L-010](../dalil/hukum.md#l-010)
- Catatan: Batas usia adalah ketentuan hukum positif. Nash tidak menetapkan angka; nash mengaitkannya dengan balig dan kesiapan.

<a id="dk-020"></a>

### DK-020 · Pendamping wajib untuk Izin lihat

Tidak ada Izin lihat tanpa pendamping terdaftar pada kedua pihak. Tersedia tiga jalur pendamping (pribadi, mitra, penugasan).

- Kelas: A
- Jenis dasar: Penerapan atas nash (ijtihad produk)
- Status: Usulan, menunggu penetapan
- Dasar: [H-006](../dalil/hadis.md#h-006), [H-007](../dalil/hadis.md#h-007), [H-002](../dalil/hadis.md#h-002), [Q-009](../dalil/quran.md#q-009)

<a id="dk-021"></a>

### DK-021 · Pendamping sejenis kelamin sebagai pengaturan awal

Pendamping sama jenis kelaminnya dengan peserta, kecuali wali menetapkan lain.

- Kelas: B
- Jenis dasar: Kebijakan rancangan (tanpa nash)
- Status: Usulan, menunggu penetapan
- Dasar: [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003)
- Alasan: Tidak ada nash langsung yang diverifikasi untuk aturan ini. Alasannya: menjaga pandangan dan kenyamanan. Perlu dikaji.

<a id="dk-022"></a>

### DK-022 · Biaya layanan pendamping tetap, bukan komisi per pasangan

Imbalan pendamping mitra berupa biaya tetap. Tidak ada komisi atas keberhasilan menjodohkan. Pendamping tidak menerima atau meneruskan uang antar pihak.

- Kelas: B
- Jenis dasar: Kebijakan rancangan (tanpa nash)
- Status: Usulan, menunggu penetapan
- Dasar: [Q-011](../dalil/quran.md#q-011), [H-029](../dalil/hadis.md#h-029)
- Catatan: Syariat membolehkan imbalan jasa yang disepakati (H-029, Q-011). Pilihan biaya tetap lebih ketat daripada syarat minimal.
- Alasan: Mencegah dorongan memaksakan pertemuan.

<a id="dk-023"></a>

### DK-023 · Saran kandidat hanya kepada pendamping

Sistem boleh menyarankan kandidat hanya kepada pendamping manusia berdasarkan kriteria yang dinyatakan pengguna sendiri, disertai alasan yang dapat diperiksa. Tidak ada skor, peringkat, atau persentase kecocokan.

- Kelas: A
- Jenis dasar: Penerapan atas nash (ijtihad produk)
- Status: Usulan, menunggu penetapan
- Dasar: [L-004](../dalil/hukum.md#l-004), [Q-006](../dalil/quran.md#q-006), [H-022](../dalil/hadis.md#h-022)
- Catatan: Skor dan pencocokan memicu penilaian dampak (UU PDP Pasal 34(2)(d),(e)). Sistem tidak menilai fisik, suku, atau kekayaan; nash mengutamakan agama (H-022) tetapi tidak melarang pertimbangan lain, sehingga ini kebijakan produk.

<a id="dk-030"></a>

### DK-030 · Kredledger hanya memuat klaim positif yang dapat diverifikasi

Tidak ada skor orang, peringkat, ulasan publik, atau label negatif pada catatan kepercayaan.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Ditetapkan pemilik produk
- Dasar: [Q-006](../dalil/quran.md#q-006), [Q-005](../dalil/quran.md#q-005), [H-023](../dalil/hadis.md#h-023), [H-024](../dalil/hadis.md#h-024), [H-025](../dalil/hadis.md#h-025), [H-026](../dalil/hadis.md#h-026)
- Catatan: Keputusan pemilik: Kredledger menjadi mesin kepercayaan. Isi dibatasi pada klaim positif terverifikasi.

<a id="dk-031"></a>

### DK-031 · Referensi atas permintaan

Referensi tentang seseorang hanya diberikan atas permintaan pendamping peminat serius, kepada orang yang ditunjuk pemilik, terbatas pada keadaan terkini yang relevan, secukupnya, tidak disimpan di profil, dan tidak dapat diteruskan.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Usulan, menunggu penetapan
- Dasar: [H-011](../dalil/hadis.md#h-011), [H-012](../dalil/hadis.md#h-012), [H-013](../dalil/hadis.md#h-013), [H-028](../dalil/hadis.md#h-028), [S-002](../dalil/hukum.md#s-002)
- Catatan: Batas detail mengikuti S-002 (sumber sekunder).

<a id="dk-032"></a>

### DK-032 · Laporan tentang individu melalui kanal tertutup

Sanggahan atau laporan tentang seseorang tidak dipublikasikan. Laporan itu masuk ke kanal tertutup dan diperiksa kebenarannya sebelum ada tindakan.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Usulan, menunggu penetapan
- Dasar: [Q-004](../dalil/quran.md#q-004), [Q-006](../dalil/quran.md#q-006), [H-023](../dalil/hadis.md#h-023), [H-025](../dalil/hadis.md#h-025)

<a id="dk-033"></a>

### DK-033 · Klaim dapat dicabut; pemilik dapat melihat penerbit dan penampil

Setiap klaim dapat dicabut oleh penerbit atau pemilik. Pemilik dapat melihat siapa yang menerbitkan dan siapa yang melihat klaimnya.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Usulan, menunggu penetapan
- Dasar: [L-002](../dalil/hukum.md#l-002), [Q-010](../dalil/quran.md#q-010)

<a id="dk-034"></a>

### DK-034 · Tidak ada data pribadi pada rantai publik

Data pribadi tidak disimpan pada rantai blok publik. Bila rantai dipakai, hanya bukti kriptografis tanpa identitas.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Usulan, menunggu penetapan
- Dasar: [L-002](../dalil/hukum.md#l-002), [L-001](../dalil/hukum.md#l-001)
- Catatan: Hak penghapusan (UU PDP Pasal 8) tidak dapat dipenuhi pada catatan yang tidak dapat diubah bila memuat data pribadi.

<a id="dk-035"></a>

### DK-035 · Verifikasi wajah diperlakukan sebagai pemrosesan data biometrik

Verifikasi wajah memproses data biometrik, yang tergolong data spesifik. Persetujuan eksplisit dan penilaian dampak harus diperoleh lebih dahulu.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Usulan, menunggu penetapan
- Dasar: [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003), [L-004](../dalil/hukum.md#l-004), [Q-007](../dalil/quran.md#q-007)

<a id="dk-040"></a>

### DK-040 · Koreksi terbuka atas isi dan standar

Siapa pun boleh mengirim koreksi, sanggahan, atau kritik atas konten, korpus dalil, Framework, dan kebijakan. Koreksi wajib menyertakan dalil dan sumber.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Ditetapkan pemilik produk
- Dasar: [H-014](../dalil/hadis.md#h-014), [Q-013](../dalil/quran.md#q-013), [Q-009](../dalil/quran.md#q-009)
- Catatan: Ditetapkan pemilik produk pada 21 Desember 2026: koreksi harus menyertakan landasan hukum untuk dikaji.

<a id="dk-041"></a>

### DK-041 · Entri ditarik sementara bila ada koreksi berdalil yang belum terjawab

Entri korpus yang dikoreksi dengan dalil ditarik dari jawaban AI sampai ada putusan beralasan.

- Kelas: A
- Jenis dasar: Penerapan atas nash (ijtihad produk)
- Status: Usulan, menunggu penetapan
- Dasar: [Q-004](../dalil/quran.md#q-004), [Q-012](../dalil/quran.md#q-012)

<a id="dk-042"></a>

### DK-042 · Koreksi atas orang tidak dilakukan secara terbuka

Tidak ada kolom komentar atau ulasan publik pada profil atau pendamping.

- Kelas: A
- Jenis dasar: Nash langsung (Al-Qur'an atau hadis)
- Status: Usulan, menunggu penetapan
- Dasar: [Q-006](../dalil/quran.md#q-006), [H-025](../dalil/hadis.md#h-025), [H-023](../dalil/hadis.md#h-023)

<a id="dk-043"></a>

### DK-043 · Tidak ada dewan pengawas syariah

Produk tidak membentuk dewan pengawas syariah atau peninjau lain. Kebenaran dijaga dengan dalil terbuka dan koreksi terbuka.

- Kelas: B
- Jenis dasar: Kebijakan rancangan (tanpa nash)
- Status: Ditetapkan pemilik produk
- Dasar: [Q-016](../dalil/quran.md#q-016)
- Catatan: Ditetapkan pemilik produk pada 21 Desember 2026. Tidak ada nash yang mewajibkan atau melarang pembentukan dewan. Risiko yang diterima: tanpa peninjau independen, kesalahan dalil lebih mungkin lolos. Keputusan ini ditinjau ulang bila koreksi berdalil menuntutnya.
- Alasan: Pemilik produk memilih pendekatan edukatif yang berpegang pada dalil, dengan koreksi terbuka bagi siapa pun.

<a id="dk-044"></a>

### DK-044 · Profil tidak publik

Tidak ada profil publik, direktori orang, atau halaman profil yang dapat dicari. Akses hanya melalui Privat, Izin lihat, dan Nazhar.

- Kelas: A
- Jenis dasar: Penerapan atas nash (ijtihad produk)
- Status: Ditetapkan pemilik produk
- Dasar: [H-023](../dalil/hadis.md#h-023), [Q-006](../dalil/quran.md#q-006), [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003)
- Catatan: Ditetapkan pemilik produk pada 21 Desember 2026.

<a id="dk-045"></a>

### DK-045 · Yayasan sebagai penjaga standar

Standar, kebijakan, dan laporan transparansi dipegang yayasan nirlaba dengan organ pembina, pengurus, dan pengawas menurut hukum.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Usulan, menunggu penetapan
- Dasar: [L-012](../dalil/hukum.md#l-012)
- Catatan: Susunan organ dikonfirmasi oleh notaris. "Pengawas" adalah organ menurut undang-undang, bukan pengawas syariah.

<a id="dk-046"></a>

### DK-046 · Pemisahan sosial dan komersial

Sponsor, afiliasi, dan iklan hanya pada ranah komersial dan konten publik. Tidak ada yang masuk ke dalam proses, profil, atau jawaban AI. Data pengguna tidak pernah dibagikan kepada mitra.

- Kelas: A
- Jenis dasar: Penerapan atas nash (ijtihad produk)
- Status: Usulan, menunggu penetapan
- Dasar: [Q-010](../dalil/quran.md#q-010), [L-003](../dalil/hukum.md#l-003), [L-012](../dalil/hukum.md#l-012)

<a id="dk-050"></a>

### DK-050 · Persetujuan eksplisit per tujuan, dapat ditarik

Pemrosesan data berdasarkan persetujuan eksplisit untuk tujuan tertentu, dan persetujuan dapat ditarik kapan saja.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Kewajiban hukum
- Dasar: [L-003](../dalil/hukum.md#l-003), [L-002](../dalil/hukum.md#l-002), [Q-008](../dalil/quran.md#q-008)

<a id="dk-051"></a>

### DK-051 · Penilaian dampak sebelum pengguna pertama

Penilaian dampak pelindungan data dibuat sebelum pengguna pertama karena pemrosesan memuat data spesifik, pencocokan, dan teknologi baru.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Kewajiban hukum
- Dasar: [L-004](../dalil/hukum.md#l-004)

<a id="dk-052"></a>

### DK-052 · Pemberitahuan insiden dalam 3 x 24 jam

Kegagalan pelindungan data diberitahukan secara tertulis kepada subjek data dan lembaga paling lambat 3 x 24 jam.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Kewajiban hukum
- Dasar: [L-005](../dalil/hukum.md#l-005)

<a id="dk-053"></a>

### DK-053 · Transfer lintas negara memerlukan dasar hukum

Data hanya boleh dikirim ke penyedia model di luar negeri dengan dasar yang sesuai dengan Pasal 56 UU PDP dan perjanjian pemrosesan, serta dalam keadaan disamarkan.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Kewajiban hukum
- Dasar: [L-007](../dalil/hukum.md#l-007)

<a id="dk-054"></a>

### DK-054 · Tidak melatih model dengan data pengguna

Data pengguna tidak dipakai melatih model.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Usulan, menunggu penetapan
- Dasar: [L-003](../dalil/hukum.md#l-003), [Q-010](../dalil/quran.md#q-010)
- Catatan: Pemrosesan terbatas pada tujuan yang disetujui (UU PDP Pasal 20(2)(a)).

<a id="dk-055"></a>

### DK-055 · Pejabat atau petugas pelindungan data

Pejabat atau petugas pelindungan data pribadi ditunjuk bila syarat pada Pasal 53 UU PDP terpenuhi, dan penunjukannya dipertimbangkan sejak tahap uji coba.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Kewajiban hukum
- Dasar: [L-006](../dalil/hukum.md#l-006), [L-008](../dalil/hukum.md#l-008)

<a id="dk-056"></a>

### DK-056 · Mematuhi PP 33/2026

Kewajiban dalam PP 33/2026 dipetakan dan dipenuhi sebelum 16 Januari 2027.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Kewajiban hukum
- Dasar: [L-008](../dalil/hukum.md#l-008)

<a id="dk-057"></a>

### DK-057 · Hak keberatan atas keputusan otomatis

Tidak ada keputusan yang berdampak signifikan diambil hanya oleh sistem otomatis.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Usulan, menunggu penetapan
- Dasar: [L-002](../dalil/hukum.md#l-002)

<a id="dk-058"></a>

### DK-058 · Data kesehatan dan keuangan dibatasi paling ketat

Data kesehatan dan keuangan pribadi tidak dibuka pada lapisan A dan hanya atas persetujuan per tahap.

- Kelas: A
- Jenis dasar: Hukum positif Indonesia
- Status: Usulan, menunggu penetapan
- Dasar: [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003), [H-023](../dalil/hadis.md#h-023)

<a id="dk-070"></a>

### DK-070 · Format versi [XX].[Y].[ZZZ]

Artefak diberi versi dengan format tahun.versi.perbaikan, misalnya 26.1.000. XX adalah tahun generasi arsitektur, Y adalah rilis fitur (dimulai dari 1), dan ZZZ adalah perbaikan (tiga digit).

- Kelas: B
- Jenis dasar: Kebijakan rancangan (tanpa nash)
- Status: Ditetapkan pemilik produk
- Dasar: tidak ada (kelas B)
- Catatan: Ditetapkan pemilik produk pada 21 Desember 2026.
- Alasan: Kejelasan versi dan keselarasan dengan konvensi penomoran Kredledger.

<a id="dk-071"></a>

### DK-071 · Kredledger sebagai mesin kepercayaan

Catatan klaim terverifikasi dijalankan oleh Kredledger. Antarmuka dan batasnya ditetapkan melalui catatan keputusan arsitektur.

- Kelas: B
- Jenis dasar: Kebijakan rancangan (tanpa nash)
- Status: Ditetapkan pemilik produk
- Dasar: tidak ada (kelas B)
- Catatan: Ditetapkan pemilik produk pada 21 Desember 2026. Kini dipakai wajib untuk pengguna Taaruf; cakupan dan batasnya diatur DK-074.
- Alasan: Mesin kepercayaan yang dikembangkan terpisah oleh pemilik produk.

<a id="dk-072"></a>

### DK-072 · Dokumen dalam dua bahasa

Dokumen tersedia dalam Bahasa Indonesia sebagai versi utama dan Bahasa Inggris sebagai terjemahan. Bila terdapat perbedaan, versi Indonesia yang berlaku.

- Kelas: B
- Jenis dasar: Kebijakan rancangan (tanpa nash)
- Status: Usulan, menunggu penetapan
- Dasar: tidak ada (kelas B)
- Alasan: Pengguna sasaran utama berbahasa Indonesia, sedangkan pembaca teknis dan mitra dapat membutuhkan versi Inggris.

<a id="dk-073"></a>

### DK-073 · Gerbang sumber

Keputusan kelas A tanpa dasar terverifikasi tidak boleh berstatus ditetapkan. Pemeriksaan dilakukan secara otomatis pada CI.

- Kelas: B
- Jenis dasar: Kebijakan rancangan (tanpa nash)
- Status: Ditetapkan pemilik produk
- Dasar: tidak ada (kelas B)
- Alasan: Menegakkan syarat setiap fitur dan keputusan wajib bersumber.

<a id="dk-074"></a>

### DK-074 · Wajib verifikasi Kredledger untuk pengguna Taaruf

Pengguna Taaruf Universe wajib terverifikasi melalui Kredledger sebelum menggunakan layanan inti. Pembuatan dan pengelolaan komunitas wajib memakai pembuat komunitas dan moderator yang terverifikasi. Kredledger menerima hanya data identitas/usia dan bukti verifikasi yang benar-benar diperlukan untuk satu klaim profil; data lain tetap di Taaruf dan tidak dikirim lewat Kredledger. Halaman verifikasi tetap berada di Kredledger dengan disclaimer dan persetujuan terpisah untuk verifikasi in-system dan koneksi API antar sistem. Taaruf hanya menampilkan klaim 'profil terverifikasi Kredledger'; klaim lain tidak diklaim sebagai Kredledger.

- Kelas: B
- Jenis dasar: Kebijakan rancangan (tanpa nash)
- Status: Ditetapkan pemilik produk
- Dasar: tidak ada (kelas B)
- Catatan: Ditetapkan pemilik produk pada 21 Desember 2026. Keterangan teknis, kontrak API, konsentrasi data, dan retensi masih perlu deskripsikan dalam ADR/kontrak.
- Alasan: Mencegah registrasi AI/robot palsu dan memastikan komunitas berisi orang nyata; verifikasi identitas menjadi prasyarat kepercayaan komunitas.

