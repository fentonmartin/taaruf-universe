---
title: "Versions and numbering"
description: "The year.version.fix version number format and the rules for changing artifacts."
versi: "26.3.000"
status: "draft"
---

## 1. Format

All artifacts use the format `[XX].[Y].[ZZZ]` (decision DK-070).

```
26 . 1 . 000
 |   |    |
 |   |    +-- Fix: editorial or data correction without changing the intent (three digits)
 |   +------- Version: feature release or significant content change (starts from 1)
 +----------- Year: two-digit year of the architecture generation
```

Rules:

- `XX` is the year of the architecture generation (`26` for 2026). It increases at most once a year, and only when the architecture changes generation.
- `Y` starts from 1. There is no `.0`. It returns to 1 when `XX` increases.
- `ZZZ` is written with three digits (`000`, `017`) and returns to `000` when `Y` increases.

This format deliberately does not use the simple sequence 1, 2, 3, so that readers can immediately know the architecture generation and the level of change. This format is consistent with the numbering convention of the trust engine in use (see [Kredledger](../arsitektur/kredledger.md)).

## 2. Versioned artifacts

| Artifact | Example | Note |
|---|---|---|
| Document set (this repository) | `26.3.000` | The number is in `package.json` and on every page |
| Taaruf Framework | `26.1.000` | Each published version is not changed; a correction becomes a new version |
| AI assistant evidence corpus | `26.1.000` | Every evidence-based answer can be traced to the corpus version |
| Adab standard | `26.1.000` | Changes only through open corrections |
| Kredledger claim standard | `26.1.000` | A published claim locks the version of its standard |

## 3. Rules of change

1. A version that has been published is **not edited**. A correction is a new version.
2. Every old version remains accessible, so that claims or decisions once made with it can still be interpreted.
3. Every change is recorded in the [CHANGELOG](https://github.com/fentonmartin/taaruf-universe/blob/master/CHANGELOG.md) and names the affected decisions (DK).
4. A change to a class A decision must include its evidence or legal source in the same change request.
5. A correction of wording or data that does not change the meaning raises the third number (for example `26.2.000` to `26.2.001`). A meaningful addition of content raises the second number (for example `26.3.000`).
