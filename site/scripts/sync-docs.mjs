// Copies ../docs into src/content/docs, rewriting relative .md links to site paths
// and linking bare reference IDs (DK-001, Q-001, H-001, L-001, S-001) to the registers.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(here, '../../docs');
const OUT = path.resolve(here, '../src/content/docs');
const BASE = (process.env.SITE_BASE || '/taaruf-universe').replace(/\/$/, '');

fs.rmSync(OUT, { recursive: true, force: true });

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith('.md') ? [p] : [];
  });
}

const sitePath = (relFromDocs) => {
  let p = relFromDocs.replaceAll('\\', '/').replace(/\.md$/, '');
  if (p === 'index') return `${BASE}/`;
  if (p.endsWith('/index')) p = p.slice(0, -6);
  return `${BASE}/${p}/`;
};

const idTarget = (id, pre) => {
  const a = id.toLowerCase();
  if (id.startsWith('DK-')) return `${BASE}${pre}/keputusan/daftar/#${a}`;
  if (id[0] === 'Q') return `${BASE}${pre}/dalil/quran/#${a}`;
  if (id[0] === 'H') return `${BASE}${pre}/dalil/hadis/#${a}`;
  return `${BASE}${pre}/dalil/hukum/#${a}`;
};

function autolink(text, pre) {
  // Do not touch fenced code, inline code, existing links, HTML, or headings.
  const parts = text.split(/(```[\s\S]*?```)/g);
  return parts
    .map((part, i) => {
      if (i % 2) return part;
      return part
        .split('\n')
        .map((line) => {
          if (/^#{1,6}\s/.test(line) || /^\s*<a id=/.test(line)) return line;
          return line
            .split(/(`[^`]*`|\[[^\]]*\]\([^)]*\)|<[^>]+>)/g)
            .map((seg, j) => (j % 2 ? seg : seg.replace(/\b(DK-\d{3}|[QHLS]-\d{3})\b/g, (m) => `[${m}](${idTarget(m, pre)})`)))
            .join('');
        })
        .join('\n');
    })
    .join('\n');
}


// Wrap markdown tables in a scroll container so borders span the full column.
function wrapTables(text) {
  const lines = text.split('\n');
  const out = [];
  let fence = false;
  let inTable = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) fence = !fence;
    const isRow = !fence && /^\s*\|/.test(line);
    if (isRow && !inTable) { out.push('<div class="table-wrap">', ''); inTable = true; }
    if (!isRow && inTable) { out.push('', '</div>'); inTable = false; }
    out.push(line);
  }
  if (inTable) out.push('', '</div>');
  return out.join('\n');
}

for (const file of walk(SRC)) {
  const rel = path.relative(SRC, file);
  let t = fs.readFileSync(file, 'utf8');
  const isEn = rel.split(path.sep)[0] === 'en';
  const pre = isEn ? '/en' : '';
  const generated = /status: "(dihasilkan otomatis|generated automatically)/.test(t);
  // rewrite relative markdown links
  t = t.replace(/\]\((?!https?:|mailto:|#)([^)\s]+?)(#[^)\s]*)?\)/g, (m, target, hash = '') => {
    if (!target.endsWith('.md')) return m;
    const abs = path.resolve(path.dirname(file), target);
    return `](${sitePath(path.relative(SRC, abs))}${hash.toLowerCase()})`;
  });
  if (!generated) t = autolink(t, pre);
  if (rel === 'index.md' || rel === path.join('en', 'index.md')) {
    const H = isEn
      ? { title: 'Home', tag: 'A non-profit digital ecosystem empowering dignified taaruf through open frameworks, trusted partnerships, and privacy-first technology.', a1: 'Read the principles', a2: 'Evidence register' }
      : { title: 'Beranda', tag: "Ekosistem digital nirlaba yang memberdayakan ta'aruf yang bermartabat melalui kerangka kerja terbuka, kemitraan tepercaya, dan teknologi yang mengutamakan privasi.", a1: 'Baca prinsip', a2: 'Register dalil' };
    t = t.replace(/^title: ".*"$/m, `title: "${H.title}"`);
    t = t.replace(/^---\n/, `---\ntemplate: splash\nhero:\n  title: Taaruf Universe\n  tagline: ${H.tag}\n  actions:\n    - text: ${H.a1}\n      link: ${BASE}${pre}/tentang/prinsip/\n      icon: right-arrow\n    - text: ${H.a2}\n      link: ${BASE}${pre}/dalil/register/\n      variant: minimal\n`);
  }
  // keep reference IDs on one line: use a non-breaking hyphen in the visible link text
  t = t.replace(/\[((?:DK|[QHLS])-\d{3})\]\(/g, (m, id) => `[${id.replace('-', '\u2011')}](`);
  t = wrapTables(t);
  const out = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, t);
}
console.log('docs synced to site/src/content/docs');
