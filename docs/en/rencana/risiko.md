---
title: "Risks"
description: "Main risks, their impact, mitigations, and related decisions."
versi: "26.3.000"
status: "draft"
---

| # | Risk | Impact | Mitigation | Decision |
|---|---|---|---|---|
| 1 | Leakage of personal data | Users' honor and trust collapse | Privacy by design; layer C never leaves; PIN-protected and expiring links; the assistant never reads other parties' data; incident notification within 3 x 24 hours | DK-044, DK-052, DK-058 |
| 2 | Error in evidence or its application | Trust and sharia | Small sourced corpus; hadith grading checked; open corrections; entries temporarily withdrawn when there is an evidence-based correction; AI refuses outside the corpus | DK-004, DK-040, DK-041 |
| 3 | **No independent reviewer** | Errors in evidence are more likely to pass | Risk accepted; compensated by open evidence and open corrections; must not claim certification; reviewed again if corrections demand it | DK-003, DK-043 |
| 4 | Misuse of matchmaking (browsing many people, pressuring CV owners, spreading disgrace) | Breach of adab; victims | No catalog; azam and quota; refusal without reasons; confidential reports; account restrictions | DK-012 to DK-016, DK-032 |
| 5 | Untrustworthy companion | User is harmed | Identity verification; code of adab; fixed fee without commission; auditable activity trail; reporting channel | DK-020, DK-022, DK-033 |
| 6 | Fraud (disguised as ta'aruf) | Loss and shame for users | Identity verification; detection of requests for money or links; prohibition on moving platforms without a companion; AI does not accept money | DK-035, DK-022 |
| 7 | Scores or reviews creeping back in | Prejudice and structured ghibah | Schema has no score field; source gate; review of change requests | DK-030, DK-042, DK-073 |
| 8 | Dependence on the chatbot | Users drift away from people | Session limits; prompts directing users to companions and wali | DK-005, DK-010 |
| 9 | Personal data rules tighten or change | Fines, service shutdown | Impact assessment; mapping of Government Regulation No. 33 of 2026 before 16 January 2027; legal consultation | DK-051, DK-056 |
| 10 | Data transfer to overseas model providers | Cross-border violation | Masking; processing agreement; self-hosted model option for sensitive parts | DK-053 |
| 11 | Conflict of interest between the foundation and the commercial entity | Reputation and legal | Social-commercial guardrails; transparency; legal and tax advice | DK-045, DK-046 |
| 12 | Too large at the start | Stalled project | Focus on the initial version of the profile and Framework `26.1.000`; other areas need only a light page | [Roadmap](peta-jalan.md) |
| 13 | Kredledger integration does not meet Universe requirements | Claim feature delayed or changed | Requirements are decided by Universe; change the integration, not the requirements; architecture decision record before integration | DK-071 |
| 14 | Overstated sharia claims by third parties or media | Public misunderstanding | Statement of claim limits on every main page; open corrections | DK-003 |
| 15 | Kredledger/API down or status unavailable | Verification and core services stop; users look for workarounds | Mandatory gate; fail closed; status-list SLA; "cannot verify" message; queue/clear mode; incident plan | DK-071, DK-074, DK-052 |
| 16 | Excessive profile data collection | Privacy, legal, and trust violation | Only minimum identity/age and evidence for one claim; other data stays in Taaruf; separate consent; audit; DPIA | DK-074; L-003, L-004 |
