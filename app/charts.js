// DataNusa — pembuat grafik SVG tanpa pustaka luar.
// Semua grafik digambar sebagai SVG murni dari data, sehingga situs
// tetap ringan, bekerja luring, dan tajam di tangkapan layar.

const INK = "#0f3d3e";
const TEAL = "#0e7c7b";
const AMBER = "#e8a13d";
const CORAL = "#d96c4f";
const GRID = "#dce6e3";
const MUTED = "#5c6f6c";

function fmt(n, digits = 1) {
  return n.toLocaleString("id-ID", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// Bulatkan batas atas sumbu ke kelipatan yang enak dibaca (mis. 24.000,
// bukan 23.910): langkah = 10^floor(log10(jangkauan/4)).
function niceStep(range) {
  return Math.pow(10, Math.floor(Math.log10(range / 4)));
}

// Grafik batang vertikal. rows: [{label, value}], valueLabel: format nilai.
export function barChart(rows, { width = 640, height = 300, valueLabel = (v) => fmt(v), color = TEAL, yLabel = "" } = {}) {
  const padL = 56, padR = 12, padT = 14, padB = 34;
  const rawMax = Math.max(...rows.map((r) => r.value));
  const step = niceStep(rawMax);
  const max = Math.ceil((rawMax * 1.08) / step) * step;
  const iw = width - padL - padR, ih = height - padT - padB;
  const bw = Math.min(46, (iw / rows.length) * 0.62);
  const gap = iw / rows.length;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang ${esc(yLabel)}">`;
  for (let g = 0; g <= 4; g++) {
    const y = padT + (ih * g) / 4;
    const v = max * (1 - g / 4);
    s += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v, 0)}</text>`;
  }
  rows.forEach((r, i) => {
    const h = (r.value / max) * ih;
    const x = padL + gap * i + (gap - bw) / 2;
    const y = padT + ih - h;
    s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="4" fill="${i === rows.length - 1 ? AMBER : color}"/>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(valueLabel(r.value))}</text>`;
    s += `<text x="${(x + bw / 2).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(r.label)}</text>`;
  });
  return s + "</svg>";
}

// Grafik garis dengan titik dan label nilai.
export function lineChart(rows, { width = 640, height = 300, valueLabel = (v) => fmt(v), color = TEAL } = {}) {
  const padL = 56, padR = 24, padT = 20, padB = 34;
  const min = Math.min(...rows.map((r) => r.value));
  const max = Math.max(...rows.map((r) => r.value));
  const range = max - min;
  const step = niceStep(range);
  const lo = Math.floor((min - range * 0.2) / step) * step;
  const hi = Math.ceil((max + range * 0.2) / step) * step;
  const iw = width - padL - padR, ih = height - padT - padB;
  const x = (i) => padL + (iw * i) / (rows.length - 1);
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis">`;
  for (let g = 0; g <= 4; g++) {
    const gy = padT + (ih * g) / 4;
    const v = hi - ((hi - lo) * g) / 4;
    s += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(v, 0)}</text>`;
  }
  const pts = rows.map((r, i) => `${x(i).toFixed(1)},${y(r.value).toFixed(1)}`).join(" ");
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  rows.forEach((r, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(r.value).toFixed(1)}" r="5" fill="#fff" stroke="${color}" stroke-width="3"/>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(r.value) - 12).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(valueLabel(r.value))}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(r.label)}</text>`;
  });
  return s + "</svg>";
}

// Grafik batang horizontal dengan label nama di kiri.
export function hbarChart(rows, { width = 640, rowH = 34, valueLabel = (v) => fmt(v), color = TEAL } = {}) {
  const padL = 210, padR = 64, padT = 8, padB = 8;
  const height = padT + padB + rows.length * rowH;
  const max = Math.max(...rows.map((r) => r.value)) * 1.05;
  const iw = width - padL - padR;
  let s = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang horizontal">`;
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const w = (r.value / max) * iw;
    s += `<text x="${padL - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" font-size="12.5" fill="${INK}">${esc(r.label)}</text>`;
    s += `<rect x="${padL}" y="${y + 6}" width="${w.toFixed(1)}" height="${rowH - 12}" rx="4" fill="${i === 0 ? AMBER : color}"/>`;
    s += `<text x="${(padL + w + 8).toFixed(1)}" y="${y + rowH / 2 + 4}" font-size="12" font-weight="700" fill="${INK}">${esc(valueLabel(r.value))}</text>`;
  });
  return s + "</svg>";
}

// Donat sederhana untuk pangsa (mis. struktur umur).
export function donutChart(rows, { size = 260, colors = [TEAL, AMBER, CORAL] } = {}) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r - 34;
  const total = rows.reduce((a, b) => a + b.value, 0);
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Grafik donat">`;
  let a0 = -Math.PI / 2;
  rows.forEach((row, i) => {
    const frac = row.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
    const mid = (a0 + a1) / 2;
    const lx = cx + (r + 26) * Math.cos(mid), ly = cy + (r + 26) * Math.sin(mid);
    s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${INK}">${fmt(row.value)}%</text>`;
    a0 = a1;
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" fill="${MUTED}">Penduduk</text>`;
  s += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="15" font-weight="800" fill="${INK}">2024</text>`;
  return s + "</svg>";
}
