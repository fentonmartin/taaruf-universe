---
title: "Risiko"
description: "Risiko utama, dampaknya, mitigasi, dan keputusan yang terkait."
versi: "26.3.001"
status: "draf"
---

| # | Risiko | Dampak | Mitigasi | Keputusan |
|---|---|---|---|---|
| 1 | Kebocoran data pribadi | Kehormatan pengguna dan kepercayaan runtuh | Privasi sebagai bawaan; lapisan C tidak pernah keluar; tautan ber-PIN dan kedaluwarsa; asisten tidak pernah membaca data pihak lain; pemberitahuan insiden 3 x 24 jam | DK-044, DK-052, DK-058 |
| 2 | Kesalahan dalil atau penerapan | Kepercayaan dan syariat | Korpus kecil bersumber; derajat hadis diperiksa; koreksi terbuka; entri ditarik sementara bila ada koreksi berdalil; AI menolak di luar korpus | DK-004, DK-040, DK-041 |
| 3 | **Tanpa peninjau independen** | Kesalahan dalil lebih mungkin lolos | Risiko diterima; diimbangi dengan dalil terbuka dan koreksi terbuka; tidak boleh mengaku bersertifikat; ditinjau ulang bila koreksi menuntut | DK-003, DK-043 |
| 4 | Penyalahgunaan pencocokan jodoh (menjelajah banyak orang, menekan pemilik CV, menyebar aib) | Pelanggaran adab; korban | Tanpa katalog; azam dan kuota; penolakan tanpa alasan; laporan tertutup; pembatasan akun | DK-012 sampai DK-016, DK-032 |
| 5 | Pendamping tidak amanah | Pengguna dirugikan | Verifikasi identitas; kode adab; biaya tetap tanpa komisi; jejak aktivitas yang dapat diperiksa; jalur laporan | DK-020, DK-022, DK-033 |
| 6 | Penipuan (berkedok ta'aruf) | Kerugian dan rasa malu pengguna | Verifikasi identitas; deteksi permintaan uang atau tautan; larangan pindah platform tanpa pendamping; AI tidak menerima uang | DK-035, DK-022 |
| 7 | Skor atau ulasan terselip kembali | Prasangka dan ghibah terstruktur | Skema tidak punya bidang skor; gerbang sumber; peninjauan permintaan perubahan | DK-030, DK-042, DK-073 |
| 8 | Ketergantungan pada chatbot | Pengguna menjauh dari manusia | Batas sesi; dorongan keluar kepada pendamping dan wali | DK-005, DK-010 |
| 9 | Aturan data pribadi mengetat atau berubah | Denda, penghentian layanan | Penilaian dampak; pemetaan PP 33/2026 sebelum 16 Januari 2027; konsultasi hukum | DK-051, DK-056 |
| 10 | Transfer data ke penyedia model luar negeri | Pelanggaran lintas negara | Penyamaran data; perjanjian pemrosesan; opsi model yang dijalankan sendiri untuk bagian sensitif | DK-053 |
| 11 | Konflik kepentingan yayasan dan badan komersial | Reputasi dan hukum | Pagar sosial-komersial; transparansi; nasihat hukum dan pajak | DK-045, DK-046 |
| 12 | Terlalu besar di awal | Proyek terbengkalai | Fokus pada versi awal profil dan Framework `26.1.000`; ranah lain cukup berupa halaman ringan | [Peta jalan](peta-jalan.md) |
| 13 | Integrasi Kredledger tidak memenuhi persyaratan Universe | Fitur klaim tertunda atau berubah | Persyaratan ditetapkan Universe; ubah integrasi, bukan persyaratan; catatan keputusan arsitektur sebelum integrasi | DK-071 |
| 14 | Klaim kesyariahan berlebihan oleh pihak ketiga atau media | Kesalahpahaman publik | Pernyataan batas klaim pada setiap halaman utama; koreksi terbuka | DK-003 |
| 15 | Kredledger/API mati atau status tidak tersedia | Verifikasi dan fitur inti terhenti; pengguna mencari jalan pintas | Gerbang wajib; fail closed; SLA status list; pesan "tidak dapat diverifikasi"; mode antre/jelas; rencana insiden | DK-071, DK-074, DK-052 |
| 16 | Pengumpulan data profil berlebihan | Pelanggaran privasi, hukum, dan kepercayaan | Hanya identitas/usia dan bukti minimum untuk satu klaim; data lain tetap di Taaruf; konsentrum terpisah; audit; DPIA | DK-074; L-003, L-004 |
