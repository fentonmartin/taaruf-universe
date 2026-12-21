// Mirror this repository into the public organisation repository (taarufuniverse/docs).
//
//   node scripts/sync-to-org.mjs <path-to-org-clone>          write the mirror
//   node scripts/sync-to-org.mjs <path-to-org-clone> --check  exit 1 when the mirror is out of date
//
// This repository is the place where edits are made first. The mirror is generated from the tracked
// files here, with the repository name and the site address rewritten, so the two never drift apart.
// This script itself is not mirrored (it is private plumbing).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const target = process.argv[2];
const CHECK = process.argv.includes('--check');
if (!target) { console.error('usage: node scripts/sync-to-org.mjs <org-clone> [--check]'); process.exit(2); }
const DST = path.resolve(target);
if (!fs.existsSync(path.join(DST, '.git'))) { console.error(`not a git clone: ${DST}`); process.exit(2); }

const EXCLUDE = new Set(['scripts/sync-to-org.mjs']);
const TEXT = /\.(md|json|ya?ml|mjs|astro|css|txt|py|gitignore|gitattributes|nvmrc)$|^(LICENSE|\.gitignore|\.gitattributes|\.nvmrc)$/;

const RULES = [
  // README only: the sentence about the personal address does not apply to the mirror.
  [/ \(alamat `fentonmartin\.github\.io\/taaruf-universe` mengarah ke sana\)/g, ''],
  [/https:\/\/fen\.my\.id\/taaruf-universe\//g, 'https://taarufuniverse.github.io/docs/'],
  [/https:\/\/fentonmartin\.github\.io\/taaruf-universe\//g, 'https://taarufuniverse.github.io/docs/'],
  [/live-fen\.my\.id%2Ftaaruf--universe/g, 'live-taarufuniverse.github.io%2Fdocs'],
  [/github\.com\/fentonmartin\/taaruf-universe/g, 'github.com/taarufuniverse/docs'],
  // code defaults (the workflow also passes them as repository variables)
  [/'https:\/\/fen\.my\.id'/g, "'https://taarufuniverse.github.io'"],
  [/'\/taaruf-universe'/g, "'/docs'"],
  [/'fentonmartin\/taaruf-universe'/g, "'taarufuniverse/docs'"],
];

const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: SRC }).toString('utf8').split('\0').filter(Boolean)
  .filter((f) => !EXCLUDE.has(f));

const want = new Map();
for (const rel of tracked) {
  const buf = fs.readFileSync(path.join(SRC, rel));
  if (TEXT.test(rel) || TEXT.test(path.basename(rel))) {
    let s = buf.toString('utf8');
    for (const [re, to] of RULES) s = s.replace(re, to);
    want.set(rel, Buffer.from(s, 'utf8'));
  } else want.set(rel, buf);
}

const have = new Set(execFileSync('git', ['ls-files', '-z'], { cwd: DST }).toString('utf8').split('\0').filter(Boolean));
const drift = [];
for (const [rel, buf] of want) {
  const f = path.join(DST, rel);
  const same = fs.existsSync(f) && Buffer.compare(fs.readFileSync(f), buf) === 0;
  if (!same) drift.push(`${have.has(rel) ? 'M' : 'A'} ${rel}`);
  if (!same && !CHECK) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, buf); }
}
for (const rel of have) if (!want.has(rel)) { drift.push(`D ${rel}`); if (!CHECK) fs.rmSync(path.join(DST, rel), { force: true }); }

// Leak scan on the mirror content: nothing private and no domain names may reach the public repository.
const LEAK = /fen\.my\.id|fentonmartin(?!\.github\.io\/taaruf)|taaruf\.(org|me|co|xyz)\b|berani\s*ai|hulya|zaki\b|fayolex|\bNAT\b/i;
const leaks = [];
for (const [rel, buf] of want) {
  if (!TEXT.test(rel) && !TEXT.test(path.basename(rel))) continue;
  buf.toString('utf8').split('\n').forEach((line, i) => { if (LEAK.test(line)) leaks.push(`${rel}:${i + 1}: ${line.trim().slice(0, 100)}`); });
}
if (leaks.length) { console.error(`LEAK (${leaks.length}):\n${leaks.join('\n')}`); process.exit(3); }

console.log(drift.length ? drift.join('\n') : 'mirror is up to date');
console.log(`${want.size} files, ${drift.length} changed${CHECK ? ' (check only)' : ''}`);
if (CHECK && drift.length) process.exit(1);
