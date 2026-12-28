# CEN-451 Final Quality Assurance Report

**Project:** CEN-451: Data Encryption & Security Examination Study Website  
**Output Location:** `c:\Users\UMER QURAISHI\Downloads\Lectures Finals\DES\CEN451-Study-Website\`  
**Architecture:** Pure Vanilla HTML5, CSS3, and ES6 JavaScript (`index.html`, `styles.css`, `app.js`, `content/theory.js`, `content/differences.js`, `content/numericals.js`). Zero external dependencies, zero CDNs, zero build tools, works directly via `file://`.

---

## 1. Source Coverage Audit (Phase 11.1)

- **Total lecture files processed:** 12 / 12 (11 PPTX decks + 1 PDF extract; 5 Office temp lock files `~$*.pptx` excluded).
- **Total slides/pages visually inspected:** 351 / 351 (100% visual image inspection + structured XML/JSON extraction).
- **Examinable slides covered in website:** 315 / 315 (100%).
- **Non-examinable slides (Titles, Section Dividers, 'Thank You!' closings):** 36 (explicitly accounted for in `audit/slide_coverage_matrix.md`).
- **Uncovered examinable slides:** 0.
- **Lectures structured in Theory & Notes:** 12 sequential lectures containing 60 complete concept articles (`L1-1` through `L12-2`).
- **Visual-only content recovered (absent from raw text extraction):** Lecture 1 Slide 12 NIST Impact Pyramid, Lecture 1 Slide 21/27/29/33 diagrams (Automobile Attack Surfaces & 17-leaf Internet Banking Attack Tree), Lecture 2 Slide 12 SmartArt & Slide 23 summary table, Lecture 3 Slide 25 body text, Lecture 6 Slide 22 occluded prompt & Slide 41 body equations, Lecture 7 Slide 50 diagram & Slide 52 hidden Round 0 State matrix.

---

## 2. Technical & Mathematical Accuracy Audit (Phase 11.2)

- Independently verified all 31 lecture numerical examples/tables and all 15 exam-style practice problems via Python 3.10 (`verify_all_math.py`, `verify_practice_problems.py`).
- Full verification details recorded in `audit/numerical_verification.md`.
- **Major Source Discrepancies Documented (Preserving Lecture Authority While Reporting Verified Math):**
  1. **Lecture 3, Slide 13:** Multiplicative Cipher decryption diagram swaps `C` and `P` (`C = (P x k^-1) mod 26` instead of `P = (C x k^-1) mod 26`).
  2. **Lecture 3, Slide 32:** Hill Cipher 4x4 example (`codeisreadyz`) prints two erroneous matrix cells (`C[2,4]=11` instead of `07`; `C[3,1]=11` instead of `05`) and text `"OHKNIHGKLISS"`, whereas the mathematically verified ciphertext is `"OHKNIHGHFISS"` (the only ciphertext that decrypts back to `codeisreadyz`).
  3. **Lecture 3, Slide 39:** Vernam Cipher omits the encryption formula `c_i = p_i XOR k_i` after its introductory prompt.
  4. **Lecture 4, Slide 5:** Keyless transposition pattern text prints `(02, 06, 10, 13)` instead of `(02, 06, 10, 14)` and omits `04` in `(08, 12)`.
  5. **Lecture 4, Slide 12:** Double Transposition figure prints `"TIYTEAOZHMCSEANGYKTN"` instead of verified `"TIYTEAOZHMCSEANGTKTN"` (17th char `Y` instead of `T`).
  6. **Lecture 5, Slide 31:** Parts (b) and (c) print `mod 16` instead of `mod 11`.
  7. **Lecture 5, Slide 45:** Extended Euclidean table Row 2 prints `t = 19` instead of `t = 9` (final inverse `87` unaffected).
  8. **Lecture 5, Slide 50:** Matrix subtraction `D = A - B` prints `d_23 = 10` instead of `-10`.
  9. **Lecture 5, Slide 55:** 3x3 determinant computes 2nd minor as `24` instead of `26`, producing `-25` instead of `-29`.
  10. **Lecture 6, Slide 30(b):** Inaccurately states `IP` and `IP^-1` are reversed during DES decryption (only subkeys `K16..K1` reverse).
  11. **Lecture 6, Slide 34:** Avalanche Effect (Change in Key) Round 13 prints 15-hex string `6d208dbb9bdeeaa` missing leading `b` of `R13` (true: `6d208dbbb9bdeeaa`).
  12. **Lecture 6, Slide 36:** Brute-force table Row 6 prints `2! = 4 x 10^26` instead of `26!` and `6.3 x 10^6 years` at `10^13/s` instead of `6.3 x 10^5 years` (factor-of-10 error).
  13. **Lecture 7, Slide 30 vs. Slide 48:** Cross-slide Stallings erratum on Round 9 Key cell `(3,3)` (`6A` on Slide 30 vs. verified `6E` on Slide 48).
  14. **Lecture 7, Slide 51:** `"Two One Nine Two"` ASCII hex table prints `N = 43` and `e = 25` instead of true `4E` and `65` (Slide 52 uses the correct `4E` and `65`).
  15. **Lecture 8, Slides 24, 25, 27:** Euler's totient symbol `phi` renders blank due to private-use glyph `U+F102`.
  16. **Lecture 9, Slides 6, 9, 10, 12:** Slide 6 prints `Alice (X_B, Y_B)` instead of `Bob (X_B, Y_B)`; Slides 9, 10, 12 drop superscripts on modular exponents (`397, 3233, 24897, 40233`).
  17. **Lecture 12 (PDF Page 3 / Slide 31):** Simple XOR Hash prints `01010011` instead of mathematically verified `01000011` (Bit 4 parity error: two 1s XOR to `0`, not `1`).

---

## 3. Educational & Comparison Quality Audit (Phases 11.3 & 11.4)

- **Theory Schema Verification (Node.js):** 60 / 60 topics contain all 7 mandatory sections (`definition`, `romanUrdu`, `analogy`, `keyPoints`, `mechanism`, `examTip`, `commonMistakes`). Technical terminology is preserved in English inside all Roman Urdu explanations; zero Urdu script used.
- **Comparison Schema Verification (Node.js):** 33 / 33 comparisons across 6 syllabus groups contain at least 4 distinct substantive criteria rows (4 to 6 rows each) plus a concise Roman Urdu takeaway.
- **Numerical Schema Verification (Node.js):** 31 master formulas across 9 categories + 15 complete numerical modules (`N1` to `N15`), every module containing Formula, Variables, Given/Required, Numbered Procedure, Complete Worked Example, Roman Urdu Explanation, Exam Practice Problem, and Toggleable Verified Solution.

---

## 4. Design System & Prohibition Audit (Phase 11.5)

Automated static inspection (`qa_static_check.py`) across all project files verified:
- **Em dashes (`U+2014`):** 0 occurrences.
- **Emojis:** 0 occurrences.
- **CSS Gradients:** 0 occurrences.
- **SVGs / Icons:** 0 occurrences.
- **`Inter` Font:** 0 occurrences (uses Newsreader / Source Serif 4 / Georgia, IBM Plex Sans / DM Sans / system sans, and IBM Plex Mono / JetBrains Mono / Consolas).
- **External URLs / CDN Dependencies:** 0 occurrences (100% offline-capable).
- **JavaScript Syntax (`node --check`):** 0 errors across `app.js`, `theory.js`, `differences.js`, and `numericals.js`.

---

## 5. Live Browser, Responsive, Accessibility & Print Audit (Phases 11.6 & 11.7)

Executed live in headless **Google Chrome** via Python Playwright directly against `file:///c:/Users/UMER%20QURAISHI/Downloads/Lectures%20Finals/DES/CEN451-Study-Website/index.html`:

| Check | Method | Result |
|---|---|---|
| Direct Offline `file://` Load | Live Chrome (`file://`) | PASS (0 console errors, 0 page errors) |
| DOM Completeness | Live Chrome evaluation | PASS (12 lectures, 60 topics, 33 comparisons, 31 cheat-sheet formulas, 15 numerical modules) |
| Light & Dark Theme Toggle + Persistence | Click + `page.reload()` + visual screenshot audit | PASS (`data-theme="dark"` persisted via `localStorage`, high contrast confirmed) |
| Sidebar Expand/Collapse & Subtopic Jump | Click `[+]` on Lec 7 -> click `L7-6` | PASS |
| Study Checkpoint & Revision Focus Mode | Toggle `Show Answer` / `Revision Focus` | PASS |
| Cross-Tab Global Search & Auto-Expand | Search `rainbow` -> click Differences hit; search `RXOR` -> `Escape` | PASS (switches tabs, auto-expands collapsed comparison card, scrolls & highlights) |
| Tab 2 Differences Filter & Expand/Collapse All | Filter `AES` (12 cards), `Expand All`, `Collapse All` | PASS |
| Tab 3 Numericals Solution Toggles | Individual `N8` toggle + `Show All` / `Hide All` | PASS |
| Keyboard Navigation | `/` focuses search, `ArrowRight` switches tabs, `Escape` closes panels | PASS |
| Mobile Layout (390x844) | Viewport resize + visual screenshot inspection | PASS (`scrollWidth = 390 == innerWidth`; drawer opens/closes; refined mobile tab gap so all 3 tabs fit cleanly unclipped) |
| Print / PDF Export (Dark Mode Override) | Exported 4 real A4 PDFs while Dark Mode active & inspected pages visually | PASS (forced `#FFFFFF` bg / `#000000` text, hid nav/buttons, auto-expanded all 33 comparisons, repeated table `thead` across page breaks; refined pagination removing `break-inside: avoid` from `.concept-article` which reduced Theory PDF from 117 sparse pages to 64 dense textbook pages; Numericals PDF respects `Print Solutions` checkbox: 27 pages with solutions vs. 23 pages practice-only) |

### Checks Not Performed
- **Interactive Chrome Remote Debugging Subagent:** Could not attach because the user's desktop Chrome did not have `--remote-debugging-port` enabled (`DevToolsActivePort` absent). Fully superseded by direct headless Google Chrome testing via Playwright with visual inspection of screenshots and exported A4 PDFs.
- **Physical Printer Hardware Test:** Tested via Chromium's native PDF print engine (`page.pdf`) and print media emulation rather than physical paper output.
