---
title: "Open corrections"
description: "How anyone can correct content and standards with a legal basis, and the limits of correction concerning people."
versi: "26.2.002"
status: "draft"
---

## 1. Principle

Because there is no sharia supervisory board (DK-043), correctness is safeguarded through openness. **Anyone may submit a correction, rebuttal, or critique** of the knowledge content, the evidence corpus, the Taaruf Framework, the Kredledger standard, the adab standard, and policies (DK-040).

Its basis is the hadith that religion is sincere advice (H-014) and the command to counsel one another to truth and patience (Q-013). Corrections are received openly and handled as a trust (Q-010).

## 2. Requirement for a correction: a legal basis is mandatory

A correction that is processed is one that includes a basis so that it can be examined. The accepted bases:

| Type | What must be included |
|---|---|
| Qur'an verse | Surah and verse number, and the part in question |
| Hadith | Book and number, grade according to the referenced grader, and the source of the text |
| Scholarly opinion | Name of the scholar, work and page or original link, and whether another opinion exists |
| Positive law | Name of the regulation, number, year, and article, together with a link to the official text |
| Technical evidence | Reproduction steps or data that can be checked |

An explanation of the relation between that basis and the part being corrected is also required. Input without a basis is still read as a suggestion, but does not become a correction that must be answered.

Guidelines for submitters:

1. Quote from the primary source, not from another person's quotation.
2. State whether there is a difference in the grading of a hadith or a difference of scholarly opinion.
3. State the decision (DK) or evidence (Q, H, L, S) that is affected.

## 3. Process

1. **Submission.** Through an issue in the "Evidence-based correction" format on the repository, or a pull request that edits `data/` and the documents.
2. **Examination.** The team checks the basis against primary sources. The examination follows the [source methodology](../dalil/metodologi.md).
3. **Response.** Within a fixed period (proposed 14 days). The response is recorded in a public log: accepted, partially accepted, rejected, or in progress, **together with the reasons**.
4. **Temporary withdrawal.** If an evidence-based correction concerns a corpus entry and has not been answered, that entry is withdrawn from AI answers until there is a reasoned ruling (DK-041). This upholds the prohibition on following what is not known (Q-012) and the command to verify news (Q-004).
5. **Change.** An accepted change raises the version number, is entered in the changelog, and names the submitter if willing.

A change to a class A decision can be ratified only if its basis is verified, in accordance with the source gate (DK-073).

## 4. Replacement for a supervisory board

| Without a reviewer | Replacement |
|---|---|
| No one checks the evidence before publication | Every entry contains the source, number, and grade; the corpus is small and can be checked by anyone; an open corrections period precedes entry into the AI |
| No one declares "in accordance with sharia" | The product does not claim it; only "compiled following the evidence below" and it invites correction (DK-003) |
| The AI can be wrong | The AI answers from a closed corpus, refuses outside the corpus, and is tested before and after each change |
| No arbiter when scholars differ | Differences are recorded as differences; the guardrails choose the most cautious opinion and write out the alternatives |

Accepted risk: without an independent reviewer, errors of evidence are more likely to pass. Therefore this decision is reviewed again if an evidence-based correction requires it.

## 5. Limit: correction of content, not of people

Open corrections apply to **content and standards**, not to individuals. Rebuttals or reports about a person (profile, conduct, companion) are **not published**. There is no comment field on profiles and no public reviews (DK-042).

Reports about people go into a closed channel. The reason: exposing someone's faults in an open space conflicts with the prohibition on backbiting and spying on faults (Q-006), with the command to cover faults (H-023, H-024), and opens the door to slander. A report is checked for truth before any action (Q-004; DK-032). The outcome is a restriction or closure of the account, not a label that is displayed.

## 6. Channels

- Correction issues: use the **Evidence-based correction** template on the repository.
- Security vulnerabilities: do not use an open issue; follow the [security policy](https://github.com/fentonmartin/taaruf-universe/blob/master/SECURITY.md).
