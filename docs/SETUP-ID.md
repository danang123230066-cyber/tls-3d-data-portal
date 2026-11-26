# Panduan instalasi TLS 3D Data Portal

## 1. Persiapan
- Windows 10/11
- Visual Studio Code
- GitHub Desktop (opsional, mempermudah Git)
- Browser modern

## 2. Jalankan website lokal
1. Ekstrak ZIP proyek.
2. Buka folder `tls-3d-data-portal` di VS Code.
3. Instal ekstensi **Live Server**.
4. Klik kanan `index.html` → **Open with Live Server**.
5. Navigasikan Beranda, 3D Explorer, Katalog, Metadata, dan Unduhan.

Jangan membuka halaman katalog melalui `file://`, karena browser dapat memblokir pembacaan `catalog.json`. Gunakan Live Server.

## 3. Edit katalog
Buka `data/catalog.json`. Untuk setiap dataset, lengkapi:
- `id`: ID unik.
- `name`: nama dataset.
- `format`: LAZ / DEM / VTP / GDB.
- `size`: ukuran file.
- `status`: status publikasi.
- `description`: deskripsi faktual.
- `downloadUrl`: URL HTTPS file yang boleh dibagikan (kosongkan jika belum tersedia).
- `viewerUrl`: URL viewer jika sudah dibuat.

Jangan isi ukuran, koordinat, tanggal, jumlah titik, atau status raw dengan perkiraan. Verifikasi dari file dan dokumentasi sumber.

## 4. GitHub
1. Buat repository baru, disarankan Private saat pengembangan.
2. Upload/commit source code website saja.
3. Jangan masukkan file LAZ, DEM, VTP besar, kredensial, access key, atau file privat.
4. Setelah pengujian dan persetujuan, hubungkan repository ke Vercel.

## 5. Vercel
1. Login ke Vercel dengan GitHub.
2. Import repository.
3. Framework preset: Other.
4. Build command: kosongkan.
5. Output directory: `.` (root).
6. Deploy.

Setiap push ke branch utama dapat memicu deployment baru.

## 6. Data LAZ dan viewer 3D
Website pada paket ini menyediakan halaman placeholder 3D, bukan viewer Potree yang sudah terhubung.

Alur integrasi:
1. Pastikan LAZ benar, terbaca, dan sistem koordinatnya diketahui.
2. Pastikan izin publikasi data mentah telah diperoleh.
3. Gunakan PotreeConverter yang kompatibel untuk mengonversi LAZ menjadi struktur Potree.
4. Upload direktori hasil konversi ke object storage/web server yang dapat menyajikan file statis.
5. Pastikan CORS mengizinkan domain website dan server mendukung permintaan HTTP Range bila diperlukan.
6. Integrasikan Potree Viewer dan set URL ke `metadata.json` hasil konversi.
7. Uji posisi, skala, warna, performa, dan koordinat sebelum publikasi.

Konversi bukan pengganti file sumber. Simpan LAZ asli secara terpisah bila diizinkan.

## 7. Penyimpanan gratis: batasan penting
GitHub bukan penyimpanan dataset 10–20 GB. Batas file Git biasa adalah 100 MiB dan GitHub merekomendasikan repository tetap kecil. Git LFS memiliki kuota gratis terbatas.

Object storage gratis juga memiliki kuota storage, operasi, egress, dan batas layanan. Misalnya free tier Cloudflare R2 memiliki kuota bulanan terbatas; 10–20 GB tidak otomatis seluruhnya gratis. Traffic publik yang tinggi dapat menimbulkan biaya atau pembatasan. Periksa harga dan ketentuan terbaru sebelum mengaktifkan layanan.

Untuk anggaran nol, pilihan realistis:
- Hosting website statis di GitHub Pages atau Vercel.
- Simpan dataset besar pada penyimpanan institusi/organisasi yang memang menyediakan kuota dan mengizinkan distribusi publik.
- Jika tidak ada penyimpanan yang cukup, publikasikan katalog dan metadata dahulu; jangan mengklaim file dapat diunduh/di-stream sampai hosting data tersedia.

## 8. Perlindungan data
Data TLS dari area operasional perusahaan tidak boleh dibuat publik tanpa persetujuan pemilik data. Pastikan koordinat, point cloud mentah, DEM, VTP, dan GDB memang boleh didistribusikan. Jika belum, gunakan data dummy untuk demo dan matikan tautan unduhan.

## 9. File Geodatabase
Folder `.gdb` perlu dibuat dengan perangkat lunak GIS yang mendukung penulisan File Geodatabase. Paket website ini tidak membuat GDB secara otomatis. Jangan mengganti persyaratan GDB dengan GeoPackage tanpa persetujuan dosen.
