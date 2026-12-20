// Shared helpers for the documentation tooling. Plain Node, no dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DOCS = path.join(ROOT, 'docs');
export const DATA = path.join(ROOT, 'data');

export const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
export const dalil = () => readJson(path.join(DATA, 'dalil.json'));
export const keputusan = () => readJson(path.join(DATA, 'keputusan.json'));
export const DOC_VERSION = readJson(path.join(ROOT, 'package.json')).docsVersion;

export function walk(dir, ext = '.md') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p, ext));
    else if (e.name.endsWith(ext)) out.push(p);
  }
  return out;
}

export const TIPE_LABEL = {
  quran: "Al-Qur'an",
  hadis: 'Hadis',
  hukum: 'Hukum positif',
  ulama: 'Pendapat ulama (sekunder)',
};

export const JENIS_DASAR = {
  nash: 'Nash langsung (Al-Qur\'an atau hadis)',
  penerapan: 'Penerapan atas nash (ijtihad produk)',
  'hukum-positif': 'Hukum positif Indonesia',
  'pendapat-ulama': 'Pendapat ulama (sumber sekunder)',
  kebijakan: 'Kebijakan desain (tanpa nash)',
};

export const STATUS = {
  ditetapkan: 'Ditetapkan pemilik produk',
  'kewajiban-hukum': 'Kewajiban hukum',
  usulan: 'Usulan, menunggu penetapan',
  'perlu-penguatan': 'Perlu penguatan dasar',
};

export const anchor = (id) => id.toLowerCase();
