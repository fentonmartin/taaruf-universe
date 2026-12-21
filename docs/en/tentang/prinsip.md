---
title: "Principles and guardrails"
description: "Non-negotiable principles, the limits of claims, and how decisions are classified and examined."
versi: "26.3.000"
status: "draft"
---

## 1. Purpose

Taaruf Universe aims to help the ta'aruf process that leads to marriage, in a way that protects the honor of all parties. This aim rests on the statement of Allah about getting to know one another (Q-001), on intention as the determinant of deeds (H-001), and on the purpose of marriage: tranquility, love, and mercy (Q-014). Decision: DK-001.

The ecosystem is **not** a dating service, entertainment, or a venue for aimless acquaintance. People who do not intend to marry are not served by the core features.

Taaruf Universe is run for the community and done for the sake of Allah. For that reason users' data and trust are treated as an amanah (Q-010), good is done through cooperation (Q-009), and the standards are open so that they can be advised on and corrected with evidence (H-014, DK-040). Its technical form is in the [technical design](../arsitektur/rancangan-teknis.md).

## 2. Non-negotiable principles

The following principles bind every feature. If a feature conflicts with them, that feature is not built. Their basis is obedience to the rulings of Allah and His Messenger (Q-015) and the obligation to keep promises and contracts (Q-008). Decision: DK-002.

| # | Principle | Form in the product | Decision |
|---|---|---|---|
| 1 | Humans decide, AI assists the process | The AI does not declare a match or a non-match, and does not decide anything on behalf of the user | DK-005 |
| 2 | No direct conversation between two candidates without a companion | Communication goes through a companion or a space that the companion reads | DK-010 |
| 3 | The wali is not replaced | The wali is confirmed by a human; the wali hakim route follows official provisions | DK-017 |
| 4 | Consent and the right to refuse | Refusal without reasons, without labels, and without effect on the trust record | DK-015, DK-018 |
| 5 | No spreading of faults and no searching for faults | No scores, reviews, or negative labels; reports about a person go through a closed channel | DK-030, DK-032, DK-042 |
| 6 | No catalog of people | Individuals cannot search or browse a list of people | DK-013, DK-044 |
| 7 | Only a person with azam (firm intent to propose) may request to view a CV | Azam statement and a registered companion | DK-012, DK-020 |
| 8 | Honesty about the product itself | No claim to be certified, issued a fatwa, or approved by scholars | DK-003 |
| 9 | Open and correctable evidence | Every provision has a source; anyone may correct it with evidence | DK-040, DK-073 |
| 10 | User data is protected | Explicit consent that can be withdrawn, and not used to train models | DK-050, DK-054 |

## 3. Limits of claims

This product is not guided by a sharia supervisory board. That is a decision of the product owner (DK-043). The consequence is clear (DK-003):

- The product **must not** describe itself as "sharia certified", "issued a fatwa", "approved by scholars", or anything of equivalent meaning.
- Claims that are **permitted**: "compiled following the following textual evidence (dalil)" accompanied by the list of that evidence, and "open to correction".
- Following something one has no knowledge of is prohibited (Q-012) and speaking the truth is commanded (Q-007). Therefore, where evidence does not yet exist or is still secondary, this document says so plainly.

Accepted risk: without an independent reviewer, an error in the evidence is more likely to pass unnoticed. The compensation is open evidence, a small corpus that anyone can examine, and [open corrections](../tata-kelola/koreksi-terbuka.md).

## 4. Two classes of decision

| Class | Content | Requirement |
|---|---|---|
| **A** (normative) | Sharia rulings, adab, user rights, legal obligations | Must be based on verified evidence or a verified legal source |
| **B** (technical or organizational) | Version format, technical choices, parameter values, document language | Reason recorded; must not conflict with class A |

This division is an interpretation of the requirement that every feature and decision must have a source. Technical decisions (for example, the version number format) have no sharia evidence, but are still recorded and open to correction. Decision: DK-073.

## 5. Types of basis

Every class A decision states its type of basis so that readers know how strong its footing is:

1. **Direct nash.** A verse or hadith states the matter directly.
2. **Application of nash.** The nash establishes the principle; its application to the product is ijtihad. Such applications are marked so that they can be corrected, for example applying the prohibition of khalwat (seclusion of an unrelated man and woman) to private online conversation (DK-010).
3. **Positive (statutory) law.** Provisions of Indonesian statutory regulations.
4. **Scholarly opinion (secondary source).** An opinion cited through a study website. Its status is *needs a stronger basis* until it is read in the original work.
5. **Design policy.** A choice without nash. Permitted only for class B or for decisions with the status *proposed*.

## 6. How to correct

If you find incorrect evidence, a wrong grade, an inaccurate application, or a changed legal provision, submit it through [open corrections](../tata-kelola/koreksi-terbuka.md). Include the basis so that it can be examined.
