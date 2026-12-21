---
title: "Taaruf Universe"
description: "Specification, evidence register, and plan for a pre-marriage ecosystem bound by Islamic law and adab (Islamic etiquette)."
versi: "26.2.000"
status: "draft, design stage"
---

**Taaruf Universe** is the design of a pre-marriage ecosystem bound by Islamic law and adab (Islamic etiquette). The ecosystem is built around one purpose: to help people who are serious about marriage go through the ta'aruf process in a way that is protected, honest, and accompanied.

> **Status.** The project is at the design stage. All four domains (`taaruf.org`, `taaruf.me`, `taaruf.co`, `taaruf.xyz`) are already owned, but no services are running on them yet. This document is a specification and a plan, not a claim about an existing product.

## Three things that set this document apart

1. **Every feature and decision must have a source.** No provision stands without a basis. The bases used are the Qur'an, hadith whose grade has been verified, and Indonesian statutory regulations. See the [evidence register](dalil/register.md) and the [list of decisions](keputusan/daftar.md).
2. **Islamic guardrails and adab are non-negotiable.** If a feature conflicts with the guardrails, the feature is dropped. See the [principles](tentang/prinsip.md).
3. **Open to correction, with textual evidence (dalil).** Anyone may correct the content and the standards. There is one condition: state the legal basis so that it can be examined. See [open corrections](tata-kelola/koreksi-terbuka.md).

## Overview

| Layer | Role | Document |
|---|---|---|
| Trust | A non-profit foundation maintains the standards, policies, and transparency reports | [Foundation and partnerships](tata-kelola/yayasan-dan-kemitraan.md) |
| Identity and process | Profiles following the Taaruf Framework standard, view permission, the Taaruf Room, the AI assistant | [Framework](arsitektur/framework.md), [Taaruf AI](arsitektur/taaruf-ai.md) |
| Knowledge | Articles and educational tools that serve as sources for the evidence corpus | [Ecosystem](arsitektur/ekosistem.md) |
| Partnership | Institutions, murabbi, and companion communities | [Companion](arsitektur/pendamping.md) |
| Trust engine | Record of verified claims (Kredledger) | [Kredledger](arsitektur/kredledger.md) |

## Reading paths

- **General readers:** [Principles](tentang/prinsip.md), then [Adab-bound matchmaking](arsitektur/matchmaking-beradab.md).
- **Scholars and students of knowledge:** [Source methodology](dalil/metodologi.md), [Evidence register](dalil/register.md), then [List of decisions](keputusan/daftar.md). Please review and correct anything that is inaccurate.
- **Legal and data practitioners:** [Data and privacy](arsitektur/data-dan-privasi.md).
- **Engineers and product designers:** [Framework](arsitektur/framework.md), [Kredledger](arsitektur/kredledger.md), [Taaruf AI](arsitektur/taaruf-ai.md), and the [Roadmap](rencana/peta-jalan.md).

## Limitations to be aware of

- This document is not a fatwa and not legal advice. It compiles textual evidence (dalil) together with its application to the product design, and every application is open to correction.
- Some references are still secondary sources and are clearly marked. The list is in the [open questions](rencana/pertanyaan-terbuka.md).
- Document versions follow the format `[XX].[Y].[ZZZ]`. See [versions and numbering](tentang/versi.md).
