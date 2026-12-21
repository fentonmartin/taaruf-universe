---
title: "Kredledger: mesin kepercayaan"
description: "Peran Kredledger sebagai mesin klaim terverifikasi yang wajib untuk pengguna, batas data, dan persyaratan antarmukanya."
versi: "26.4.000"
status: "draf, keputusan ditetapkan; implementasi dan kontrak API pending"
---

## 1. Peran

Kredledger adalah mesin kepercayaan **wajib** Taaruf Universe (DK-071 dan DK-074). Taaruf memakai satu klaim: **profil individu terverifikasi**. Klaim itu menunjukkan identitas/usia dan keberadaan manusia yang dijamin oleh proses verifikasi; bukan penilaian karakter, kesalehan, kecocokan, atau jaminan. Halaman verifikasi tetap berada di Kredledger; Taaruf adalah relying party.

Keputusan ini menutup pertanyaan "apakah Kredledger dipakai?" untuk lingkup ini: ya, wajib. Yang masih terbuka adalah teknis: kontrak API, tingkat verifikasi, status/proof, konsentrasi data, dan retensi.

> **Batas klaim.** Taaruf hanya menampilkan label "Profil terverifikasi Kredledger" untuk klaim tersebut. Tidak ada label Kredledger untuk wali, pendamping, lembaga, edukasi, atau klaim lain. Klaim platform tetap boleh ada, tetapi tidak boleh diberi label sebagai Kredledger.

> **Bukan profil publik.** Kredledger tidak membuat Taaruf menjadi direktori orang. Status terverifikasi tidak memindahkan hak melihat CV; akses CV tetap lewat Izin lihat, pendamping, dan persetujuan pemilik.

## 2. Data yang masuk dan yang tidak

Kredledger menerima hanya data minimum yang benar-benar diperlukan untuk satu klaim profil: identitas/usia dan bukti verifikasi, misalnya KTP/pemeriksaan, serta wajah/liveness bila dipakai. Data lain tetap di Taaruf: lapisan CV A/B/C, kriteria, komunitas, pesan, referensi, data kesehatan/keuangan, dan data pengguna lain. Tidak ada salinan database atau sinkronisasi massal.

Kredledger menyimpan evidence dan attestation. Taaruf menyimpan ID kredensial, tipe klaim, penerbit, level, tanggal/kedaluwarsa, ID consent, dan log akses. Evidence mentah tidak disalin ke Taaruf. NIK tidak pernah publik, tidak dipakai lookup, dan tidak disimpan Taaruf.

> **"Bukan AI/robot".** Klaim ini hanya boleh muncul bila protokol verifikasi benar-benar memverifikasi keberadaan manusia/liveness. Bila yang ada hanya pemeriksaan dokumen, tulis "identitas terverifikasi", bukan "bukan AI/robot". Kredledger yang menspesifikasi dan menjalankan verifikasi; Taaruf tidak menambah klaim ini sendiri.

Verifikasi wajah memproses data biometrik, yaitu data spesifik (L-001). Persetujuan eksplisit dan penilaian dampak diperlukan lebih dulu (DK-035; L-003, L-004). Usia minimum 19 tahun (DK-019; L-010). Pada pilot, verifikasi manual berbasis KTP berada pada source tier S1 dan level maksimal V1; Dukcapil S4 hanya bila sah dan tersedia. Jangan jual hasil manual sebagai verifikasi otoritas.

Tingkat akses tidak otomatis mengikuti status terverifikasi: tanpa akun hanya membaca konten; punya profil memerlukan identitas; **mengajukan atau menerima Izin lihat memerlukan identitas dan pendamping terdaftar**; Nazhar memerlukan klaim dua arah; pembuatan komunitas memerlukan pembuat dan moderator terverifikasi. Status terverifikasi bukan izin membuka CV.

## 3. Klaim yang ditampilkan

| Klaim | Diverifikasi oleh | Dibuka untuk |
|---|---|---|
| Profil individu terverifikasi | Kredledger | Pemilik; pendamping/pihak berizin; konteks komunitas untuk pembuat/moderator; tanpa direktori publik |

Ini satu-satunya klaim Kredledger yang ditampilkan Taaruf. Tidak ada klaim wali, pendamping, lembaga, edukasi, atau klaim lain yang diberi label Kredledger. Klaim platform dapat tetap ada, tetapi tidak boleh diklaim sebagai hasil Kredledger.

## 4. Referensi atas permintaan

Pengganti ulasan tetap **referensi atas permintaan** (DK-031):

- Diminta oleh pendamping peminat yang serius, kepada orang yang ditunjuk **pemilik** sendiri.
- Orang yang dimintai pertimbangan dipercaya (H-012, H-013), sehingga yang bersangkutan menjawab dengan jujur dan menjaga amanah majelis (H-028).
- Yang disampaikan hanya keadaan sekarang yang relevan: kewajiban dasar agama, akhlak dalam pergaulan, dan kemampuan menanggung tanggung jawab nikah. Preseden: Nabi menyebut keadaan para peminang kepada Fatimah binti Qais ketika Fatimah meminta pertimbangan (H-011).
- Bila cukup dikatakan "ia tidak cocok untukmu", maka tidak boleh dirinci (S-002).
- Referensi tidak disimpan di profil, tidak dapat diteruskan, dan dihapus setelah kasus ditutup. Tidak ada jumlah ulasan yang ditampilkan.

Referensi tetap di luar Kredledger dan tidak mengubah klaim verifikasi profil.

## 5. Persyaratan antarmuka

| # | Persyaratan | Dasar |
|---|---|---|
| 1 | Klaim ditandatangani penerbitnya dan membawa nomor versi standar klaim | DK-070 |
| 2 | Klaim dapat dicabut oleh penerbit atau pemilik | DK-033; L-002 |
| 3 | Pemilik melihat siapa yang menerbitkan dan siapa yang melihat klaimnya | DK-033 |
| 4 | Pengungkapan minimal dan persetujuan per tujuan: pemilik membagikan klaim tertentu, bukan seluruhnya | DK-033; L-003 |
| 5 | Tidak ada bidang skor, peringkat, atau ulasan | DK-030 |
| 6 | Tidak ada data pribadi pada rantai publik; bila rantai dipakai, hanya bukti kriptografis tanpa identitas | DK-034; L-002 |
| 7 | Laporan penyalahgunaan masuk protokol tertutup; hasilnya pembatasan akun, bukan label yang tampil | DK-032 |
| 8 | API mengirim hanya data minimum, tidak ada salinan database, dan setiap akses tercatat | DK-074; L-002, L-003 |
| 9 | Halaman verifikasi Kredledger memakai disclaimer dan persetujuan terpisah: verifikasi in-system, koneksi API/pemenuhan hasil ke Taaruf, dan biometrik bila dipakai; pencabutan dan retensi jelas | DK-074; L-003, L-004 |
| 10 | Pembuatan komunitas mensyaratkan pembuat dan moderator terverifikasi; tanpa itu, fitur diblokir | DK-074; DK-020 |

Hak penghapusan (L-002) tidak dapat dipenuhi pada catatan yang tidak dapat diubah bila memuat data pribadi. Karena itu persyaratan 6 berlaku. Status/pencabutan harus dapat diperbarui; bila status tidak terdakwa, Taaruf menampilkan "tidak dapat diverifikasi", bukan "valid".

## 6. Penomoran versi

Kredledger dan Universe memakai format versi `[XX].[Y].[ZZZ]` yang sama (lihat [versi](../tentang/versi.md)), agar klaim yang terbit tetap dapat ditafsirkan pada versi standar yang berlaku saat penerbitan.

## 7. Hal yang masih terbuka

Keputusan penggunaan sudah ditetapkan; yang masih terbuka adalah pelaksanaan teknis dan hukum:

- Kesesuaian klaim individu, kontrak API relying party, dan uji level verifikasi pada pilot.
- Konformitas VKred: tanda tangan/Data Integrity, status list, dan verifikasi tanpa aplikasi Kredledger.
- Pembagian peran pengendali data antara Taaruf dan Kredledger, DPIA/DPA, retensi, dan transfer lintas negara.
- Teks disclaimer dan konsentrum, termasuk pemisahan konsentrum biometrik.
- Aturan komunitas: siapa yang boleh membuat/mengelola komunitas, apakah keanggotaan mensyaratkan verifikasi, dan bagaimana status terverifikasi ditampilkan tanpa membuka profil publik.
- Ketersediaan status list dan mekanisme fail closed bila Kredledger/API mati.
- [Checklist integrasi Kredledger](../references/kredledger-integration.md).

Catatan: "kecocokan Kredledger dengan perorangan" tidak lagi pertanyaan produk. Pertanyaannya sekarang kesiapan implementasi, kontrak, dan kepatuhan.