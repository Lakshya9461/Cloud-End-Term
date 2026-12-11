# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary User:** Semester 5 university computer science / engineering student studying **Cloud Computing** (Dr. Satveer Singh, JK Lakshmipat University, Jaipur) who wants to build conceptual understanding from scratch and prepare thoroughly for **theory / subjective semester examinations** (descriptive 2-mark, 5-mark, and 10-mark answers, architecture diagrams, comparison tables, and definitions - **not** MCQ-based exams).

## Product Purpose

- Deliver a complete, self-contained interactive **Cloud Computing Study Atlas** covering **exclusively Units 3, 4, and 5** of the course syllabus.
- Bridge beginner intuition (analogies, "How to Remember This" mnemonics, Beginner vs. Detailed toggle) with rigorous exam readiness (structured 2/5/10-mark answers, common student mistakes, interactive architecture diagrams, flip flashcards, unit cheat sheets, and a 25-question mock test).
- Success means a student can open `index.html` locally in any browser, learn every syllabus topic in sequence, test active recall, and track unit-wise mastery to 100%.

## Positioning

- Unlike generic cloud documentation or static PDF slide dumps, every explanation, formula, protocol, comparison matrix, and diagram is anchored directly to the course's official `Unit 3.pdf`, `Unit 4.pdf`, and `Unit 5.pdf` slides (with clearly labeled supplements from `Lecture 5 (SLA)`, `Lecture 6 (Cloud Security)`, and `Lecture 9 (Serverless)`), paired with exam-weighted answer formats and offline-first interactivity.

## Operating Context

- **Environment:** Runs locally in a desktop, tablet, or mobile web browser via `file://` (`index.html`) or any static HTTP server, with zero backend or external runtime dependencies.
- **Primary Source Materials:**
  - `Unit 3.pdf` - Cloud Architecture, Service Models, and Deployment Models (48 slides)
  - `Unit 4.pdf` - Virtualization and Cloud-Native Technologies (140 slides, Modules 1–7)
  - `Unit 5.pdf` - Cloud Storage, Security, and Cloud Applications (93 slides, Modules 1–10)
  - Complementary lectures: `Lecture 5 (SLA).pdf`, `Lecture 6 (Introduction to Cloud Security).pdf`, `Lecture 9 (Serverless Computing).pdf`

## Capabilities and Constraints

- **Strict Syllabus Scope:** Covers **Units 3, 4, and 5 only**. Units 1 and 2 (`Lecture 1–3`, `Unit 2.pdf`) are intentionally excluded.
- **100% Offline-Ready (`file://`):** Uses vanilla HTML5, CSS3, and standard `<script defer>` JavaScript (`data-unit3.js`, `data-unit4.js`, `data-unit5.js`, `data-practice.js`, `app.js`). Progressive-enhancement web fonts degrade cleanly to system fonts offline; all diagrams are inline interactive SVGs.
- **Persistence:** Topic completion, theme preference (`light`/`dark`), depth mode (`beginner`/`detailed`), Quick Revision mode, and Hide Answers mode persist in `localStorage`.
- **Exam Format Alignment:** Semester exams are **theory / subjective**, not MCQ-based. Primary exam preparation centers on structured 2-mark, 5-mark, and 10-mark written answers, keyword checklists, diagram reproduction, and comparison tables (any MCQs are strictly optional quick-recall checkpoints, never the primary exam format).

## Evidence on Hand

- **Syllabus & Lecture PDFs:** 13 PDFs in the workspace root (`Unit 3.pdf`, `Unit 4.pdf`, `Unit 5.pdf`, `Lecture 4–9`, plus excluded `Unit 2.pdf` and `Lecture 1–3`).
- **Implemented Coverage:** 24 structured topics, 12 interactive SVG diagrams, 27 flashcards, 3 unit cheat sheets, 25 mock test questions, and a 25-item Syllabus Coverage Checklist.
- **Absences:** No official past-year university question papers (PYQs) are present in the folder; future work must not fabricate PYQ citations.

## Product Principles

1. **Syllabus Fidelity First:** Never omit a Unit 3–5 topic, never leak Units 1–2, and preserve exact course terminology and formulas.
2. **Progressive Disclosure for Comprehension:** Pair beginner analogies with collapsible technical deep-dives, Quick Revision mode, and Hide/Reveal exam answers.
3. **Active Recall Over Passive Reading:** Every major topic reinforces learning with interactive diagrams, mnemonics, common-mistake warnings, and instant-feedback MCQs.
4. **Zero-Friction Local Portability:** Everything works immediately by opening `index.html` offline via `file://`.
