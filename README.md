# Portfolio — Rizki Faiq Akbar

Vue 3 + Vite. Tema editorial "kertas & tinta" — font Instrument Serif, Geist, Geist Mono; aksen oranye. Kartu proyek bertumpuk saat di-scroll, jam Jakarta live, tema terang/gelap.

## Menjalankan

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil siap deploy ada di folder dist/
```

## Mengubah isi

Semua teks ada di **`src/data/profile.js`** — nama, proyek, pengalaman, skill, penghargaan.
Biasanya kamu nggak perlu menyentuh komponen.

- **Screenshot proyek:** taruh gambar di `public/projects/` (misal `rmg.webp`), lalu isi `image: '/projects/rmg.webp'`. Rasio 16:10 paling pas. Kalau kosong, yang tampil mockup gambar tangan.
- **Preview live:** set `live: true` di proyek untuk menampilkan situs aslinya dalam iframe kecil. Kalau yang muncul halaman "refused to connect", situsnya memblokir embed — kembalikan ke `false`.
- **Warna & font:** bagian `:root` paling atas di `src/assets/main.css`.
- **Foto diri:** taruh di `public/me.jpg`, lalu isi `photo: '/me.jpg'`.
- **Desain Figma:** array `designs` di `profile.js`. Cover di `public/designs/` (16:10). Kalau `image` dikosongkan, yang tampil mockup HP gambar tangan. Pastikan sharing file Figma diset *Anyone with the link can view*.
- **Proyek baru:** tambah objek baru di array `projects`. Proyek pertama otomatis tampil besar (featured).
- **KarhutlaTracker:** `stack` masih berisi sumber data (NASA FIRMS, Open-Meteo, Vercel) — ganti dengan framework yang dipakai tim.

## Struktur

```
src/
  data/profile.js          ← isi portofolio
  assets/main.css          ← semua styling (warna di bagian :root paling atas)
  components/              ← satu file per section
  directives/reveal.js     ← v-reveal: animasi muncul saat di-scroll
  composables/useTheme.js  ← toggle terang/gelap (tersimpan di localStorage)
  composables/useClock.js  ← jam Jakarta live di navbar & footer
```

## Deploy gratis

- **Vercel / Netlify:** hubungkan repo GitHub → framework "Vite" → build `npm run build`, output `dist`.
- **GitHub Pages:** tambahkan `base: '/nama-repo/'` di `vite.config.js` sebelum build.
