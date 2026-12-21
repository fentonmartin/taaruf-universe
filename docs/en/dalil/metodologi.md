---
title: "Source methodology"
description: "Accepted sources, hadith grading rules, how evidence is read and re-checked, and the limits of the methodology."
versi: "26.3.000"
status: "draft"
---

## 1. Principle

Every class A decision rests on sources that the reader can check. This methodology explains what is regarded as a source, how grades are assessed, and where the limits lie.

## 2. Accepted sources

| Tier | Sources | Use |
|---|---|---|
| **Primary** | The Qur'an (equran.id, Ministry of Religious Affairs translation); hadith texts and grade assessments from the hadith-api dataset; regulatory texts from JDIH BPK and official copies | Can serve as the sole basis |
| **Secondary** | Study websites, scholars' explanations quoted by others, third-party regulation databases | Only to corroborate; a decision resting solely on secondary sources has the status *needs corroboration* |
| **Not accepted** | Quotations without a source, hadith numbers without text, quotations from memory | Rejected |

## 3. Hadith grading rules

1. A hadith from **Shahih al-Bukhari** and **Shahih Muslim** is recorded as "contained in the Shahih books (compiler's criteria)".
2. A hadith from the **Sunan** books is recorded together with the assessment of every grader available in the dataset (for example Al-Albani, Ahmad Shakir, Zubair Ali Zai, Shu'aib al-Arna'ut).
3. A hadith is included as a basis only if **all** available graders assess it as sahih or hasan.
4. A hadith graded da'if by any one grader is **not included** as a basis, and the automated check rejects it.

Two examples that were tested and **excluded** because of differing assessments in the dataset:

| Hadith | Assessment in the dataset | Decision |
|---|---|---|
| Jami' at-Tirmidhi no. 1084 (religion and character of a suitor) | Ahmad Shakir: hasan; Al-Albani: hasan; Zubair Ali Zai: da'if | Not used. Another basis replaces it (H-022) |
| Sunan Ibn Majah no. 2340 (no harm and no returning harm) | Al-Albani: sahih; Fuad Abdul Baqi: sahih; Shu'aib al-Arna'ut: sahih lighairihi; Zubair Ali Zai: da'if | Not used |

The graders available in the dataset are not all hadith scholars. This rule is a precautionary rule of the product, not a final ruling on the grade of a hadith.

## 4. How texts are read

| Type | Method |
|---|---|
| Verse | Taken from the equran.id API (Arabic text and the Ministry of Religious Affairs translation) |
| Hadith | Taken from the hadith-api dataset (fawazahmed0) via jsDelivr: Arabic text, Indonesian translation, English translation, and grade assessments. Numbering follows Sunnah.com |
| Muslim | The dataset gives sub-numbers (for example 1480.01). The document writes the base number and the narration number |
| Regulation | Official PDFs from JDIH BPK are extracted into text; quotations are cleaned of character recognition errors and the result is marked in the verification column |

Each entry has a verification column that explains what was read and what was not. The automated check ensures that a hadith entry contains keywords matching its topic in the English text, so that a wrong number does not pass.

## 5. How to re-check

1. Open the link in the entry (equran.id, Sunnah.com, JDIH BPK).
2. Compare the text in the [corpus](register.md) with the source.
3. For Sunan hadith, compare the assessment with the grader's work or a portal that contains it.
4. If there is a difference, submit an [evidence-based correction](../tata-kelola/koreksi-terbuka.md).

## 6. Limits

- Sunnah.com blocks automated access, so the compilers have not made a direct comparison. Readers are advised to check it.
- The Indonesian translations of hadith come from the dataset (not an official institutional translation) and include the names of narrators in the chain of transmission. Some hadith do not yet have an Indonesian translation and use the English text.
- The summaries in some entries (for example S-002 and L-007) are the compilers' summaries and are marked.
- Differences of scholarly opinion are not elaborated here unless they affect a decision; such differences are recorded in the [open questions](../rencana/pertanyaan-terbuka.md).

## 7. Adding evidence

1. Add an entry to `data/dalil.json` with the next ID.
2. Fill in all fields, including `verifikasi`.
3. Link it from the decisions that use it in `data/keputusan.json`.
4. Run `npm run render` and then `npm run check`.
5. Submit a pull request that explains the relation between the evidence and the decision.

## 8. Transparency about how this was written

These documents were written by the project owner with the help of artificial intelligence tools for designing, writing, and editing. So that this help does not replace the sources:

- Quotations of verses, hadith, and regulations are taken from their sources (section 4), not from a model's memory, and are checked automatically.
- Class A decisions without a verified basis are rejected by the automated check (DK-073).
- The project owner reviews the content before it is published, and anyone can correct it with evidence (DK-040).
- The only images on the site are the logo and its derived icons; there are no AI-generated illustrations.

This disclosure is made because honesty about itself is a principle of this project (DK-003).
