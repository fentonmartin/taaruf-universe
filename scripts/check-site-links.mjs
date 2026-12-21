// Verifies internal links and anchors in the built site (site/dist). Run after `npm run site:build`.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, walk } from './lib.mjs';

const DIST = path.join(ROOT, 'site', 'dist');
const BASE = (process.env.SITE_BASE || '/taaruf-universe').replace(/\/$/, '');
if (!fs.existsSync(DIST)) { console.error('site/dist tidak ada; jalankan npm run site:build dahulu'); process.exit(1); }

const pages = walk(DIST, '.html').filter((f) => path.basename(f) !== '404.html');
const ids = new Map();
const htmlOf = (f) => fs.readFileSync(f, 'utf8');
for (const f of pages) {
  const set = new Set([...htmlOf(f).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  ids.set(f, set);
}
const errors = [];
for (const f of pages) {
  const rel = path.relative(DIST, f).replaceAll('\\', '/');
  for (const m of htmlOf(f).matchAll(/\shref="([^"]+)"/g)) {
    const href = m[1];
    if (!href.startsWith(BASE + '/') && href !== BASE) continue;
    const [p, hash] = href.slice(BASE.length).split('#');
    let target = path.join(DIST, p || '/');
    if (!path.extname(target)) target = path.join(target, 'index.html');
    if (!fs.existsSync(target)) { errors.push(`${rel}: tautan rusak ${href}`); continue; }
    if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) errors.push(`${rel}: anchor tidak ada ${href}`);
  }
}
if (errors.length) {
  const uniq = [...new Set(errors)];
  console.error(`${uniq.length} masalah tautan situs:\n` + uniq.slice(0, 40).map((e) => ' - ' + e).join('\n'));
  process.exit(1);
}
console.log(`OK: ${pages.length} halaman, tautan dan anchor internal valid.`);
