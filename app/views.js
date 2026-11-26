// DataNusa — tampilan per halaman (hash route).
// Setiap halaman dirender dari data.js; semua kontrol (pemilih tahun,
// pencarian, pengurutan, filter wilayah, pengalih grafik) benar-benar
// bekerja di sisi klien tanpa permintaan jaringan.

import { KPIS, GDP_YEARS, GDP_SECTORS, TRADE, AGE_GROUPS, POP_TREND, PROVINCES, REGIONS, RELEASES, FACTS } from "./data.js";
import { barChart, lineChart, hbarChart, donutChart } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function fmt(n, d = 1) {
  return n.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
}

function srcNote(source, year) {
  return `<p class="src">Sumber: ${esc(source)}${year ? `, ${esc(year)}` : ""}</p>`;
}

function kpiCards() {
  return `<div class="kpis">${KPIS.map(
    (k) => `<article class="kpi"><span class="kpi-label">${esc(k.label)}</span><strong class="kpi-value">${esc(k.value)}</strong><span class="kpi-sub">${esc(k.sub)}</span><span class="kpi-src">Sumber: ${esc(k.source)}</span></article>`,
  ).join("")}</div>`;
}

function homeView() {
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero">
    <p class="eyebrow">Statistik resmi Indonesia · Diperbarui November 2026</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk, ekonomi, harga, pekerjaan, dan provinsi — dirangkum dari data resmi
    Badan Pusat Statistik dan APJII, dengan sumber dan tahun pada setiap angka.</p>
    <div class="hero-links">
      <a class="btn" href="#/penduduk">Lihat penduduk</a>
      <a class="btn ghost" href="#/ekonomi">Lihat ekonomi</a>
      <a class="btn ghost" href="#/provinsi">Jelajahi 38 provinsi</a>
    </div>
  </section>
  ${kpiCards()}
  <section class="panel">
    <div class="panel-head">
      <div><h2>PDB Indonesia 2020–2024</h2><p>Produk Domestik Bruto harga berlaku, Rp triliun. Sumber: BPS.</p></div>
      <div class="toggle" role="group" aria-label="Jenis grafik">
        <button class="toggle-btn active" data-chart="bar" type="button">Batang</button>
        <button class="toggle-btn" data-chart="line" type="button">Garis</button>
      </div>
    </div>
    <div id="gdp-chart">${barChart(GDP_YEARS.map((y) => ({ label: String(y.year), value: y.gdp })), { valueLabel: (v) => fmt(v, 0), yLabel: "PDB (Rp triliun)" })}</div>
    <p class="chart-note">Pertumbuhan 2024: <strong>5,03%</strong> — setelah 5,05% pada 2023 dan 5,31% pada 2022. PDB per kapita 2024: Rp78,6 juta. Sumber: BPS.</p>
  </section>
  <div class="grid-2">
    <section class="panel">
      <h2>Provinsi terpadat</h2>
      <p>Lima provinsi dengan penduduk terbanyak, 2024 (juta jiwa). Sumber: BPS.</p>
      ${hbarChart(top5.map((p) => ({ label: p.name, value: p.pop })), { valueLabel: (v) => fmt(v, 1) + " jt" })}
      <p class="more"><a href="#/provinsi">Lihat semua 38 provinsi →</a></p>
    </section>
    <section class="panel">
      <h2>Rilis terbaru</h2>
      <p>Publikasi dan berita resmi statistik yang baru terbit.</p>
      <ul class="releases">${RELEASES.map(
        (r) => `<li><strong>${esc(r.title)}</strong><span>${esc(r.date)} · ${esc(r.source)}</span></li>`,
      ).join("")}</ul>
    </section>
  </div>
  <section class="panel facts">
    <h2>Fakta cepat</h2>
    <div class="fact-grid">${FACTS.map(
      (f) => `<div class="fact"><strong>${esc(f.value)}</strong><span>${esc(f.label)}</span><em>${esc(f.source)}</em></div>`,
    ).join("")}</div>
  </section>`;
}

function populationView() {
  const densest = [...PROVINCES]
    .map((p) => ({ ...p, density: (p.pop * 1e6) / p.area }))
    .sort((a, b) => b.density - a.density)
    .slice(0, 8);
  return `
  <section class="page-head">
    <h1>Penduduk</h1>
    <p class="lede">281,6 juta jiwa pada 2024 — negara terpadat keempat di dunia. Jawa menampung
    lebih dari separuh penduduk di kurang dari 7% luas daratan.</p>
  </section>
  <div class="grid-2">
    <section class="panel">
      <h2>Pertumbuhan penduduk</h2>
      <p>Sensus dan proyeksi, 2010–2024 (juta jiwa). Sumber: BPS.</p>
      ${lineChart(POP_TREND.map((p) => ({ label: String(p.year), value: p.pop })), { valueLabel: (v) => fmt(v, 1) + " jt" })}
    </section>
    <section class="panel">
      <h2>Struktur umur 2024</h2>
      <p>Pangsa penduduk menurut kelompok umur (%). Sumber: BPS.</p>
      <div class="donut-wrap">${donutChart(AGE_GROUPS.map((a) => ({ value: a.share })))}</div>
      <ul class="legend">${AGE_GROUPS.map(
        (a, i) => `<li><span class="sw" style="background:${["#0e7c7b", "#e8a13d", "#d96c4f"][i]}"></span>${esc(a.group)} — <strong>${fmt(a.share)}%</strong> · ${esc(a.note)}</li>`,
      ).join("")}</ul>
      <p class="chart-note">Bonus demografi: 69,3% penduduk berada pada usia produktif 15–64 tahun.</p>
    </section>
  </div>
  <section class="panel">
    <h2>Provinsi terpadat penduduknya</h2>
    <p>Kepadatan penduduk (jiwa per km²), 2024. Dihitung dari penduduk proyeksi BPS dibagi luas wilayah.</p>
    ${hbarChart(densest.map((p) => ({ label: p.name, value: p.density })), { valueLabel: (v) => fmt(v, 0) })}
    <p class="more"><a href="#/provinsi">Buka tabel lengkap 38 provinsi →</a></p>
  </section>`;
}

function economyView() {
  const latest = GDP_YEARS[GDP_YEARS.length - 1];
  return `
  <section class="page-head">
    <h1>Ekonomi</h1>
    <p class="lede">PDB Rp22.139 triliun pada 2024 dengan pertumbuhan 5,03%. Industri pengolahan
    tetap menjadi penopang terbesar, diikuti perdagangan dan pertanian.</p>
  </section>
  <section class="panel">
    <div class="panel-head">
      <div><h2>PDB menurut tahun</h2><p>Pilih tahun untuk melihat PDB dan pertumbuhannya. Sumber: BPS.</p></div>
      <div class="toggle" role="group" aria-label="Pilih tahun">
        ${GDP_YEARS.map((y) => `<button class="toggle-btn year-btn${y.year === latest.year ? " active" : ""}" data-year="${y.year}" type="button">${y.year}</button>`).join("")}
      </div>
    </div>
    <div id="year-card" class="year-card">
      <div><span>PDB harga berlaku</span><strong id="year-gdp">Rp${fmt(latest.gdp, 1)} triliun</strong></div>
      <div><span>Pertumbuhan (y-on-y)</span><strong id="year-growth">${fmt(latest.growth, 2)}%</strong></div>
      <div><span>Tahun</span><strong id="year-label">${latest.year}</strong></div>
    </div>
    ${barChart(GDP_YEARS.map((y) => ({ label: String(y.year), value: y.gdp })), { valueLabel: (v) => fmt(v, 0), yLabel: "PDB (Rp triliun)" })}
  </section>
  <div class="grid-2">
    <section class="panel">
      <h2>PDB menurut lapangan usaha, 2024</h2>
      <p>Pangsa terhadap PDB (%). Sumber: BPS.</p>
      ${hbarChart(GDP_SECTORS.map((s) => ({ label: s.name, value: s.share })), { valueLabel: (v) => fmt(v, 1) + "%", rowH: 30 })}
    </section>
    <section class="panel">
      <h2>Perdagangan luar negeri ${TRADE.year}</h2>
      <p>Nilai ekspor dan impor (US$ miliar). Sumber: BPS.</p>
      <div class="trade">
        <div class="trade-box"><span>Ekspor</span><strong>US$${fmt(TRADE.exports, 1)} M</strong></div>
        <div class="trade-box"><span>Impor</span><strong>US$${fmt(TRADE.imports, 1)} M</strong></div>
        <div class="trade-box good"><span>Surplus</span><strong>US$${fmt(TRADE.surplus, 1)} M</strong></div>
      </div>
      <h3>Komoditas ekspor utama</h3>
      <ul class="chips">${TRADE.topExports.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      <h3>Mitra dagang utama</h3>
      <ul class="chips">${TRADE.topPartners.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
    </section>
  </div>`;
}

let provState = { q: "", region: "Semua", sortKey: "pop", sortDir: -1 };

function provinceRows() {
  const q = provState.q.trim().toLowerCase();
  let rows = PROVINCES.map((p) => ({ ...p, density: (p.pop * 1e6) / p.area }));
  if (provState.region !== "Semua") rows = rows.filter((p) => p.region === provState.region);
  if (q) rows = rows.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  const k = provState.sortKey, d = provState.sortDir;
  rows.sort((a, b) => (a[k] < b[k] ? -d : a[k] > b[k] ? d : 0));
  return rows;
}

function provincesView() {
  return `
  <section class="page-head">
    <h1>38 provinsi</h1>
    <p class="lede">Penduduk proyeksi 2024 dan luas wilayah per provinsi. Cari berdasarkan nama
    provinsi atau ibu kota, saring menurut wilayah, dan klik judul kolom untuk mengurutkan.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <input id="prov-search" type="search" placeholder="Cari provinsi atau ibu kota…" value="${esc(provState.q)}" aria-label="Cari provinsi" />
      <div class="region-filters" role="group" aria-label="Filter wilayah">
        ${REGIONS.map((r) => `<button class="chip-btn${provState.region === r ? " active" : ""}" data-region="${esc(r)}" type="button">${esc(r)}</button>`).join("")}
      </div>
    </div>
    <div class="table-wrap">
      <table id="prov-table">
        <thead><tr>
          <th><button data-sort="name" type="button">Provinsi</button></th>
          <th><button data-sort="capital" type="button">Ibu kota</button></th>
          <th><button data-sort="region" type="button">Wilayah</button></th>
          <th class="num"><button data-sort="pop" type="button">Penduduk (jt)</button></th>
          <th class="num"><button data-sort="area" type="button">Luas (km²)</button></th>
          <th class="num"><button data-sort="density" type="button">Kepadatan (jiwa/km²)</button></th>
        </tr></thead>
        <tbody id="prov-body"></tbody>
      </table>
    </div>
    <p class="src" id="prov-count"></p>
    ${srcNote("BPS, Proyeksi Penduduk 2024 dan luas wilayah", "")}
  </section>`;
}

function renderProvBody() {
  const rows = provinceRows();
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  if (!body) return;
  body.innerHTML = rows.map((p) => `<tr>
    <td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td><td>${esc(p.region)}</td>
    <td class="num">${fmt(p.pop, 2)}</td><td class="num">${fmt(p.area, 0)}</td><td class="num">${fmt(p.density, 0)}</td>
  </tr>`).join("") || `<tr><td colspan="6">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>`;
  if (count) count.textContent = `Menampilkan ${rows.length} dari 38 provinsi.`;
}

function sourcesView() {
  return `
  <section class="page-head">
    <h1>Sumber data &amp; metode</h1>
    <p class="lede">DataNusa merangkum angka-angka resmi. Setiap angka di situs ini mencantumkan
    sumber dan tahunnya; halaman ini menjelaskan asal dan cara penyajiannya.</p>
  </section>
  <section class="panel">
    <h2>Sumber utama</h2>
    <table class="plain">
      <thead><tr><th>Lembaga</th><th>Data yang dipakai</th><th>Publikasi</th></tr></thead>
      <tbody>
        <tr><td>Badan Pusat Statistik (BPS)</td><td>Penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM, perdagangan, produksi padi</td><td>bps.go.id</td></tr>
        <tr><td>APJII</td><td>Pengguna internet 2024</td><td>Survei APJII 2024</td></tr>
        <tr><td>Kementerian Dalam Negeri</td><td>Jumlah provinsi dan kabupaten/kota</td><td>Data wilayah 2024</td></tr>
      </tbody>
    </table>
    <h2>Catatan metode</h2>
    <ul class="notes">
      <li>Angka penduduk 2024 adalah proyeksi BPS berbasis Sensus Penduduk 2020; angka per provinsi dibulatkan ke dua desimal (juta jiwa).</li>
      <li>Kepadatan penduduk dihitung sendiri dari penduduk proyeksi dibagi luas wilayah (jiwa per km²).</li>
      <li>PDB memakai harga berlaku; pertumbuhan memakai harga konstan 2010 (y-on-y).</li>
      <li>Angka dapat berbeda dari publikasi terbaru BPS bila ada revisi; situs ini diperbarui mengikuti rilis resmi.</li>
    </ul>
    <h2>Tentang DataNusa</h2>
    <p>DataNusa adalah situs peraga statistik yang dibuat independen untuk menampilkan data publik
    Indonesia secara ringkas. Situs ini bukan situs resmi BPS dan tidak berafiliasi dengan BPS.</p>
  </section>`;
}

export const VIEWS = {
  "/": { title: "Beranda", render: homeView },
  "/penduduk": { title: "Penduduk", render: populationView },
  "/ekonomi": { title: "Ekonomi", render: economyView },
  "/provinsi": { title: "Provinsi", render: provincesView },
  "/sumber": { title: "Sumber Data", render: sourcesView },
};

// Pengikatan kontrol setelah halaman dimasukkan ke DOM.
export function bind(route) {
  if (route === "/") {
    document.querySelectorAll("[data-chart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-chart]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const host = document.getElementById("gdp-chart");
        const rows = GDP_YEARS.map((y) => ({ label: String(y.year), value: y.gdp }));
        host.innerHTML = btn.dataset.chart === "line"
          ? lineChart(rows, { valueLabel: (v) => fmt(v, 0) })
          : barChart(rows, { valueLabel: (v) => fmt(v, 0), yLabel: "PDB (Rp triliun)" });
      });
    });
  }
  if (route === "/ekonomi") {
    document.querySelectorAll(".year-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".year-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const y = GDP_YEARS.find((r) => r.year === Number(btn.dataset.year));
        document.getElementById("year-gdp").textContent = `Rp${fmt(y.gdp, 1)} triliun`;
        document.getElementById("year-growth").textContent = `${fmt(y.growth, 2)}%`;
        document.getElementById("year-label").textContent = String(y.year);
      });
    });
  }
  if (route === "/provinsi") {
    renderProvBody();
    const search = document.getElementById("prov-search");
    search.addEventListener("input", () => { provState.q = search.value; renderProvBody(); });
    document.querySelectorAll("[data-region]").forEach((btn) => {
      btn.addEventListener("click", () => {
        provState.region = btn.dataset.region;
        document.querySelectorAll("[data-region]").forEach((b) => b.classList.toggle("active", b === btn));
        renderProvBody();
      });
    });
    document.querySelectorAll("[data-sort]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.sort;
        if (provState.sortKey === key) provState.sortDir *= -1;
        else { provState.sortKey = key; provState.sortDir = key === "name" || key === "capital" || key === "region" ? 1 : -1; }
        renderProvBody();
      });
    });
  }
}
