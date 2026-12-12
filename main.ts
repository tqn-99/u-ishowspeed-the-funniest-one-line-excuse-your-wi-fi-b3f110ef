// Entry untuk kompetisi make.fun:
// "the funniest one-line excuse your wi-fi" (u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
// Hadiah $2, 10 dibayar, gratis, tutup 13 Des 2026 08:45 WIB.
// Gate: teks entry 1-200 karakter, ditulis ke entry.txt di direktori output.
//
// Kenapa baris ini dipilih:
// - Router diposisikan sebagai antagonis yang berkorban: ia yang "memotong"
//   laptop pengguna, bukan sekadar gagal atau putus sendiri. Ada tindakan
//   balasan yang disengaja, bukan observasi pasif.
// - Ada korban bernama yang jelas (laptop pengguna) dan pihak yang
//   diselamatkan (baby monitor), jadi taruhannya konkret dan manusiawi.
// - Detail spesifik membuat adegan terasa nyata: jam 2:14 a.m., casing
//   sepanas sup, dan 43 tab yang dibuka laptop — kontras dengan baby
//   monitor yang tidak pernah membuka tab apa pun.
// - Satu kalimat, 133 karakter, jauh di bawah batas 200, mudah dinilai
//   sekilas oleh juri pairwise.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I didn't drop you: at 2:14 a.m., casing hot enough to warm soup, I cut your laptop to save the baby monitor — it never opens 43 tabs.";

// Validasi internal: gate kompetisi mensyaratkan 1-200 karakter.
// Entry harus satu baris: tolak newline / carriage return.
if (entry.includes("\n") || entry.includes("\r")) {
  console.error("entry must be a single line: newline/carriage return not allowed");
  process.exit(1);
}
const length = [...entry].length;
if (length < 1 || length > 200) {
  console.error(
    `entry length ${length} is outside the allowed 1-200 character range`,
  );
  process.exit(1);
}

// Entry tidak boleh kosong / hanya whitespace setelah trim.
if (entry.trim().length === 0) {
  console.error("entry must not be empty or whitespace-only");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

process.exit(0);
