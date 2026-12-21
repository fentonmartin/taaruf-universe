---
title: "Kredledger: integration checklist"
description: "Reusable checklist for going live with Kredledger integration into Taaruf: claims, data, consent, API, conformance, and gates."
versi: "26.2.003"
status: "draft, operational checklist"
---

## 1. Scope

Use this checklist before implementing and before releasing any feature that uses Kredledger. The core decision is mandatory Kredledger verification for Taaruf users before core services, and one claim to display: **verified individual profile**. Wali, companion, institution, and education are Taaruf platform claims, not Kredledger claims.

This checklist is not proof that the integration works. Every box needs evidence you can show. If one box is unmet, the integration is not ready; do not release with "verified" status just because some features exist.

## 2. Minimum gate

- [ ] Decision and scope are recorded in the decision list, including who may issue, who may view, and whether verification applies to all users or only specific features.
- [ ] One claim type is defined: claim type, version, authority, intended level, and revocation method.
- [ ] The data sent to Kredledger and the data that stays in Taaruf are written explicitly.
- [ ] Separate consents and a disclaimer are ready: in-system verification, API connection/result fulfillment to Taaruf, and biometrics if used.
- [ ] The relying-party API contract and verification status are agreed.
- [ ] VKred conformance tests pass, including the credential proof and status.
- [ ] The community gate is defined: verified community creator and moderators; otherwise community creation is blocked.
- [ ] Leakage between persons, access, revocation, and availability tests pass.

## 3. Claim and evidence

- [ ] One claim: "Verified individual profile", with Kredledger issuer, level, date, expiry, and status.
- [ ] No Kredledger labels for wali, companion, institution, education, or any other claim.
- [ ] Minimum identity/age evidence; manual KTP-based verification stays source tier S1 and maximum level V1 in the pilot.
- [ ] Dukcapil S4 only if lawful and available; do not present manual results as authority verification.
- [ ] "Not AI/robot" may be shown only if the protocol verifies liveness/human presence. If there is only document inspection, use "identity verified".
- [ ] Claims can be revoked and status can be updated; unknown status is displayed as "cannot verify".
- [ ] A claim that is no longer valid does not show a "valid" badge.

## 4. Data and consent

- [ ] Kredledger receives only minimum identity/age and verification evidence; CV, criteria, communities, messages, references, and other data stay in Taaruf.
- [ ] No database copy, bulk synchronization, or export of personal data from Taaruf to Kredledger.
- [ ] Taaruf stores only the credential ID, claim metadata, consent ID, and access log; raw evidence stays in Kredledger.
- [ ] A NIK is not stored in Taaruf, not used as a lookup, and never public.
- [ ] Explicit, separate consent for in-system verification, API connection/result fulfillment, and biometrics.
- [ ] Clear disclaimer: identity/age/human presence verification, not an assessment of character, piety, compatibility, or a guarantee.
- [ ] Withdrawal, retention, and erasure are clear and testable.
- [ ] Data-controller/processor allocation and DPIA/DPA are prepared; legal consultation is completed before personal data is processed.
- [ ] Cross-border transfer and storage locations are mapped where relevant.

## 5. API and VKred conformance

- [ ] OAuth client credentials or equivalent; minimal scopes.
- [ ] Entity and authority resolution are defined; public endpoints that carry KredScore are not used.
- [ ] Credential verification uses a top-level Data Integrity proof and credential status.
- [ ] `credentialStatus.statusListIndex` and status list are managed; the status list has an SLO and fail-closed behavior.
- [ ] Revocation, expiry, and credential replacement can be updated.
- [ ] Access-change notifications and webhooks; access logs without excessive personal data.
- [ ] Rate limits, errors, idempotency, and request size limits are defined.
- [ ] Connection is minimal; no database copy or bulk synchronization.
- [ ] If the API is down or status is unavailable, Taaruf fails closed and displays "cannot verify".

## 6. Community and interface

- [ ] Community creator and moderators are verified; community creation is blocked until then.
- [ ] Verified status does not open the CV and does not create a public profile.
- [ ] The "Kredledger verified profile" badge is only for that claim; it does not add other labels.
- [ ] CV access still requires View permission, a companion, and the owner's consent.
- [ ] Disclaimer and consent text are available in two languages and readable on a phone.
- [ ] Tables and badges do not cause layout overflow or content shifts.
- [ ] Keyboard access, screen reader, and color contrast are checked.

## 7. Audit and incidents

- [ ] The owner sees who issued and who viewed their claims.
- [ ] Access and credential-change logs can be traced without opening excessive data.
- [ ] Abuse reports enter a closed channel; the result is an account restriction, not a public label.
- [ ] Incident procedure and the 3 x 24 hour notification are linked to the affected data interests.
- [ ] An exit path and credential portability are considered before release.

## 8. Testing and gate

- [ ] Unit, integration, and e2e tests for issuance, verification, status, and revocation.
- [ ] Security tests: excessive access, tokens, rate limits, and malicious request handling.
- [ ] Privacy tests: consent withdrawal, erasure, retention, and export.
- [ ] Accessibility and two-language tests; desktop and phone, light and dark.
- [ ] Leakage between persons must be zero; status check 100 percent at disclosure.
- [ ] No scores, rankings, reviews, or negative labels about people.
- [ ] All evidence and test results are stored as gate attachments.
- [ ] If one box fails, there is no release; "not verified" must not be displayed as "valid".

## 9. What must not be done

- Send CV, full documents, or other users' data to Kredledger just to make a claim appear.
- Create Kredledger claims for wali, companion, institution, or education.
- Show "not AI/robot" without liveness or human-presence verification.
- Present manual verification as authority verification by a state.
- Publish verified status as a public profile or directory.
- Store a NIK or raw evidence in Taaruf.
- Treat verified status as an assessment of character, piety, or compatibility.
- Release a feature without gate evidence.

## 10. Gate sign-off

| Role | Name | Date | Evidence |
|---|---|---|---|
| Product owner | | | |
| Engineering | | | |
| Privacy/legal | | | |
| Security | | | |
| Testing/quality | | | |

If any role does not sign off, the gate has not passed.