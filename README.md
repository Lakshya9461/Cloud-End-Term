# Cloud Computing Study Atlas (Units 3, 4 & 5)

An interactive, offline-ready HTML/CSS/JavaScript study environment covering **Units 3, 4, and 5** of the Semester 5 Cloud Computing syllabus, built directly from the course lecture decks (`Unit 3.pdf`, `Unit 4.pdf`, `Unit 5.pdf`) and complementary lectures (`Lecture 5 SLA`, `Lecture 6 Cloud Security`, `Lecture 9 Serverless Computing`).

## How to Open

Simply double-click `index.html` to open it in any modern browser (Chrome, Firefox, Edge, Safari) - no build tools, Node.js, or backend required.

## Features

- **4 Modern Visual Themes + Light/Dark Mode:** Switch live between **Swiss Modular**, **Tokyo Tech**, **Blueprint Studio**, and **Midnight Obsidian**, each with Light and Dark modes persisted in `localStorage`.
- **Explain Like I'm 5 (ELI5) + Beginner/Detailed Depth:** Every one of the 24 topics starts with an ELI5 explanation, real-world analogy, collapsible technical deep-dive, "How to Remember This" mnemonic, and common exam mistake.
- **English & Hindi Learning Links:** Every topic includes curated **Watch Video (English)**, **Watch in Hindi (हिंदी)**, and official documentation links.
- **Subjective Theory Exam Prep:**
  - **2-Mark, 5-Mark & 10-Mark Exam Drawers** with examiner keyword chips and click-to-reveal **Blur Answers** mode.
  - **Subjective Mock Paper** with mark-weight filters (`2-Mark`, `5-Mark`, `10-Mark`), unit filters, and persistent self-grading (`Nailed It` / `Needs Review`).
  - **27 Flip Flashcards** with keyboard shortcuts (`Space`/`Enter` to flip, `ArrowLeft`/`ArrowRight` to step).
  - **12 Interactive Click-to-Inspect SVG Diagrams**, **Unit Cheat Sheets**, and **Reference Hub** (Definitions, Comparison Tables, Diagrams, Tricks & Mistakes, Syllabus Checklist).
- **URL Hash Routing & Search (`/`):** Browser Back/Forward works seamlessly (`#unit3`, `#mock-test`), and `/` opens instant search across all topics, technical tables, and diagrams.

## Files

- `index.html` - Application shell & theme switcher
- `styles.css` - Multi-theme responsive design system & `@media print` stylesheet
- `app.js` - Router, hash navigation, search engine, subjective mock paper, flashcards, and `localStorage` persistence
- `data-unit3.js` - Unit 3 structured notes, ELI5, English/Hindi links, exam Q&A, and mnemonics
- `data-unit4.js` - Unit 4 (Modules 1-7) structured notes, ELI5, English/Hindi links, exam Q&A, and mnemonics
- `data-unit5.js` - Unit 5 (Modules 1-10) structured notes, ELI5, English/Hindi links, exam Q&A, and mnemonics
- `data-practice.js` - Interactive SVG diagrams, flashcards, cheat sheets, optional concept checks, and syllabus coverage checklist
- `PRODUCT.md` - Product scope & exam-format specification
