// Generates the dalil (source) pages and the decision register from data/*.json, per language.
// Usage: node scripts/render-register.mjs        (write files)
//        node scripts/render-register.mjs --check (fail if files are out of date)
import fs from 'node:fs';
import path from 'node:path';
import { docsDir, DOC_VERSION, dalil, keputusan, TIPE_LABEL, JENIS_DASAR, STATUS, anchor, LANGS } from './lib.mjs';

const check = process.argv.includes('--check');

const T = {
  id: {
    status: 'dihasilkan otomatis dari data/',
    note: 'Halaman ini dihasilkan otomatis dari berkas `data/`. Jangan disunting langsung; ubah datanya lalu jalankan `npm run render`.',
    type: 'Jenis', grade: 'Kedudukan', source: 'Sumber teks', link: 'Tautan', usedBy: 'Dipakai oleh keputusan', none: 'belum ada',
    verification: 'Verifikasi',
    hadithTr: 'Lihat terjemahan Indonesia (dari dataset; memuat rantai periwayat)',
    arabic: 'Teks Arab', arabicLong: 'Teks Arab (panjang, ketuk untuk membuka)',
    hadithTrMissing: 'Terjemahan Indonesia belum tersedia pada dataset. Teks Inggris di bawah dipakai sebagai pengganti.',
    english: 'Lihat teks Inggris (dari dataset)',
    quranTr: 'Lihat terjemahan Kemenag', otherTr: 'Kutipan atau ringkasan',
    regTitle: 'Register dalil',
    regDesc: 'Daftar seluruh dalil dan sumber hukum yang dipakai, lengkap dengan kedudukan dan keputusan yang bergantung padanya.',
    regIntro: 'Setiap fitur dan keputusan pada [daftar keputusan](../keputusan/daftar.md) menunjuk ke satu atau lebih dalil di bawah ini. Metode verifikasi dan aturan derajat dijelaskan pada [metodologi sumber](metodologi.md).',
    groups: { quran: "Al-Qur'an", hadis: 'Hadis', hukum: 'Hukum positif', ulama: 'Pendapat ulama (sekunder)' },
    cols: ['ID', 'Rujukan', 'Kedudukan', 'Dipakai oleh'],
    quranTitle: "Korpus Al-Qur'an", quranDesc: 'Ayat yang dipakai sebagai dasar, dengan teks Arab dan terjemahan Kemenag.',
    hadisTitle: 'Korpus hadis', hadisDesc: 'Hadis yang dipakai sebagai dasar, dengan teks Arab, terjemahan, dan penilaian derajat.',
    hadisIntro: 'Hadis dari Shahih al-Bukhari dan Shahih Muslim dicatat sebagai "termuat dalam kitab Shahih" sesuai kriteria penyusunnya. Hadis dari kitab Sunan dicatat bersama penilaian setiap penilai yang tersedia pada dataset. Hadis yang dinilai lemah oleh salah satu penilai tidak dipakai sebagai dasar (lihat [metodologi](metodologi.md)).',
    hukumTitle: 'Hukum positif dan pendapat ulama', hukumDesc: 'Ketentuan peraturan perundang-undangan Indonesia dan pendapat ulama sekunder yang dipakai sebagai dasar.',
    decTitle: 'Daftar keputusan dan dasarnya', decDesc: "Seluruh keputusan dan fitur beserta dasar syar'i atau hukum, jenis dasar, dan statusnya.",
    howTo: 'Cara membaca',
    classA: "**Kelas A** (normatif): menyangkut hukum syar'i, adab, hak pengguna, atau kewajiban hukum. Wajib berdasar dalil atau sumber hukum yang terverifikasi.",
    classB: '**Kelas B** (teknis atau organisasi): tidak memerlukan dalil, tetapi alasannya dicatat dan tidak boleh bertentangan dengan keputusan kelas A.',
    basisKinds: 'Jenis dasar', statuses: 'Status',
    gate: 'Gerbang sumber: keputusan kelas A tidak boleh berstatus `ditetapkan` bila dasarnya hanya kebijakan rancangan atau pendapat sekunder. Pemeriksaan ini berjalan otomatis (`npm run check`).',
    summary: (n, parts) => `**Ringkasan:** ${n} keputusan; ${parts}.`,
    tableTitle: 'Ringkasan tabel', tableCols: ['ID', 'Keputusan', 'Kelas', 'Status', 'Dasar'],
    details: 'Rincian', klass: 'Kelas', basisKind: 'Jenis dasar', stat: 'Status', basis: 'Dasar', noBasis: 'tidak ada (kelas B)', notes: 'Catatan', reason: 'Alasan',
  },
  en: {
    status: 'generated automatically from data/',
    note: 'This page is generated automatically from the `data/` files. Do not edit it directly; change the data, then run `npm run render`.',
    type: 'Type', grade: 'Standing', source: 'Text source', link: 'Link', usedBy: 'Used by decisions', none: 'none yet',
    verification: 'Verification',
    hadithTr: 'Show English translation (from the dataset)',
    arabic: 'Arabic text', arabicLong: 'Arabic text (long, tap to open)',
    hadithTrMissing: 'No translation is available.',
    english: 'Show English text (from the dataset)',
    quranTr: 'Show Saheeh International translation', otherTr: 'Excerpt or summary (unofficial English translation)',
    regTitle: 'Evidence register',
    regDesc: 'The full list of evidence and legal sources used, with their standing and the decisions that depend on them.',
    regIntro: 'Every feature and decision in the [decision register](../keputusan/daftar.md) points to one or more sources below. The verification method and the grading rules are explained in the [source methodology](metodologi.md).',
    groups: { quran: "Qur'an", hadis: 'Hadith', hukum: 'Positive (statutory) law', ulama: "Scholars' opinions (secondary)" },
    cols: ['ID', 'Reference', 'Standing', 'Used by'],
    quranTitle: "Qur'an corpus", quranDesc: 'Verses used as a basis, with the Arabic text and the Saheeh International translation.',
    hadisTitle: 'Hadith corpus', hadisDesc: 'Hadith used as a basis, with the Arabic text, the English translation, and the grading.',
    hadisIntro: 'Hadith from Sahih al-Bukhari and Sahih Muslim are recorded as "included in a Sahih collection" according to their compilers\' criteria. Hadith from the Sunan collections are recorded together with the grading of every grader available in the dataset. A hadith that any grader rates as weak is not used as a basis (see the [methodology](metodologi.md)).',
    hukumTitle: "Positive law and scholars' opinions", hukumDesc: 'Indonesian statutory provisions and secondary scholarly opinions used as a basis. The English text is an unofficial translation.',
    decTitle: 'Decision register and its bases', decDesc: 'All decisions and features with their sharia or legal basis, kind of basis, and status.',
    howTo: 'How to read this page',
    classA: '**Class A** (normative): concerns sharia rulings, adab, user rights, or legal obligations. It must rest on verified evidence or a verified legal source.',
    classB: '**Class B** (technical or organisational): needs no evidence, but its reason is recorded and it must not conflict with any class A decision.',
    basisKinds: 'Kinds of basis', statuses: 'Status',
    gate: 'Source gate: a class A decision may not have the status `ditetapkan` (decided) if its basis is only design policy or a secondary opinion. This check runs automatically (`npm run check`).',
    summary: (n, parts) => `**Summary:** ${n} decisions; ${parts}.`,
    tableTitle: 'Summary table', tableCols: ['ID', 'Decision', 'Class', 'Status', 'Basis'],
    details: 'Details', klass: 'Class', basisKind: 'Kind of basis', stat: 'Status', basis: 'Basis', noBasis: 'none (class B)', notes: 'Notes', reason: 'Reason',
  },
};

const esc = (t) => String(t).replace(/\r?\n+/g, ' ').trim();
const quote = (t) => `> ${esc(t)}\n\n`;
const cleanArabic = (s) => {
  let n = 0;
  return String(s)
    .replace(/[\u200e\u200f]/g, '')
    .replace(/"/g, () => (n++ % 2 === 0 ? '«' : '»'))
    .replace(/\s+/g, ' ')
    .trim();
};
const LONG_ARABIC = 260;
const rtl = (txt, L) => {
  if (!txt) return '';
  const a = cleanArabic(txt);
  const open = a.length <= LONG_ARABIC ? ' open' : '';
  return `<details class="arab"${open}>\n<summary>${a.length <= LONG_ARABIC ? L.arabic : L.arabicLong}</summary>\n\n<p dir="rtl" lang="ar" class="ar-text">${a}</p>\n\n</details>\n\n`;
};
const fold = (label, body) => `<details class="terjemahan">\n<summary>${label}</summary>\n\n${body}</details>\n`;

let stale = 0;
for (const lang of LANGS) {
  const L = T[lang];
  const D = dalil(lang);
  const K = keputusan(lang);
  const usedBy = {};
  for (const k of K) for (const d of k.dasar) (usedBy[d] ||= []).push(k.id);
  const front = (title, description) =>
    `---\ntitle: "${title}"\ndescription: "${description}"\nversi: "${DOC_VERSION}"\nstatus: "${L.status}"\n---\n\n> ${L.note}\n\n`;

  const entry = (x) => {
    const lines = [];
    lines.push(`<a id="${anchor(x.id)}"></a>\n\n### ${x.id} · ${x.rujukan}\n`);
    lines.push(`**${x.judul}**\n`);
    lines.push(`- ${L.type}: ${TIPE_LABEL[lang][x.tipe]}`);
    lines.push(`- ${L.grade}: ${x.derajat.join('; ')}`);
    lines.push(`- ${L.source}: ${x.sumber_teks}`);
    lines.push(`- ${L.link}: <${x.url}>`);
    lines.push(`- ${L.usedBy}: ${(usedBy[x.id] || []).map((i) => `[${i}](../keputusan/daftar.md#${anchor(i)})`).join(', ') || L.none}`);
    lines.push(`- ${L.verification}: ${x.verifikasi}\n`);
    if (x.arab) lines.push(rtl(x.arab, L));
    if (x.tipe === 'hadis' && lang === 'id') {
      if (x.id_teks) lines.push(fold(L.hadithTr, quote(x.id_teks)));
      else lines.push(`${L.hadithTrMissing}\n`);
      if (!x.id_teks && x.en_teks) lines.push(fold(L.english, quote(x.en_teks)));
    } else if (x.tipe === 'hadis') {
      lines.push(fold(L.hadithTr, quote(x.id_teks || '')));
    } else if (x.tipe === 'quran' && x.id_teks) {
      lines.push(fold(L.quranTr, quote(x.id_teks)));
    } else if (x.id_teks) {
      lines.push(`**${L.otherTr}:**\n\n${quote(x.id_teks)}`);
    }
    return lines.join('\n');
  };

  const files = {};
  {
    let md = front(L.regTitle, L.regDesc) + `${L.regIntro}\n\n`;
    const groups = [['quran', 'quran.md'], ['hadis', 'hadis.md'], ['hukum', 'hukum.md'], ['ulama', 'hukum.md']];
    for (const [t, file] of groups) {
      const rows = D.filter((x) => x.tipe === t);
      md += `## ${L.groups[t]} (${rows.length})\n\n| ${L.cols.join(' | ')} |\n|---|---|---|---|\n`;
      for (const x of rows) md += `| [${x.id}](${file}#${anchor(x.id)}) | ${x.rujukan} | ${x.derajat.join('; ')} | ${(usedBy[x.id] || []).join(', ') || '-'} |\n`;
      md += '\n';
    }
    files['dalil/register.md'] = md;
  }
  files['dalil/quran.md'] = front(L.quranTitle, L.quranDesc) + D.filter((x) => x.tipe === 'quran').map(entry).join('\n\n---\n\n') + '\n';
  files['dalil/hadis.md'] = front(L.hadisTitle, L.hadisDesc) + `${L.hadisIntro}\n\n` + D.filter((x) => x.tipe === 'hadis').map(entry).join('\n\n---\n\n') + '\n';
  files['dalil/hukum.md'] = front(L.hukumTitle, L.hukumDesc) + D.filter((x) => x.tipe === 'hukum' || x.tipe === 'ulama').map(entry).join('\n\n---\n\n') + '\n';
  {
    let md = front(L.decTitle, L.decDesc) + `## ${L.howTo}\n\n- ${L.classA}\n- ${L.classB}\n\n`;
    md += `**${L.basisKinds}**\n\n${Object.entries(JENIS_DASAR[lang]).map(([k, v]) => `- \`${k}\`: ${v}`).join('\n')}\n\n`;
    md += `**${L.statuses}**\n\n${Object.entries(STATUS[lang]).map(([k, v]) => `- \`${k}\`: ${v}`).join('\n')}\n\n${L.gate}\n\n`;
    const count = {};
    for (const k of K) count[k.status] = (count[k.status] || 0) + 1;
    md += `${L.summary(K.length, Object.entries(count).map(([s, n]) => `${n} ${STATUS[lang][s].toLowerCase()}`).join('; '))}\n\n`;
    md += `## ${L.tableTitle}\n\n| ${L.tableCols.join(' | ')} |\n|---|---|---|---|---|\n`;
    const link = (d) => `[${d}](../dalil/${d[0] === 'Q' ? 'quran' : d[0] === 'H' ? 'hadis' : 'hukum'}.md#${anchor(d)})`;
    for (const k of K) md += `| [${k.id}](#${anchor(k.id)}) | ${k.judul} | ${k.kelas} | ${k.status} | ${k.dasar.map(link).join(', ') || '-'} |\n`;
    md += `\n## ${L.details}\n\n`;
    for (const k of K) {
      md += `<a id="${anchor(k.id)}"></a>\n\n### ${k.id} · ${k.judul}\n\n${k.pernyataan}\n\n`;
      md += `- ${L.klass}: ${k.kelas}\n- ${L.basisKind}: ${JENIS_DASAR[lang][k.jenis_dasar]}\n- ${L.stat}: ${STATUS[lang][k.status]}\n`;
      md += `- ${L.basis}: ${k.dasar.map(link).join(', ') || L.noBasis}\n`;
      if (k.catatan) md += `- ${L.notes}: ${k.catatan}\n`;
      if (k.alasan) md += `- ${L.reason}: ${k.alasan}\n`;
      md += '\n';
    }
    files['keputusan/daftar.md'] = md;
  }

  for (const [rel, content] of Object.entries(files)) {
    const p = path.join(docsDir(lang), rel);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    const cur = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
    const label = path.relative(path.dirname(docsDir('id')), p).replaceAll('\\', '/');
    if (check) {
      if (cur !== content) { console.error(`Out of date: ${label} (run npm run render)`); stale++; }
    } else {
      fs.writeFileSync(p, content);
      console.log(`wrote ${label} (${content.length} chars)`);
    }
  }
}
if (check && stale) process.exit(1);
