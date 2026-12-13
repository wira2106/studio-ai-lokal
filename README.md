# Studio AI Lokal sebagai aplikasi (PWA) lewat GitHub Pages

Folder ini adalah pembungkus PWA: ikon, nama aplikasi, dan halaman "butuh koneksi". Studio sendiri
(halaman, data, PIN akses, API worker) tetap di Google Apps Script. Pembungkus memuat halaman web
Studio di layar penuh.

| Perangkat | Cara memasang | Yang terjadi saat dibuka |
| --- | --- | --- |
| Android (Chrome) | Buka alamat GitHub Pages → menu ⋮ → Instal aplikasi | Studio tampil di dalam aplikasi, layar penuh |
| Laptop (Chrome / Edge) | Ikon instal di bilah alamat | Sama, di jendela sendiri |
| iPhone / iPad (Safari) | Bagikan → Tambahkan ke Layar Utama | Studio dibuka langsung, karena Safari memblokir login Google di dalam bingkai |

## Memublikasikan (sekali saja)

1. Di GitHub buat repository **publik** baru, misalnya `studio-ai-lokal`. Di akun GitHub gratis, GitHub
   Pages hanya untuk repo publik. Isi folder ini aman dipublikasikan karena tidak berisi rahasia.
2. Isi `config.js` dengan URL halaman web Studio: deployment KEDUA di Apps Script (Execute as: Me,
   Who has access: Anyone), diakhiri `/exec`. **Jangan** isi URL API worker.
3. Unggah semua file folder ini ke root repo (Add file → Upload files), termasuk `.nojekyll`.
4. Settings → Pages → Build and deployment: **Deploy from a branch** → `main` → `/ (root)` → Save.
   Sekitar satu menit kemudian situsnya aktif di `https://<nama-akun>.github.io/studio-ai-lokal/`.
5. Di halaman web Studio → Pengaturan → **Alamat aplikasi PWA**: tempel alamat tadi → Simpan.
   Ini memasang ikon di halaman Studio dan mengizinkan Studio dimuat di dalam aplikasi PWA.
6. Buka alamat GitHub Pages di ponsel atau laptop, lalu pasang seperti tabel di atas.

Pertama kali, masukkan PIN akses publik yang dibuat pemilik di Studio → Pengaturan → Akses publik (PIN).
Pemilik yang login ke akun Google-nya masuk tanpa PIN; bila aplikasi tetap meminta PIN, tekan **Buka di tab**,
login, lalu kembali ke aplikasi dan tekan **Muat ulang**.

## Memperbarui

Edit file di GitHub, lalu simpan; GitHub Pages memperbarui situsnya sendiri. Aplikasi yang sudah terpasang
mengambil versi baru saat dibuka berikutnya dengan internet. Ikon dibuat ulang dengan
`python colab/studio/pwa/buat_ikon.py`.

## Keamanan

- Repo ini hanya berisi alamat halaman web Studio. Siapa pun yang membukanya harus memasukkan PIN akses
  publik, atau login dengan akun Google pemilik. Selama PIN belum dibuat, halaman menolak semua orang selain
  pemilik. Salah PIN 10 kali mengunci masuk dengan PIN selama 15 menit.
- Setelah Alamat aplikasi PWA diisi, Studio boleh dimuat di dalam situs lain. Halaman Studio sendiri menolak
  bekerja bila situs yang memuatnya bukan Google atau alamat PWA Anda, supaya tidak bisa disalahgunakan
  (clickjacking). Kosongkan Alamat aplikasi PWA untuk mematikannya.
