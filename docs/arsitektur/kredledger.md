---
title: "Kredledger: mesin kepercayaan"
description: "Peran Kredledger sebagai mesin catatan klaim terverifikasi, apa yang dicatat, apa yang tidak, dan persyaratan antarmukanya."
versi: "26.2.003"
status: "draf, integrasi belum diuji"
---

## 1. Peran

Kredledger adalah **mesin kepercayaan** Taaruf Universe (DK-071): catatan **klaim terverifikasi** tentang seseorang, yang dapat ditunjukkan sebagian saja atas kehendak pemiliknya. Kredledger dikembangkan sebagai proyek tersendiri. Dokumen ini hanya menetapkan apa yang dibutuhkan Universe dari mesin itu, tanpa menyalin spesifikasi internalnya. Antarmuka dan batasnya ditetapkan melalui catatan keputusan arsitektur (ADR) sebelum integrasi.

> **Belum dikonfirmasi.** Kecocokan Kredledger dengan klaim atas **perorangan** dan dengan batas **tanpa skor** (DK-030) belum diuji. Persyaratan di bawah adalah persyaratan Universe; bila Kredledger belum memenuhinya, yang diubah adalah integrasinya, bukan persyaratannya.

## 2. Yang dicatat dan yang tidak

Yang dicatat hanyalah fakta yang dapat diverifikasi dan bersifat positif atau netral. Yang **tidak** dicatat: skor, peringkat, ulasan, label negatif, penilaian ibadah atau kesalehan.

Alasannya bertumpu pada larangan prasangka, mencari-cari kesalahan, dan menggunjing (Q-006), larangan mengolok-olok (Q-005), perintah menutupi aib (H-023, H-024), dan batas informasi tentang peminang (S-002). Penilaian ibadah juga mendorong riya. Keputusan: DK-030.

Dari sisi hukum, kegiatan penskoran atau pemantauan sistematis atas orang dan pencocokan data tergolong pemrosesan berisiko tinggi yang mewajibkan penilaian dampak (L-004). Dengan menolak skor, risiko itu berkurang dan prinsip syar'i terjaga sekaligus.

## 3. Klaim awal

| Klaim | Diverifikasi oleh | Dibuka untuk |
|---|---|---|
| Identitas dan usia terverifikasi | Penyedia verifikasi (KTP dan wajah) | Pendamping dan pihak yang diberi izin |
| Wali terkonfirmasi | Wali sendiri | Pendamping |
| Pendamping terdaftar | Pendamping yang menerima peran dan kode adab | Pihak yang diberi izin |
| Keanggotaan lembaga atau program mitra | Lembaga mitra terdaftar | Atas pilihan pemilik |
| Edukasi dasar adab selesai | Sistem | Atas pilihan pemilik |

Verifikasi wajah memproses data biometrik, yaitu data spesifik (L-001). Persetujuan eksplisit dan penilaian dampak diperlukan lebih dulu (DK-035; L-003, L-004). Usia minimum 19 tahun (DK-019; L-010).

Tingkat akses mengikuti klaim: tanpa akun hanya dapat membaca konten; memiliki profil memerlukan identitas; **mengajukan atau menerima Izin lihat memerlukan identitas dan pendamping terdaftar**; Nazhar memerlukan klaim dua arah.

## 4. Referensi atas permintaan

Pengganti ulasan adalah **referensi atas permintaan** (DK-031):

- Diminta oleh pendamping peminat yang serius, kepada orang yang ditunjuk **pemilik** sendiri.
- Orang yang dimintai pertimbangan dipercaya (H-012, H-013), sehingga yang bersangkutan menjawab dengan jujur dan menjaga amanah majelis (H-028).
- Yang disampaikan hanya keadaan sekarang yang relevan: kewajiban dasar agama, akhlak dalam pergaulan, dan kemampuan menanggung tanggung jawab nikah. Preseden: Nabi menyebut keadaan para peminang kepada Fatimah binti Qais ketika Fatimah meminta pertimbangan (H-011).
- Bila cukup dikatakan "ia tidak cocok untukmu", maka tidak boleh dirinci (S-002).
- Referensi tidak disimpan di profil, tidak dapat diteruskan, dan dihapus setelah kasus ditutup. Tidak ada jumlah ulasan yang ditampilkan.

## 5. Persyaratan antarmuka

| # | Persyaratan | Dasar |
|---|---|---|
| 1 | Klaim ditandatangani penerbitnya dan membawa nomor versi standar klaim | DK-070 |
| 2 | Klaim dapat dicabut oleh penerbit atau pemilik | DK-033; L-002 |
| 3 | Pemilik melihat siapa yang menerbitkan dan siapa yang melihat klaimnya | DK-033 |
| 4 | Pengungkapan minimal: pemilik membagikan klaim tertentu, bukan seluruhnya | DK-033; L-003 |
| 5 | Tidak ada bidang skor, peringkat, atau ulasan | DK-030 |
| 6 | Tidak ada data pribadi pada rantai publik; bila rantai dipakai, hanya bukti kriptografis tanpa identitas | DK-034; L-002 |
| 7 | Laporan penyalahgunaan masuk protokol tertutup; hasilnya pembatasan akun, bukan label yang tampil | DK-032 |

Hak penghapusan (L-002) tidak dapat dipenuhi pada catatan yang tidak dapat diubah bila memuat data pribadi. Karena itu persyaratan 6 berlaku.

## 6. Penomoran versi

Kredledger dan Universe memakai format versi `[XX].[Y].[ZZZ]` yang sama (lihat [versi](../tentang/versi.md)), agar klaim yang terbit tetap dapat ditafsirkan pada versi standar yang berlaku saat penerbitan.

## 7. Hal terbuka

- Kecocokan subjek perorangan dan batas tanpa skor (lihat [pertanyaan terbuka](../rencana/pertanyaan-terbuka.md)).
- Pembagian tanggung jawab sebagai pengendali data antara Universe dan Kredledger.
