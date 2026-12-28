/* ==========================================================================
   CEN-451: Data Encryption & Security - Interactive Study Application
   Pure vanilla JavaScript. Works offline via file:// with zero dependencies.
   ========================================================================== */

(function () {
  "use strict";

  const THEORY = window.CEN451_THEORY || [];
  const DIFFERENCES = window.CEN451_DIFFERENCES || [];
  const NUMERICALS = window.CEN451_NUMERICALS || { cheatSheet: [], modules: [] };
  const DIAGRAMS = window.CEN451_DIAGRAMS || [];

  const state = {
    activeTab: "theory",
    searchIndex: [],
    expandedLectures: new Set(["lec-01"]),
    expandedDiagramLectures: new Set(["diag-lec-01"])
  };

  /* ---------- DOM References ---------- */
  const els = {
    html: document.documentElement,
    body: document.body,
    siteHeader: document.querySelector(".site-header"),
    headerTop: document.querySelector(".header-top"),
    mobileToolsToggle: document.getElementById("mobile-tools-toggle"),
    sectionIndicator: document.getElementById("section-indicator"),
    tabButtons: Array.from(document.querySelectorAll(".tab-btn")),
    panels: {
      theory: document.getElementById("panel-theory"),
      differences: document.getElementById("panel-differences"),
      numericals: document.getElementById("panel-numericals"),
      diagrams: document.getElementById("panel-diagrams")
    },
    sidebar: document.getElementById("sidebar-nav"),
    sidebarHeading: document.getElementById("sidebar-heading"),
    sidebarList: document.getElementById("sidebar-list"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    sidebarToggle: document.getElementById("sidebar-toggle"),
    mobileNavClose: document.getElementById("mobile-nav-close"),
    themeToggle: document.getElementById("theme-toggle"),
    revisionToggle: document.getElementById("revision-toggle"),
    printTrigger: document.getElementById("print-trigger"),
    printSolutionsCheckbox: document.getElementById("print-solutions-checkbox"),
    globalSearch: document.getElementById("global-search"),
    searchResults: document.getElementById("search-results"),
    progressBar: document.getElementById("reading-progress-bar"),
    theoryContainer: document.getElementById("theory-container"),
    lectureQuickBar: document.getElementById("lecture-quick-bar"),
    differencesContainer: document.getElementById("differences-container"),
    diffFilterInput: document.getElementById("diff-filter-input"),
    diffExpandAll: document.getElementById("diff-expand-all"),
    diffCollapseAll: document.getElementById("diff-collapse-all"),
    masterCheatsheet: document.getElementById("master-cheatsheet"),
    numericalsContainer: document.getElementById("numericals-container"),
    numShowAll: document.getElementById("num-show-all-solutions"),
    numHideAll: document.getElementById("num-hide-all-solutions"),
    diagramsContainer: document.getElementById("diagrams-container"),
    diagQuickBar: document.getElementById("diag-quick-bar"),
    diagFilterInput: document.getElementById("diag-filter-input"),
    diagVisibleCount: document.getElementById("diag-visible-count"),
    diagExpandAll: document.getElementById("diag-expand-all"),
    diagCollapseAll: document.getElementById("diag-collapse-all")
  };

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stripLatex(str) {
    return String(str || "")
      .replace(/\\(text|mathbf|mathbb|operatorname|bmod|pmod|begin|end)\{([^}]*)\}/g, " $2 ")
      .replace(/\\[a-zA-Z]+/g, " ")
      .replace(/[\\${}^_]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderLatexIn(rootEl) {
    if (typeof window.renderMathInElement !== "function" || !rootEl) return;
    window.renderMathInElement(rootEl, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false,
      strict: "ignore"
    });
  }

  function renderTableHtml(tbl, extraClass) {
    const captionHtml = tbl.caption ? `<caption>${escapeHtml(tbl.caption)}</caption>` : "";
    const headHtml = tbl.headers
      .map((h) => `<th scope="col">${escapeHtml(h)}</th>`)
      .join("");
    const bodyHtml = tbl.rows
      .map(
        (row) =>
          `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
      )
      .join("");
    return `
      <div class="table-wrap">
        <table class="editorial-table ${extraClass || ""}">
          ${captionHtml}
          <thead><tr>${headHtml}</tr></thead>
          <tbody>${bodyHtml}</tbody>
        </table>
      </div>
    `;
  }

  /* ---------- Render Tab 1: Theory & Notes ---------- */
  function renderTheory() {
    els.lectureQuickBar.innerHTML = THEORY.map(
      (lec, i) =>
        `<a class="lecture-jump-link" href="#${escapeHtml(lec.id)}" data-jump-tab="theory">L${i + 1}</a>`
    ).join("");

    els.theoryContainer.innerHTML = THEORY.map((lec) => {
      const topicsHtml = lec.topics
        .map((topic) => {
          const pointsHtml = topic.keyPoints
            .map((p) => `<li>${escapeHtml(p)}</li>`)
            .join("");

          let mechHtml = "";
          if (topic.mechanism) {
            const inner = topic.mechanism.table
              ? renderTableHtml(topic.mechanism.table)
              : `<ol class="mechanism-steps">${(topic.mechanism.steps || [])
                  .map((s) => `<li>${escapeHtml(s)}</li>`)
                  .join("")}</ol>`;
            mechHtml = `
              <div class="concept-section-wide mechanism-block">
                <p class="block-label">5. Working Mechanism</p>
                <div class="mechanism-box">
                  <p class="mechanism-title">${escapeHtml(topic.mechanism.title)}</p>
                  ${inner}
                </div>
              </div>
            `;
          }

          let checkpointHtml = "";
          if (topic.checkpoint) {
            const cpId = `cp-${topic.id}`;
            checkpointHtml = `
              <div class="checkpoint-box">
                <p class="block-label">Self-Check Question</p>
                <p class="checkpoint-q">${escapeHtml(topic.checkpoint.question)}</p>
                <button type="button" class="text-control checkpoint-toggle-btn" aria-expanded="false" aria-controls="${cpId}">Show Answer</button>
                <div id="${cpId}" class="checkpoint-a" hidden>${escapeHtml(topic.checkpoint.answer)}</div>
              </div>
            `;
          }

          return `
            <article class="concept-article" id="${escapeHtml(topic.id)}" data-lecture-id="${escapeHtml(lec.id)}">
              <header class="concept-head">
                <h3 class="concept-title">${escapeHtml(topic.id)}: ${escapeHtml(topic.title)}</h3>
                <p class="concept-ref">Source: ${escapeHtml(topic.slideRefs)}</p>
              </header>

              <div class="concept-section">
                <p class="block-label">1. English Exam-Ready Definition</p>
                <p class="definition-box">${escapeHtml(topic.definition)}</p>
              </div>

              <div class="concept-section roman-urdu-block">
                <p class="block-label">2. Roman Urdu Explanation</p>
                <p class="roman-urdu-text">${escapeHtml(topic.romanUrdu)}</p>
              </div>

              <div class="concept-section analogy-block">
                <p class="block-label">3. Everyday Analogy / Real-World Example</p>
                <p class="analogy-text">${escapeHtml(topic.analogy)}</p>
              </div>

              <div class="concept-section">
                <p class="block-label">4. Key Points &amp; Parameters</p>
                <ul class="key-points-list">${pointsHtml}</ul>
              </div>

              ${mechHtml}

              <div class="guidance-grid">
                <div class="guidance-col">
                  <p class="block-label">6. Exam Tip</p>
                  <p>${escapeHtml(topic.examTip)}</p>
                </div>
                <div class="guidance-col">
                  <p class="block-label">7. Common Mistakes</p>
                  <p>${escapeHtml(topic.commonMistakes)}</p>
                </div>
              </div>

              ${checkpointHtml}
            </article>
          `;
        })
        .join("");

      return `
        <section class="lecture-block" id="${escapeHtml(lec.id)}" aria-labelledby="title-${escapeHtml(lec.id)}">
          <header class="lecture-header">
            <p class="lecture-kicker">${escapeHtml(lec.number)} (${lec.slideCount} Slides/Pages Audited)</p>
            <h2 class="lecture-title" id="title-${escapeHtml(lec.id)}">${escapeHtml(lec.title)}</h2>
            <p class="lecture-source">Source File: ${escapeHtml(lec.sourceFile)}</p>
            <p class="lecture-overview">${escapeHtml(lec.overview)}</p>
          </header>
          ${topicsHtml}
        </section>
      `;
    }).join("");
  }

  /* ---------- Render Tab 2: Differences & Comparisons ---------- */
  function renderDifferences() {
    els.differencesContainer.innerHTML = DIFFERENCES.map((group) => {
      const cardsHtml = group.items
        .map((item, idx) => {
          const isOpen = idx === 0;
          const bodyId = `body-${item.id}`;
          return `
            <article class="comparison-card" id="${escapeHtml(item.id)}" data-search-text="${escapeHtml(
            (item.title + " " + item.lectureRef + " " + item.romanUrduTakeaway + " " + item.rows.flat().join(" ")).toLowerCase()
          )}">
              <button type="button" class="comparison-toggle" aria-expanded="${isOpen ? "true" : "false"}" aria-controls="${bodyId}">
                <span class="comparison-title-text">${escapeHtml(item.title)}</span>
                <span class="comparison-meta-right">
                  <span class="comparison-ref">${escapeHtml(item.lectureRef)}</span>
                  <span class="toggle-state-label">${isOpen ? "Collapse" : "Expand"}</span>
                </span>
              </button>
              <div id="${bodyId}" class="comparison-body" ${isOpen ? "" : "hidden"}>
                ${renderTableHtml({ headers: item.headers, rows: item.rows })}
                <div class="takeaway-box">
                  <span class="takeaway-label">Roman Urdu Takeaway</span>
                  ${escapeHtml(item.romanUrduTakeaway)}
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <section class="diff-group" id="${escapeHtml(group.groupId)}" aria-labelledby="heading-${escapeHtml(group.groupId)}">
          <h2 class="diff-group-title" id="heading-${escapeHtml(group.groupId)}">${escapeHtml(group.groupTitle)}</h2>
          ${cardsHtml}
        </section>
      `;
    }).join("");
  }

  /* ---------- Render Tab 3: Formulas & Numericals ---------- */
  function renderNumericals() {
    const csHtml = NUMERICALS.cheatSheet
      .map((cat) => {
        const rows = cat.formulas.map((f) => [f.formula, f.purpose, f.condition]);
        const headHtml = `<tr><th scope="col">Formula / Expression</th><th scope="col">Purpose</th><th scope="col">Important Condition</th></tr>`;
        const bodyHtml = rows
          .map(
            (r) =>
              `<tr><td class="formula-cell">${escapeHtml(r[0])}</td><td>${escapeHtml(r[1])}</td><td>${escapeHtml(r[2])}</td></tr>`
          )
          .join("");
        return `
          <h3 class="cheatsheet-cat-title">${escapeHtml(cat.category)}</h3>
          <div class="table-wrap">
            <table class="editorial-table">
              <thead>${headHtml}</thead>
              <tbody>${bodyHtml}</tbody>
            </table>
          </div>
        `;
      })
      .join("");

    els.masterCheatsheet.innerHTML = `
      <h2 class="section-heading" id="cheatsheet-heading">Master Formula Cheat Sheet</h2>
      ${csHtml}
    `;

    els.numericalsContainer.innerHTML = NUMERICALS.modules
      .map((mod) => {
        const varsHtml = mod.variables
          .map((v) => `<li>${escapeHtml(v)}</li>`)
          .join("");
        const stepsHtml = mod.steps
          .map((s) => `<li>${escapeHtml(s)}</li>`)
          .join("");
        const tablesHtml = (mod.workedExample.tables || [])
          .map((t) => renderTableHtml(t))
          .join("");
        const notesHtml = (mod.workedExample.notes || [])
          .map((n) => `<li>${escapeHtml(n)}</li>`)
          .join("");
        const solId = `sol-${mod.id}`;
        const formulaContent = mod.formulaLatex
          ? `<div class="formula-latex-block">$$${escapeHtml(mod.formulaLatex)}$$</div>`
          : `<pre class="formula-block">${escapeHtml(mod.formula || "")}</pre>`;
        const solutionBody = Array.isArray(mod.practiceSolutionSteps)
          ? `<div class="solution-latex-flow">${mod.practiceSolutionSteps
              .map((st) => `<div class="solution-step">${escapeHtml(st)}</div>`)
              .join("")}</div>`
          : `<pre class="solution-pre">${escapeHtml(mod.practiceSolution || "")}</pre>`;

        return `
          <article class="numerical-module" id="${escapeHtml(mod.id)}">
            <header class="numerical-header">
              <div class="numerical-id">${escapeHtml(mod.id)} | ${escapeHtml(mod.lectureRef)}</div>
              <h2 class="numerical-title">${escapeHtml(mod.title)}</h2>
            </header>

            <div class="concept-section-wide">
              <p class="block-label">1. Formula / Rule &amp; Conditions</p>
              ${formulaContent}
              <ul class="key-points-list">${varsHtml}</ul>
            </div>

            <div class="given-required-grid">
              <div class="gr-box">
                <p class="block-label">2a. Given</p>
                <p>${escapeHtml(mod.given)}</p>
              </div>
              <div class="gr-box">
                <p class="block-label">2b. Required</p>
                <p>${escapeHtml(mod.required)}</p>
              </div>
            </div>

            <div class="concept-section-wide">
              <p class="block-label">3. Step-by-Step Procedure</p>
              <ol class="mechanism-steps">${stepsHtml}</ol>
            </div>

            <div class="concept-section-wide">
              <p class="block-label">4. Complete Worked Example</p>
              <p class="mechanism-title">${escapeHtml(mod.workedExample.summary)}</p>
              ${tablesHtml}
              ${notesHtml ? `<ul class="worked-notes">${notesHtml}</ul>` : ""}
            </div>

            <div class="concept-section">
              <p class="block-label">5. Roman Urdu Explanation</p>
              <p class="roman-urdu-text">${escapeHtml(mod.romanUrdu)}</p>
            </div>

            <div class="practice-box">
              <p class="block-label">6. Examination Practice Problem</p>
              <p class="practice-prompt">${escapeHtml(mod.practiceProblem)}</p>
              <button type="button" class="solution-toggle-btn" aria-expanded="false" aria-controls="${solId}">Show Solution</button>
              <div id="${solId}" class="solution-content" hidden>
                <p class="block-label">7. Complete Step-by-Step Verified Solution</p>
                ${solutionBody}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------- Render Tab 4: Extracted Lecture Diagrams ---------- */
  function setDiagramGroupOpen(grp, open) {
    if (!grp) return;
    const btn = grp.querySelector(".diagram-group-toggle");
    const body = grp.querySelector(".diagram-group-body");
    const lbl = grp.querySelector(".toggle-state-label");
    if (!btn || !body) return;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    body.hidden = !open;
    if (lbl) lbl.textContent = open ? "Collapse" : "Expand";
  }

  function updateDiagramQuickBarActive(activeLecId) {
    if (!els.diagQuickBar) return;
    els.diagQuickBar.querySelectorAll("[data-diag-switch]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.diagSwitch === activeLecId);
    });
  }

  function switchDiagramLecture(lecId) {
    if (!els.diagramsContainer) return;
    if (els.diagFilterInput && els.diagFilterInput.value.trim()) {
      els.diagFilterInput.value = "";
      filterDiagrams("");
    }
    const groups = els.diagramsContainer.querySelectorAll(".diagram-group");
    groups.forEach((grp) => {
      setDiagramGroupOpen(grp, grp.id === lecId);
    });
    state.expandedDiagramLectures.clear();
    state.expandedDiagramLectures.add(lecId);
    if (state.activeTab === "diagrams") {
      renderSidebar();
    }
    updateDiagramQuickBarActive(lecId);
    const target = document.getElementById(lecId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderDiagrams() {
    if (!els.diagramsContainer) return;

    const totalDiagrams = DIAGRAMS.reduce((acc, g) => acc + g.items.length, 0);

    if (els.diagQuickBar) {
      els.diagQuickBar.innerHTML = DIAGRAMS.map((grp, idx) => {
        const nums = grp.lectureLabel.match(/\d+/g);
        const shortLabel = nums && nums.length > 1
          ? `L${nums.join(" & L")} (${grp.items.length})`
          : nums
            ? `L${nums[0]} (${grp.items.length})`
            : grp.lectureLabel;
        return `<button type="button" class="lecture-jump-link${idx === 0 ? " active" : ""}" data-diag-switch="${escapeHtml(grp.lectureId)}">${escapeHtml(shortLabel)}</button>`;
      }).join("");
    }

    els.diagramsContainer.innerHTML = DIAGRAMS.map((grp, grpIdx) => {
      const isOpen = grpIdx === 0;
      const bodyId = `body-${grp.lectureId}`;
      const cardsHtml = grp.items
        .map((item) => {
          const searchBlob = [
            grp.lectureLabel,
            item.title,
            item.slideRef,
            item.romanUrdu,
            item.keyTakeaway
          ]
            .join(" ")
            .toLowerCase();

          return `
            <article class="diagram-card" id="${escapeHtml(item.id)}" data-diag-lecture="${escapeHtml(grp.lectureId)}" data-search-text="${escapeHtml(searchBlob)}">
              <header class="diagram-head">
                <h3 class="diagram-title">${escapeHtml(item.title)}</h3>
                <span class="diagram-ref">${escapeHtml(item.slideRef)}</span>
              </header>

              <figure class="diagram-figure">
                <img
                  class="diagram-img"
                  src="${escapeHtml(item.image)}"
                  alt="${escapeHtml(item.title)} (${escapeHtml(item.slideRef)})"
                  loading="lazy"
                  decoding="async"
                >
                <figcaption class="diagram-caption">Figure Source: ${escapeHtml(item.slideRef)} | ${escapeHtml(item.title)}</figcaption>
              </figure>

              <div class="diagram-explanation">
                <p class="block-label">Roman Urdu Explanation</p>
                <p class="roman-urdu-text">${escapeHtml(item.romanUrdu)}</p>
              </div>

              <div class="diagram-takeaway">
                <span class="takeaway-label">Exam Key Takeaway</span>
                ${escapeHtml(item.keyTakeaway)}
              </div>
            </article>
          `;
        })
        .join("");

      return `
        <section class="diagram-group" id="${escapeHtml(grp.lectureId)}" aria-labelledby="heading-${escapeHtml(grp.lectureId)}">
          <button type="button" class="diagram-group-toggle" aria-expanded="${isOpen ? "true" : "false"}" aria-controls="${bodyId}">
            <span class="diagram-group-title" id="heading-${escapeHtml(grp.lectureId)}">${escapeHtml(grp.lectureLabel)}</span>
            <span class="diagram-group-meta">
              <span class="diagram-group-count">${grp.items.length} diagram${grp.items.length === 1 ? "" : "s"}</span>
              <span class="toggle-state-label">${isOpen ? "Collapse" : "Expand"}</span>
            </span>
          </button>
          <div id="${bodyId}" class="diagram-group-body" ${isOpen ? "" : "hidden"}>
            ${cardsHtml}
          </div>
        </section>
      `;
    }).join("") + `<div id="diag-empty-state" class="diagram-empty" hidden>No lecture diagrams match this filter. Try searching for a cipher, protocol, or lecture number (for example: AES, DES, RSA, Diffie-Hellman, S-box, Hash).</div>`;

    if (els.diagVisibleCount) {
      els.diagVisibleCount.textContent = `Showing ${totalDiagrams} of ${totalDiagrams} diagrams`;
    }
  }

  function filterDiagrams(query) {
    if (!els.diagramsContainer) return;
    const q = query.trim().toLowerCase();
    const terms = q.split(/\s+/).filter(Boolean);
    const groups = els.diagramsContainer.querySelectorAll(".diagram-group");
    let totalCount = 0;
    let visibleCount = 0;

    groups.forEach((grp, idx) => {
      let grpVisible = 0;
      grp.querySelectorAll(".diagram-card").forEach((card) => {
        totalCount++;
        const hay = card.dataset.searchText || "";
        const match = terms.length === 0 || terms.every((t) => hay.includes(t));
        card.hidden = !match;
        if (match) {
          grpVisible++;
          visibleCount++;
        }
      });
      grp.hidden = grpVisible === 0;
      if (terms.length > 0 && grpVisible > 0) {
        setDiagramGroupOpen(grp, true);
      } else if (terms.length === 0) {
        setDiagramGroupOpen(grp, idx === 0);
      }
    });

    if (terms.length === 0 && DIAGRAMS[0]) {
      updateDiagramQuickBarActive(DIAGRAMS[0].lectureId);
    } else {
      updateDiagramQuickBarActive(null);
    }

    const emptyEl = document.getElementById("diag-empty-state");
    if (emptyEl) emptyEl.hidden = visibleCount > 0;
    if (els.diagVisibleCount) {
      els.diagVisibleCount.textContent = `Showing ${visibleCount} of ${totalCount} diagrams`;
    }
  }

  /* ---------- Render Context-Aware Sidebar ---------- */
  function renderSidebar() {
    if (state.activeTab === "theory") {
      els.sidebarHeading.textContent = "Lectures (1 to 12)";
      els.sidebarList.innerHTML = THEORY.map((lec) => {
        const expanded = state.expandedLectures.has(lec.id);
        const subId = `sub-${lec.id}`;
        const subHtml = lec.topics
          .map(
            (t) =>
              `<li><a class="sidebar-sublink" href="#${escapeHtml(t.id)}" data-target-id="${escapeHtml(t.id)}">${escapeHtml(t.id)}: ${escapeHtml(t.title)}</a></li>`
          )
          .join("");
        return `
          <div class="sidebar-group">
            <div class="sidebar-lecture-row">
              <a class="sidebar-lecture-link" href="#${escapeHtml(lec.id)}" data-lecture-nav="${escapeHtml(lec.id)}">${escapeHtml(lec.number)}: ${escapeHtml(lec.title)}</a>
              <button type="button" class="sidebar-expand-btn" aria-expanded="${expanded ? "true" : "false"}" aria-controls="${subId}" data-toggle-lec="${escapeHtml(lec.id)}" aria-label="Toggle subtopics for ${escapeHtml(lec.number)}">${expanded ? "[-]" : "[+]"}</button>
            </div>
            <ul id="${subId}" class="sidebar-sublist" ${expanded ? "" : "hidden"}>${subHtml}</ul>
          </div>
        `;
      }).join("");
    } else if (state.activeTab === "differences") {
      els.sidebarHeading.textContent = "Comparison Index (33)";
      els.sidebarList.innerHTML = DIFFERENCES.map((grp) => {
        const subHtml = grp.items
          .map(
            (item) =>
              `<li><a class="sidebar-sublink" href="#${escapeHtml(item.id)}" data-open-cmp="${escapeHtml(item.id)}">${escapeHtml(item.title)}</a></li>`
          )
          .join("");
        return `
          <div class="sidebar-group">
            <a class="sidebar-lecture-link" href="#${escapeHtml(grp.groupId)}">${escapeHtml(grp.groupTitle)}</a>
            <ul class="sidebar-sublist">${subHtml}</ul>
          </div>
        `;
      }).join("");
    } else if (state.activeTab === "numericals") {
      els.sidebarHeading.textContent = "Formulas & Numericals";
      const modHtml = NUMERICALS.modules
        .map(
          (m) =>
            `<div class="sidebar-group"><a class="sidebar-lecture-link" href="#${escapeHtml(m.id)}">${escapeHtml(m.id)}: ${escapeHtml(m.title)}</a></div>`
        )
        .join("");
      els.sidebarList.innerHTML = `
        <div class="sidebar-group">
          <a class="sidebar-lecture-link" href="#master-cheatsheet">Master Formula Cheat Sheet</a>
        </div>
        ${modHtml}
      `;
    } else {
      const totalDiag = DIAGRAMS.reduce((acc, g) => acc + g.items.length, 0);
      els.sidebarHeading.textContent = `Diagrams (${totalDiag})`;
      els.sidebarList.innerHTML = DIAGRAMS.map((grp) => {
        const expanded = state.expandedDiagramLectures.has(grp.lectureId);
        const subId = `sub-${grp.lectureId}`;
        const subHtml = grp.items
          .map(
            (item) =>
              `<li><a class="sidebar-sublink" href="#${escapeHtml(item.id)}" data-diag-target="${escapeHtml(item.id)}">${escapeHtml(item.title)}</a></li>`
          )
          .join("");
        return `
          <div class="sidebar-group">
            <div class="sidebar-lecture-row">
              <a class="sidebar-lecture-link" href="#${escapeHtml(grp.lectureId)}" data-diag-lecture-nav="${escapeHtml(grp.lectureId)}">${escapeHtml(grp.lectureLabel)} (${grp.items.length})</a>
              <button type="button" class="sidebar-expand-btn" aria-expanded="${expanded ? "true" : "false"}" aria-controls="${subId}" data-toggle-diag-lec="${escapeHtml(grp.lectureId)}" aria-label="Toggle diagrams for ${escapeHtml(grp.lectureLabel)}">${expanded ? "[-]" : "[+]"}</button>
            </div>
            <ul id="${subId}" class="sidebar-sublist" ${expanded ? "" : "hidden"}>${subHtml}</ul>
          </div>
        `;
      }).join("");
    }
  }

  /* ---------- Build Global Search Index across All 3 Tabs ---------- */
  function buildSearchIndex() {
    const idx = [];

    THEORY.forEach((lec) => {
      lec.topics.forEach((t) => {
        const text = [
          lec.number,
          lec.title,
          t.id,
          t.title,
          t.slideRefs,
          t.definition,
          t.romanUrdu,
          t.analogy,
          t.keyPoints.join(" "),
          t.examTip,
          t.commonMistakes
        ].join(" ");
        idx.push({
          tab: "theory",
          tabLabel: "Theory & Notes",
          sourceLabel: `${lec.number} | ${t.slideRefs}`,
          targetId: t.id,
          lectureId: lec.id,
          title: `${t.id}: ${t.title}`,
          snippet: t.definition,
          haystack: text.toLowerCase()
        });
      });
    });

    DIFFERENCES.forEach((grp) => {
      grp.items.forEach((item) => {
        const text = [
          grp.groupTitle,
          item.title,
          item.lectureRef,
          item.headers.join(" "),
          item.rows.flat().join(" "),
          item.romanUrduTakeaway
        ].join(" ");
        idx.push({
          tab: "differences",
          tabLabel: "Differences",
          sourceLabel: `${grp.groupTitle} | ${item.lectureRef}`,
          targetId: item.id,
          title: item.title,
          snippet: item.romanUrduTakeaway,
          haystack: text.toLowerCase()
        });
      });
    });

    NUMERICALS.cheatSheet.forEach((cat) => {
      cat.formulas.forEach((f) => {
        const cleanFormula = stripLatex(f.formula);
        const cleanPurpose = stripLatex(f.purpose);
        const cleanCond = stripLatex(f.condition);
        idx.push({
          tab: "numericals",
          tabLabel: "Formulas & Numericals",
          sourceLabel: `Formula Cheat Sheet | ${cat.category}`,
          targetId: "master-cheatsheet",
          title: `${cleanPurpose}: ${cleanFormula}`,
          snippet: cleanCond,
          haystack: `${cat.category} ${cleanFormula} ${cleanPurpose} ${cleanCond}`.toLowerCase()
        });
      });
    });

    NUMERICALS.modules.forEach((m) => {
      const text = stripLatex([
        m.id,
        m.title,
        m.lectureRef,
        m.formulaLatex || m.formula || "",
        m.variables.join(" "),
        m.given,
        m.required,
        m.steps.join(" "),
        m.romanUrdu,
        m.practiceProblem
      ].join(" "));
      idx.push({
        tab: "numericals",
        tabLabel: "Formulas & Numericals",
        sourceLabel: `${m.id} | ${m.lectureRef}`,
        targetId: m.id,
        title: `${m.id}: ${m.title}`,
        snippet: m.workedExample.summary,
        haystack: text.toLowerCase()
      });
    });

    DIAGRAMS.forEach((grp) => {
      grp.items.forEach((item) => {
        const text = [
          grp.lectureLabel,
          item.title,
          item.slideRef,
          item.romanUrdu,
          item.keyTakeaway
        ].join(" ");
        idx.push({
          tab: "diagrams",
          tabLabel: "Diagrams",
          sourceLabel: item.slideRef,
          targetId: item.id,
          lectureId: grp.lectureId,
          title: item.title,
          snippet: item.romanUrdu,
          haystack: text.toLowerCase()
        });
      });
    });

    state.searchIndex = idx;
  }

  /* ---------- Tab Switching & Navigation ---------- */
  const TAB_LABELS = {
    theory: "Theory & Notes",
    differences: "Differences",
    numericals: "Formulas & Numericals",
    diagrams: "Diagrams"
  };

  function switchTab(tabName, skipScrollReset) {
    if (!els.panels[tabName]) return;
    state.activeTab = tabName;

    els.tabButtons.forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.tabIndex = active ? 0 : -1;
    });

    Object.keys(els.panels).forEach((key) => {
      els.panels[key].hidden = key !== tabName;
    });

    els.sectionIndicator.textContent = TAB_LABELS[tabName];
    closeMobileTools();
    renderSidebar();
    if (!skipScrollReset) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    updateReadingProgress();
  }

  function highlightAndJump(tabName, targetId, lectureId) {
    switchTab(tabName, true);

    if (tabName === "theory" && lectureId) {
      state.expandedLectures.add(lectureId);
      renderSidebar();
    }

    if (tabName === "differences") {
      const card = document.getElementById(targetId);
      if (card) {
        setComparisonOpen(card, true);
      }
    }

    if (tabName === "diagrams") {
      if (els.diagFilterInput && els.diagFilterInput.value.trim()) {
        els.diagFilterInput.value = "";
        filterDiagrams("");
      }
      if (lectureId) {
        const grp = document.getElementById(lectureId);
        if (grp) setDiagramGroupOpen(grp, true);
        state.expandedDiagramLectures.add(lectureId);
        renderSidebar();
        updateDiagramQuickBarActive(lectureId);
      }
    }

    requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (!target) return;
      document
        .querySelectorAll(".search-highlight")
        .forEach((el) => el.classList.remove("search-highlight"));
      target.classList.add("search-highlight");
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => target.classList.remove("search-highlight"), 3500);
    });
  }

  /* ---------- Search Handling ---------- */
  function performSearch(query) {
    const q = query.trim().toLowerCase();
    if (q.length < 2) {
      els.searchResults.hidden = true;
      els.globalSearch.setAttribute("aria-expanded", "false");
      return;
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const matches = state.searchIndex
      .filter((entry) => terms.every((term) => entry.haystack.includes(term)))
      .slice(0, 18);

    els.searchResults.hidden = false;
    els.globalSearch.setAttribute("aria-expanded", "true");

    if (matches.length === 0) {
      els.searchResults.innerHTML = `<div class="search-empty">No matching topics, comparisons, or formulas found for "${escapeHtml(query)}".</div>`;
      return;
    }

    const itemsHtml = matches
      .map(
        (m, i) => `
        <button type="button" class="search-result-item" data-sr-idx="${i}">
          <span class="search-result-kicker">${escapeHtml(m.tabLabel)} | ${escapeHtml(m.sourceLabel)}</span>
          <span class="search-result-title">${escapeHtml(m.title)}</span>
          <span class="search-result-snippet">${escapeHtml(m.snippet.slice(0, 130))}${m.snippet.length > 130 ? "..." : ""}</span>
        </button>
      `
      )
      .join("");

    els.searchResults.innerHTML = `
      <div class="search-result-meta-bar">Showing ${matches.length} result${matches.length === 1 ? "" : "s"} across all tabs</div>
      ${itemsHtml}
    `;

    els.searchResults.querySelectorAll(".search-result-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hit = matches[Number(btn.dataset.srIdx)];
        els.searchResults.hidden = true;
        els.globalSearch.setAttribute("aria-expanded", "false");
        closeMobileSidebar();
        highlightAndJump(hit.tab, hit.targetId, hit.lectureId);
      });
    });
  }

  /* ---------- Expand/Collapse Comparisons ---------- */
  function setComparisonOpen(card, open) {
    const btn = card.querySelector(".comparison-toggle");
    const body = card.querySelector(".comparison-body");
    const lbl = card.querySelector(".toggle-state-label");
    if (!btn || !body) return;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    body.hidden = !open;
    if (lbl) lbl.textContent = open ? "Collapse" : "Expand";
  }

  function filterComparisons(query) {
    const q = query.trim().toLowerCase();
    const groups = els.differencesContainer.querySelectorAll(".diff-group");
    groups.forEach((grp) => {
      let visibleCount = 0;
      grp.querySelectorAll(".comparison-card").forEach((card) => {
        const match = !q || card.dataset.searchText.includes(q);
        card.hidden = !match;
        if (match) {
          visibleCount++;
          if (q.length >= 2) setComparisonOpen(card, true);
        }
      });
      grp.hidden = visibleCount === 0;
    });
  }

  /* ---------- Theme Persistence ---------- */
  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem("cen451-theme") || "light";
    } catch (e) {
      saved = "light";
    }
    applyTheme(saved === "dark" ? "dark" : "light");
  }

  function applyTheme(theme) {
    els.html.setAttribute("data-theme", theme);
    els.themeToggle.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    try {
      localStorage.setItem("cen451-theme", theme);
    } catch (e) {
      /* ignore storage restrictions */
    }
  }

  /* ---------- Collapsible Sidebar (Desktop & Mobile) ---------- */
  function isMobileViewport() {
    return window.innerWidth <= 860;
  }

  function updateSidebarToggleLabel() {
    if (!els.sidebarToggle) return;
    if (isMobileViewport()) {
      const isOpen = els.sidebar.classList.contains("open");
      els.sidebarToggle.textContent = isOpen ? "Close Contents" : "Contents";
      els.sidebarToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    } else {
      const collapsed = els.body.classList.contains("sidebar-collapsed");
      els.sidebarToggle.textContent = collapsed ? "Show Sidebar" : "Hide Sidebar";
      els.sidebarToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
    }
  }

  function initSidebarState() {
    let saved = "expanded";
    try {
      saved = localStorage.getItem("cen451-sidebar") || "expanded";
    } catch (e) {
      saved = "expanded";
    }
    if (saved === "collapsed") {
      els.body.classList.add("sidebar-collapsed");
    }
    updateSidebarToggleLabel();
  }

  function toggleSidebar() {
    if (isMobileViewport()) {
      if (els.sidebar.classList.contains("open")) {
        closeMobileSidebar();
      } else {
        openMobileSidebar();
      }
      return;
    }
    const collapsed = els.body.classList.toggle("sidebar-collapsed");
    try {
      localStorage.setItem("cen451-sidebar", collapsed ? "collapsed" : "expanded");
    } catch (e) {
      /* ignore storage restrictions */
    }
    updateSidebarToggleLabel();
  }

  function openMobileSidebar() {
    els.sidebar.classList.add("open");
    els.sidebarBackdrop.hidden = false;
    updateSidebarToggleLabel();
  }

  function closeMobileSidebar() {
    els.sidebar.classList.remove("open");
    els.sidebarBackdrop.hidden = true;
    updateSidebarToggleLabel();
  }

  /* ---------- Smart Auto-Compact Sticky Header on Scroll ---------- */
  let lastScrollY = 0;

  function syncHeaderMetrics() {
    if (!els.siteHeader || !els.headerTop) return;
    const topHeight = els.headerTop.offsetHeight || 42;
    const padTop = 7;
    els.siteHeader.style.setProperty("--header-hide-offset", `-${topHeight + padTop}px`);
  }

  function updateHeaderCompactOnScroll() {
    if (!els.siteHeader) return;
    const y = window.scrollY || document.documentElement.scrollTop;
    if (
      els.siteHeader.classList.contains("tools-open") ||
      !els.searchResults.hidden ||
      document.activeElement === els.globalSearch
    ) {
      els.siteHeader.classList.remove("header-compact");
      lastScrollY = y;
      return;
    }
    if (y <= 60) {
      els.siteHeader.classList.remove("header-compact");
    } else if (y > lastScrollY + 14 && y > 110) {
      els.siteHeader.classList.add("header-compact");
    } else if (y < lastScrollY - 14) {
      els.siteHeader.classList.remove("header-compact");
    }
    lastScrollY = y;
  }

  function closeMobileTools() {
    if (!els.siteHeader || !els.mobileToolsToggle) return;
    els.siteHeader.classList.remove("tools-open");
    els.mobileToolsToggle.setAttribute("aria-expanded", "false");
    els.mobileToolsToggle.textContent = "Tools";
    syncHeaderMetrics();
  }

  /* ---------- Reading Progress & Scroll Highlighting ---------- */
  function updateReadingProgress() {
    updateHeaderCompactOnScroll();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    els.progressBar.style.width = `${pct.toFixed(1)}%`;

    if (state.activeTab === "theory") {
      const lectures = els.theoryContainer.querySelectorAll(".lecture-block");
      let currentId = THEORY[0] ? THEORY[0].id : null;
      lectures.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160) {
          currentId = sec.id;
        }
      });
      if (currentId) {
        els.sidebarList.querySelectorAll(".sidebar-lecture-link").forEach((a) => {
          a.classList.toggle("active", a.dataset.lectureNav === currentId);
        });
      }
    } else if (state.activeTab === "diagrams" && els.diagramsContainer) {
      const groups = els.diagramsContainer.querySelectorAll(".diagram-group:not([hidden])");
      let currentId = groups[0] ? groups[0].id : null;
      groups.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160) {
          currentId = sec.id;
        }
      });
      if (currentId) {
        els.sidebarList.querySelectorAll(".sidebar-lecture-link").forEach((a) => {
          a.classList.toggle("active", a.dataset.diagLectureNav === currentId);
        });
      }
    }
  }

  /* ---------- Wire Events ---------- */
  function bindEvents() {
    // Primary Tabs (Click + Keyboard Arrow Navigation)
    els.tabButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const next = (idx + dir + els.tabButtons.length) % els.tabButtons.length;
          els.tabButtons[next].focus();
          switchTab(els.tabButtons[next].dataset.tab);
        }
      });
    });

    // Mobile Tools Drawer Toggle
    if (els.mobileToolsToggle && els.siteHeader) {
      els.mobileToolsToggle.addEventListener("click", () => {
        const open = els.siteHeader.classList.toggle("tools-open");
        els.mobileToolsToggle.setAttribute("aria-expanded", open ? "true" : "false");
        els.mobileToolsToggle.textContent = open ? "Close" : "Tools";
        if (open) {
          els.siteHeader.classList.remove("header-compact");
        }
        syncHeaderMetrics();
      });
    }

    // Theme Toggle
    els.themeToggle.addEventListener("click", () => {
      const current = els.html.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    // Revision Focus Toggle
    els.revisionToggle.addEventListener("click", () => {
      const active = els.body.classList.toggle("revision-focus");
      els.revisionToggle.setAttribute("aria-pressed", active ? "true" : "false");
      els.revisionToggle.textContent = active ? "Revision Focus: On" : "Revision Focus: Off";
    });

    // Print Controls
    els.printSolutionsCheckbox.addEventListener("change", () => {
      els.body.classList.toggle("print-include-solutions", els.printSolutionsCheckbox.checked);
    });
    els.printTrigger.addEventListener("click", () => window.print());

    // Global Search
    els.globalSearch.addEventListener("input", (e) => performSearch(e.target.value));
    els.globalSearch.addEventListener("focus", (e) => {
      if (e.target.value.trim().length >= 2) performSearch(e.target.value);
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrapper")) {
        els.searchResults.hidden = true;
        els.globalSearch.setAttribute("aria-expanded", "false");
      }
    });

    // Global Keyboard Shortcuts ('/' focuses search, '[' toggles sidebar, Escape closes search & drawer)
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        els.globalSearch.focus();
      } else if (e.key === "[" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        toggleSidebar();
      } else if (e.key === "Escape") {
        els.searchResults.hidden = true;
        els.globalSearch.setAttribute("aria-expanded", "false");
        closeMobileSidebar();
        closeMobileTools();
      }
    });

    // Sidebar Interactions (delegated)
    els.sidebarList.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-toggle-lec]");
      if (toggleBtn) {
        const lecId = toggleBtn.dataset.toggleLec;
        const sub = document.getElementById(`sub-${lecId}`);
        if (state.expandedLectures.has(lecId)) {
          state.expandedLectures.delete(lecId);
          sub.hidden = true;
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.textContent = "[+]";
        } else {
          state.expandedLectures.add(lecId);
          sub.hidden = false;
          toggleBtn.setAttribute("aria-expanded", "true");
          toggleBtn.textContent = "[-]";
        }
        return;
      }

      const diagToggleBtn = e.target.closest("[data-toggle-diag-lec]");
      if (diagToggleBtn) {
        const lecId = diagToggleBtn.dataset.toggleDiagLec;
        const sub = document.getElementById(`sub-${lecId}`);
        if (state.expandedDiagramLectures.has(lecId)) {
          state.expandedDiagramLectures.delete(lecId);
          sub.hidden = true;
          diagToggleBtn.setAttribute("aria-expanded", "false");
          diagToggleBtn.textContent = "[+]";
        } else {
          state.expandedDiagramLectures.add(lecId);
          sub.hidden = false;
          diagToggleBtn.setAttribute("aria-expanded", "true");
          diagToggleBtn.textContent = "[-]";
        }
        return;
      }

      const diagLink = e.target.closest("[data-diag-target]");
      if (diagLink) {
        if (els.diagFilterInput && els.diagFilterInput.value.trim()) {
          els.diagFilterInput.value = "";
          filterDiagrams("");
        }
        const card = document.getElementById(diagLink.dataset.diagTarget);
        if (card && card.dataset.diagLecture) {
          const grp = document.getElementById(card.dataset.diagLecture);
          if (grp) setDiagramGroupOpen(grp, true);
          updateDiagramQuickBarActive(card.dataset.diagLecture);
        }
        closeMobileSidebar();
        return;
      }

      const diagLecLink = e.target.closest("[data-diag-lecture-nav]");
      if (diagLecLink) {
        e.preventDefault();
        switchDiagramLecture(diagLecLink.dataset.diagLectureNav);
        closeMobileSidebar();
        return;
      }

      const cmpLink = e.target.closest("[data-open-cmp]");
      if (cmpLink) {
        const card = document.getElementById(cmpLink.dataset.openCmp);
        if (card) setComparisonOpen(card, true);
        closeMobileSidebar();
        return;
      }

      if (e.target.closest("a")) {
        closeMobileSidebar();
      }
    });

    // Collapsible Sidebar (Desktop & Mobile Drawer)
    els.sidebarToggle.addEventListener("click", toggleSidebar);
    els.mobileNavClose.addEventListener("click", closeMobileSidebar);
    els.sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    // Theory Checkpoints (delegated)
    els.theoryContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".checkpoint-toggle-btn");
      if (!btn) return;
      const target = document.getElementById(btn.getAttribute("aria-controls"));
      const open = target.hidden;
      target.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Hide Answer" : "Show Answer";
    });

    // Differences Accordion + Filter + Expand/Collapse All
    els.differencesContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".comparison-toggle");
      if (!btn) return;
      const card = btn.closest(".comparison-card");
      const currentlyOpen = btn.getAttribute("aria-expanded") === "true";
      setComparisonOpen(card, !currentlyOpen);
    });

    els.diffFilterInput.addEventListener("input", (e) => filterComparisons(e.target.value));
    if (els.diagFilterInput) {
      els.diagFilterInput.addEventListener("input", (e) => filterDiagrams(e.target.value));
    }
    if (els.diagQuickBar) {
      els.diagQuickBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-diag-switch]");
        if (!btn) return;
        switchDiagramLecture(btn.dataset.diagSwitch);
      });
    }
    if (els.diagramsContainer) {
      els.diagramsContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".diagram-group-toggle");
        if (!btn) return;
        const grp = btn.closest(".diagram-group");
        const currentlyOpen = btn.getAttribute("aria-expanded") === "true";
        setDiagramGroupOpen(grp, !currentlyOpen);
      });
    }
    if (els.diagExpandAll) {
      els.diagExpandAll.addEventListener("click", () => {
        els.diagramsContainer
          .querySelectorAll(".diagram-group")
          .forEach((g) => setDiagramGroupOpen(g, true));
        updateDiagramQuickBarActive(null);
      });
    }
    if (els.diagCollapseAll) {
      els.diagCollapseAll.addEventListener("click", () => {
        els.diagramsContainer
          .querySelectorAll(".diagram-group")
          .forEach((g) => setDiagramGroupOpen(g, false));
        updateDiagramQuickBarActive(null);
      });
    }
    window.addEventListener("beforeprint", () => {
      document.querySelectorAll(".diagram-img").forEach((img) => {
        img.loading = "eager";
      });
    });
    els.diffExpandAll.addEventListener("click", () => {
      els.differencesContainer
        .querySelectorAll(".comparison-card")
        .forEach((c) => setComparisonOpen(c, true));
    });
    els.diffCollapseAll.addEventListener("click", () => {
      els.differencesContainer
        .querySelectorAll(".comparison-card")
        .forEach((c) => setComparisonOpen(c, false));
    });

    // Numericals Solution Toggles (Individual + All)
    els.numericalsContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".solution-toggle-btn");
      if (!btn) return;
      const sol = document.getElementById(btn.getAttribute("aria-controls"));
      const open = sol.hidden;
      sol.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Hide Solution" : "Show Solution";
    });

    els.numShowAll.addEventListener("click", () => {
      els.numericalsContainer.querySelectorAll(".solution-toggle-btn").forEach((btn) => {
        const sol = document.getElementById(btn.getAttribute("aria-controls"));
        sol.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        btn.textContent = "Hide Solution";
      });
    });

    els.numHideAll.addEventListener("click", () => {
      els.numericalsContainer.querySelectorAll(".solution-toggle-btn").forEach((btn) => {
        const sol = document.getElementById(btn.getAttribute("aria-controls"));
        sol.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Show Solution";
      });
    });

    // Scroll Progress & Responsive Sidebar Label
    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    window.addEventListener("resize", () => {
      syncHeaderMetrics();
      updateReadingProgress();
      updateSidebarToggleLabel();
    });
  }

  /* ---------- Bootstrap ---------- */
  function init() {
    initTheme();
    initSidebarState();
    renderTheory();
    renderDifferences();
    renderNumericals();
    renderDiagrams();
    renderLatexIn(document.getElementById("main-content"));
    buildSearchIndex();
    renderSidebar();
    bindEvents();
    syncHeaderMetrics();
    updateReadingProgress();
  }

  init();
})();
