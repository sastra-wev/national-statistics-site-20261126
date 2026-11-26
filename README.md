[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/sastra-wev/national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/sastra-wev/national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# DataNusa — Statistik Indonesia

Situs statistik nasional Indonesia yang berjalan penuh dari berkas statis di
browser, di desktop maupun di ponsel, tanpa permintaan jaringan. Berisi
penduduk, ekonomi, harga, pekerjaan, dan tabel 38 provinsi — semua angka
dengan sumber (BPS, APJII, Kemendagri) dan tahunnya.

## Isi situs

- **Beranda** — kartu indikator utama (penduduk, PDB, pertumbuhan, inflasi,
  pengangguran, kemiskinan, IPM), grafik PDB 2020–2024 dengan pengalih
  batang/garis, lima provinsi terpadat, dan rilis terbaru.
- **Penduduk** — tren penduduk 2010–2024, struktur umur 2024, dan provinsi
  terpadat penduduknya.
- **Ekonomi** — pemilih tahun PDB 2020–2024, PDB menurut lapangan usaha,
  dan perdagangan luar negeri (ekspor, impor, surplus, komoditas, mitra).
- **Provinsi** — tabel 38 provinsi yang bisa dicari, disaring menurut
  wilayah, dan diurutkan per kolom (penduduk, luas, kepadatan, ibu kota).
- **Sumber Data** — asal data, catatan metode, dan penafian.

## Menjalankan

```sh
python3 -m http.server 8080 --directory app
# lalu buka http://localhost:8080
```

`main.ts` adalah program penyerahan: menyalin `app/` dan `screenshots/` ke
`/output` dan menulis `dossier.json` (uji lokal:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`).

## Data

Semua angka dari publikasi resmi Badan Pusat Statistik (BPS) dan APJII;
sumber dan tahun tercantum pada setiap angka di situs. Situs ini dibuat
independen dan bukan situs resmi BPS.
