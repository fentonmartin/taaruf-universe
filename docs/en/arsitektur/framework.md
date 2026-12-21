---
title: "Taaruf Framework"
description: "A versioned data schema for ta'aruf profiles: three layers, three access modes, and the version map."
versi: "26.3.001"
status: "draft, field specification not yet written"
---

> **Status.** This page sets the framework: the layers, the access modes, the disclosure rules, and the version map. The **data field specification** (field names, types, validation, export format) has not yet been written and is work for the next `26.1.000` version. See the [roadmap](../rencana/peta-jalan.md).

## 1. Three data layers

| Layer | Content | Who can view |
|---|---|---|
| **A** (summary) | Age, city of residence, education, general occupation, summary of religion and basic worship, readiness and vision for the household, criteria, marital status | Candidates granted View permission |
| **B** (attachments) | Family details, relevant health conditions (current condition only), brief financial overview, photo | Both parties at an advanced stage, with two-way consent |
| **C** (private) | Working notes, self-assessment, things not shared | The owner only; never included in a link or export |

Layer C never leaves the owner. Personal health and financial data are specific data under the PDP Law (L-001) and are the most restricted (DK-058).

## 2. Disclosure rules

1. **Only a current condition that obstructs the purpose of marriage needs to be disclosed.** Past faults that Allah has covered are not asked about and not stored. The basis is the command to conceal the faults of fellow Muslims (H-023, H-024) and the information limit in S-002.
2. **Honesty.** Users are obliged to be honest about what they enter (Q-007, H-027). The profile contains an honesty statement approved by the owner.
3. **No score fields.** The schema provides no field for scores, rankings, or assessments of other people (DK-030).

## 3. Three access modes

| Mode | Layers visible | Who | Basis |
|---|---|---|---|
| **Private** | A, B, C | The owner | DK-044 |
| **View permission** | A only; no direct contact; PIN-protected, expiring, watermarked link, via a companion | A candidate with a registered companion and a declared azam | DK-012, DK-020 |
| **Nazhar** | A and B; photo with two-way consent | Two parties who have agreed to each other | DK-011 |

There is no public mode (DK-044). The full View permission flow is in [adab-bound matchmaking](matchmaking-beradab.md).

A watermark does not prevent screenshots. A watermark only makes them harder and adds a trail. The product does not promise that data "cannot possibly leak"; what it promises is control, expiry, and an access trail.

## 4. Version map

Numbering follows the [`[XX].[Y].[ZZZ]` format](../tentang/versi.md). The following map is a plan and may change.

| Version | Name | Content |
|---|---|---|
| `26.1.000` | Core | Field schema for Layers A, B, C; Private and View permission modes; honesty statement |
| `26.2.000` | Privacy and sharing | PIN-protected and expiring links, watermark, consent list per data class and per stage, Nazhar mode |
| `26.3.000` | Assistant contract | Written rules for what the assistant may read and write per layer; format of artifacts that may move between people |
| `26.4.000` | Interoperability and claims | Verified claims from [Kredledger](kredledger.md), standard export, wali or companion contact |

If the architecture changes generation in a later year, the year number increases (for example `27.1.000`) and the version number returns to 1.

## 5. Not yet decided

- The detailed field list and its validation.
- Export format (proposed: version-stamped JSON, and a brief PDF).
- Link expiry rules and retention period (proposed parameters; see [data and privacy](data-dan-privasi.md)).
