---
title: "Data and privacy"
description: "Data classes, legal bases for processing, user rights, impact assessment, incidents, and obligations under Government Regulation No. 33 of 2026."
versi: "26.2.003"
status: "draft, not legal advice"
---

> This page summarizes how regulations apply to the product design. This page is not legal advice. Its application must be confirmed with a legal consultant before the first user.

## 1. Data classes

Under the PDP Law (Law No. 27 of 2022 on Personal Data Protection), specific personal data includes health data, biometric data, genetic data, criminal records, children's data, personal financial data, and other data as provided by regulation; whereas general personal data includes full name, sex, nationality, religion, marital status, and data combined to identify a person (L-001).

Two points matter for this product:

- **Religion and marital status are general personal data**, not specific, according to the text of the law. The product still treats them with a high degree of care as a matter of policy.
- **Biometric data (face verification), health data, and personal financial data are specific personal data.** A ta'aruf profile contains some of all three.

| Product class | Examples | Treatment |
|---|---|---|
| Identity | Name, age, place of residence, verified identity | Explicit consent; disclosed in stages |
| Profile layer A | Education, occupation, vision, criteria | Disclosed through View permission |
| Profile layer B | Family, relevant health, brief finances, photo | Later stage, two-way consent (DK-058) |
| Layer C | Personal notes | Never shared |
| Biometric | Face verification result | Specific personal data; explicit consent; impact assessment (DK-035) |
| Conversations with AI | Content of conversations | Only to serve the owner; not used to train models (DK-054) |

### 1a. Kredledger data boundary

- Kredledger receives only minimum identity/age and verification evidence for one profile claim.
- Other data (CV layers A/B/C, criteria, communities, messages, references, health/financial) stays in Taaruf; it is not sent to or copied into Kredledger.
- Taaruf stores the credential ID, claim metadata, consent ID, and access log; raw evidence stays in Kredledger.
- Separate consent: in-system verification, API connection/result fulfillment to Taaruf, and biometrics if used; disclaimer, withdrawal, and retention must be clear (DK-074).
- Data-controller/processor allocation and DPIA/DPA still need legal consultation. Draft: Taaruf as profile-data controller, Kredledger as verification processor.

## 2. Basis for processing and consent

A data controller must have a basis for processing, one of which is valid explicit consent for one or more specific purposes that have been communicated to the data subject (L-003). Therefore:

- Consent is requested **per purpose and per stage**, not as a single blanket checkbox (DK-050).
- Consent **can be withdrawn** at any time (L-002, Article 9).
- There is no silent recording. Every note intended for another party is notified to the user.

## 3. User rights

| Right | Basis | Implementation |
|---|---|---|
| To end processing, delete, and destroy data | L-002 (Article 8) | An easily used button to delete the account and data |
| To withdraw consent | L-002 (Article 9) | Withdrawal per data class and per stage |
| To object to a decision based solely on automated processing | L-002 (Article 10) | No decision with significant impact is made solely by automated means (DK-057) |

## 4. Impact assessment (DPIA)

High-risk processing requires an impact assessment. The list covers automated decisions, specific personal data, large scale, systematic scoring or monitoring, data matching, new technology, and processing that restricts rights (L-004). Taaruf Universe meets several criteria at once: specific personal data, matching (candidate suggestions), new technology (AI), and biometric data.

Consequence: the impact assessment is **completed before the first user** (DK-051). Declining to use scores (DK-030, DK-023) removes one high-risk trigger.

## 5. Incidents and cross-border transfers

- **A personal data protection failure** is notified in writing to the data subject and the authority no later than 3 x 24 hours (L-005; DK-052).
- **Transfer abroad** (for example, to an AI model provider overseas) is permitted only if the recipient country provides equivalent or higher protection, or there is binding adequate protection, or there is consent of the data subject (L-007; DK-053). Data is anonymized before being sent.

## 6. Data protection officer

A data protection official or officer must be appointed, among other cases, when the core activities require regular and systematic monitoring of large-scale data, or process large-scale specific personal data (L-006). Government Regulation No. 33 of 2026 reaffirms that appointment (L-008, Article 142). The appointment is considered from the pilot stage (DK-055).

## 7. Government Regulation No. 33 of 2026

Government Regulation No. 33 of 2026 was promulgated on 16 July 2026 and takes effect six months later (L-008, Article 225), that is, on **16 January 2027**. The product is mapped against its obligations before that date (DK-056). The text has not been found on JDIH BPK; this document reads a copy published by a regional government and a third-party database (see the verification note at L-008).

## 8. Parameters that are still proposed

| Parameter | Proposal | Note |
|---|---|---|
| Retention after a case is closed | 30 days, extendable at the user's request | Not yet tied to a specific provision; must be confirmed with a legal consultant |
| Storage of access logs | For the duration of the case plus the retention period | Subject to the right to deletion |

## 9. Not yet verified

- Registration of private-scope electronic system operators (PSE) and sector licensing (KBLI): the original text has not been read.
- Additional obligations in Government Regulation No. 33 of 2026 other than Articles 142 and 225: not yet read one by one.
- List of equivalent countries for data transfer: awaiting an agency regulation.
