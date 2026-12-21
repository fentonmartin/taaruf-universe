---
title: "Adab-bound matchmaking"
description: "How the system may help bring prospective spouses together without violating the guardrails: mandatory guardrails, the View permission flow, and the limits of candidate suggestion."
versi: "26.4.000"
status: "draft"
---

Taaruf Universe may help bring prospective spouses together, on one non-negotiable condition: the Islamic and adab guardrails. If a feature conflicts with the guardrails, the feature is removed (DK-002).

## 1. Mandatory guardrails

| # | Guardrail | Basis | Form in the product | Decision |
|---|---|---|---|---|
| 1 | Serious intent to marry | H-001, Q-001 | Statement of azam before requesting to view a CV; no free chat | DK-001, DK-012 |
| 2 | **No khalwat**; a third party is always present | H-006, H-007, H-008 | No private messages between prospective spouses; everything goes through the companion or a room read by the companion | DK-010 |
| 3 | Lowering the gaze and covering the awrah | Q-002, Q-003 | Photos only at Nazhar, with two-way consent | DK-011 |
| 4 | **Viewing the prospective spouse is permitted for one who is determined to propose**, under conditions | H-009, H-010, S-001 | No catalog browsing; View permission only with azam and a quota | DK-012, DK-013, DK-014 |
| 5 | The wali is not replaced | H-017, H-018, H-019, H-020, H-021, L-011 | The wali is confirmed as a human; wali hakim through the official route | DK-017 |
| 6 | Consent and the right to refuse | H-004, H-005, L-009, L-011 | Refusal without reasons, without labels | DK-015, DK-018 |
| 7 | No proposing over another's proposal | H-015, H-016 | A candidate at the khitbah stage is locked from new requests | DK-016 |
| 8 | Offering through a trustworthy wali or intermediary | H-002, H-003, Q-009 | The companion as intermediary | DK-020 |
| 9 | Honesty, not exposing faults | Q-007, H-023, H-024, H-027 | Disclosure rule: only present circumstances that obstruct the purpose | DK-030, DK-031 |
| 10 | The person consulted is trusted; answers only as much as needed | H-011, H-012, H-013, H-028, S-002 | Closed reference on request | DK-031 |

### Notes on the basis

- **Khalwat (guardrail 2).** The hadith prohibits a man from being alone with a woman without a mahram and names Satan as the third party. The hadith speaks of being alone physically. Its application to private online conversation is a **product ijtihad** that closes the road to the prohibition, and it is flagged so that it can be corrected (DK-010).
- **Viewing the prospective spouse (guardrail 4).** The hadith permits viewing for one who intends to propose. The condition "with firm intent, not to get to know many women" comes from a single scholarly opinion quoted through a secondary source (S-001). Therefore DK-012 and DK-013 have the status *needs a stronger basis* until the original work is read.
- **Consent (guardrail 6).** The hadith states that a woman is not given in marriage before her opinion and permission are sought (H-004, H-005). Positive (statutory) law states that marriage must be based on the consent of both prospective spouses (L-009, L-011).

## 2. View permission flow

```
Interested party
  (identity verified, companion registered, azam declared)
    -> submits a request through their companion, not directly to the CV owner
    -> quota: active requests per person are limited (proposed 3)      [DK-014]
    -> the companion of the CV owner (and the wali) receives a summary:
         who the interested party is, what the purpose is, fit with the owner's criteria
    -> the owner decides; may refuse WITHOUT reasons and without labels [DK-015]
    -> if permitted: layer A is opened through a PIN-protected, watermarked,
       expiring link
    -> if proceeding: written ta'aruf through the companion; nazhar with the
       wali present
    -> if either party withdraws: case closed, access revoked, no
       repeat request to the same person for a set period (proposed 90 days)
```

A candidate who is at the khitbah stage does not receive new requests (DK-016).

The figures (3 requests, 90 days) are design parameters, not results of evidence (DK-014). They may change based on pilot results.

## 3. Candidate suggestion

Starting at the later stage (after the closed pilot is passed), the system may suggest candidates within the following limits (DK-023):

1. Suggestions **only to a human companion**, not to individuals. The companion may reject a suggestion.
2. Only from criteria stated by the user personally.
3. **No scores, rankings, or match percentages.** The system shows fit and differences against the written criteria, together with the reasons.
4. **No catalog.** Individuals cannot browse other people (DK-013).
5. No assessment of physique, ethnicity, or wealth. The hadith names religion as the preferred consideration (H-022), but does not prohibit other considerations. Therefore this restriction is a product policy, not a prohibition from the text (nash).

From the legal side, matching and scoring count as high-risk processing that requires an impact assessment (L-004). Scores are rejected, and matching runs only after the impact assessment is completed (DK-051).

## 4. What will not be done

- Direct chat between prospective spouses.
- A catalog, search, or filter over people.
- Rankings or "match" percentages.
- Displaying reasons for refusal or marking people who refuse.
- Requesting or receiving money between parties.
