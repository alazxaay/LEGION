# LEGION_laptop

> AXIS 2026 | Frontend Development Competition | GALAKSI 2026

**Kategori:** A  
**Tim:** Codevibes  
**Perguruan Tinggi:** Universitas Islam Negeri Sultan Syarif Kasim Riau  
**Status proyek:** Siap dinilai

## 1. Ringkasan Proyek
Toko laptop kecil yang mencatat stok dan penjualan secara terpisah rawan salah hitung dan sulit melacak garansi. LEGION_laptop menyatukan katalog, pemesanan, stok, laporan penjualan, dan komplain garansi dalam satu web untuk admin toko dan pelanggan.

## 2. Kategori Studi Kasus
**A. Business & Enterprise Digitalization**, karena mencakup katalog produk, transaksi penjualan, dan pergerakan persediaan.

## 3. Fitur Utama
| No. | Fitur | Peran | Keterangan |
|---|---|---|---|
| 1 | Navigasi menu | Semua | Menu sesuai peran |
| 2 | Cari, saring, urutkan | Customer, pengunjung | Katalog laptop |
| 3 | Pesanan dan stok otomatis | Customer, admin | Stok berkurang saat dipesan |
| 4 | Kelola stok, mutasi, laporan | Admin | Tambah/ubah/hapus, barang masuk/keluar |
| 5 | Nota dan komplain garansi | Customer, admin | Cetak nota, balas komplain |

## 4. Teknologi
- HTML, CSS, JavaScript tanpa framework
- Data: data contoh di `js/data.js`, disimpan di localStorage
- Hosting: GitHub Pages

## 5. Alur Pengguna
Customer: daftar/masuk, pilih laptop di katalog, masukkan keranjang, buat pesanan, lihat nota dan status. Admin: masuk, pantau dashboard, kelola stok, selesaikan pesanan, lihat laporan.

## 6. Menjalankan Karya
Buka `index.html` di browser modern. Tidak perlu instalasi. Data tersimpan per browser, jadi pesanan tidak tersinkron antarperangkat.

## 7. Pengujian Fungsional
Diuji otomatis di Chromium (1366px dan 360px).

| Skenario | Hasil yang diharapkan | Hasil aktual | Status |
|---|---|---|---|
| Buka menu | Halaman tampil | Tanpa error JavaScript | Lulus |
| Pesan laptop | Pesanan tercatat | Muncul di daftar pesanan | Lulus |
| Navigasi papan ketik | Fokus terlihat | Garis fokus tampil (diuji pada awal beranda) | Lulus sebagian |
| Tampilan mobile | Tidak meluber | Tanpa geser samping | Lulus |

## 8. Tautan Karya
- **Website:** https://alazxaay.github.io/LEGION/
- **Repository:** https://github.com/alazxaay/LEGION
- **Video demo (maks. 3 menit):** https://youtu.be/lLtD5D4Ru_U
- **Dokumen ringkasan PDF:** docs/Ringkasan-Karya.pdf

## 9. Akun Demonstrasi
Kredensial dikirim melalui formulir pengumpulan resmi.

## 10. Tim Pengembang
- Muhammad Alfiansyah (Ketua)
- Marsela Nur Zahrani Adma

## 11. Lisensi dan Atribusi
- Lisensi karya: MIT (berlaku untuk kode, tidak untuk foto)
- Font Inter dan Space Grotesk (SIL OFL), Google Fonts
- Ikon SVG: Lucide (ISC)
- Foto: diambil dari internet sebagai ilustrasi; sumber asli dan lisensinya belum tercatat
