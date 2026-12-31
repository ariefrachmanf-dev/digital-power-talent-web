# PT. Digital Power Talent — Website Publik (Prototype)

Prototype website publik **non-admin** PT. Digital Power Talent untuk GitHub Pages.
Repo terpisah milik Arief; bukan repo perusahaan dan tidak memuat dashboard admin.

## Isi

Situs statis tanpa build step: `index.html`, `styles.css`, `app.js`, `favicon.svg`.
Routing memakai hash (`#/tentang`, `#/produk-jasa`, dst.) agar aman di GitHub Pages.

13 template halaman publik:

1. Beranda — hero, tiga layanan utama, cerita asal, statistik, marquee 50 mitra, blog
2. Tentang Kami — cerita asal, visi, misi, nilai, profil Sugianto, S.M
3. Layanan — Digital Fundraising, Digital Marketing, Konsultasi & IT Solutions
4. Produk Jasa — katalog 13 layanan dengan filter kategori
5. Detail Produk Jasa — fitur, harga, daftar minat, layanan terkait
6. Daftar Minat / Keranjang-Checkout — jumlah, estimasi total, konfirmasi via WhatsApp
7. Blog — daftar artikel panduan
8. Detail Artikel
9. FAQ — tujuh topik web lama, accordion
10. Kontak — form lead (membuka WhatsApp), email, alamat, Maps, Instagram
11. Syarat & Ketentuan — sementara: "Belum ada isi resmi"
12. Disclaimer — sementara: "Belum ada isi resmi"
13. Kebijakan Privasi — sementara: "Belum ada isi resmi"

Menu Karier mengarah ke portal resmi: https://app.digitalpowertalent.com/job-vacancies

## Fitur prototype

- Warna hijau–merah–putih DPT, Poppins (heading) + Inter (body), minimalist corporate
- Skala/spacing/rasio mengikuti golden ratio 1,618 secara wajar
- Mode terang/gelap (tersimpan), pemilih bahasa ID/EN untuk navigasi, footer, dan hero
- Loader singkat, transisi halaman, reveal saat scroll, counter statistik, marquee mitra dua baris
- Canvas ambient ringan; menghormati `prefers-reduced-motion`
- Katalog 13 layanan + filter + detail + keranjang lokal (`localStorage`)
- Chatbot panel rule-based sederhana dengan fallback WhatsApp (bukan AI)
- Tanpa foto raster; visual CSS/canvas. Bila nanti memakai gambar raster, kompres ke WebP
- Responsive mobile-first, fokus keyboard terlihat, target sentuh ≥44px

## Data

Data awal dari inventaris web lama (31 Desember 2026): 13 layanan dan harga,
statistik 50+/120+/15/5, 50 nama klien/mitra, tujuh FAQ, kontak
admin@digitalpowertalent.com / 0853-8507-7350, alamat Office Way Kopi,
Greenwood Residence, Jl. Raya Kalisuren, Tajur Halang, Kabupaten Bogor 16320,
Instagram @digitalpowertalent. Angka potensi paket Marketer adalah potensi,
bukan jaminan hasil. Artikel blog adalah panduan generik, bukan berita.

## Menjalankan lokal

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

## GitHub Pages

Aktifkan Pages dari branch utama folder root. File `.nojekyll` sudah disertakan.
`404.html` mengalihkan path tak dikenal kembali ke beranda.

## Catatan

- Ini prototype tampilan publik. Admin/CMS, database, payment gateway,
  WAHA, dan chatbot AI sungguhan berada di proyek terpisah.
- Logo adalah mark SVG original sederhana untuk prototype, bukan logo resmi perusahaan.
- Nama mitra ditampilkan sebagai teks; logo resmi mitra belum dipasang.
