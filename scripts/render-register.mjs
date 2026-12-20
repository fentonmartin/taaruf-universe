// Generates the dalil (source) pages and the decision register from data/*.json.
// Usage: node scripts/render-register.mjs        (write files)
//        node scripts/render-register.mjs --check (fail if files are out of date)
import fs from 'node:fs';
import path from 'node:path';
import { DOCS, DOC_VERSION, dalil, keputusan, TIPE_LABEL, JENIS_DASAR, STATUS, anchor } from './lib.mjs';

const check = process.argv.includes('--check');
const D = dalil();
const K = keputusan();

const usedBy = {};
for (const k of K) for (const d of k.dasar) (usedBy[d] ||= []).push(k.id);

const front = (title, description) =>
  `---\ntitle: "${title}"\ndescription: "${description}"\nversi: "${DOC_VERSION}"\nstatus: "dihasilkan otomatis dari data/"\n---\n\n` +
  `> Halaman ini dihasilkan otomatis dari berkas \`data/\`. Jangan menyunting langsung; ubah datanya lalu jalankan \`npm run render\`.\n\n`;

const rtl = (t) => (t ? `<p dir="rtl" lang="ar">${t}</p>\n\n` : '');
const esc = (t) => String(t).replace(/\r?\n+/g, ' ').trim();
const quote = (t) => esc(t).split(/(?<=[.!?])\s+/).length > 0 ? `> ${esc(t)}\n\n` : '';

function entry(x) {
  const lines = [];
  lines.push(`<a id="${anchor(x.id)}"></a>\n\n### ${x.id} · ${x.rujukan}\n`);
  lines.push(`**${x.judul}**\n`);
  lines.push(`- Jenis: ${TIPE_LABEL[x.tipe]}`);
  lines.push(`- Kedudukan: ${x.derajat.join('; ')}`);
  lines.push(`- Sumber teks: ${x.sumber_teks}`);
  lines.push(`- Tautan: <${x.url}>`);
  lines.push(`- Dipakai oleh keputusan: ${(usedBy[x.id] || []).map((i) => `[${i}](../keputusan/daftar.md#${anchor(i)})`).join(', ') || 'belum ada'}`);
  lines.push(`- Verifikasi: ${x.verifikasi}\n`);
  if (x.arab) lines.push(rtl(x.arab));
  if (x.tipe === 'hadis') {
    if (x.id_teks) lines.push(`**Terjemahan Indonesia (dataset):**\n\n${quote(x.id_teks)}`);
    else lines.push(`**Terjemahan Indonesia:** belum tersedia pada dataset. Teks Inggris di bawah dipakai sebagai pengganti.\n`);
    if (!x.id_teks && x.en_teks) lines.push(`**English (dataset):**\n\n${quote(x.en_teks)}`);
  } else if (x.id_teks) {
    lines.push(`${x.tipe === 'quran' ? '**Terjemahan Kemenag:**' : '**Kutipan atau ringkasan:**'}\n\n${quote(x.id_teks)}`);
  }
  return lines.join('\n');
}

const files = {};

// Register index
{
  let md = front('Register dalil', 'Daftar seluruh dalil dan sumber hukum yang dipakai, lengkap dengan kedudukan dan keputusan yang bergantung padanya.');
  md += `Setiap fitur dan keputusan pada [daftar keputusan](../keputusan/daftar.md) menunjuk ke satu atau lebih dalil di bawah ini. Metode verifikasi dan aturan derajat dijelaskan di [metodologi sumber](metodologi.md).\n\n`;
  const groups = [
    ['quran', 'Al-Qur\'an', 'quran.md'],
    ['hadis', 'Hadis', 'hadis.md'],
    ['hukum', 'Hukum positif', 'hukum.md'],
    ['ulama', 'Pendapat ulama (sekunder)', 'hukum.md'],
  ];
  for (const [t, label, file] of groups) {
    const rows = D.filter((x) => x.tipe === t);
    md += `## ${label} (${rows.length})\n\n| ID | Rujukan | Kedudukan | Dipakai oleh |\n|---|---|---|---|\n`;
    for (const x of rows) {
      md += `| [${x.id}](${file}#${anchor(x.id)}) | ${x.rujukan} | ${x.derajat.join('; ')} | ${(usedBy[x.id] || []).join(', ') || '-'} |\n`;
    }
    md += '\n';
  }
  files['dalil/register.md'] = md;
}

files['dalil/quran.md'] =
  front('Korpus Al-Qur\'an', 'Ayat yang dipakai sebagai dasar, dengan teks Arab dan terjemahan Kemenag dari equran.id.') +
  D.filter((x) => x.tipe === 'quran').map(entry).join('\n\n---\n\n') + '\n';

files['dalil/hadis.md'] =
  front('Korpus hadis', 'Hadis yang dipakai sebagai dasar, dengan teks Arab, terjemahan, dan penilaian derajat dari dataset hadith-api.') +
  `Hadis dari Shahih al-Bukhari dan Shahih Muslim dicatat sebagai "termuat dalam kitab Shahih" sesuai kriteria penyusunnya. Hadis dari kitab Sunan dicatat bersama penilaian setiap penilai yang tersedia pada dataset. Hadis yang dinilai lemah oleh salah satu penilai tidak dipakai sebagai dasar tunggal (lihat [metodologi](metodologi.md)).\n\n` +
  D.filter((x) => x.tipe === 'hadis').map(entry).join('\n\n---\n\n') + '\n';

files['dalil/hukum.md'] =
  front('Hukum positif dan pendapat ulama', 'Ketentuan peraturan perundang-undangan Indonesia dan pendapat ulama sekunder yang dipakai sebagai dasar.') +
  D.filter((x) => x.tipe === 'hukum' || x.tipe === 'ulama').map(entry).join('\n\n---\n\n') + '\n';

// Decisions
{
  let md = front('Daftar keputusan dan dasarnya', 'Seluruh keputusan dan fitur beserta dasar syar\'i atau hukum, jenis dasar, dan statusnya.');
  md += `## Cara membaca\n\n`;
  md += `- **Kelas A** (normatif): menyangkut hukum syar'i, adab, hak pengguna, atau kewajiban hukum. Wajib berdasar dalil atau sumber hukum yang terverifikasi.\n`;
  md += `- **Kelas B** (teknis atau organisasi): tidak memerlukan dalil, tetapi alasannya dicatat dan tidak boleh bertentangan dengan keputusan kelas A.\n\n`;
  md += `**Jenis dasar**\n\n${Object.entries(JENIS_DASAR).map(([k, v]) => `- \`${k}\`: ${v}`).join('\n')}\n\n`;
  md += `**Status**\n\n${Object.entries(STATUS).map(([k, v]) => `- \`${k}\`: ${v}`).join('\n')}\n\n`;
  md += `Gerbang sumber: keputusan kelas A tidak boleh berstatus \`ditetapkan\` bila dasarnya hanya kebijakan desain atau pendapat sekunder. Pemeriksaan ini berjalan otomatis (\`npm run check\`).\n\n`;
  const count = {};
  for (const k of K) count[k.status] = (count[k.status] || 0) + 1;
  md += `**Ringkasan:** ${K.length} keputusan; ${Object.entries(count).map(([s, n]) => `${n} ${STATUS[s].toLowerCase()}`).join('; ')}.\n\n`;
  md += `## Ringkasan tabel\n\n| ID | Keputusan | Kelas | Status | Dasar |\n|---|---|---|---|---|\n`;
  const link = (d) => `[${d}](../dalil/${d[0] === 'Q' ? 'quran' : d[0] === 'H' ? 'hadis' : 'hukum'}.md#${anchor(d)})`;
  for (const k of K) md += `| [${k.id}](#${anchor(k.id)}) | ${k.judul} | ${k.kelas} | ${k.status} | ${k.dasar.map(link).join(', ') || '-'} |\n`;
  md += `\n## Rincian\n\n`;
  for (const k of K) {
    md += `<a id="${anchor(k.id)}"></a>\n\n### ${k.id} · ${k.judul}\n\n${k.pernyataan}\n\n`;
    md += `- Kelas: ${k.kelas}\n- Jenis dasar: ${JENIS_DASAR[k.jenis_dasar]}\n- Status: ${STATUS[k.status]}\n`;
    md += `- Dasar: ${k.dasar.map(link).join(', ') || 'tidak ada (kelas B)'}\n`;
    if (k.catatan) md += `- Catatan: ${k.catatan}\n`;
    if (k.alasan) md += `- Alasan: ${k.alasan}\n`;
    md += '\n';
  }
  files['keputusan/daftar.md'] = md;
}

let stale = 0;
for (const [rel, content] of Object.entries(files)) {
  const p = path.join(DOCS, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  const cur = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
  if (check) {
    if (cur !== content) { console.error(`Out of date: docs/${rel} (run npm run render)`); stale++; }
  } else {
    fs.writeFileSync(p, content);
    console.log(`wrote docs/${rel} (${content.length} chars)`);
  }
}
if (check && stale) process.exit(1);
