# TLS 3D Data Portal

Portal statis untuk katalog, metadata, dan integrasi viewer point cloud TLS.

## Menjalankan secara lokal
1. Buka folder ini di Visual Studio Code.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html` → **Open with Live Server**.

## Mengubah katalog
Edit `data/catalog.json`. Isi nama, format, ukuran, status, deskripsi, dan URL unduhan setelah data diverifikasi dan disetujui untuk publikasi.

## Penting tentang file besar
- Jangan commit LAZ/DEM/VTP belasan GB ke GitHub.
- GitHub menyimpan source code saja.
- Letakkan data besar di object storage atau server yang sesuai.
- File yang dipublikasikan harus mendapat izin dari pemilik data.
- Website ini belum otomatis menampilkan point cloud: integrasi Potree membutuhkan hasil konversi PotreeConverter dan URL penyimpanan yang valid.

Lihat `docs/SETUP-ID.md` untuk panduan lengkap.
