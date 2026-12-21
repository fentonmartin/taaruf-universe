// Shared helpers for the documentation tooling. Plain Node, no dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DOCS = path.join(ROOT, 'docs');
export const DATA = path.join(ROOT, 'data');
export const LANGS = ['id', 'en'];
/** Root of the docs tree for a language: Indonesian is the root locale, English lives in docs/en. */
export const docsDir = (lang) => (lang === 'en' ? path.join(DOCS, 'en') : DOCS);

export const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const readOpt = (p, fallback = {}) => (fs.existsSync(p) ? readJson(p) : fallback);
export const DOC_VERSION = readJson(path.join(ROOT, 'package.json')).docsVersion;

// ---- display labels -------------------------------------------------------
export const TIPE_LABEL = {
  id: { quran: "Al-Qur'an", hadis: 'Hadis', hukum: 'Hukum positif', ulama: 'Pendapat ulama (sekunder)' },
  en: { quran: "Qur'an", hadis: 'Hadith', hukum: 'Positive (statutory) law', ulama: "Scholar's opinion (secondary)" },
};

export const JENIS_DASAR = {
  id: {
    nash: "Nash langsung (Al-Qur'an atau hadis)",
    penerapan: 'Penerapan atas nash (ijtihad produk)',
    'hukum-positif': 'Hukum positif Indonesia',
    'pendapat-ulama': 'Pendapat ulama (sumber sekunder)',
    kebijakan: 'Kebijakan rancangan (tanpa nash)',
  },
  en: {
    nash: "Direct scriptural text (Qur'an or hadith)",
    penerapan: 'Application of scriptural text (product ijtihad)',
    'hukum-positif': 'Indonesian positive law',
    'pendapat-ulama': "Scholar's opinion (secondary source)",
    kebijakan: 'Design policy (no scriptural text)',
  },
};

export const STATUS = {
  id: {
    ditetapkan: 'Ditetapkan pemilik produk',
    'kewajiban-hukum': 'Kewajiban hukum',
    usulan: 'Usulan, menunggu penetapan',
    'perlu-penguatan': 'Perlu penguatan dasar',
  },
  en: {
    ditetapkan: 'Decided by the product owner',
    'kewajiban-hukum': 'Legal obligation',
    usulan: 'Proposed, awaiting decision',
    'perlu-penguatan': 'Needs a stronger basis',
  },
};

const DERAJAT = {
  id: {
    'Termuat dalam kitab Shahih (kriteria penyusun)': 'Termuat dalam kitab Shahih (kriteria penyusunnya)',
    'Undang-undang': 'Undang-undang',
    'Peraturan Pemerintah': 'Peraturan Pemerintah',
    'Instruksi Presiden (pedoman)': 'Instruksi Presiden (pedoman)',
  },
  en: {
    'Termuat dalam kitab Shahih (kriteria penyusun)': "Included in a Sahih collection (the compiler's criteria)",
    "Al-Qur'an": "Qur'an",
    'Undang-undang': 'Statute',
    'Peraturan Pemerintah': 'Government Regulation',
    'Instruksi Presiden (pedoman)': 'Presidential Instruction (guideline)',
    'Pendapat ulama (sumber sekunder)': "Scholar's opinion (secondary source)",
  },
};
const gradeLabel = (d, lang) => {
  if (DERAJAT[lang][d]) return DERAJAT[lang][d];
  return d
    .replace(/Isnaad (\w+)/i, lang === 'en' ? 'chain: $1' : 'sanad: $1')
    .replace('Sahih Lighairihi', 'Sahih lighairihi')
    .replace('Hasan Sahih', 'Hasan sahih');
};

const SUMBER = {
  en: {
    'equran.id API v2 (terjemahan Kemenag)': 'equran.id API v2 (Arabic text); English: api.alquran.cloud, Saheeh International',
    'Dataset hadith-api (fawazahmed0) via jsDelivr; penomoran mengikuti Sunnah.com': 'hadith-api dataset (fawazahmed0) via jsDelivr; numbering follows Sunnah.com',
    'JDIH BPK (peraturan.bpk.go.id) dan sumber yang disebut': 'JDIH BPK (peraturan.bpk.go.id) and the sources named',
    'Cuplikan halaman IslamQA (dibaca lewat mesin pencari)': 'IslamQA page snippet (read through a search engine)',
    'Cuplikan halaman IslamQA berbahasa Arab': 'Arabic-language IslamQA page snippet',
  },
};

// ---- data -----------------------------------------------------------------
export function dalil(lang = 'id') {
  const base = readJson(path.join(DATA, 'dalil.json'));
  const en = lang === 'en' ? readOpt(path.join(DATA, 'en', 'dalil.json')) : {};
  const quranEn = lang === 'en' ? readOpt(path.join(DATA, 'en', 'quran.json')) : {};
  return base.map((x) => {
    const y = { ...x, derajat: x.derajat.map((d) => gradeLabel(d, lang)) };
    if (lang === 'en') {
      const o = en[x.id] || {};
      y.judul = o.judul || x.judul;
      y.verifikasi = o.verifikasi || x.verifikasi;
      if (o.rujukan) y.rujukan = o.rujukan;
      y.sumber_teks = SUMBER.en[x.sumber_teks] || x.sumber_teks;
      if (x.tipe === 'quran') y.id_teks = quranEn[x.id] || '';
      else if (x.tipe === 'hadis') y.id_teks = x.en_teks || '';
      else y.id_teks = o.id_teks || '';
    }
    return y;
  });
}

export function keputusan(lang = 'id') {
  const base = readJson(path.join(DATA, 'keputusan.json'));
  if (lang !== 'en') return base;
  const en = readOpt(path.join(DATA, 'en', 'keputusan.json'));
  return base.map((k) => ({ ...k, ...(en[k.id] || {}) }));
}

export function walk(dir, ext = '.md') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, ext));
    else if (e.name.endsWith(ext)) out.push(p);
  }
  return out;
}

export const anchor = (id) => id.toLowerCase();
