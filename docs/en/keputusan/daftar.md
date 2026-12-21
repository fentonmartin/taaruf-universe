---
title: "Decision register and its bases"
description: "All decisions and features with their sharia or legal basis, kind of basis, and status."
versi: "26.4.000"
status: "generated automatically from data/"
---

> This page is generated automatically from the `data/` files. Do not edit it directly; change the data, then run `npm run render`.

## How to read this page

- **Class A** (normative): concerns sharia rulings, adab, user rights, or legal obligations. It must rest on verified evidence or a verified legal source.
- **Class B** (technical or organisational): needs no evidence, but its reason is recorded and it must not conflict with any class A decision.

**Kinds of basis**

- `nash`: Direct scriptural text (Qur'an or hadith)
- `penerapan`: Application of scriptural text (product ijtihad)
- `hukum-positif`: Indonesian positive law
- `pendapat-ulama`: Scholar's opinion (secondary source)
- `kebijakan`: Design policy (no scriptural text)

**Status**

- `ditetapkan`: Decided by the product owner
- `kewajiban-hukum`: Legal obligation
- `usulan`: Proposed, awaiting decision
- `perlu-penguatan`: Needs a stronger basis

Source gate: a class A decision may not have the status `ditetapkan` (decided) if its basis is only design policy or a secondary opinion. This check runs automatically (`npm run check`).

**Summary:** 46 decisions; 11 decided by the product owner; 25 proposed, awaiting decision; 2 needs a stronger basis; 8 legal obligation.

## Summary table

| ID | Decision | Class | Status | Basis |
|---|---|---|---|---|
| [DK-001](#dk-001) | Product purpose | A | ditetapkan | [Q-001](../dalil/quran.md#q-001), [H-001](../dalil/hadis.md#h-001), [Q-014](../dalil/quran.md#q-014) |
| [DK-002](#dk-002) | Islamic guardrails and adab are non-negotiable | A | ditetapkan | [Q-015](../dalil/quran.md#q-015), [Q-008](../dalil/quran.md#q-008) |
| [DK-003](#dk-003) | Limit of sharia claims | A | ditetapkan | [Q-012](../dalil/quran.md#q-012), [Q-007](../dalil/quran.md#q-007) |
| [DK-004](#dk-004) | AI does not issue fatwas | A | usulan | [Q-012](../dalil/quran.md#q-012), [Q-016](../dalil/quran.md#q-016) |
| [DK-005](#dk-005) | Humans decide, AI assists the process | A | usulan | [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005), [H-017](../dalil/hadis.md#h-017), [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011) |
| [DK-010](#dk-010) | No direct conversation between two candidates without a companion | A | usulan | [H-006](../dalil/hadis.md#h-006), [H-007](../dalil/hadis.md#h-007), [H-008](../dalil/hadis.md#h-008), [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003) |
| [DK-011](#dk-011) | Photos only at the Nazhar stage with two-way consent | A | usulan | [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003), [H-009](../dalil/hadis.md#h-009), [H-010](../dalil/hadis.md#h-010) |
| [DK-012](#dk-012) | View permission for a CV only for one with azam to propose | A | perlu-penguatan | [H-009](../dalil/hadis.md#h-009), [H-010](../dalil/hadis.md#h-010), [S-001](../dalil/hukum.md#s-001) |
| [DK-013](#dk-013) | No catalog or searching of people | A | perlu-penguatan | [S-001](../dalil/hukum.md#s-001), [H-009](../dalil/hadis.md#h-009) |
| [DK-014](#dk-014) | Active request quota | B | usulan | - |
| [DK-015](#dk-015) | A CV owner may decline without giving a reason | A | usulan | [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005), [H-002](../dalil/hadis.md#h-002), [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011) |
| [DK-016](#dk-016) | A candidate under khitbah does not receive new requests | A | usulan | [H-015](../dalil/hadis.md#h-015), [H-016](../dalil/hadis.md#h-016) |
| [DK-017](#dk-017) | The wali is confirmed by a human; the system does not replace the wali | A | usulan | [H-017](../dalil/hadis.md#h-017), [H-018](../dalil/hadis.md#h-018), [H-019](../dalil/hadis.md#h-019), [H-020](../dalil/hadis.md#h-020), [H-021](../dalil/hadis.md#h-021), [L-011](../dalil/hukum.md#l-011) |
| [DK-018](#dk-018) | The consent of both candidates is recorded | A | kewajiban-hukum | [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011), [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005) |
| [DK-019](#dk-019) | Minimum age of 19 years | A | kewajiban-hukum | [L-010](../dalil/hukum.md#l-010) |
| [DK-020](#dk-020) | A companion is mandatory for View permission | A | usulan | [H-006](../dalil/hadis.md#h-006), [H-007](../dalil/hadis.md#h-007), [H-002](../dalil/hadis.md#h-002), [Q-009](../dalil/quran.md#q-009) |
| [DK-021](#dk-021) | A companion of the same sex as the default | B | usulan | [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003) |
| [DK-022](#dk-022) | Companion service fee is fixed, not a per-couple commission | B | usulan | [Q-011](../dalil/quran.md#q-011), [H-029](../dalil/hadis.md#h-029) |
| [DK-023](#dk-023) | Candidate suggestions only to a companion | A | usulan | [L-004](../dalil/hukum.md#l-004), [Q-006](../dalil/quran.md#q-006), [H-022](../dalil/hadis.md#h-022) |
| [DK-030](#dk-030) | Kredledger contains only verifiable positive claims | A | ditetapkan | [Q-006](../dalil/quran.md#q-006), [Q-005](../dalil/quran.md#q-005), [H-023](../dalil/hadis.md#h-023), [H-024](../dalil/hadis.md#h-024), [H-025](../dalil/hadis.md#h-025), [H-026](../dalil/hadis.md#h-026) |
| [DK-031](#dk-031) | References on request | A | usulan | [H-011](../dalil/hadis.md#h-011), [H-012](../dalil/hadis.md#h-012), [H-013](../dalil/hadis.md#h-013), [H-028](../dalil/hadis.md#h-028), [S-002](../dalil/hukum.md#s-002) |
| [DK-032](#dk-032) | Reports about individuals through a closed channel | A | usulan | [Q-004](../dalil/quran.md#q-004), [Q-006](../dalil/quran.md#q-006), [H-023](../dalil/hadis.md#h-023), [H-025](../dalil/hadis.md#h-025) |
| [DK-033](#dk-033) | Claims can be revoked; the owner can see the issuer and the viewers | A | usulan | [L-002](../dalil/hukum.md#l-002), [Q-010](../dalil/quran.md#q-010) |
| [DK-034](#dk-034) | No personal data on a public chain | A | usulan | [L-002](../dalil/hukum.md#l-002), [L-001](../dalil/hukum.md#l-001) |
| [DK-035](#dk-035) | Face verification is treated as biometric data processing | A | usulan | [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003), [L-004](../dalil/hukum.md#l-004), [Q-007](../dalil/quran.md#q-007) |
| [DK-040](#dk-040) | Open correction of content and standards | A | ditetapkan | [H-014](../dalil/hadis.md#h-014), [Q-013](../dalil/quran.md#q-013), [Q-009](../dalil/quran.md#q-009) |
| [DK-041](#dk-041) | An entry is temporarily withdrawn if there is an unanswered correction supported by evidence | A | usulan | [Q-004](../dalil/quran.md#q-004), [Q-012](../dalil/quran.md#q-012) |
| [DK-042](#dk-042) | Corrections about persons are not made openly | A | usulan | [Q-006](../dalil/quran.md#q-006), [H-025](../dalil/hadis.md#h-025), [H-023](../dalil/hadis.md#h-023) |
| [DK-043](#dk-043) | No sharia supervisory board | B | ditetapkan | [Q-016](../dalil/quran.md#q-016) |
| [DK-044](#dk-044) | No public profiles | A | ditetapkan | [H-023](../dalil/hadis.md#h-023), [Q-006](../dalil/quran.md#q-006), [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003) |
| [DK-045](#dk-045) | A foundation as the guardian of standards | A | usulan | [L-012](../dalil/hukum.md#l-012) |
| [DK-046](#dk-046) | Separation of social and commercial | A | usulan | [Q-010](../dalil/quran.md#q-010), [L-003](../dalil/hukum.md#l-003), [L-012](../dalil/hukum.md#l-012) |
| [DK-050](#dk-050) | Explicit consent per purpose, withdrawable | A | kewajiban-hukum | [L-003](../dalil/hukum.md#l-003), [L-002](../dalil/hukum.md#l-002), [Q-008](../dalil/quran.md#q-008) |
| [DK-051](#dk-051) | Impact assessment before the first user | A | kewajiban-hukum | [L-004](../dalil/hukum.md#l-004) |
| [DK-052](#dk-052) | Incident notification within 3 x 24 hours | A | kewajiban-hukum | [L-005](../dalil/hukum.md#l-005) |
| [DK-053](#dk-053) | Cross-border transfer requires a legal basis | A | kewajiban-hukum | [L-007](../dalil/hukum.md#l-007) |
| [DK-054](#dk-054) | No training of models on user data | A | usulan | [L-003](../dalil/hukum.md#l-003), [Q-010](../dalil/quran.md#q-010) |
| [DK-055](#dk-055) | Personal data protection officer | A | kewajiban-hukum | [L-006](../dalil/hukum.md#l-006), [L-008](../dalil/hukum.md#l-008) |
| [DK-056](#dk-056) | Comply with Government Regulation No. 33 of 2026 | A | kewajiban-hukum | [L-008](../dalil/hukum.md#l-008) |
| [DK-057](#dk-057) | Right to object to automated decisions | A | usulan | [L-002](../dalil/hukum.md#l-002) |
| [DK-058](#dk-058) | Health and financial data are the most restricted | A | usulan | [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003), [H-023](../dalil/hadis.md#h-023) |
| [DK-070](#dk-070) | Version format [XX].[Y].[ZZZ] | B | ditetapkan | - |
| [DK-071](#dk-071) | Kredledger as the trust engine | B | ditetapkan | - |
| [DK-072](#dk-072) | Documents in two languages | B | usulan | - |
| [DK-073](#dk-073) | Source gate | B | ditetapkan | - |
| [DK-074](#dk-074) | Mandatory Kredledger verification for Taaruf users | B | ditetapkan | - |

## Details

<a id="dk-001"></a>

### DK-001 · Product purpose

The product assists a ta'aruf process aimed at marriage. This product is not a dating or entertainment service.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Decided by the product owner
- Basis: [Q-001](../dalil/quran.md#q-001), [H-001](../dalil/hadis.md#h-001), [Q-014](../dalil/quran.md#q-014)
- Notes: In line with the initial project vision.

<a id="dk-002"></a>

### DK-002 · Islamic guardrails and adab are non-negotiable

All features must comply with the Islamic guardrails and adab. A conflicting feature is removed, not converted into an exception.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Decided by the product owner
- Basis: [Q-015](../dalil/quran.md#q-015), [Q-008](../dalil/quran.md#q-008)
- Notes: Established by the product owner on 21 December 2026.

<a id="dk-003"></a>

### DK-003 · Limit of sharia claims

The product does not declare itself certified, issued a fatwa, or approved by scholars. The only permitted claim is: composed following the evidence listed and open to correction.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Decided by the product owner
- Basis: [Q-012](../dalil/quran.md#q-012), [Q-007](../dalil/quran.md#q-007)
- Notes: A direct consequence of the decision to have no sharia supervisory board (DK-043).

<a id="dk-004"></a>

### DK-004 · AI does not issue fatwas

The AI assistant only quotes the verified evidence corpus. Outside the corpus, the assistant declines to answer and refers the user to people of knowledge.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Proposed, awaiting decision
- Basis: [Q-012](../dalil/quran.md#q-012), [Q-016](../dalil/quran.md#q-016)

<a id="dk-005"></a>

### DK-005 · Humans decide, AI assists the process

The decision to accept, decline, marry, or stop always rests with humans (the candidate, the wali, the companion). The AI does not state that a match is suitable or unsuitable.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Proposed, awaiting decision
- Basis: [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005), [H-017](../dalil/hadis.md#h-017), [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011)

<a id="dk-010"></a>

### DK-010 · No direct conversation between two candidates without a companion

All communication between candidates takes place through a companion or a room read by a companion. There are no private messages between candidates.

- Class: A
- Kind of basis: Application of scriptural text (product ijtihad)
- Status: Proposed, awaiting decision
- Basis: [H-006](../dalil/hadis.md#h-006), [H-007](../dalil/hadis.md#h-007), [H-008](../dalil/hadis.md#h-008), [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003)
- Notes: The hadith prohibits physical khalwat. Its application to private online conversation is a product ijtihad, as a step to close the path leading to that prohibition. Open to correction supported by evidence.

<a id="dk-011"></a>

### DK-011 · Photos only at the Nazhar stage with two-way consent

Photos are not shown under View permission. Photos are shown only at the Nazhar stage after both parties consent.

- Class: A
- Kind of basis: Application of scriptural text (product ijtihad)
- Status: Proposed, awaiting decision
- Basis: [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003), [H-009](../dalil/hadis.md#h-009), [H-010](../dalil/hadis.md#h-010)
- Notes: The hadith permits looking for one who is determined to propose. Restricting this by stage is a precautionary policy.

<a id="dk-012"></a>

### DK-012 · View permission for a CV only for one with azam to propose

A request to view a CV requires a statement of serious azam to marry and a registered companion.

- Class: A
- Kind of basis: Scholar's opinion (secondary source)
- Status: Needs a stronger basis
- Basis: [H-009](../dalil/hadis.md#h-009), [H-010](../dalil/hadis.md#h-010), [S-001](../dalil/hukum.md#s-001)
- Notes: The azam requirement is taken from one scholarly opinion (secondary source, S-001). It needs to be strengthened with original works and the opinions of other scholars.

<a id="dk-013"></a>

### DK-013 · No catalog or searching of people

Individuals cannot search or browse lists of people. An interested party can only submit a request regarding a candidate introduced through a companion.

- Class: A
- Kind of basis: Scholar's opinion (secondary source)
- Status: Needs a stronger basis
- Basis: [S-001](../dalil/hukum.md#s-001), [H-009](../dalil/hadis.md#h-009)
- Notes: Basis: the condition 'not to get to know many women' (S-001).

<a id="dk-014"></a>

### DK-014 · Active request quota

Each person is limited in the number of View permission requests that are active at the same time (proposed: 3).

- Class: B
- Kind of basis: Design policy (no scriptural text)
- Status: Proposed, awaiting decision
- Basis: none (class B)
- Reason: This number is a design parameter to enforce DK-013 and may be changed based on pilot results.

<a id="dk-015"></a>

### DK-015 · A CV owner may decline without giving a reason

A refusal requires no reason, is not labeled, and does not affect the trust record.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Proposed, awaiting decision
- Basis: [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005), [H-002](../dalil/hadis.md#h-002), [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011)
- Notes: Basis: the consent of the candidates (Law No. 1 of 1974 Article 6(1); Compilation of Islamic Law (KHI) Articles 16-17) and the example of a refusal or silence left unexplained (H-002).

<a id="dk-016"></a>

### DK-016 · A candidate under khitbah does not receive new requests

A candidate who is in a khitbah cannot receive new View permission requests from other parties.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Proposed, awaiting decision
- Basis: [H-015](../dalil/hadis.md#h-015), [H-016](../dalil/hadis.md#h-016)

<a id="dk-017"></a>

### DK-017 · The wali is confirmed by a human; the system does not replace the wali

For a woman, the wali is confirmed before a request is processed. If the wali nasab is absent or unwilling, the matter is directed to the wali hakim route according to official provisions.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Proposed, awaiting decision
- Basis: [H-017](../dalil/hadis.md#h-017), [H-018](../dalil/hadis.md#h-018), [H-019](../dalil/hadis.md#h-019), [H-020](../dalil/hadis.md#h-020), [H-021](../dalil/hadis.md#h-021), [L-011](../dalil/hukum.md#l-011)
- Notes: The details of the authority of the wali hakim (especially in the case of a wali adhal) follow the decision of the religious court under Compilation of Islamic Law (KHI) Article 23(2).

<a id="dk-018"></a>

### DK-018 · The consent of both candidates is recorded

The process does not continue without the consent of both candidates. Consent may be withdrawn.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Legal obligation
- Basis: [L-009](../dalil/hukum.md#l-009), [L-011](../dalil/hukum.md#l-011), [H-004](../dalil/hadis.md#h-004), [H-005](../dalil/hadis.md#h-005)

<a id="dk-019"></a>

### DK-019 · Minimum age of 19 years

Users who are prospective spouses are at least 19 years old.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Legal obligation
- Basis: [L-010](../dalil/hukum.md#l-010)
- Notes: The age limit is a provision of positive law. The nash does not set a number; it links the matter to baligh and readiness.

<a id="dk-020"></a>

### DK-020 · A companion is mandatory for View permission

There is no View permission without a registered companion on both sides. Three companion routes are available (personal, partner, assigned).

- Class: A
- Kind of basis: Application of scriptural text (product ijtihad)
- Status: Proposed, awaiting decision
- Basis: [H-006](../dalil/hadis.md#h-006), [H-007](../dalil/hadis.md#h-007), [H-002](../dalil/hadis.md#h-002), [Q-009](../dalil/quran.md#q-009)

<a id="dk-021"></a>

### DK-021 · A companion of the same sex as the default

The companion is of the same sex as the participant, unless the wali determines otherwise.

- Class: B
- Kind of basis: Design policy (no scriptural text)
- Status: Proposed, awaiting decision
- Basis: [Q-002](../dalil/quran.md#q-002), [Q-003](../dalil/quran.md#q-003)
- Reason: There is no direct verified nash for this rule. Reason: guarding the gaze and comfort. It needs to be studied.

<a id="dk-022"></a>

### DK-022 · Companion service fee is fixed, not a per-couple commission

The compensation of a partner companion takes the form of a fixed fee. There is no commission on a successful match. A companion does not receive or pass on money between the parties.

- Class: B
- Kind of basis: Design policy (no scriptural text)
- Status: Proposed, awaiting decision
- Basis: [Q-011](../dalil/quran.md#q-011), [H-029](../dalil/hadis.md#h-029)
- Notes: Sharia permits agreed compensation for services (H-029, Q-011). The fixed fee choice is stricter than the minimum requirement.
- Reason: To prevent an incentive to force meetings.

<a id="dk-023"></a>

### DK-023 · Candidate suggestions only to a companion

The system may suggest candidates only to a human companion, based on criteria stated by the user, accompanied by reasons that can be examined. There is no score, ranking, or compatibility percentage.

- Class: A
- Kind of basis: Application of scriptural text (product ijtihad)
- Status: Proposed, awaiting decision
- Basis: [L-004](../dalil/hukum.md#l-004), [Q-006](../dalil/quran.md#q-006), [H-022](../dalil/hadis.md#h-022)
- Notes: Scoring and matching trigger an impact assessment (PDP Law Article 34(2)(d),(e)). It does not assess physical appearance, ethnicity, or wealth; the nash gives priority to religion (H-022) but does not prohibit other considerations, so this is a product policy.

<a id="dk-030"></a>

### DK-030 · Kredledger contains only verifiable positive claims

There is no person score, ranking, public review, or negative label on the trust record.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Decided by the product owner
- Basis: [Q-006](../dalil/quran.md#q-006), [Q-005](../dalil/quran.md#q-005), [H-023](../dalil/hadis.md#h-023), [H-024](../dalil/hadis.md#h-024), [H-025](../dalil/hadis.md#h-025), [H-026](../dalil/hadis.md#h-026)
- Notes: Owner's decision: Kredledger becomes the trust engine. Its content is limited to verified positive claims.

<a id="dk-031"></a>

### DK-031 · References on request

A reference about a person is given only at the request of the companion of a serious interested party, to a person designated by the owner, limited to the relevant current circumstances, only as much as necessary, not stored in the profile, and not able to be forwarded.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Proposed, awaiting decision
- Basis: [H-011](../dalil/hadis.md#h-011), [H-012](../dalil/hadis.md#h-012), [H-013](../dalil/hadis.md#h-013), [H-028](../dalil/hadis.md#h-028), [S-002](../dalil/hukum.md#s-002)
- Notes: The detailed limits follow S-002 (secondary source).

<a id="dk-032"></a>

### DK-032 · Reports about individuals through a closed channel

A rebuttal or report about a person is not published. It enters a closed channel and its truth is examined before any action.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Proposed, awaiting decision
- Basis: [Q-004](../dalil/quran.md#q-004), [Q-006](../dalil/quran.md#q-006), [H-023](../dalil/hadis.md#h-023), [H-025](../dalil/hadis.md#h-025)

<a id="dk-033"></a>

### DK-033 · Claims can be revoked; the owner can see the issuer and the viewers

Every claim can be revoked by the issuer or the owner. The owner can see who issued and who viewed their claims.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Proposed, awaiting decision
- Basis: [L-002](../dalil/hukum.md#l-002), [Q-010](../dalil/quran.md#q-010)

<a id="dk-034"></a>

### DK-034 · No personal data on a public chain

Personal data is not stored on a public blockchain. If a chain is used, only cryptographic proofs without identity are stored.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Proposed, awaiting decision
- Basis: [L-002](../dalil/hukum.md#l-002), [L-001](../dalil/hukum.md#l-001)
- Notes: The right to erasure (PDP Law Article 8) cannot be fulfilled on an immutable record if it contains personal data.

<a id="dk-035"></a>

### DK-035 · Face verification is treated as biometric data processing

Face verification processes biometric data, which is classified as specific personal data. Explicit consent and an impact assessment must be in place beforehand.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Proposed, awaiting decision
- Basis: [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003), [L-004](../dalil/hukum.md#l-004), [Q-007](../dalil/quran.md#q-007)

<a id="dk-040"></a>

### DK-040 · Open correction of content and standards

Anyone may submit a correction, rebuttal, or critique of the content, the evidence corpus, the Framework, and the policies. A correction must include evidence and sources.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Decided by the product owner
- Basis: [H-014](../dalil/hadis.md#h-014), [Q-013](../dalil/quran.md#q-013), [Q-009](../dalil/quran.md#q-009)
- Notes: Established by the product owner on 21 December 2026: a correction must include a legal basis so that it can be reviewed.

<a id="dk-041"></a>

### DK-041 · An entry is temporarily withdrawn if there is an unanswered correction supported by evidence

A corpus entry corrected with evidence is withdrawn from AI answers until a reasoned decision is made.

- Class: A
- Kind of basis: Application of scriptural text (product ijtihad)
- Status: Proposed, awaiting decision
- Basis: [Q-004](../dalil/quran.md#q-004), [Q-012](../dalil/quran.md#q-012)

<a id="dk-042"></a>

### DK-042 · Corrections about persons are not made openly

There is no comment field or public review on a profile or a companion.

- Class: A
- Kind of basis: Direct scriptural text (Qur'an or hadith)
- Status: Proposed, awaiting decision
- Basis: [Q-006](../dalil/quran.md#q-006), [H-025](../dalil/hadis.md#h-025), [H-023](../dalil/hadis.md#h-023)

<a id="dk-043"></a>

### DK-043 · No sharia supervisory board

The product does not form a sharia supervisory board or any other reviewer. Truth is safeguarded by open evidence and open correction.

- Class: B
- Kind of basis: Design policy (no scriptural text)
- Status: Decided by the product owner
- Basis: [Q-016](../dalil/quran.md#q-016)
- Notes: Established by the product owner on 21 December 2026. No nash requires or prohibits forming a board. Accepted risk: without an independent reviewer, an error in evidence is more likely to pass. This decision is reviewed again if a correction supported by evidence demands it.
- Reason: The product owner chose an educational approach that holds to evidence, with open correction by anyone.

<a id="dk-044"></a>

### DK-044 · No public profiles

There are no public profiles, directories of people, or searchable profile pages. Access is only Private, View permission, and Nazhar.

- Class: A
- Kind of basis: Application of scriptural text (product ijtihad)
- Status: Decided by the product owner
- Basis: [H-023](../dalil/hadis.md#h-023), [Q-006](../dalil/quran.md#q-006), [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003)
- Notes: Established by the product owner on 21 December 2026.

<a id="dk-045"></a>

### DK-045 · A foundation as the guardian of standards

Standards, policies, and transparency reports are held by a non-profit foundation with the organs of trustees (pembina), management (pengurus), and supervisors (pengawas) according to law.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Proposed, awaiting decision
- Basis: [L-012](../dalil/hukum.md#l-012)
- Notes: The composition of the organs is confirmed by a notary. The "Supervisor" (pengawas) is an organ under statute, not a sharia supervisor.

<a id="dk-046"></a>

### DK-046 · Separation of social and commercial

Sponsors, affiliates, and advertisements are only in the commercial realm and public content. They are absent from within the process, profiles, or AI answers. User data is never shared with partners.

- Class: A
- Kind of basis: Application of scriptural text (product ijtihad)
- Status: Proposed, awaiting decision
- Basis: [Q-010](../dalil/quran.md#q-010), [L-003](../dalil/hukum.md#l-003), [L-012](../dalil/hukum.md#l-012)

<a id="dk-050"></a>

### DK-050 · Explicit consent per purpose, withdrawable

Data processing is based on explicit consent for a specific purpose, and consent may be withdrawn at any time.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Legal obligation
- Basis: [L-003](../dalil/hukum.md#l-003), [L-002](../dalil/hukum.md#l-002), [Q-008](../dalil/quran.md#q-008)

<a id="dk-051"></a>

### DK-051 · Impact assessment before the first user

A personal data protection impact assessment is prepared before the first user because the processing involves specific personal data, matching, and new technology.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Legal obligation
- Basis: [L-004](../dalil/hukum.md#l-004)

<a id="dk-052"></a>

### DK-052 · Incident notification within 3 x 24 hours

A personal data protection failure is notified in writing to the data subject and the authority no later than 3 x 24 hours.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Legal obligation
- Basis: [L-005](../dalil/hukum.md#l-005)

<a id="dk-053"></a>

### DK-053 · Cross-border transfer requires a legal basis

Data may only be sent to a model provider abroad on a basis that complies with Article 56 of the PDP Law and a processing agreement, and only in masked form.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Legal obligation
- Basis: [L-007](../dalil/hukum.md#l-007)

<a id="dk-054"></a>

### DK-054 · No training of models on user data

User data is not used to train models.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Proposed, awaiting decision
- Basis: [L-003](../dalil/hukum.md#l-003), [Q-010](../dalil/quran.md#q-010)
- Notes: Processing is limited to the consented purpose (PDP Law Article 20(2)(a)).

<a id="dk-055"></a>

### DK-055 · Personal data protection officer

A personal data protection officer is appointed when the conditions in Article 53 of the PDP Law are met, and the appointment is considered from the pilot stage.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Legal obligation
- Basis: [L-006](../dalil/hukum.md#l-006), [L-008](../dalil/hukum.md#l-008)

<a id="dk-056"></a>

### DK-056 · Comply with Government Regulation No. 33 of 2026

The obligations in Government Regulation No. 33 of 2026 are mapped and fulfilled before 16 January 2027.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Legal obligation
- Basis: [L-008](../dalil/hukum.md#l-008)

<a id="dk-057"></a>

### DK-057 · Right to object to automated decisions

No decision with a significant impact is taken solely by an automated system.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Proposed, awaiting decision
- Basis: [L-002](../dalil/hukum.md#l-002)

<a id="dk-058"></a>

### DK-058 · Health and financial data are the most restricted

Personal health and financial data are not disclosed at layer A and only with consent per stage.

- Class: A
- Kind of basis: Indonesian positive law
- Status: Proposed, awaiting decision
- Basis: [L-001](../dalil/hukum.md#l-001), [L-003](../dalil/hukum.md#l-003), [H-023](../dalil/hadis.md#h-023)

<a id="dk-070"></a>

### DK-070 · Version format [XX].[Y].[ZZZ]

Artifacts are versioned in the format year.version.fix, for example 26.1.000. XX is the architecture generation year, Y is the feature release (starting from 1), and ZZZ is the fix (three digits).

- Class: B
- Kind of basis: Design policy (no scriptural text)
- Status: Decided by the product owner
- Basis: none (class B)
- Notes: Established by the product owner on 21 December 2026.
- Reason: Clarity of versions and alignment with the Kredledger numbering convention.

<a id="dk-071"></a>

### DK-071 · Kredledger as the trust engine

The record of verified claims is run by Kredledger. Its interface and limits are set through architecture decision records.

- Class: B
- Kind of basis: Design policy (no scriptural text)
- Status: Decided by the product owner
- Basis: none (class B)
- Notes: Established by the product owner on 21 December 2026. The fit of Kredledger with individual subjects and with the no-score limit has not been confirmed.
- Reason: A trust engine developed separately by the product owner.

<a id="dk-072"></a>

### DK-072 · Documents in two languages

Documents are available in Bahasa Indonesia as the primary version and English as a translation. If there is a discrepancy, the Indonesian version prevails.

- Class: B
- Kind of basis: Design policy (no scriptural text)
- Status: Proposed, awaiting decision
- Basis: none (class B)
- Reason: The main target users speak Indonesian, while technical readers and partners may need an English version.

<a id="dk-073"></a>

### DK-073 · Source gate

A class A decision without a verified basis must not have the status established. The check is performed automatically in CI.

- Class: B
- Kind of basis: Design policy (no scriptural text)
- Status: Decided by the product owner
- Basis: none (class B)
- Reason: To enforce the requirement that every feature and decision must be sourced.

<a id="dk-074"></a>

### DK-074 · Mandatory Kredledger verification for Taaruf users

Taaruf Universe users must be verified through Kredledger before using core services. Creating and managing a community must use a verified community creator and moderators. Kredledger receives only identity/age and verification evidence truly needed for one profile claim; all other data stays in Taaruf and is not sent through Kredledger. The verification page remains in Kredledger with a disclaimer and separate consent for in-system verification and the API connection between systems. Taaruf displays only the 'Kredledger verified profile' claim; other claims are not attributed to Kredledger.

- Class: B
- Kind of basis: Design policy (no scriptural text)
- Status: Decided by the product owner
- Basis: none (class B)
- Notes: Established by the product owner on 21 December 2026. Technical detail, API contract, data concentration, and retention still need to be specified in an ADR/contract.
- Reason: Prevents fake AI/robot registrations and ensures communities contain real people; identity verification is a precondition for community trust.

