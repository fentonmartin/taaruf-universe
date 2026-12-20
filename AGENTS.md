# AGENTS.md

Guidance for AI coding agents and automated tools. Human contributors can read it too.

## What this project is

A specification and plan (Indonesian) for an adab-bound pre-marriage ecosystem. The source of truth is `data/dalil.json` (sources) and `data/keputusan.json` (decisions and their sources). `docs/` holds hand-written pages plus generated registers. It is not a running product.

## Commands

| Task | Command |
|------|---------|
| Check everything | `npm test` |
| Regenerate registers | `npm run render` |
| Build the site | `npm ci --prefix site && npm run site:build` |

## Constraints

- Plain Node (ESM), no runtime dependencies in the root. The site lives in `site/`.
- Documents are Indonesian. Code, comments, and commit messages are English.
- `docs/dalil/*.md` (except `metodologi.md`) and `docs/keputusan/daftar.md` are generated. Edit `data/`, then run `npm run render`.
- No em dashes in documents.

## Never

- **Never invent or paraphrase a source.** Every ayat, hadith, and statute article must be read from the cited source. If you cannot verify it, leave it out or mark it `perlu-penguatan`.
- Never weaken `scripts/check-docs.mjs` to make a change pass. The source gate is the point of the repository.
- Never mark a class A decision `ditetapkan` unless the product owner decided it, or `kewajiban-hukum` unless a verified statute requires it.
- Never add personal data, phone numbers, local paths, or secrets.
- Never claim the documents are a fatwa, certified, or approved by scholars.

## Before you change anything

1. Read `docs/tentang/prinsip.md` and `docs/dalil/metodologi.md`.
2. Make the smallest change that solves the problem.
3. Run `npm test` and fix every finding.
