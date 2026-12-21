---
title: "Prinsip dan rambu"
description: "Prinsip yang tidak dapat ditawar, batas klaim, dan cara keputusan dikelompokkan serta diperiksa."
versi: "26.4.000"
status: "draf"
---

## 1. Maksud

Taaruf Universe bertujuan membantu proses ta'aruf yang berujung pada pernikahan, dengan cara yang menjaga kehormatan semua pihak. Tujuan ini bertumpu pada firman Allah tentang saling mengenal (Q-001), pada niat sebagai penentu amal (H-001), dan pada tujuan pernikahan: ketenteraman, cinta, dan kasih sayang (Q-014). Keputusan: DK-001.

Ekosistem ini **bukan** layanan pacaran, hiburan, atau ajang berkenalan tanpa arah. Orang yang belum berniat menikah tidak dilayani oleh fitur inti.

Taaruf Universe dikelola untuk umat dan dikerjakan karena Allah. Karena itu data dan kepercayaan pengguna diperlakukan sebagai amanah (Q-010), kebajikan dikerjakan dengan tolong-menolong (Q-009), dan standar dibuka agar dapat dinasihati dan dikoreksi dengan dalil (H-014, DK-040). Wujud teknisnya ada pada [rancangan teknis](../arsitektur/rancangan-teknis.md).

## 2. Prinsip yang tidak dapat ditawar

Prinsip berikut mengikat seluruh fitur. Bila sebuah fitur bertentangan dengannya, fitur itu tidak dibangun. Dasarnya ketaatan kepada ketetapan Allah dan Rasul-Nya (Q-015) dan kewajiban menepati janji dan akad (Q-008). Keputusan: DK-002.

| # | Prinsip | Wujud pada produk | Keputusan |
|---|---|---|---|
| 1 | Manusia memutuskan, AI membantu proses | AI tidak menyatakan cocok atau tidak cocok, dan tidak memutuskan apa pun atas nama pengguna | DK-005 |
| 2 | Tidak ada percakapan langsung dua calon tanpa pendamping | Komunikasi lewat pendamping atau ruang yang dibaca pendamping | DK-010 |
| 3 | Wali tidak digantikan | Wali dikonfirmasi manusia; jalur wali hakim mengikuti ketentuan resmi | DK-017 |
| 4 | Persetujuan dan hak menolak | Penolakan tanpa alasan, tanpa label, tanpa dampak pada catatan kepercayaan | DK-015, DK-018 |
| 5 | Tidak mengumbar dan tidak mencari-cari aib | Tidak ada skor, ulasan, atau label negatif; laporan tentang orang lewat kanal tertutup | DK-030, DK-032, DK-042 |
| 6 | Tidak ada katalog orang | Individu tidak dapat menelusuri atau menjelajahi daftar orang | DK-013, DK-044 |
| 7 | Hanya yang berazam meminang yang dapat meminta lihat CV | Pernyataan azam dan pendamping terdaftar | DK-012, DK-020 |
| 8 | Kejujuran tentang diri produk | Tidak mengaku bersertifikat, difatwakan, atau disetujui ulama | DK-003 |
| 9 | Dalil terbuka dan dapat dikoreksi | Setiap ketentuan bersumber; siapa pun dapat mengoreksi dengan dalil | DK-040, DK-073 |
| 10 | Data pengguna dilindungi | Persetujuan eksplisit, dapat ditarik, dan tidak dipakai melatih model | DK-050, DK-054 |

## 3. Batas klaim

Produk ini tidak dibimbing oleh dewan pengawas syariah. Itu keputusan pemilik produk (DK-043). Konsekuensinya tegas (DK-003):

- Produk **tidak boleh** menyatakan diri "bersertifikat syariah", "difatwakan", "disetujui ulama", atau yang semakna.
- Klaim yang **boleh**: "disusun mengikuti dalil berikut" disertai daftar dalilnya, dan "terbuka untuk koreksi".
- Mengikuti sesuatu yang tidak diketahui dilarang (Q-012) dan berkata benar diperintahkan (Q-007). Karena itu, bila dalil belum ada atau masih sekunder, dokumen ini menyebutkannya terus terang.

Risiko yang diterima: tanpa peninjau independen, kesalahan dalil lebih mungkin lolos. Kompensasinya adalah dalil yang terbuka, korpus kecil yang dapat diperiksa siapa pun, dan [koreksi terbuka](../tata-kelola/koreksi-terbuka.md).

## 4. Dua kelas keputusan

| Kelas | Isi | Syarat |
|---|---|---|
| **A** (normatif) | Hukum syar'i, adab, hak pengguna, kewajiban hukum | Wajib berdasar dalil atau sumber hukum yang terverifikasi |
| **B** (teknis atau organisasi) | Format versi, pilihan teknis, angka parameter, bahasa dokumen | Alasan dicatat; tidak boleh bertentangan dengan kelas A |

Pembagian ini adalah tafsiran atas syarat bahwa setiap fitur dan keputusan harus bersumber. Keputusan teknis (misalnya format nomor versi) tidak memiliki dalil syar'i, tetapi tetap tercatat dan dapat dikoreksi. Keputusan: DK-073.

## 5. Jenis dasar

Setiap keputusan kelas A menyebut jenis dasarnya agar pembaca tahu seberapa kuat pijakannya:

1. **Nash langsung.** Ayat atau hadis menyebut hal itu secara langsung.
2. **Penerapan atas nash.** Nash menetapkan prinsipnya; penerapannya pada produk adalah ijtihad. Penerapan seperti ini ditandai agar dapat dikoreksi, misalnya menerapkan larangan khalwat pada percakapan daring pribadi (DK-010).
3. **Hukum positif.** Ketentuan peraturan perundang-undangan Indonesia.
4. **Pendapat ulama (sumber sekunder).** Pendapat yang dikutip lewat situs kajian. Berstatus *perlu penguatan* sampai dibaca pada karya aslinya.
5. **Kebijakan rancangan.** Pilihan tanpa nash. Hanya boleh untuk kelas B atau keputusan yang berstatus *usulan*.

## 6. Cara mengoreksi

Bila Anda menemukan dalil yang keliru, derajat yang salah, penerapan yang tidak tepat, atau ketentuan hukum yang berubah, sampaikan melalui [koreksi terbuka](../tata-kelola/koreksi-terbuka.md). Sertakan landasannya agar dapat dikaji.
