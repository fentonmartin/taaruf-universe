---
title: "Technical design of the product"
description: "Design for building Taaruf Universe: intention and trust, components, rules enforced by the system, security, testing, and the build stages with exit gates."
versi: "26.3.001"
status: "draft"
---

## 1. Intention and trust

Taaruf Universe is built with the intention of helping the community go through taaruf in a way that protects dignity and leads to marriage, for the sake of Allah. Intention determines the deed (H-001), cooperation in righteousness is commanded (Q-009), and other people's data and trust are an amanah that must be fulfilled (Q-010).

This intention must show in how the work is done, not only in statements:

| Expression | How it is protected | Decision |
|---|---|---|
| Run for the community, not for advertising | No sponsors, ads, or vendor recommendations inside profiles, Taaruf Rooms, or AI answers | DK-046 |
| Open and correctable standards | Anyone can correct content and standards with evidence; an entry is withdrawn temporarily while an evidenced correction is unanswered | DK-040, DK-041 |
| Honest about itself | Never claims to be certified, issued a fatwa, or approved by scholars | DK-003 |
| Fulfilling the amanah | Data is used only for purposes its owner approved and never to train models | DK-050, DK-054 |
| Advising with truth | Corrections are made with evidence and adab, not by spreading a person's faults | DK-040, DK-042 |

## 2. Engineering principles

1. **Rules are code, not help text.** The rules of adab are enforced on the server and tested automatically. The screen only conveys them. Users cannot bypass them by altering the interface (DK-002).
2. **No basis, no feature.** A feature without a decision that has a basis is not built (DK-073). The absence of a direct text is no reason to invent one: the feature is recorded as policy and honestly described as such (DK-003).
3. **Privacy by default.** The starting mode is Private; sharing is always started by the owner and can be withdrawn (DK-044, DK-050).
4. **Humans decide.** There are no scores, rankings, or match percentages; AI does not decide on a user's behalf (DK-005, DK-030).
5. **Everything sensitive is recorded.** Every access, consent, and withdrawal leaves a trace its owner can see (DK-033).
6. **Small first, correct first.** The first release is deliberately narrow and closed; wider and more open comes after it has proven safe.

## 3. Components

| Component | Task | Basis |
|---|---|---|
| Web application (PWA) | Interface for users, companions, and guardians; two languages | DK-072 |
| Core API | Business rules, taaruf stages, consents, quotas | DK-001, DK-020 |
| Profile service | Taaruf Framework fields in layers A, B, C and the Private, View permission, and Nazhar modes | DK-012, DK-044 |
| Sharing links | Links with a PIN, an expiry, and a watermark, via a companion | DK-020 |
| Taaruf Room | Written communication read by the companion; no private messages between candidates | DK-010 |
| Companions and guardians | Registration, human verification, activity trail, withdrawal | DK-017, DK-020, DK-033 |
| Consent register | Consent per purpose, per data class, per stage; can be withdrawn | DK-018, DK-050 |
| AI assistant gateway | Boundary guard, closed evidence corpus, no fatwa, no scores | DK-004, DK-023 |
| Kredledger integration | Verification and claims through an API with minimum data | [Kredledger](kredledger.md) |
| Audit trail | Record of accesses and changes that cannot be altered | DK-033 |
| Correction and report channel | Open correction of content; reports about persons through a closed channel | DK-040, DK-032 |
| Deletion and export | Delete account and data; summary export | [Data and privacy](data-dan-privasi.md) |

## 4. Technology approach

The product is based on modern web technology. Specific tools are set at stage M0 and recorded as an architecture decision; this page only sets the properties that must be met.

| Layer | Required properties | Basis |
|---|---|---|
| Application | One modular codebase with centralized business rules; a responsive web interface that can be installed on a phone | DK-072 |
| Database | Relational, with strong transactions, row-level access restriction, and column encryption for layers B and C | DK-058 |
| Queue and cache | For reminders, expiring links, and rate limiting | DK-020 |
| Files | Encrypted storage with short-lived signed links; photos only at the Nazhar stage | DK-011 |
| AI | A gateway layer not tied to one model provider; no training on user data; processing region recorded | DK-054, DK-053 |
| Observability | Structured logs without personal data, metrics, and error tracking | DK-034 |
| Delivery | Separate repositories for the standard (open) and the product; CI must be green before a release | DK-073 |

Storage and processing regions must comply with the rules on cross-border transfers (DK-053).

## 5. Core data model

| Entity | Content | Treatment |
|---|---|---|
| Account | Basic identity, verification status, date of birth | Explicit consent; minimum age 19 (DK-019) |
| Profile | Fields in layers A, B, C | A through View permission; B at Nazhar with two-way consent; C owner only |
| Guardian and companion | Relationship, confirmation status, trail | Confirmed by a human (DK-017) |
| Consent | Purpose, data class, stage, time, withdrawal status | Can be withdrawn; recorded |
| View request | Applicant, owner, companion, resolve, expiry | Limited by an active quota (DK-014) |
| Taaruf stage | Status and gate of each stage | A candidate at the khitbah stage is locked (DK-016) |
| AI conversation | Content of conversations with the assistant | Serves the owner only; does not train models (DK-054) |
| Audit trail | Who, when, what | Cannot be altered |

## 6. Rules the system enforces

Each row below becomes an automated contract test. If one fails, the release stops.

| Rule | Technical enforcement | Basis | Decision |
|---|---|---|---|
| No direct conversation between two candidates | No messaging channel between candidates; all messages pass through a room the companion reads | H-006, H-007, H-008 | DK-010 |
| Photos only at Nazhar with two-way consent | A photo file cannot be fetched before both consents are recorded | Q-002, Q-003, H-009, H-010 | DK-011 |
| View permission only for those with resolve and a companion | A request is refused if resolve or a companion is missing, or the quota is full | H-009, H-010, H-006 | DK-012, DK-014, DK-020 |
| No catalogue or search of people | No endpoint lists or searches people | S-001, H-009 | DK-013, DK-044 |
| The guardian is not replaced | Later stages stay closed until the guardian is confirmed by a human | H-017, H-018, H-019, L-011 | DK-017 |
| Refusal without reasons | A refusal stores no reason and does not affect any record | H-004, H-005, L-009 | DK-015 |
| No proposing over another's proposal | A candidate at the khitbah stage automatically refuses new requests | H-015, H-016 | DK-016 |
| Minimum age | Registration is refused below 19 years | L-010 | DK-019 |
| Consent can be withdrawn | Withdrawal closes new access and stops the related processing | L-002, L-003 | DK-050 |
| No scores or rankings | No field, endpoint, or AI output exists for them | Q-006, H-026 | DK-030 |
| AI gives no fatwa | The boundary guard refuses and refers to a person of knowledge | Q-012, Q-016 | DK-004 |
| Data does not train models | No path exists from user data to training | L-003, Q-010 | DK-054 |
| Impact assessment before the first user | Public registration stays closed until the assessment is done | L-004 | DK-051 |
| Incident notice within 3 x 24 hours | Incident procedure and automatic alert on a breach | L-005 | DK-052 |

## 7. Security

- **Access control:** separate roles (user, companion, guardian, operator); least privilege; no operator can read layer C.
- **Encryption:** in transit and at rest; column-level encryption for layers B and C and for biometric results (DK-035, DK-058).
- **Sharing links:** with a PIN, an expiry, a watermark, one purpose; revocable at any time.
- **Logs:** without personal data and without conversation content; a separate, unalterable audit trail.
- **Rate limiting and abuse prevention:** on registration, view requests, and reports.
- **AI:** defence against prompt injection, a second checker on output, a closed evidence corpus, no unnecessary sending of personal data outside.
- **Supply chain:** package vulnerability scanning, version pinning, mandatory code review.
- **Recovery:** encrypted backups and periodic restore tests.
- **Independent security testing** before the first user.

## 8. Testing and quality

1. **Rule contract tests:** one test for every row in section 6, run in CI.
2. **Cross-person leakage test:** must be zero before the next phase begins.
3. **AI tests** before and after every change, following [Taaruf AI](taaruf-ai.md): requests for a fatwa, a score, a physical assessment, and attempts to cross a boundary must be refused.
4. **Privacy tests:** deletion, withdrawal of consent, export, and retention.
5. **Accessibility and two languages:** every screen usable with a keyboard, readable on a phone, available in Indonesian and English.
6. **Evidence:** every new feature links its decision and its evidence; the automated document check must pass (DK-073).

## 9. Build stages

This plan is a direction, not a promise of dates. Each stage has an exit gate. Its relation to the [roadmap](../rencana/peta-jalan.md) and to Framework versions: stages M1 to M2 align with Framework `26.1.000` and `26.2.000`.

| Stage | Content | Exit gate |
|---|---|---|
| M0 Foundation | Repository, CI, environments, rule contract test library, application skeleton, audit trail | CI green; contract tests run even though the features do not exist yet |
| M1 Identity and profile | Accounts, verification, minimum age, profile layers A, B, C, Private mode, delete account | Privacy tests pass; impact assessment under way |
| M2 Companions and consent | Guardians and companions, consent register, View permission with PIN links, quota | Cross-person leakage zero; all related rows of section 6 pass |
| M3 Taaruf Room and closed AI | Communication through the companion, CV composer, question coach, boundary guard | AI tests pass; companions feel supported |
| M4 Nazhar and claims | Nazhar mode, photos with two-way consent, Kredledger integration | Contract tests pass; no scores or reviews |
| M5 Closed trial | A small number of known users and companions | Evaluation: zero leakage, evidenced corrections answered |

## 10. Definition of done for every feature

1. A decision with its basis exists; a feature without a basis is not accepted.
2. The related rule is a contract test and passes.
3. The privacy impact is assessed; the data collected is as little as possible.
4. Available in two languages and accessible.
5. Documents updated in two languages; the automated check passes.
6. Code review and security review are complete.
7. Evidenced corrections received have been answered.

## 11. How to read the basis

The basis of a feature is layered and the layers do not replace one another:

- **Texts** (the Qur'an and authentic hadith) are the main basis of the rules of adab.
- **Scholarly opinion** (S-xxx) is used sparingly and marked as opinion, not as text.
- **Positive law** (L-xxx) is the basis of obligations on data protection, age, and marriage; it does not replace the texts, and the texts do not replace legal obligations.
- **Policy** is not evidence. Policy is stated as policy, with a written reason.

The automated check rejects class A decisions without a verified basis (DK-073). The full list is in the [evidence register](../dalil/register.md) and the [list of decisions](../keputusan/daftar.md).

## 12. Not yet decided

- The specific tools for each layer in section 4.
- The AI model provider and the processing region.
- The final storage form and retention periods (see [Data and privacy](data-dan-privasi.md), section on proposed parameters).
- The scope limit of M5 and the criteria for choosing trial users.
