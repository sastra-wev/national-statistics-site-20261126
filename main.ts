// DataNusa — program penyerahan (Node 22, pustaka standar saja).
// Situsnya adalah berkas statis di app/ yang dibuka browser di app/index.html:
// modul ES, CSS, tanpa langkah build, dan tanpa satu pun permintaan jaringan.
// Program ini menyerahkan situs: menyalin app/ dan screenshots/ dari samping
// berkas ini ke /output, lalu menulis /output/dossier.json — ringkasan yang
// dibaca juri (tangkapan layar, berkas dan byte muatan pertama, dan sumber) —
// memakai buildDossier dari vendor/makefun-frontend.ts, yang dibiarkan utuh.
//
// Di luar wadah penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Batas penilai: paling banyak 4 tangkapan layar, masing-masing paling besar
// 262.144 byte; app/ paling banyak 993 berkas dan 16 MiB; teks dossier
// paling banyak 163.840 byte.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
