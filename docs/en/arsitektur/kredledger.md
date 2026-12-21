---
title: "Kredledger: the trust engine"
description: "The role of Kredledger as the mandatory record engine for verified profiles, data boundaries, and interface requirements."
versi: "26.4.000"
status: "draft, decision made; implementation and API contract pending"
---

## 1. Role

Kredledger is the **mandatory** trust engine of Taaruf Universe (DK-071 and DK-074). Taaruf uses one claim: **verified individual profile**. That claim asserts identity/age and human presence established through the verification process; it is not an assessment of character, piety, compatibility, or a guarantee. The verification page remains in Kredledger; Taaruf is the relying party.

This decision closes the product question of whether Kredledger is used in this scope: yes, it is mandatory. What remains open is technical: the API contract, verification level, status/proof, data concentration, and retention.

> **Claim limit.** Taaruf displays only the "Kredledger verified profile" label for that claim. It does not add Kredledger labels for wali, companion, institution, education, or any other claim. Platform claims may remain, but they must not be attributed to Kredledger.

> **Not a public profile.** Kredledger does not turn Taaruf into a people directory. Verified status does not grant access to the CV; CV access still requires View permission, a companion, and the owner's consent.

## 2. Data in and data out

Kredledger receives only the minimum data truly needed for one profile claim: identity/age and verification evidence, such as KTP/inspection, plus face/liveness if used. Everything else stays in Taaruf: CV layers A/B/C, criteria, communities, messages, references, health/financial data, and other users' data. There is no database copy or bulk synchronization.

Kredledger stores evidence and attestation. Taaruf stores the credential ID, claim type, issuer, level, dates/expiry, consent ID, and access log. Raw evidence is not copied to Taaruf. A NIK is never public, never used as a lookup key, and never stored in Taaruf.

> **"Not AI/robot".** This claim may appear only if the verification protocol actually verifies human presence/liveness. If there is only document inspection, write "identity verified", not "not AI/robot". Kredledger specifies and performs the verification; Taaruf does not add this claim itself.

Face verification processes biometric data, which is specific data (L-001). Explicit consent and an impact assessment are required first (DK-035; L-003, L-004). Minimum age is 19 years (DK-019; L-010). In the pilot, manual KTP-based verification is source tier S1 and maximum level V1; Dukcapil S4 only if lawful and available. Do not present manual results as authority verification.

Access does not automatically follow verified status: without an account, only content can be read; having a profile requires identity; **submitting or receiving a View permission requires identity and a registered companion**; Nazhar requires claims on both sides; community creation requires a verified creator and moderators. Verified status is not permission to open the CV.

## 3. The claim displayed

| Claim | Verified by | Disclosed to |
|---|---|---|
| Verified individual profile | Kredledger | The owner; companions/parties with permission; community context for creators/moderators; no public directory |

This is the only Kredledger claim Taaruf displays. There are no Kredledger labels for wali, companion, institution, education, or other claims. Platform claims may still exist, but they must not be presented as Kredledger results.

## 4. Reference on request

The replacement for reviews remains a **reference on request** (DK-031):

- Requested by the companion of a serious interested party, from a person designated by the **owner** personally.
- The person consulted is trusted (H-012, H-013), so that this person answers honestly and keeps the trust of the consultation (H-028).
- Only the relevant present circumstances are conveyed: basic religious obligations, conduct in social dealings, and the ability to bear the responsibilities of marriage. Precedent: the Prophet mentioned the circumstances of the proposers to Fatimah bint Qais when she asked for advice (H-011).
- If it is enough to say "he is not suitable for you", no details may be given (S-002).
- Not stored in the profile, cannot be forwarded, and deleted after the case is closed. No review count is displayed.

References remain outside Kredledger and do not change the profile verification claim.

## 5. Interface requirements

| # | Requirement | Basis |
|---|---|---|
| 1 | Claims are signed by their issuer and carry the version number of the claim standard | DK-070 |
| 2 | Claims can be revoked by the issuer or the owner | DK-033; L-002 |
| 3 | The owner sees who issued and who viewed their claims | DK-033 |
| 4 | Minimal disclosure and purpose-specific consent: the owner shares specific claims, not all of them | DK-033; L-003 |
| 5 | No field for scores, rankings, or reviews | DK-030 |
| 6 | No personal data on a public chain; if a chain is used, only cryptographic proofs without identity | DK-034; L-002 |
| 7 | Abuse reports enter a closed protocol; the result is an account restriction, not a visible label | DK-032 |
| 8 | The API sends only minimum data, has no database copy, and logs every access | DK-074; L-002, L-003 |
| 9 | The Kredledger verification page uses a disclaimer and separate consent: in-system verification, API connection/result fulfillment to Taaruf, and biometrics if used; withdrawal and retention are clear | DK-074; L-003, L-004 |
| 10 | Community creation requires a verified creator and moderators; the feature is blocked otherwise | DK-074; DK-020 |

The right to erasure (L-002) cannot be fulfilled on immutable records if they contain personal data. Therefore requirement 6 applies. Status/revocation must be updatable; if status is unknown, Taaruf displays "cannot verify", not "valid".

## 6. Version numbering

Kredledger and the Universe use the same version format `[XX].[Y].[ZZZ]` (see [version](../tentang/versi.md)), so that an issued claim can still be interpreted under the version of the standard in force at the time of issuance.

## 7. Open matters

The decision to use Kredledger is made; what remains open is technical and legal implementation:

- Fit of the individual claim, the relying-party API contract, and verification-level testing in the pilot.
- VKred conformance: Data Integrity proof/signature, status list, and verification without the Kredledger application.
- Allocation of data-controller responsibility between Taaruf and Kredledger, DPIA/DPA, retention, and cross-border transfer.
- Disclaimer and consent wording, including separate biometric consent.
- Community rules: who may create/manage a community, whether membership requires verification, and how verified status is shown without a public profile.
- Status-list availability and fail-closed behavior when Kredledger/API is down.
- Reusable checklist: [Kredledger integration checklist](../references/kredledger-integration.md).

Note: "fit of Kredledger with individuals" is no longer a product question. The question is now readiness, contract, and compliance.