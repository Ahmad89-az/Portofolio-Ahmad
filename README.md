# Portfolio — Ahmad

Website portofolio pribadi untuk Instrumentation Engineer & IoT Developer. Dibuat dengan HTML5, CSS3, dan JavaScript vanilla (tanpa framework).

## Struktur File

```
portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── profile.jpg   ← ganti dengan foto profil Anda
│   ├── cv.pdf         ← ganti dengan CV Anda
│   └── images/        ← taruh gambar project di sini (salinity.jpg, robot-avoider.jpg, squirrel.jpg, telemetry.jpg)
└── README.md
```

> Jika `profile.jpg` atau gambar project belum ada, tampilan otomatis fallback ke placeholder gradasi navy — jadi situs tetap tampil rapi.

## Menjalankan Secara Lokal

Cukup buka `index.html` langsung di browser, atau jalankan local server (disarankan agar font & animasi tampil optimal):

```bash
# Python
python3 -m http.server 8000

# Node
npx serve .
```

Lalu buka `http://localhost:8000`.

## Deploy ke GitHub Pages

1. Buat repository baru di GitHub, lalu push seluruh folder `portfolio/` ke branch `main`.
2. Masuk ke **Settings → Pages**.
3. Pada **Source**, pilih branch `main` dan folder `/ (root)`.
4. Simpan — situs akan tersedia di `https://<username>.github.io/<nama-repo>/`.

## Kustomisasi Cepat

| Yang ingin diubah | Lokasi |
|---|---|
| Nama, deskripsi hero | `index.html` → bagian `.hero` |
| Warna tema | `style.css` → variabel `:root` (`--navy-900`, `--signal`, dll) |
| Data project | `index.html` → bagian `.projects__grid` |
| Timeline perjalanan | `index.html` → bagian `.timeline` |
| Link kontak | `index.html` → bagian `.contact__grid` dan `.footer` |

## Fitur

- Navbar fixed dengan smooth scroll, active-link indicator, dan menu mobile responsif
- Hero dengan animasi grid blueprint + node bergerak (Canvas API), foto profil melayang, dan strip telemetri berjalan (signature element bergaya oscilloscope/dashboard)
- Dark mode dengan preferensi tersimpan di `localStorage`
- Statistik dengan animasi counter saat scroll
- Timeline perjalanan dengan reveal animation (Intersection Observer)
- Sepenuhnya responsif: desktop, tablet, dan smartphone
