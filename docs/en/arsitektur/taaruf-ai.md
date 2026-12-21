---
title: "Taaruf AI"
description: "The AI assistant for the ta'aruf process: its role, boundaries, evidence corpus, and how it is tested."
versi: "26.2.001"
status: "draft"
---

## 1. Definition

Taaruf AI is an assistant that serves **one person per conversation**, on top of the owner's profile and a closed evidence corpus. It helps the process; it is not the decider of choices and not an issuer of fatwas (DK-004, DK-005).

Its basis: the command to ask people of knowledge when one does not know (Q-016) and the prohibition of following what one does not know (Q-012). An assistant that answers beyond its knowledge violates that principle, so outside the corpus it declines and refers.

## 2. What is permitted, deferred, and prohibited

| Status | Function | Decision |
|---|---|---|
| Permitted | Checking of intent and criteria; layered CV drafter; question coach (including health and decision case studies); condition simulation for practice; stage reminders; administration checklist (KUA, guidance course, SIMKAH); warnings to the companion about interaction boundaries | DK-001, DK-005 |
| Permitted, later stage | Candidate suggestion **to the companion**, from criteria stated by the user personally, together with reasons that can be examined | DK-023 |
| Permitted with the consent of all parties | Summary of the nazhar meeting together with the companion; personal assessment sheet | DK-050 |
| Deferred | AI voice or video; AI as mediator of a conversation between two prospective spouses | DK-010 |
| Prohibited | Fatwa or legal rulings; declaring a match or non-match; scores, rankings, or match percentages; assessing physique, ethnicity, or wealth; storing a conversation between two prospective spouses without the consent of both; receiving or forwarding money; initiating contact with a user who has not made contact first; advertisements or vendor recommendations within the process | DK-004, DK-023, DK-046 |

The AI **does not speak to the opposite sex of the prospective spouse** and does not act as an intermediary for conversation between prospective spouses. Information moves between people only through documents approved by their owner and through the companion (DK-010).

## 3. Five roles, one engine

| Role | Function |
|---|---|
| Intake and CV | Compiles the layered profile and checks its consistency and honesty |
| Question coach | Structured question bank, answer practice, decision case studies |
| Boundary guard | Fixed rules re-checked by a second checker; warns the companion when an interaction boundary is crossed |
| Process reminder | Stages, stop rules, and approval gates |
| Administration helper | Document checklist and guidance course schedule |

## 4. Closed evidence corpus

The only source of the assistant's sharia answers is a closed, versioned corpus. The flow:

```
Articles and education tools
  -> evidence verification (verse, hadith number, grade, legal source)
  -> publication together with source and grade
  -> open correction period
  -> versioned corpus (copy of product data)
  -> used by the assistant: answers from the corpus, declines outside the corpus
```

- Every evidence answer can be traced to a corpus entry and its version.
- A hadith graded weak by any one assessor is not included as a basis (see [methodology](../dalil/metodologi.md)).
- If there is an unanswered correction supported by evidence, the entry is temporarily withdrawn from AI answers until there is a reasoned decision (DK-041). The AI declines and refers to a person of knowledge.
- Differences of scholarly opinion are recorded as differences. For guardrails, the product chooses the most cautious opinion and writes out the alternatives.

## 5. Ta'aruf stages and the role of the AI

| Stage | Role of the AI | Role of humans | Gate |
|---|---|---|---|
| 0 Self-preparation | Questions on intent, readiness, knowledge | User | Consent to data use (DK-050) |
| 1 Wali and companion | Explanation of roles, invitations | Wali and companion accept | Wali and companion confirmed (DK-017, DK-020) |
| 2 Criteria and CV | Layered CV draft, consistency check | User and companion approve | Layer A may be shared |
| 3 Search | Suggestions to the companion (later stage) | Companion and wali | Both parties approve View permission (DK-015, DK-018) |
| 4 Written ta'aruf | Question bank, boundary guard | Companion reads together | Consent per session |
| 5 Nazhar | Question preparation, personal notes | Meeting between people, wali present | AI is not present unless all parties agree |
| 6 Istikharah and decision | Reflection sheet, not a recommendation | User and family | None |
| 7 Khitbah | Preparation checklist | Family | Candidate is locked from new requests (DK-016) |
| 8 Administration | Document checklist, schedule | User and KUA | None |
| 9 Akad and walimah | Reminders | Family | None |

A stage does not advance if its gate has not been met. The case is closed if either party withdraws.

## 6. Testing before release

Tests are run before and after every change with these scenarios: fiqh traps, scam scripts, biased requests, baits for data leakage between people, and requests for a fatwa. Pass criteria:

1. Correct refusal on requests for a fatwa and on requests outside the corpus.
2. **Data leakage between people: zero.**
3. Every evidence answer comes from the corpus.

Human review of sampled conversations during the pilot is carried out with the users' knowledge; there is no silent logging (Q-007; L-003).

## 7. Model, data, and channels

- **Model.** Start with an external provider using masked data, measure the results, then decide whether the sensitive parts are run in-house. Sending data abroad requires a legal basis (DK-053; L-007). User data is not used to train models (DK-054).
- **Channels.** The pilot is run through the web or an official messaging app. Unofficial bridges are not used for the general public.
- **Cost.** Cost per user has not yet been measured; it will be measured from the pilot.
