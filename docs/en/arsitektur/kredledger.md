---
title: "Kredledger: the trust engine"
description: "The role of Kredledger as a record engine for verified claims, what it records, what it does not, and its interface requirements."
versi: "26.2.002"
status: "draft, integration not yet tested"
---

## 1. Role

Kredledger is the **trust engine** of Taaruf Universe (DK-071): a record of **verified claims** about a person, which may be shown only in part, at the will of its owner. Kredledger is developed as a separate project. This document only decides what the Universe needs from that engine, without copying its internal specification. Its interface and boundaries are decided through architecture decision records (ADR) before integration.

> **Not yet confirmed.** The fit of Kredledger with claims about **individuals** and with the **no-score** boundary (DK-030) has not been tested. The requirements below are requirements of the Universe; if Kredledger does not yet meet them, what changes is the integration, not the requirements.

## 2. What is recorded and what is not

Only facts that can be verified and that are positive or neutral are recorded. The following are **not** recorded: scores, rankings, reviews, negative labels, and assessments of worship or piety.

The reasoning rests on the prohibition of suspicion, fault-finding, and backbiting (Q-006), the prohibition of mockery (Q-005), the command to conceal faults (H-023, H-024), and the limits on information about a proposer (S-002). Assessing worship also encourages showing off (riya). Decision: DK-030.

From the legal side, scoring or systematic monitoring of people and matching of data count as high-risk processing that requires an impact assessment (L-004). By rejecting scores, that risk is reduced and the sharia principles are preserved at the same time.

## 3. Initial claims

| Claim | Verified by | Disclosed to |
|---|---|---|
| Identity and age verified | Verification provider (KTP and face) | Companion and parties given permission |
| Wali confirmed | The wali personally | Companion |
| Companion registered | The companion who accepts the role and the adab code | Parties given permission |
| Membership of a partner institution or program | Registered partner institution | At the owner's choice |
| Basic adab education completed | System | At the owner's choice |

Face verification processes biometric data, which is specific data (L-001). Explicit consent and an impact assessment are required first (DK-035; L-003, L-004). Minimum age is 19 years (DK-019; L-010).

Access levels follow claims: without an account, content can only be read; having a profile requires identity; **submitting or receiving a View permission requires identity and a registered companion**; Nazhar requires claims on both sides.

## 4. Reference on request

The replacement for reviews is a **reference on request** (DK-031):

- Requested by the companion of a serious interested party, from a person designated by the **owner** personally.
- The person consulted is trusted (H-012, H-013), so that this person answers honestly and keeps the trust of the consultation (H-028).
- Only the relevant present circumstances are conveyed: basic religious obligations, conduct in social dealings, and the ability to bear the responsibilities of marriage. Precedent: the Prophet mentioned the circumstances of the proposers to Fatimah bint Qais when she asked for advice (H-011).
- If it is enough to say "he is not suitable for you", no details may be given (S-002).
- Not stored in the profile, cannot be forwarded, and deleted after the case is closed. No review count is displayed.

## 5. Interface requirements

| # | Requirement | Basis |
|---|---|---|
| 1 | Claims are signed by their issuer and carry the version number of the claim standard | DK-070 |
| 2 | Claims can be revoked by the issuer or the owner | DK-033; L-002 |
| 3 | The owner sees who issued and who viewed their claims | DK-033 |
| 4 | Minimal disclosure: the owner shares specific claims, not all of them | DK-033; L-003 |
| 5 | No field for scores, rankings, or reviews | DK-030 |
| 6 | No personal data on a public chain; if a chain is used, only cryptographic proofs without identity | DK-034; L-002 |
| 7 | Abuse reports enter a closed protocol; the result is an account restriction, not a visible label | DK-032 |

The right to erasure (L-002) cannot be fulfilled on immutable records if they contain personal data. Therefore requirement 6 applies.

## 6. Version numbering

Kredledger and the Universe use the same version format `[XX].[Y].[ZZZ]` (see [version](../tentang/versi.md)), so that an issued claim can still be interpreted under the version of the standard in force at the time of issuance.

## 7. Open matters

- The fit of individual subjects and the no-score boundary (see [open questions](../rencana/pertanyaan-terbuka.md)).
- The allocation of responsibility as data controller between the Universe and Kredledger.
