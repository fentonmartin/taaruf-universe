---
title: "Kredledger: checklist integrasi"
description: "Checklist reusable untuk melewati integrasi Kredledger ke Taaruf: klaim, data, konsentrum, API, konformitas, dan gate."
versi: "26.2.003"
status: "draf, checklist operasional"
---

## 1. Lingkup

Checklist ini dipakai sebelum mengimplementasikan dan sebelum rilis fitur yang memakai Kredledger. Keputusan dasarnya: wajib verifikasi Kredledger untuk pengguna Taaruf sebelum layanan inti, dan satu klaim saja untuk ditampilkan: **profil individu terverifikasi**. Wali, pendamping, lembaga, dan edukasi adalah klaim platform Taaruf, bukan klaim Kredledger.

Checklist ini bukan bukti bahwa integrasi sudah jalan. Setiap kotak harus punya bukti yang dapat ditampilkan. Bila satu kotak tidak terpenuhi, integrasi belum siap; jangan rilis dengan status "terverifikasi" hanya karena sebagian fitur sudah ada.

## 2. Gate minimum

- [ ] Keputusan dan lingkup ditetapkan di daftar keputusan, termasuk siapa yang boleh menerbitkan, siapa yang boleh melihat, dan apakah verifikasi berlaku untuk semua pengguna atau hanya fitur tertentu.
- [ ] Model klaim satu jenis terdefinisi: tipe klaim, versi, otoritas, level maksud, dan cara membatalkan.
- [ ] Daftar data yang masuk ke Kredledger dan data yang tetap di Taaruf dituliskan secara eksplisit.
- [ ] Konsentrum terpisah dan disclaimer disiapkan: verifikasi in-system, koneksi API/pemenuhan hasil ke Taaruf, dan biometrik bila dipakai.
- [ ] Kontrak API relying party dan status/saldo verifikasi disepakati.
- [ ] Uji konformitas VKred lulus, termasuk bukti dan status kredensial.
- [ ] Gate komunitas ditetapkan: pembuat dan moderator komunitas terverifikasi; tanpa itu, pembuatan komunitas diblokir.
- [ ] Uji kebocoran antarorang, akses, pencabutan, dan ketersediaan berhasil.

## 3. Klaim dan bukti

- [ ] Satu klaim: "Profil individu terverifikasi", dengan penerbit Kredledger, level, tanggal, masa berlaku, dan status.
- [ ] Tidak ada label Kredledger untuk wali, pendamping, lembaga, edukasi, atau klaim lain.
- [ ] Bukti identitas/usia minimal; manual berbasis KTP tetap source tier S1 dan level maksimal V1 pada pilot.
- [ ] Dukcapil S4 hanya bila sah dan tersedia; jangan jual hasil manual sebagai verifikasi otoritas.
- [ ] "Bukan AI/robot" hanya boleh ditampilkan bila protokol memverifikasi liveness/keberadaan manusia. Jika hanya pemeriksaan dokumen, gunakan "identitas terverifikasi".
- [ ] Klaim dapat dicabut dan statusnya dapat diperbarui; status tidak terdakwa ditampilkan sebagai "tidak dapat diverifikasi".
- [ ] Klaim yang tidak lagi valid tidak menampilkan badge "valid".

## 4. Data dan konsentrum

- [ ] Kredledger hanya menerima identitas/usia dan bukti verifikasi minimum; CV, kriteria, komunitas, pesan, referensi, dan data lain tetap di Taaruf.
- [ ] Tidak ada salinan database, sinkronisasi massal, atau ekspor data pribadi dari Taaruf ke Kredledger.
- [ ] Taaruf hanya menyimpan ID kredensial, metadata klaim, ID consent, dan log akses; evidence mentah tetap di Kredledger.
- [ ] NIK tidak disimpan Taaruf, tidak dipakai lookup, dan tidak pernah publik.
- [ ] Persetujuan eksplisit dan terpisah untuk verifikasi in-system, koneksi API/pemenuhan hasil, dan biometrik.
- [ ] Disclaimer jelas: verifikasi identitas/usia/keberadaan manusia, bukan penilaian karakter, kesalehan, kecocokan, atau jaminan.
- [ ] Pencabutan, retensi, dan hak penghapusan jelas dan dapat diuji.
- [ ] Pembagian peran pengendali/pemroses dan DPIA/DPA disiapkan; konsultasi hukum selesai sebelum data pribadi diproses.
- [ ] Transfer lintas negara dan wilayah penyimpanan dipetakan bila relevan.

## 5. API dan konformitas VKred

- [ ] Koneksi OAuth client credentials atau yang setara; skor akses minimal.
- [ ] Resolusi entitas dan otoritas ditetapkan; endpoint publik yang membawa KredScore tidak dipakai.
- [ ] Pemeriksaan kredensial memakai bukti Data Integrity top-level dan status kredensial.
- [ ] `credentialStatus.statusListIndex` dan status list terkelola; status list punya SLO dan fail closed.
- [ ] Pencabutan, masa berlaku, dan penggantian kredensial dapat diperbarui.
- [ ] Webhook/notifikasi akses dan perubahan status; log akses tanpa data pribadi berlebihan.
- [ ] Rate limit, error, idempotency, dan batas ukuran permintaan ditetapkan.
- [ ] Koneksi hanya minimum; tidak ada salinan database atau sinkronisasi massal.
- [ ] Bila API mati atau status tidak tersedia, Taaruf memakai fail closed dan menampilkan "tidak dapat diverifikasi".

## 6. Komunitas dan antarmuka

- [ ] Pembuat komunitas dan moderator wajib terverifikasi; pembuatan komunitas diblokir bila belum.
- [ ] Status terverifikasi tidak membuka CV dan tidak membuat profil publik.
- [ ] Badge "Profil terverifikasi Kredledger" hanya untuk klaim itu; tidak menambahkan label lain.
- [ ] Akses CV tetap lewat Izin lihat, pendamping, dan persetujuan pemilik.
- [ ] Teks disclaimer dan konsentrum tersedia dalam dua bahasa dan terbaca di ponsel.
- [ ] Tabel dan badge tidak memicu kebocoran layout atau pergeseran konten.
- [ ] Akses dengan keyboard, pembaca layar, dan kontras warna diperiksa.

## 7. Audit dan kejadian

- [ ] Pemilik melihat siapa yang menerbitkan dan siapa yang melihat klaimnya.
- [ ] Log akses dan perubahan kredensial dapat ditelusuri tanpa membuka data berlebihan.
- [ ] Laporan penyalahgunaan masuk kanal tertutup; hasilnya pembatasan akun, bukan label publik.
- [ ] Prosedur insiden dan notifikasi 3 x 24 jam dihubungkan dengan kepentingan data yang terpapar.
- [ ] Jalur keluar dan portabilitas kredensial dipertimbangkan sebelum rilis.

## 8. Uji coba dan gate

- [ ] Uji unit, integrasi, dan e2e untuk penerbitan, verifikasi, status, dan pencabutan.
- [ ] Uji keamanan: akses berlebihan, token, rate limit, dan pengujian permintaan berbahaya.
- [ ] Uji privasi: pencabutan persetujuan, penghapusan, retensi, dan ekspor.
- [ ] Uji aksesibilitas dan dua bahasa; tampilan desktop dan ponsel, terang dan gelap.
- [ ] Uji kebocoran antarorang harus nol; status check 100% saat pengungkapan.
- [ ] Tidak ada skor, peringkat, ulasan, atau label negatif pada orang.
- [ ] Semua bukti dan hasil uji disimpan sebagai lampiran gate.
- [ ] Bila satu kotak tidak lulus, tidak ada rilis; status "belum diverifikasi" jangan ditampilkan sebagai "valid".

## 9. Yang tidak boleh dilakukan

- Mengirim CV, dokumen lengkap, atau data pengguna lain ke Kredledger hanya agar klaim bisa muncul.
- Membuat klaim Kredledger untuk wali, pendamping, lembaga, atau edukasi.
- Menampilkan "bukan AI/robot" tanpa liveness atau verifikasi keberadaan manusia.
- Menjual verifikasi manual sebagai verifikasi otoritas negara.
- Mempublikasikan status terverifikasi sebagai profil publik atau katalog.
- Menyimpan NIK atau evidence mentah di Taaruf.
- Menganggap klaim terverifikasi berarti pengesahan karakter, kesalehan, atau kecocokan.
- Menerbitkan fitur tanpa bukti gate.

## 10. Tanda tangan gate

| Peran | Nama | Tanggal | Bukti |
|---|---|---|---|
| Pemilik produk | | | |
| Teknologi | | | |
| Privasi/hukum | | | |
| Keamanan | | | |
| Uji coba/kualitas | | | |

Bila salah satu peran tidak memberi tanda, gate belum lulus.