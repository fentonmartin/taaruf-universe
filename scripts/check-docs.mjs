// Documentation gate. Fails (exit 1) when the docs break a rule that protects readers.
// Rules: structure, links, source IDs, source gate, grade gate, typography, hygiene.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, DOCS, walk, dalil, keputusan, JENIS_DASAR, STATUS, readJson, DATA } from './lib.mjs';

const errors = [];
const err = (m) => errors.push(m);
const D = dalil();
const K = keputusan();
const dById = new Map(D.map((x) => [x.id, x]));
const kById = new Map(K.map((x) => [x.id, x]));

// 1. data integrity
for (const x of D) {
  for (const f of ['id', 'tipe', 'rujukan', 'judul', 'derajat', 'url', 'verifikasi', 'sumber_teks']) if (!x[f] || (Array.isArray(x[f]) && !x[f].length)) err(`dalil ${x.id}: field kosong: ${f}`);
  if (!/^https:\/\//.test(x.url || '')) err(`dalil ${x.id}: url harus https`);
  if (x.tipe !== 'quran' && !(x.id_teks || x.en_teks)) err(`dalil ${x.id}: tidak ada teks`);
  if (x.tipe === 'hadis' && !x.arab) err(`dalil ${x.id}: hadis tanpa teks Arab`);
  if (x.tipe === 'hadis') {
    if (!x.kata_kunci?.length) err(`dalil ${x.id}: kata_kunci verifikasi kosong`);
    for (const kw of x.kata_kunci || []) if (!(x.en_teks || '').toLowerCase().includes(kw.toLowerCase())) err(`dalil ${x.id}: teks tidak memuat kata kunci "${kw}" (nomor hadis mungkin keliru)`);
  }
}
if (dById.size !== D.length) err('dalil: ID ganda');
if (kById.size !== K.length) err('keputusan: ID ganda');

// 2. grade gate: a graded hadith that any grader calls weak is "diperselisihkan" and cannot be a sole basis
const weak = (x) => x.tipe === 'hadis' && x.derajat.some((d) => /da['i]?[ie]f|dha'?if|lemah|maudu/i.test(d));
for (const x of D) if (weak(x)) err(`dalil ${x.id}: ada penilai yang menilai lemah; tidak boleh dimuat sebagai dasar`);

// 3. source gate
const typeOf = (id) => dById.get(id)?.tipe;
for (const k of K) {
  for (const f of ['id', 'judul', 'pernyataan', 'kelas', 'jenis_dasar', 'status']) if (!k[f]) err(`keputusan ${k.id}: field kosong: ${f}`);
  if (!JENIS_DASAR.id[k.jenis_dasar]) err(`keputusan ${k.id}: jenis_dasar tidak dikenal`);
  if (!STATUS.id[k.status]) err(`keputusan ${k.id}: status tidak dikenal`);
  for (const d of k.dasar) if (!dById.has(d)) err(`keputusan ${k.id}: dasar tidak ada: ${d}`);
  const types = k.dasar.map(typeOf);
  if (k.kelas === 'A') {
    if (!k.dasar.length) err(`keputusan ${k.id}: kelas A tanpa dasar`);
    if (k.jenis_dasar === 'nash' && !types.some((t) => t === 'quran' || t === 'hadis')) err(`keputusan ${k.id}: jenis nash tanpa ayat atau hadis`);
    if (k.jenis_dasar === 'hukum-positif' && !types.includes('hukum')) err(`keputusan ${k.id}: jenis hukum-positif tanpa sumber hukum`);
    if (k.jenis_dasar === 'pendapat-ulama' && !types.includes('ulama')) err(`keputusan ${k.id}: jenis pendapat-ulama tanpa sumber`);
    if (['ditetapkan', 'kewajiban-hukum'].includes(k.status) && ['kebijakan', 'pendapat-ulama'].includes(k.jenis_dasar)) err(`keputusan ${k.id}: kelas A berstatus ${k.status} tidak boleh bersandar hanya pada ${k.jenis_dasar}`);
  } else if (k.kelas === 'B') {
    if (!k.alasan && !k.catatan) err(`keputusan ${k.id}: kelas B wajib memuat alasan atau catatan`);
  } else err(`keputusan ${k.id}: kelas harus A atau B`);
}


// 3b. English parity: every decision and source has an English translation, every page has an English twin
{
  const enK = readJson(path.join(DATA, 'en', 'keputusan.json'));
  const enD = readJson(path.join(DATA, 'en', 'dalil.json'));
  const enQ = readJson(path.join(DATA, 'en', 'quran.json'));
  for (const k of K) {
    const e = enK[k.id];
    if (!e) { err(`en/keputusan: ${k.id} tidak ada terjemahan`); continue; }
    for (const f of ['judul', 'pernyataan', 'catatan', 'alasan']) if (!!k[f] !== !!e[f]) err(`en/keputusan ${k.id}: bidang ${f} tidak sepadan dengan versi Indonesia`);
  }
  for (const x of D) {
    const e = enD[x.id];
    if (!e) { err(`en/dalil: ${x.id} tidak ada terjemahan`); continue; }
    if (!e.judul || !e.verifikasi) err(`en/dalil ${x.id}: judul atau verifikasi kosong`);
    if ((x.tipe === 'hukum' || x.tipe === 'ulama') && !e.id_teks) err(`en/dalil ${x.id}: id_teks kosong`);
    if (x.tipe === 'quran' && !enQ[x.id]) err(`en/quran: ${x.id} tidak ada`);
    if (x.tipe === 'hadis' && !x.en_teks) err(`dalil ${x.id}: teks Inggris hadis kosong`);
  }
  const idPages = walk(DOCS).filter((f) => !f.includes(`${path.sep}en${path.sep}`)).map((f) => path.relative(DOCS, f));
  for (const rel of idPages) if (!fs.existsSync(path.join(DOCS, 'en', rel))) err(`docs/en/${rel.replaceAll('\\', '/')}: terjemahan Inggris tidak ada`);
}

// 4. docs: front matter, links, references, typography
const files = walk(DOCS); // includes docs/en
const exists = (p) => fs.existsSync(p);
for (const f of files) {
  const rel = path.relative(ROOT, f).replaceAll('\\', '/');
  const t = fs.readFileSync(f, 'utf8');
  const fm = t.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) { err(`${rel}: front matter tidak ada`); continue; }
  if (!/^title:/m.test(fm[1])) err(`${rel}: title tidak ada`);
  if (!/^description:/m.test(fm[1])) err(`${rel}: description tidak ada`);
  if (/\u2014/.test(t)) err(`${rel}: mengandung tanda pisah panjang (em dash)`);
  if (/taaruf\.(org|me|co|xyz)\b/i.test(t)) err(`${rel}: menyebut nama domain; dokumen publik tidak boleh menyebut domain`);
  const body = t.replace(/```[\s\S]*?```/g, '');
  for (const m of body.matchAll(/\]\((?!https?:|mailto:|#)([^)\s]+)\)/g)) {
    const target = m[1].split('#')[0];
    if (!target) continue;
    const abs = path.resolve(path.dirname(f), target);
    if (!exists(abs)) err(`${rel}: tautan rusak: ${m[1]}`);
  }
  if (!/^docs\/(en\/)?(dalil|keputusan)\//.test(rel)) {
    for (const m of body.matchAll(/\b(DK-\d{3})\b/g)) if (!kById.has(m[1])) err(`${rel}: ${m[1]} tidak ada di data/keputusan.json`);
    for (const m of body.matchAll(/\b([QHLS]-\d{3})\b/g)) if (!dById.has(m[1])) err(`${rel}: ${m[1]} tidak ada di data/dalil.json`);
  }
}

// 5. hygiene across tracked text files
const SKIP = new Set(['.git', 'node_modules', 'dist', '.astro']);
function scan(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { scan(p); continue; }
    if (!/\.(md|json|mjs|yml|yaml|css|txt|astro)$/.test(e.name) || e.name === 'package-lock.json') continue;
    const t = fs.readFileSync(p, 'utf8');
    const rel = path.relative(ROOT, p).replaceAll('\\', '/');
    if (/(api[_-]?key|secret|token|password)\s*[:=]\s*['"][^'"]{8,}/i.test(t)) err(`${rel}: tampak seperti rahasia`);
    if (/(?<![\d.])(?:\+?62|0)8\d{8,11}(?!\d)/.test(t) && !rel.startsWith('data/dalil.json')) err(`${rel}: tampak seperti nomor telepon`);
    if (/C:\\Users\\|\/Users\/[a-z]/i.test(t)) err(`${rel}: memuat path lokal`);
  }
}
scan(ROOT);

if (errors.length) {
  console.error(`\n${errors.length} masalah ditemukan:\n` + errors.map((e) => ' - ' + e).join('\n'));
  process.exit(1);
}
console.log(`OK: ${D.length} dalil, ${K.length} keputusan, ${files.length} halaman diperiksa.`);
