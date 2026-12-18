# Portfolio · Muhammad Adib Elfito

Personal portfolio website, built from scratch with plain HTML, CSS, and JavaScript (no framework).

## Struktur folder (penjelasan singkat)

```
portfolio/
├── index.html        ← ISI website: semua teks, gambar, dan urutan section
├── css/style.css     ← TAMPILAN: warna, font, ukuran, layout, mode gelap/terang
├── js/main.js        ← INTERAKSI: tombol tema, menu HP, tagline diketik, animasi scroll
└── assets/img/       ← foto & gambar yang dipakai website
```

## Cara melihat website di laptop (preview)

1. Buka folder `portfolio` di VS Code.
2. Pasang extension **Live Server** (by Ritwick Dey) dari menu Extensions.
3. Klik kanan `index.html` → **Open with Live Server**. Browser akan terbuka, dan halaman otomatis refresh setiap kali file disimpan.

Tanpa extension: klik dua kali `index.html` di File Explorer, akan terbuka di Chrome.

## Mengubah isi yang sering diganti

| Mau ubah apa | Di mana |
|---|---|
| Teks section mana pun | `index.html`, cari judul section-nya (misal `EXPERIENCE`) |
| Tambah pengalaman baru | `index.html`, salin satu blok `<li class="tl-item">` |
| Kalimat tagline yang diketik | `index.html`, atribut `data-lines` di `<p class="tagline">` |
| Warna tema | `css/style.css`, bagian paling atas (`:root` dan `[data-theme="light"]`) |
| Tombol Download CV | `index.html`, ganti `<span class="btn ... is-disabled">` jadi link ke file PDF |
