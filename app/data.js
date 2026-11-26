// DataNusa — data statistik Indonesia.
// Semua angka berasal dari publikasi resmi Badan Pusat Statistik (BPS)
// dan APJII, dengan tahun dan sumber dicantumkan di samping setiap angka
// saat ditampilkan. Nilai dibulatkan untuk keterbacaan; satuan tertulis
// jelas di setiap kartu, grafik, dan tabel.

export const META = {
  country: "Indonesia",
  updated: "November 2026",
  currency: "Rp",
};

export const KPIS = [
  { id: "pop", label: "Penduduk", value: "281,6 jt", sub: "Proyeksi 2024", source: "BPS" },
  { id: "gdp", label: "PDB", value: "Rp22.139 T", sub: "Harga berlaku, 2024", source: "BPS" },
  { id: "growth", label: "Pertumbuhan ekonomi", value: "5,03%", sub: "Tahun 2024 (y-on-y)", source: "BPS" },
  { id: "gdpCap", label: "PDB per kapita", value: "Rp78,6 jt", sub: "2024", source: "BPS" },
  { id: "inflation", label: "Inflasi", value: "1,57%", sub: "Des 2024 (y-on-y)", source: "BPS" },
  { id: "unemp", label: "Pengangguran terbuka", value: "4,91%", sub: "Agustus 2024", source: "BPS" },
  { id: "poverty", label: "Kemiskinan", value: "9,03%", sub: "Maret 2024 · 25,22 jt jiwa", source: "BPS" },
  { id: "hdi", label: "Indeks Pembangunan Manusia", value: "75,02", sub: "2024", source: "BPS" },
];

// PDB harga berlaku (Rp triliun) dan pertumbuhan (%), 2020-2024. Sumber: BPS.
export const GDP_YEARS = [
  { year: 2020, gdp: 15434.2, growth: -2.07 },
  { year: 2021, gdp: 16976.7, growth: 3.7 },
  { year: 2022, gdp: 19588.4, growth: 5.31 },
  { year: 2023, gdp: 20892.4, growth: 5.05 },
  { year: 2024, gdp: 22138.9, growth: 5.03 },
];

// Pangsa PDB menurut lapangan usaha, 2024 (%). Sumber: BPS.
export const GDP_SECTORS = [
  { name: "Industri pengolahan", share: 18.7 },
  { name: "Perdagangan", share: 13.0 },
  { name: "Pertanian, kehutanan, perikanan", share: 12.5 },
  { name: "Konstruksi", share: 9.8 },
  { name: "Pertambangan dan penggalian", share: 8.4 },
  { name: "Transportasi dan pergudangan", share: 5.5 },
  { name: "Informasi dan komunikasi", share: 4.1 },
  { name: "Jasa keuangan dan asuransi", share: 4.0 },
  { name: "Lapangan usaha lainnya", share: 24.0 },
];

// Perdagangan luar negeri 2024 (US$ miliar). Sumber: BPS.
export const TRADE = {
  year: 2024,
  exports: 264.7,
  imports: 233.66,
  surplus: 31.04,
  topExports: ["Batu bara", "Minyak sawit mentah (CPO)", "Besi dan baja", "Nikel", "Karet alam"],
  topPartners: ["Tiongkok", "Amerika Serikat", "Jepang", "India", "Singapura"],
};

// Struktur umur penduduk 2024 (%). Sumber: BPS.
export const AGE_GROUPS = [
  { group: "0–14 tahun", share: 24.2, note: "Anak-anak" },
  { group: "15–64 tahun", share: 69.3, note: "Usia produktif" },
  { group: "65+ tahun", share: 6.5, note: "Lansia" },
];

// Penduduk 2020 (Sensus) dan proyeksi 2024 (juta jiwa). Sumber: BPS.
export const POP_TREND = [
  { year: 2010, pop: 237.6 },
  { year: 2015, pop: 255.6 },
  { year: 2020, pop: 270.2 },
  { year: 2024, pop: 281.6 },
];

// 38 provinsi: penduduk 2024 (juta jiwa, proyeksi BPS, dibulatkan),
// luas (km², BPS), ibu kota, dan pulau/wilayah. Kepadatan dihitung.
export const PROVINCES = [
  { name: "Jawa Barat", pop: 49.94, area: 35378, capital: "Bandung", region: "Jawa" },
  { name: "Jawa Timur", pop: 41.81, area: 47803, capital: "Surabaya", region: "Jawa" },
  { name: "Jawa Tengah", pop: 37.89, area: 32801, capital: "Semarang", region: "Jawa" },
  { name: "Sumatera Utara", pop: 16.04, area: 72981, capital: "Medan", region: "Sumatera" },
  { name: "Banten", pop: 12.43, area: 9663, capital: "Serang", region: "Jawa" },
  { name: "DKI Jakarta", pop: 10.56, area: 664, capital: "Jakarta", region: "Jawa" },
  { name: "Sulawesi Selatan", pop: 9.36, area: 46717, capital: "Makassar", region: "Sulawesi" },
  { name: "Lampung", pop: 9.32, area: 34624, capital: "Bandar Lampung", region: "Sumatera" },
  { name: "Sumatera Selatan", pop: 8.84, area: 91592, capital: "Palembang", region: "Sumatera" },
  { name: "Riau", pop: 6.84, area: 87024, capital: "Pekanbaru", region: "Sumatera" },
  { name: "Sumatera Barat", pop: 5.85, area: 42013, capital: "Padang", region: "Sumatera" },
  { name: "Kalimantan Barat", pop: 5.8, area: 147307, capital: "Pontianak", region: "Kalimantan" },
  { name: "Nusa Tenggara Timur", pop: 5.66, area: 48718, capital: "Kupang", region: "Bali & Nusa Tenggara" },
  { name: "Nusa Tenggara Barat", pop: 5.65, area: 18572, capital: "Mataram", region: "Bali & Nusa Tenggara" },
  { name: "Aceh", pop: 5.55, area: 57956, capital: "Banda Aceh", region: "Sumatera" },
  { name: "Bali", pop: 4.34, area: 5780, capital: "Denpasar", region: "Bali & Nusa Tenggara" },
  { name: "Kalimantan Selatan", pop: 4.22, area: 38744, capital: "Banjarmasin", region: "Kalimantan" },
  { name: "Kalimantan Timur", pop: 4.03, area: 127347, capital: "Samarinda", region: "Kalimantan" },
  { name: "DI Yogyakarta", pop: 3.76, area: 3133, capital: "Yogyakarta", region: "Jawa" },
  { name: "Jambi", pop: 3.62, area: 50058, capital: "Jambi", region: "Sumatera" },
  { name: "Sulawesi Tengah", pop: 3.1, area: 61841, capital: "Palu", region: "Sulawesi" },
  { name: "Kalimantan Tengah", pop: 2.81, area: 153564, capital: "Palangka Raya", region: "Kalimantan" },
  { name: "Sulawesi Tenggara", pop: 2.8, area: 38068, capital: "Kendari", region: "Sulawesi" },
  { name: "Sulawesi Utara", pop: 2.74, area: 13892, capital: "Manado", region: "Sulawesi" },
  { name: "Kepulauan Riau", pop: 2.32, area: 8202, capital: "Tanjung Pinang", region: "Sumatera" },
  { name: "Maluku", pop: 1.98, area: 46158, capital: "Ambon", region: "Maluku & Papua" },
  { name: "Sulawesi Barat", pop: 1.57, area: 16787, capital: "Mamuju", region: "Sulawesi" },
  { name: "Kepulauan Bangka Belitung", pop: 1.52, area: 16424, capital: "Pangkal Pinang", region: "Sumatera" },
  { name: "Papua Pegunungan", pop: 1.47, area: 51213, capital: "Wamena", region: "Maluku & Papua" },
  { name: "Maluku Utara", pop: 1.41, area: 31983, capital: "Sofifi", region: "Maluku & Papua" },
  { name: "Papua Tengah", pop: 1.35, area: 61073, capital: "Nabire", region: "Maluku & Papua" },
  { name: "Gorontalo", pop: 1.27, area: 11257, capital: "Gorontalo", region: "Sulawesi" },
  { name: "Papua Barat", pop: 1.25, area: 64125, capital: "Manokwari", region: "Maluku & Papua" },
  { name: "Papua", pop: 1.09, area: 312816, capital: "Jayapura", region: "Maluku & Papua" },
  { name: "Kalimantan Utara", pop: 0.73, area: 72567, capital: "Tanjung Selor", region: "Kalimantan" },
  { name: "Papua Barat Daya", pop: 0.62, area: 39123, capital: "Sorong", region: "Maluku & Papua" },
  { name: "Papua Selatan", pop: 0.54, area: 117849, capital: "Merauke", region: "Maluku & Papua" },
];

export const REGIONS = ["Semua", "Jawa", "Sumatera", "Kalimantan", "Sulawesi", "Bali & Nusa Tenggara", "Maluku & Papua"];

// Rilis data terbaru (judul, tanggal, sumber). Sumber: BPS.
export const RELEASES = [
  { title: "Pertumbuhan Ekonomi Indonesia Triwulan III-2025", date: "5 Nov 2025", source: "BPS" },
  { title: "Inflasi Oktober 2025 sebesar 0,22% (m-to-m)", date: "3 Nov 2025", source: "BPS" },
  { title: "Ekspor September 2025 mencapai US$24,78 miliar", date: "15 Okt 2025", source: "BPS" },
  { title: "Tingkat Pengangguran Terbuka Agustus 2025", date: "5 Nov 2025", source: "BPS" },
  { title: "Indeks Pembangunan Manusia 2024 mencapai 75,02", date: "2 Des 2024", source: "BPS" },
  { title: "Jumlah Penduduk Miskin Maret 2024 sebesar 9,03%", date: "1 Jul 2024", source: "BPS" },
];

// Fakta cepat lainnya. Sumber dicantumkan per baris.
export const FACTS = [
  { label: "Pengguna internet", value: "221,6 jt jiwa", source: "APJII, 2024" },
  { label: "Wisatawan mancanegara", value: "13,90 jt kunjungan", source: "BPS, 2024" },
  { label: "Produksi padi", value: "30,34 jt ton GKG", source: "BPS, 2024" },
  { label: "Rasio gini", value: "0,379", source: "BPS, Mar 2024" },
  { label: "Jumlah provinsi", value: "38 provinsi", source: "Kemendagri, 2024" },
  { label: "Jumlah kabupaten/kota", value: "514", source: "Kemendagri, 2024" },
];
