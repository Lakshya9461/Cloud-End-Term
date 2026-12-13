/* ==========================================================================
   Cloud Computing Study Atlas - Interactive Application Engine
   ========================================================================== */
(function () {
  'use strict';

  const D = window.CLOUD_DATA;
  const UNITS = [D.unit3, D.unit4, D.unit5];
  const ALL_TOPICS = UNITS.flatMap((u) => u.topics.map((t) => ({ ...t, unitId: u.id, unitNumber: u.number })));

  const STORAGE_KEYS = {
    DONE: 'cloud_atlas_done_v1',
    THEME: 'cloud_atlas_theme_v1',
    DEPTH: 'cloud_atlas_depth_v1',
    QUICK: 'cloud_atlas_quick_v1',
    HIDE_ANS: 'cloud_atlas_hide_ans_v1',
    WORLD: 'cloud_atlas_world_v1',
    SUBJ_SCORE: 'cloud_atlas_subj_score_v1',
    MOCK_ANS: 'cloud_atlas_mock_ans_v1',
    LANG: 'cloud_atlas_lang_v1',
    SLIDE_MODE: 'cloud_atlas_slide_v1'
  };

  function safeGet(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch { return fallback; }
  }
  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch { /* ignore private mode quota */ }
  }
  function safeJson(key, fallback) {
    try {
      const parsed = JSON.parse(safeGet(key, 'null'));
      return parsed !== null && typeof parsed === 'object' ? parsed : fallback;
    } catch { return fallback; }
  }

  const state = {
    view: 'home',
    highYieldOnly: false,
    depth: safeGet(STORAGE_KEYS.DEPTH, 'detailed'), // 'beginner' | 'detailed'
    quickRev: safeGet(STORAGE_KEYS.QUICK, 'false') === 'true',
    hideAns: safeGet(STORAGE_KEYS.HIDE_ANS, 'false') === 'true',
    theme: safeGet(STORAGE_KEYS.THEME, 'light'),
    world: safeGet(STORAGE_KEYS.WORLD, 'swiss'),
    lang: safeGet(STORAGE_KEYS.LANG, 'hinglish'), // 'hinglish' | 'en'
    slideMode: safeGet(STORAGE_KEYS.SLIDE_MODE, 'true') !== 'false',
    presentMode: false,
    slideIdx: { unit3: 0, unit4: 0, unit5: 0 },
    slideTab: 'concept', // 'concept' | 'tech' | 'memory' | 'exam'
    done: new Set(Array.isArray(safeJson(STORAGE_KEYS.DONE, [])) ? safeJson(STORAGE_KEYS.DONE, []) : []),
    flashIdx: 0,
    flashUnit: 'ALL',
    flashFlipped: false,
    refTab: 'definitions',
    subjUnit: 'ALL',
    subjMarks: 'twoMark',
    subjMode: 'subjective', // 'subjective' | 'mcq'
    subjRevealed: {},
    subjSelfScore: safeJson(STORAGE_KEYS.SUBJ_SCORE, {}),
    mockFilter: 'ALL',
    mockAnswers: safeJson(STORAGE_KEYS.MOCK_ANS, {}),
    csFilter: 'ALL',
    searchFocusIdx: -1
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const WORLD_LABELS = { swiss: 'Swiss', tokyo: 'Tokyo', blueprint: 'Blueprint', midnight: 'Midnight' };

  function t(enText, hiText) {
    return state.lang === 'hinglish' ? hiText : enText;
  }

  function getUnitContent(unit) {
    const hi = state.lang === 'hinglish' ? D.hinglish?.units?.[unit.id] : null;
    if (!hi) return unit;
    return { ...unit, title: hi.title || unit.title, overview: hi.overview || unit.overview };
  }

  function getTopicContent(topic) {
    const hi = state.lang === 'hinglish' ? D.hinglish?.topics?.[topic.id] : null;
    if (!hi) return topic;
    return {
      ...topic,
      eli5: hi.eli5 || topic.eli5,
      beginner: hi.beginner || topic.beginner,
      analogy: hi.analogy || topic.analogy,
      memoryTrick: hi.memoryTrick || topic.memoryTrick,
      mistakes: hi.mistakes || topic.mistakes
    };
  }

  /* ---------- Theme & Mode Sync ---------- */
  function applyModes() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-world', state.world);
    $('#themeIcon').innerHTML = state.theme === 'dark' ? '&#9788;' : '&#9790;';
    const lbl = $('#activeThemeLabel');
    if (lbl) lbl.textContent = WORLD_LABELS[state.world] || 'Swiss';
    $$('.theme-opt').forEach((btn) => {
      const isAct = btn.dataset.world === state.world;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-checked', String(isAct));
    });

    $('#modeDepthLabel').textContent = state.depth === 'beginner' ? 'Beginner' : 'Detailed';
    $('#modeDepthBtn').title = state.depth === 'beginner' ? 'Beginner view active - switch to Detailed view' : 'Detailed view active - switch to Beginner view';
    $('#modeDepthBtn').classList.toggle('active', state.depth === 'beginner');
    $('#modeDepthBtn').setAttribute('aria-pressed', String(state.depth === 'beginner'));

    const langBtn = $('#modeLangBtn');
    const langLbl = $('#modeLangLabel');
    if (langBtn && langLbl) {
      langLbl.textContent = state.lang === 'hinglish' ? 'Hinglish' : 'English';
      langBtn.classList.toggle('active', state.lang === 'hinglish');
      langBtn.setAttribute('aria-pressed', String(state.lang === 'hinglish'));
    }

    document.body.classList.toggle('quick-rev', state.quickRev);
    document.body.classList.toggle('present-mode', state.presentMode);
    $('#modeRevBtn').classList.toggle('active', state.quickRev);
    $('#modeRevBtn').setAttribute('aria-pressed', String(state.quickRev));

    $('#modeHideAnsBtn').classList.toggle('active', state.hideAns);
    $('#modeHideAnsBtn').setAttribute('aria-pressed', String(state.hideAns));
    $$('.exam-body').forEach((el) => el.classList.toggle('hidden-ans', state.hideAns));

    $$('.tech-details[data-depth-toggle]').forEach((det) => {
      if (state.depth === 'beginner') det.removeAttribute('open');
      else det.setAttribute('open', '');
    });
  }

  function updateProgressUI() {
    const total = ALL_TOPICS.length;
    const doneCount = ALL_TOPICS.filter((t) => state.done.has(t.id)).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    $('#overallPct').textContent = `${pct}%`;
    $('#overallBar').style.width = `${pct}%`;

    const unitPct = (unit) => {
      const d = unit.topics.filter((t) => state.done.has(t.id)).length;
      return Math.round((d / unit.topics.length) * 100);
    };
    $('#u3Pct').textContent = `${unitPct(D.unit3)}%`;
    $('#u4Pct').textContent = `${unitPct(D.unit4)}%`;
    $('#u5Pct').textContent = `${unitPct(D.unit5)}%`;
  }

  function saveDone() {
    safeSet(STORAGE_KEYS.DONE, JSON.stringify([...state.done]));
    updateProgressUI();
    renderSidebar();
  }

  /* ---------- Sidebar Navigation ---------- */
  const NAV_GROUPS = [
    {
      label: 'Study',
      items: [
        { id: 'home', label: 'Course Overview' },
        { id: 'unit3', label: 'Unit 3: Architecture & Models', unit: D.unit3 },
        { id: 'unit4', label: 'Unit 4: Virtualization & Cloud-Native', unit: D.unit4 },
        { id: 'unit5', label: 'Unit 5: Storage, Security & Apps', unit: D.unit5 }
      ]
    },
    {
      label: 'Reference',
      items: [
        { id: 'reference', label: 'Reference Hub' },
        { id: 'cheatsheets', label: 'Unit Cheat Sheets' }
      ]
    },
    {
      label: 'Subjective Exam Prep',
      items: [
        { id: 'exam-bank', label: 'Exam Q&A Bank (2/5/10M)' },
        { id: 'flashcards', label: 'Flashcards' },
        { id: 'cases', label: 'Case-Based Scenarios' },
        { id: 'mock-test', label: 'Subjective Mock Paper' }
      ]
    }
  ];

  function renderSidebar() {
    const nav = $('#sidebarNav');
    nav.innerHTML = NAV_GROUPS.map((grp) => {
      const itemsHtml = grp.items.map((item) => {
        const active = state.view === item.id ? 'active' : '';
        let subHtml = '';
        if (item.unit && state.view === item.id) {
          const curTopics = state.highYieldOnly ? item.unit.topics.filter((tp) => tp.highYield) : item.unit.topics;
          const activeTopic = state.slideMode ? curTopics[state.slideIdx[item.id] || 0] : null;
          subHtml = `<div class="nav-sublist">${item.unit.topics
            .map((tp) => {
              const isDone = state.done.has(tp.id) ? 'done' : '';
              const isCur = activeTopic && activeTopic.id === tp.id ? 'current-slide' : '';
              const short = tp.title.replace(/^\d+\.\s*/, '').slice(0, 34);
              return `<button class="nav-subbtn ${isDone} ${isCur}" data-scroll="${tp.id}"><span>${short}</span><span class="nav-dot"></span></button>`;
            })
            .join('')}</div>`;
        }
        return `<button class="nav-btn ${active}" data-view="${item.id}" ${active ? 'aria-current="page"' : ''}><span>${item.label}</span></button>${subHtml}`;
      }).join('');
      return `<div class="nav-group"><div class="nav-group-label">${grp.label}</div>${itemsHtml}</div>`;
    }).join('');
  }

  function closeMobileSidebar() {
    $('#sidebar')?.classList.remove('open');
    $('#sidebarBackdrop')?.classList.remove('open');
  }

  function navigateTo(viewId, scrollTopicId = null, updateHash = true) {
    state.view = viewId;
    if (viewId === 'cases') state.subjMode = 'cases';
    else if (viewId === 'mock-test' && state.subjMode === 'cases') state.subjMode = 'subjective';

    if (scrollTopicId && (viewId === 'unit3' || viewId === 'unit4' || viewId === 'unit5')) {
      const unitObj = D[viewId];
      if (unitObj) {
        let list = state.highYieldOnly ? unitObj.topics.filter((tp) => tp.highYield) : unitObj.topics;
        let idx = list.findIndex((tp) => tp.id === scrollTopicId);
        if (idx === -1 && state.highYieldOnly) {
          state.highYieldOnly = false;
          idx = unitObj.topics.findIndex((tp) => tp.id === scrollTopicId);
        }
        if (idx >= 0) state.slideIdx[viewId] = idx;
      }
    }

    if (updateHash) {
      const newHash = scrollTopicId ? `#${viewId}/${scrollTopicId}` : `#${viewId}`;
      if (location.hash !== newHash) history.pushState(null, '', newHash);
    }
    renderSidebar();
    renderMain();
    if (scrollTopicId && !state.slideMode) {
      requestAnimationFrame(() => {
        const el = document.getElementById(scrollTopicId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    closeMobileSidebar();
  }

  /* ---------- Interactive Diagram Renderer ---------- */
  function renderDiagramBox(diagramId) {
    const diag = D.diagrams.find((d) => d.id === diagramId);
    if (!diag) return '';
    return `
      <div class="diagram-box" data-diag="${diag.id}" id="diag-box-${diag.id}">
        <div class="diagram-header">
          <div class="diagram-title">${diag.title}</div>
          <div class="diagram-hint">${diag.caption}</div>
        </div>
        <div class="diagram-svg-wrap">${diag.svg}</div>
        <div class="diagram-inspector" id="insp-${diag.id}">
          <strong>Inspector:</strong> Select any component in the diagram to inspect its technical role and exam details.
        </div>
      </div>
    `;
  }

  /* ---------- Topic Block Renderer ---------- */
  function renderTopic(rawTopic) {
    const topic = getTopicContent(rawTopic);
    const isDone = state.done.has(topic.id);
    const yieldClass = topic.highYield ? 'high-yield' : '';
    const detailsOpen = state.depth === 'detailed' ? 'open' : '';
    const hideClass = state.hideAns ? 'hidden-ans' : '';

    return `
      <article class="topic-block ${yieldClass}" id="${topic.id}">
        <div class="topic-head">
          <div>
            <div class="topic-tags">
              <span class="tag source">${topic.source}</span>
              ${topic.highYield ? '<span class="tag yield">High-Yield Exam Topic</span>' : ''}
            </div>
            <h2 class="topic-title">${topic.title}</h2>
          </div>
          <button class="complete-check ${isDone ? 'checked' : ''}" data-toggle-done="${topic.id}">
            ${isDone ? '&#10003; Completed' : 'Mark Complete'}
          </button>
        </div>

        <div class="callout eli5">
          <div class="callout-label">${t("Explain Like I'm 5 (ELI5)", "Asaan Bhasha (ELI5)")}</div>
          <div>${topic.eli5 || ''}</div>
        </div>

        <p class="prose-long">${topic.beginner}</p>

        ${topic.links && topic.links.length ? `
          <div class="resource-links">
            <span class="resource-links-label">Learn More:</span>
            ${topic.links.map((l) => `<a class="res-pill" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} &#8599;</a>`).join('')}
          </div>
        ` : ''}

        <div class="callout definition">
          <div class="callout-label">Core Definition</div>
          <div>${topic.definition}</div>
        </div>

        <div class="callout analogy">
          <div class="callout-label">Real-World Analogy</div>
          <div>${topic.analogy}</div>
        </div>

        <details class="tech-details" data-depth-toggle ${detailsOpen}>
          <summary>Technical Deep-Dive, Architecture &amp; Comparisons</summary>
          <div class="tech-details-body">${topic.technical}</div>
        </details>

        ${topic.diagramId ? renderDiagramBox(topic.diagramId) : ''}

        <div class="callout memory">
          <div class="callout-label">${t("How to Remember This (Mnemonic &amp; Shortcuts)", "Yaad Rakhne ki Trick (Mnemonic &amp; Shortcuts)")}</div>
          <div>${topic.memoryTrick}</div>
        </div>

        <div class="callout mistake">
          <div class="callout-label">${t("Common Exam Mistake to Avoid", "Exam Mein Yeh Galti Mat Karna")}</div>
          <div>${topic.mistakes}</div>
        </div>

        <div class="exam-drawer" data-exam-box="${topic.id}">
          <div class="exam-drawer-bar">
            <div class="exam-tabs">
              <button class="exam-tab active" data-etab="twoMark">2-Mark Answer</button>
              <button class="exam-tab" data-etab="fiveMark">5-Mark Answer</button>
              <button class="exam-tab" data-etab="tenMark">10-Mark Answer</button>
            </div>
            <button class="btn" data-toggle-single-ans="${topic.id}" style="padding:0.25rem 0.6rem;font-size:0.75rem;">
              Reveal / Blur
            </button>
          </div>
          <div class="exam-body ${hideClass}">
            <div class="exam-answer-content" data-econtent="${topic.id}">${topic.exam.twoMark}</div>
            <div class="exam-keywords">
              ${topic.exam.keywords.map((k) => `<span class="kw-chip">${k}</span>`).join('')}
            </div>
          </div>
        </div>

        ${topic.mcq ? `<details class="tech-details"><summary>Quick Concept Check (Optional)</summary><div class="tech-details-body">${renderInlineMCQ(topic.id, topic.mcq)}</div></details>` : ''}
      </article>
    `;
  }

  function renderInlineMCQ(id, mcq) {
    return `
      <div class="quiz-card" data-quiz="${id}" style="margin:0.75rem 0 0;border:none;padding:0.5rem 0 0;">
        <div class="quiz-q">${mcq.question}</div>
        <div class="quiz-options">
          ${mcq.options
            .map((opt, idx) => `<button class="quiz-opt" data-opt="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>`)
            .join('')}
        </div>
        <div class="quiz-feedback" style="display:none;"></div>
      </div>
    `;
  }

  /* ---------- View Renderers ---------- */
  function renderHome() {
    const total = ALL_TOPICS.length;
    const done = ALL_TOPICS.filter((t) => state.done.has(t.id)).length;
    const nextTopic = ALL_TOPICS.find((t) => !state.done.has(t.id)) || ALL_TOPICS[0];
    return `
      <header class="page-header">
        <h1 class="page-title">Master Cloud Computing - Units 3, 4 &amp; 5</h1>
        <p class="page-lead">
          Theory &amp; subjective exam atlas built strictly from <code>Unit 3.pdf</code>, <code>Unit 4.pdf</code>, <code>Unit 5.pdf</code>, and Lectures 5, 6, and 9. Units 1 and 2 are excluded.
        </p>
      </header>

      <div class="overview-hero">
        <div class="overview-panel">
          <h3 style="margin-top:0;font-family:var(--font-display);">Study Workflow for Theory Exams</h3>
          <ul style="padding-left:1.2rem;margin-bottom:1rem;">
            <li><strong>Beginner vs. Detailed:</strong> Collapse technical tables on your first pass, then expand for full exam depth.</li>
            <li><strong>Quick Revision:</strong> Strips long prose to show definitions, mnemonics, and 2/5/10-mark answers.</li>
            <li><strong>Blur Answers:</strong> Blurs model answers and keywords so you can practice writing or reciting before peeking.</li>
            <li><strong>Subjective Mock Paper:</strong> Practice 2-mark, 5-mark, and 10-mark theory questions with keyword checklists.</li>
          </ul>
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
            <button class="btn btn-primary" data-jump-unit="${nextTopic.unitId}" data-jump-topic="${nextTopic.id}">
              ${done === 0 ? 'Start Unit 3' : done === total ? 'Review from Start' : 'Continue Studying'}
            </button>
            <button class="btn" data-view="mock-test">Subjective Mock Paper</button>
            <button class="btn" data-ref-tab="syllabus">Syllabus Checklist</button>
          </div>
        </div>
        <div class="overview-panel">
          <h3 style="margin-top:0;font-family:var(--font-display);">Unit-by-Unit Readiness</h3>
          <div style="display:flex;flex-direction:column;gap:0.7rem;margin:0.75rem 0 1rem;">
            ${UNITS.map((u) => {
              const uDone = u.topics.filter((t) => state.done.has(t.id)).length;
              const uPct = Math.round((uDone / u.topics.length) * 100);
              return `<div><div style="display:flex;justify-content:space-between;font-size:0.84rem;margin-bottom:0.2rem;"><strong>${u.number}</strong><span>${uDone}/${u.topics.length} (${uPct}%)</span></div><div class="progress-bar"><div class="progress-bar-fill" style="width:${uPct}%"></div></div></div>`;
            }).join('')}
          </div>
          <p style="color:var(--ink-muted);font-size:0.84rem;margin:0;">
            ${D.flashcards.length} Flashcards · ${D.diagrams.length} Interactive Diagrams · 2/5/10-Mark Exam Bank
          </p>
          ${done > 0 ? `<hr style="border:none;border-top:1px solid var(--border);margin:0.85rem 0;" /><button class="btn-tertiary" id="resetProgressBtn">Reset study progress</button>` : ''}
        </div>
      </div>

      <div class="unit-strip">
        ${UNITS.map((u) => {
          const uDone = u.topics.filter((t) => state.done.has(t.id)).length;
          return `
            <button class="unit-link-box" data-view="${u.id}">
              <div style="font-family:var(--font-mono);font-size:0.74rem;font-weight:600;color:var(--accent);margin-bottom:0.3rem;">${u.number} · ${uDone}/${u.topics.length} Done</div>
              <div style="font-family:var(--font-display);font-size:1.15rem;font-weight:700;margin-bottom:0.35rem;">${u.title}</div>
              <div style="font-size:0.82rem;color:var(--ink-muted);">${u.source}</div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderReferenceHub() {
    const tabs = [
      { id: 'definitions', label: 'Definitions' },
      { id: 'comparisons', label: 'Comparison Tables' },
      { id: 'diagrams', label: 'Interactive Diagrams' },
      { id: 'mnemonics', label: 'Tricks & Mistakes' },
      { id: 'syllabus', label: 'Syllabus Checklist' }
    ];
    let body = '';
    if (state.refTab === 'definitions') {
      body = ALL_TOPICS.map(
        (t) => `<div class="callout definition"><div class="callout-label">${t.unitNumber} · ${t.title}</div><div>${t.definition}</div></div>`
      ).join('');
    } else if (state.refTab === 'comparisons') {
      const tables = ALL_TOPICS.filter((t) => t.technical.includes('<table'));
      body = tables
        .map((t) => {
          const matches = t.technical.match(/<div class="table-wrap">[\s\S]*?<\/div>/g) || [];
          return `<section style="margin-bottom:2rem;"><h3>${t.unitNumber}: ${t.title}</h3>${matches.join('')}</section>`;
        })
        .join('');
    } else if (state.refTab === 'diagrams') {
      body = D.diagrams.map((d) => renderDiagramBox(d.id)).join('');
    } else if (state.refTab === 'mnemonics') {
      body = ALL_TOPICS.map(
        (t) => `
        <section style="margin-bottom:1.5rem;padding-bottom:1.25rem;border-bottom:1px solid var(--border);">
          <h3 style="margin-bottom:0.4rem;">${t.unitNumber} - ${t.title}</h3>
          <div class="callout memory"><div class="callout-label">How to Remember This</div><div>${t.memoryTrick}</div></div>
          <div class="callout mistake"><div class="callout-label">Common Mistake</div><div>${t.mistakes}</div></div>
        </section>`
      ).join('');
    } else if (state.refTab === 'syllabus') {
      body = `<div class="table-wrap"><table>
        <thead><tr><th>Unit</th><th>Syllabus Topic</th><th>Source Slides</th><th>Status</th><th>Go</th></tr></thead>
        <tbody>
          ${D.coverageChecklist
            .map((row) => {
              const isDone = state.done.has(row.sectionId);
              const unitView = row.unit.toLowerCase().replace(' ', '');
              return `<tr><td><strong>${row.unit}</strong></td><td>${row.syllabus}</td><td><code>${row.source}</code></td><td>${isDone ? '<span style="color:var(--emerald);font-weight:700;">&#10003; Done</span>' : '<span style="color:var(--ink-muted);">Pending</span>'}</td><td><button class="btn" data-jump-unit="${unitView}" data-jump-topic="${row.sectionId}" style="padding:0.25rem 0.6rem;font-size:0.76rem;">Open</button></td></tr>`;
            })
            .join('')}
        </tbody>
      </table></div>`;
    }
    return `
      <header class="page-header">
        <h1 class="page-title">Reference Hub</h1>
        <p class="page-lead">Definitions, comparison matrices, interactive diagrams, mnemonics, and the syllabus checklist in one place.</p>
        <div class="ref-tabs">
          ${tabs.map((tb) => `<button class="pill-toggle ${state.refTab === tb.id ? 'active' : ''}" data-ref-tab="${tb.id}">${tb.label}</button>`).join('')}
        </div>
      </header>
      ${body}
    `;
  }

  function toSlideBullets(htmlText) {
    if (!htmlText) return '';
    const parts = htmlText
      .split(/(?<=[.!?])\s+(?=[A-Z0-9<])/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length <= 1) return `<p class="prose-long">${htmlText}</p>`;
    return `<ul class="slide-bullets">${parts.map((p) => `<li>${p}</li>`).join('')}</ul>`;
  }

  function renderSlideDeck(unit, topics) {
    if (!topics.length) {
      return `<div class="slide-deck"><p class="prose-long">${t('No topics match this filter.', 'Is filter mein koi topic nahi hai.')}</p></div>`;
    }
    const maxIdx = topics.length - 1;
    const idx = Math.max(0, Math.min(state.slideIdx[unit.id] || 0, maxIdx));
    state.slideIdx[unit.id] = idx;
    const topic = getTopicContent(topics[idx]);
    const isDone = state.done.has(topic.id);
    const hideClass = state.hideAns ? 'hidden-ans' : '';
    const nextUnit = unit.id === 'unit3'
      ? { view: 'unit4', label: t('Next Unit: Unit 4 →', 'Agla Unit: Unit 4 →') }
      : unit.id === 'unit4'
        ? { view: 'unit5', label: t('Next Unit: Unit 5 →', 'Agla Unit: Unit 5 →') }
        : { view: 'mock-test', label: t('Practice: Mock Paper →', 'Practice: Mock Paper →') };

    const tab = state.slideTab || 'concept';

    let tabBody = '';
    if (tab === 'concept') {
      tabBody = `
        <div class="slide-points-box">
          <div class="slide-section-label">${t('Key Points', 'Main Points')}</div>
          ${toSlideBullets(topic.beginner)}
        </div>
        <div class="callout analogy">
          <div class="callout-label">${t('Real-World Analogy', 'Real-World Example')}</div>
          <div>${topic.analogy}</div>
        </div>
        ${topic.links && topic.links.length ? `
          <div class="resource-links">
            <span class="resource-links-label">${t('Learn More:', 'Video &amp; Docs:')}</span>
            ${topic.links.map((l) => `<a class="res-pill" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} &#8599;</a>`).join('')}
          </div>
        ` : ''}
      `;
    } else if (tab === 'tech') {
      const detailsOpen = state.depth === 'detailed' ? 'open' : '';
      tabBody = `
        <div class="callout definition slide-callout">
          <div class="callout-label">${t('Core Definition (Exam Ready)', 'Exam Definition')}</div>
          <div>${topic.definition}</div>
        </div>
        ${topic.diagramId ? renderDiagramBox(topic.diagramId) : ''}
        <details class="tech-details" data-depth-toggle ${detailsOpen}>
          <summary>${t('Technical Deep-Dive & Comparisons', 'Technical Deep-Dive aur Comparisons')}</summary>
          <div class="tech-details-body slide-tech-body">${topic.technical}</div>
        </details>
      `;
    } else if (tab === 'memory') {
      tabBody = `
        <div class="callout memory">
          <div class="callout-label">${t('How to Remember This (Mnemonic &amp; Shortcuts)', 'Yaad Rakhne ki Trick (Mnemonic &amp; Shortcuts)')}</div>
          <div>${topic.memoryTrick}</div>
        </div>
        <div class="callout mistake">
          <div class="callout-label">${t('Common Exam Mistake to Avoid', 'Exam Mein Yeh Galti Mat Karna')}</div>
          <div>${topic.mistakes}</div>
        </div>
      `;
    } else {
      tabBody = `
        <div class="exam-drawer" data-exam-box="${topic.id}" style="margin-top:0;">
          <div class="exam-drawer-bar">
            <div class="exam-tabs">
              <button class="exam-tab active" data-etab="twoMark">2-Mark</button>
              <button class="exam-tab" data-etab="fiveMark">5-Mark</button>
              <button class="exam-tab" data-etab="tenMark">10-Mark</button>
            </div>
            <button class="btn" data-toggle-single-ans="${topic.id}" style="padding:0.25rem 0.6rem;font-size:0.75rem;">
              ${t('Reveal / Blur', 'Chhupao / Dikhao')}
            </button>
          </div>
          <div class="exam-body ${hideClass}">
            <div class="exam-answer-content" data-econtent="${topic.id}">${topic.exam.twoMark}</div>
            <div class="exam-keywords">
              ${topic.exam.keywords.map((k) => `<span class="kw-chip">${k}</span>`).join('')}
            </div>
          </div>
        </div>
        ${topic.mcq ? `<div class="slide-mcq-wrap">${renderInlineMCQ(topic.id, topic.mcq)}</div>` : ''}
      `;
    }

    const dotsHtml = topics.map((tp, i) => {
      const activeCls = i === idx ? 'active' : '';
      const doneCls = state.done.has(tp.id) ? 'done' : '';
      const shortTitle = tp.title.replace(/^\d+\.\s*/, '');
      return `<button class="slide-dot ${activeCls} ${doneCls}" data-slide-go="${i}" title="${i + 1}. ${shortTitle}">${i + 1}</button>`;
    }).join('');

    const pctDone = Math.round(((idx + 1) / topics.length) * 100);
    const presentBarHtml = state.presentMode ? `
      <div class="present-bar">
        <div class="present-units">
          ${UNITS.map((u) => `<button class="pill-toggle ${u.id === unit.id ? 'active' : ''}" data-present-unit="${u.id}">${u.number}</button>`).join('')}
        </div>
        <div class="present-actions">
          <button class="pill-toggle ${state.lang === 'hinglish' ? 'active' : ''}" data-present-lang="1">${state.lang === 'hinglish' ? 'Hinglish' : 'English'}</button>
          <button class="pill-toggle" data-present-theme="1" title="Toggle light/dark">${state.theme === 'dark' ? '&#9788;' : '&#9790;'}</button>
          <button class="pill-toggle" id="exitPresentBtn">${t('✕ Exit Slideshow', '✕ Band Karo')} (Esc)</button>
        </div>
      </div>
    ` : '';

    return `
      <section class="slide-deck ${state.presentMode ? 'is-present' : ''}" id="${topic.id}" aria-label="Topic Slide ${idx + 1} of ${topics.length}">
        ${presentBarHtml}
        <div class="slide-topbar">
          <div class="slide-counter-group">
            <span class="slide-counter">Slide ${idx + 1} / ${topics.length}</span>
            <div class="slide-dots" role="tablist" aria-label="Jump to slide">${dotsHtml}</div>
          </div>
          <div class="slide-top-actions">
            ${state.presentMode ? '' : `<button class="pill-toggle" id="togglePresentBtn" title="Fullscreen Slideshow Mode">&#9654; ${t('Slideshow', 'Slideshow')}</button>`}
            <button class="complete-check ${isDone ? 'checked' : ''}" data-toggle-done="${topic.id}">
              ${isDone ? t('&#10003; Completed', '&#10003; Ho Gaya') : t('Mark Complete', 'Done Mark Karo')}
            </button>
          </div>
        </div>

        <div class="slide-hero">
          <div class="topic-tags" style="margin-bottom:0.25rem;">
            <span class="tag source">${topic.source}</span>
            ${topic.highYield ? `<span class="tag yield">${t('High-Yield Exam Topic', 'Exam Mein Zaroor Aata Hai')}</span>` : ''}
          </div>
          <h2 class="slide-title">${topic.title}</h2>
          <div class="callout eli5 slide-callout">
            <div class="callout-label">${t("Quick Idea (ELI5)", "Asaan Bhasha (ELI5)")}</div>
            <div>${topic.eli5 || ''}</div>
          </div>
        </div>

        <div class="slide-tabs" role="tablist" aria-label="Slide sections">
          <button class="slide-tab ${tab === 'concept' ? 'active' : ''}" data-slide-tab="concept">
            <span class="slide-tab-key">1</span> ${t('Concept & Analogy', 'Concept aur Example')}
          </button>
          <button class="slide-tab ${tab === 'tech' ? 'active' : ''}" data-slide-tab="tech">
            <span class="slide-tab-key">2</span> ${t('Tech & Diagram', 'Technical + Diagram')}
          </button>
          <button class="slide-tab ${tab === 'memory' ? 'active' : ''}" data-slide-tab="memory">
            <span class="slide-tab-key">3</span> ${t('Memory & Mistakes', 'Yaad Karne ki Trick')}
          </button>
          <button class="slide-tab ${tab === 'exam' ? 'active' : ''}" data-slide-tab="exam">
            <span class="slide-tab-key">4</span> ${t('Exam (2/5/10M) & Check', 'Exam Answers + MCQ')}
          </button>
        </div>

        <div class="slide-stage">
          ${tabBody}
        </div>

        <div class="slide-footer">
          <button class="btn" data-slide-nav="-1" ${idx === 0 && unit.id === 'unit3' ? 'disabled' : ''}>
            &larr; ${t('Prev Slide', 'Pichla Slide')}
          </button>
          <span class="slide-kbd-hint hide-sm">${t('Keys: ← → / Space slides · 1–4 tabs · Esc exit', 'Shortcuts: ← → / Space slides · 1–4 tabs')}</span>
          ${idx < maxIdx
            ? `<button class="btn btn-primary" data-slide-nav="1">${t('Next Slide', 'Agla Slide')} &rarr;</button>`
            : `<button class="btn btn-primary" data-view="${nextUnit.view}">${nextUnit.label}</button>`
          }
        </div>
        <div class="slide-progress-track" aria-hidden="true">
          <div class="slide-progress-fill" style="width:${pctDone}%"></div>
        </div>
      </section>
    `;
  }

  function renderUnit(rawUnit) {
    const unit = getUnitContent(rawUnit);
    const topics = state.highYieldOnly ? rawUnit.topics.filter((tp) => tp.highYield) : rawUnit.topics;
    const nextUnit = unit.id === 'unit3'
      ? { view: 'unit4', label: t('Next: Unit 4 - Virtualization & Cloud-Native →', 'Agla Unit: Unit 4 →') }
      : unit.id === 'unit4'
        ? { view: 'unit5', label: t('Next: Unit 5 - Storage, Security & Apps →', 'Agla Unit: Unit 5 →') }
        : { view: 'mock-test', label: t('Practice: Subjective Mock Paper →', 'Practice: Mock Paper →') };

    const bodyHtml = state.slideMode ? renderSlideDeck(unit, topics) : topics.map(renderTopic).join('');

    return `
      <header class="page-header ${state.slideMode ? 'slide-mode-header' : ''}">
        <div class="unit-head-row">
          <div>
            <h1 class="page-title">${unit.number}: ${unit.title}</h1>
            ${state.slideMode ? '' : `<p class="page-lead">${unit.overview}</p>`}
          </div>
        </div>
        <div class="mode-toolbar">
          <button class="pill-toggle ${state.slideMode ? 'active' : ''}" id="toggleSlideModeBtn">
            ${state.slideMode ? t('Slide Mode: ON (1/Screen)', 'Slide Mode: ON (1 Topic/Screen)') : t('Slide Mode: OFF (Scroll All)', 'Slide Mode: OFF (Scroll All)')}
          </button>
          <button class="pill-toggle" id="togglePresentBtn">
            &#9654; ${t('Start Slideshow', 'Slideshow Chalao')}
          </button>
          <button class="pill-toggle ${state.highYieldOnly ? 'active' : ''}" id="toggleHighYieldBtn">
            ${state.highYieldOnly ? t('High-Yield Only', 'Sirf High-Yield') : t('Filter: High-Yield', 'Filter: High-Yield')}
          </button>
          <button class="pill-toggle" data-view="cheatsheets">${t('Cheat Sheets', 'Cheat Sheets')}</button>
        </div>
      </header>
      ${bodyHtml}
      ${state.slideMode ? '' : `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border);">
          <button class="btn" data-view="home">&larr; Course Overview</button>
          <button class="btn btn-primary" data-view="${nextUnit.view}">${nextUnit.label}</button>
        </div>
      `}
    `;
  }

  function renderExamBank() {
    const hideClass = state.hideAns ? 'hidden-ans' : '';
    return `
      <header class="page-header">
        <div class="eyebrow">Structured Exam Prep</div>
        <h1 class="page-title">2-Mark, 5-Mark &amp; 10-Mark Question Bank</h1>
        <p class="page-lead">Toggle <strong>Hide Answers</strong> in the top bar for active recall practice.</p>
      </header>
      ${ALL_TOPICS.map(
        (t) => `
        <div class="exam-drawer" data-exam-box="${t.id}" style="margin-bottom:1.25rem;">
          <div class="exam-drawer-bar">
            <strong>${t.unitNumber} · ${t.title}</strong>
            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <div class="exam-tabs">
                <button class="exam-tab active" data-etab="twoMark">2-Mark</button>
                <button class="exam-tab" data-etab="fiveMark">5-Mark</button>
                <button class="exam-tab" data-etab="tenMark">10-Mark</button>
              </div>
              <button class="btn" data-toggle-single-ans="${t.id}" style="padding:0.25rem 0.6rem;font-size:0.75rem;">
                Reveal / Blur
              </button>
            </div>
          </div>
          <div class="exam-body ${hideClass}">
            <div class="exam-answer-content" data-econtent="${t.id}">${t.exam.twoMark}</div>
            <div class="exam-keywords">${t.exam.keywords.map((k) => `<span class="kw-chip">${k}</span>`).join('')}</div>
          </div>
        </div>
      `
      ).join('')}
    `;
  }

  function renderFlashcards() {
    const deck = state.flashUnit === 'ALL' ? D.flashcards : D.flashcards.filter((c) => c.unit === state.flashUnit);
    const idx = Math.min(state.flashIdx, deck.length - 1);
    const card = deck[idx];
    return `
      <header class="page-header">
        <h1 class="page-title">Interactive Flashcards (${deck.length} Cards)</h1>
        <p class="page-lead">Test recall by flipping between question and answer. Use Space to flip and Left/Right arrows to step through cards.</p>
        <div class="mode-toolbar">
          ${['ALL', 'Unit 3', 'Unit 4', 'Unit 5']
            .map((u) => `<button class="pill-toggle ${state.flashUnit === u ? 'active' : ''}" data-flash-unit="${u}">${u}</button>`)
            .join('')}
        </div>
      </header>
      <div class="flashcard-stage">
        <div class="flashcard ${state.flashFlipped ? 'flipped' : ''}" id="flashcardEl" tabindex="0" role="button" aria-label="Flashcard: ${card.q}. Press Space or Enter to reveal answer.">
          <div class="flashcard-face">
            <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent);margin-bottom:0.4rem;">${card.unit} · Card ${idx + 1} of ${deck.length}</div>
            <h3 style="font-family:var(--font-display);font-size:1.35rem;margin:0.5rem 0;">${card.q}</h3>
            <div style="font-size:0.8rem;color:var(--ink-muted);margin-top:0.75rem;">Show answer (Space / Tap)</div>
          </div>
          <div class="flashcard-face flashcard-back">
            <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--emerald);margin-bottom:0.4rem;">Answer</div>
            <p style="font-size:1rem;white-space:pre-line;max-width:52ch;">${card.a}</p>
            <div style="font-size:0.8rem;color:var(--ink-muted);margin-top:0.75rem;">Show question (Space / Tap)</div>
          </div>
        </div>
        <div class="flashcard-controls">
          <button class="btn" id="flashPrev">&larr; Previous</button>
          <button class="btn btn-primary" id="flashFlipBtn">Flip Card</button>
          <button class="btn" id="flashNext">Next &rarr;</button>
        </div>
      </div>
    `;
  }

  function renderCheatSheets() {
    const sheets = state.csFilter === 'ALL' ? D.cheatSheets : D.cheatSheets.filter((cs) => cs.unit === state.csFilter);
    return `
      <header class="page-header">
        <h1 class="page-title">Unit-Wise Exam Cheat Sheets (Units 3, 4 &amp; 5)</h1>
        <p class="page-lead">Structured one-page war-sheets: key formulas &amp; numbers, rapid-fire definitions, architecture flows, and common exam traps.</p>
        <div class="mode-toolbar">
          ${['ALL', 'Unit 3', 'Unit 4', 'Unit 5']
            .map((u) => `<button class="pill-toggle ${state.csFilter === u ? 'active' : ''}" data-cs-unit="${u}">${u === 'ALL' ? 'All Units' : u}</button>`)
            .join('')}
          <button class="btn btn-primary" id="printCheatBtn">Print / Save PDF</button>
        </div>
      </header>
      ${sheets
        .map(
          (cs) => `
        <section class="cheat-sheet">
          <div class="cs-header">
            <span class="tag source">${cs.unit}</span>
            <h2 class="cs-title">${cs.subtitle}</h2>
          </div>
          <div class="cs-zone">
            <h3 class="cs-zone-title">Key Formulas &amp; Numbers</h3>
            <div class="cs-formula-grid">
              ${cs.formulas.map((f) => `<div class="cs-formula-card"><div class="cs-f-label">${f.k}</div><div class="cs-f-val">${f.v}</div></div>`).join('')}
            </div>
          </div>
          <div class="cs-zone">
            <h3 class="cs-zone-title">Must-Know Terms &amp; Protocols</h3>
            <div class="cs-acronym-grid">
              ${cs.acronyms.map((a) => `<div class="cs-acro-item"><strong>${a.term}:</strong> <span>${a.def}</span></div>`).join('')}
            </div>
          </div>
          <div class="cs-zone">
            <h3 class="cs-zone-title">Architecture &amp; Execution Flows</h3>
            <ul class="cs-list">${cs.flows.map((fl) => `<li>${fl}</li>`).join('')}</ul>
          </div>
          <div class="cs-zone cs-traps">
            <h3 class="cs-zone-title">High-Yield Exam Traps to Avoid</h3>
            <ul class="cs-list">${cs.traps.map((tr) => `<li>${tr}</li>`).join('')}</ul>
          </div>
        </section>
      `
        )
        .join('')}
    `;
  }

  function renderMockTest() {
    const markLabel = state.subjMarks === 'twoMark' ? '2-Mark' : state.subjMarks === 'fiveMark' ? '5-Mark' : '10-Mark';
    const subjTopics = state.subjUnit === 'ALL' ? ALL_TOPICS : ALL_TOPICS.filter((t) => t.unitNumber === state.subjUnit);
    const confidentCount = subjTopics.filter((t) => state.subjSelfScore[`${t.id}-${state.subjMarks}`] === 'confident').length;

    if (state.subjMode === 'cases') {
      const cases = state.subjUnit === 'ALL' ? D.caseScenarios : D.caseScenarios.filter((c) => c.unit === state.subjUnit);
      const caseConfident = cases.filter((c) => state.subjSelfScore[c.id] === 'confident').length;
      return `
        <header class="page-header">
          <h1 class="page-title">Case-Based &amp; Scenario Questions (${cases.length})</h1>
          <p class="page-lead">Real-world engineering and architecture scenarios with multi-part exam sub-questions and worked model solutions.</p>
          <div class="mode-toolbar">
            <button class="pill-toggle" data-subj-mode="subjective">2/5/10M Questions</button>
            <button class="pill-toggle active" data-subj-mode="cases">Case Scenarios (${D.caseScenarios.length})</button>
            <button class="pill-toggle" data-subj-mode="mcq">Quick Check (MCQs)</button>
          </div>
          <div class="mode-toolbar">
            ${['ALL', 'Unit 3', 'Unit 4', 'Unit 5']
              .map((u) => `<button class="pill-toggle ${state.subjUnit === u ? 'active' : ''}" data-subj-unit="${u}">${u}</button>`)
              .join('')}
            <span class="session-score-pill">Confident: ${caseConfident}/${cases.length}</span>
            <button class="btn" id="resetSubjBtn">Clear Self-Grades</button>
          </div>
        </header>
        ${cases
          .map((c, i) => {
            const isRev = !!state.subjRevealed[c.id];
            const self = state.subjSelfScore[c.id];
            return `
              <div class="quiz-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.45rem;">
                  <span class="tag source">${c.unit} · Case ${i + 1} (${c.marks})</span>
                  ${self ? `<span class="tag ${self === 'confident' ? '' : 'yield'}" style="${self === 'confident' ? 'color:var(--emerald);background:var(--emerald-soft);border-color:transparent;' : ''}">${self === 'confident' ? '&#10003; Confident' : 'Needs Review'}</span>` : ''}
                </div>
                <h3 style="margin:0.2rem 0 0.5rem;font-family:var(--font-display);font-size:1.15rem;">${c.title}</h3>
                <p style="margin:0 0 0.65rem;color:var(--ink-secondary);font-size:0.93rem;"><strong>Scenario:</strong> ${c.scenario}</p>
                <ul style="margin:0 0 0.75rem;padding-left:1.25rem;font-size:0.92rem;display:flex;flex-direction:column;gap:0.3rem;">
                  ${c.questions.map((q) => `<li>${q}</li>`).join('')}
                </ul>
                <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                  <button class="btn btn-primary" data-subj-reveal="${c.id}">${isRev ? 'Hide Model Solution' : 'Reveal Model Solution'}</button>
                  ${isRev ? `<button class="btn" data-subj-grade="${c.id}:confident">&#10003; Nailed It</button><button class="btn" data-subj-grade="${c.id}:review">Needs Review</button>` : ''}
                </div>
                ${isRev ? `<div class="quiz-feedback" style="margin-top:0.85rem;"><div>${c.answer}</div><div class="exam-keywords">${c.keywords.map((k) => `<span class="kw-chip">${k}</span>`).join('')}</div></div>` : ''}
              </div>
            `;
          })
          .join('')}
      `;
    }

    if (state.subjMode === 'mcq') {
      const qs = state.mockFilter === 'ALL' ? D.mockTest : D.mockTest.filter((q) => q.unit === state.mockFilter);
      const answered = qs.filter((q) => state.mockAnswers[D.mockTest.indexOf(q)] !== undefined).length;
      const score = qs.filter((q) => state.mockAnswers[D.mockTest.indexOf(q)] === q.correct).length;
      return `
        <header class="page-header">
          <h1 class="page-title">Quick Concept Check - Optional (${qs.length} MCQs)</h1>
          <p class="page-lead">Your semester exam is theory/subjective; use these optional MCQs only for fast terminology recall.</p>
          <div class="mode-toolbar">
            <button class="pill-toggle" data-subj-mode="subjective">&larr; Back to Subjective Mock Paper</button>
            ${['ALL', 'Unit 3', 'Unit 4', 'Unit 5']
              .map((u) => `<button class="pill-toggle ${state.mockFilter === u ? 'active' : ''}" data-mock-unit="${u}">${u}</button>`)
              .join('')}
            <span class="session-score-pill">Score: ${score}/${answered}</span>
            <button class="btn" id="resetMockBtn">Reset</button>
          </div>
        </header>
        ${qs
          .map((q, i) => {
            const globalIdx = D.mockTest.indexOf(q);
            const chosen = state.mockAnswers[globalIdx];
            const isAnswered = chosen !== undefined;
            return `
              <div class="quiz-card">
                <div class="quiz-q">${q.unit} · Q${i + 1}: ${q.q}</div>
                <div class="quiz-options">
                  ${q.options
                    .map((opt, idx) => {
                      let cls = '';
                      if (isAnswered) {
                        if (idx === q.correct) cls = 'correct';
                        else if (idx === chosen) cls = 'wrong';
                      }
                      return `<button class="quiz-opt ${cls}" data-mock-q="${globalIdx}" data-mock-opt="${idx}" ${isAnswered ? 'disabled' : ''}>${String.fromCharCode(65 + idx)}. ${opt}</button>`;
                    })
                    .join('')}
                </div>
                ${isAnswered ? `<div class="quiz-feedback"><strong>${chosen === q.correct ? 'Correct!' : 'Incorrect.'}</strong> ${q.exp}</div>` : ''}
              </div>
            `;
          })
          .join('')}
      `;
    }

    return `
      <header class="page-header">
        <h1 class="page-title">Subjective Mock Paper (${markLabel} Questions)</h1>
        <p class="page-lead">Practice writing or reciting structured theory answers before revealing the model solution and examiner keyword checklist.</p>
        <div class="mode-toolbar">
          ${['ALL', 'Unit 3', 'Unit 4', 'Unit 5']
            .map((u) => `<button class="pill-toggle ${state.subjUnit === u ? 'active' : ''}" data-subj-unit="${u}">${u}</button>`)
            .join('')}
          ${[
            { id: 'twoMark', label: '2-Mark' },
            { id: 'fiveMark', label: '5-Mark' },
            { id: 'tenMark', label: '10-Mark' }
          ]
            .map((m) => `<button class="pill-toggle ${state.subjMarks === m.id ? 'active' : ''}" data-subj-marks="${m.id}">${m.label}</button>`)
            .join('')}
          <span class="session-score-pill">Confident: ${confidentCount}/${subjTopics.length}</span>
          <button class="btn" id="resetSubjBtn">Clear Self-Grades</button>
          <button class="pill-toggle" data-subj-mode="cases">Case Scenarios (${D.caseScenarios.length})</button>
          <button class="pill-toggle" data-subj-mode="mcq">Quick Concept Check (Optional)</button>
        </div>
      </header>
      ${subjTopics
        .map((t, i) => {
          const key = `${t.id}-${state.subjMarks}`;
          const isRev = !!state.subjRevealed[key];
          const self = state.subjSelfScore[key];
          const cleanTopic = t.title.replace(/^\d+\.\s*/, '');
          const promptText = state.subjMarks === 'twoMark'
            ? `Define and state the core mechanism of ${cleanTopic}.`
            : state.subjMarks === 'fiveMark'
              ? `Explain ${cleanTopic} with key components, comparisons, or workflow.`
              : `Discuss ${cleanTopic} in detail with architecture, components, examples, and trade-offs.`;
          return `
            <div class="quiz-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.4rem;">
                <span class="tag source">${t.unitNumber} · Q${i + 1} (${markLabel})</span>
                ${self ? `<span class="tag ${self === 'confident' ? '' : 'yield'}" style="${self === 'confident' ? 'color:var(--emerald);background:var(--emerald-soft);border-color:transparent;' : ''}">${self === 'confident' ? '&#10003; Confident' : 'Needs Review'}</span>` : ''}
              </div>
              <div class="quiz-q">${promptText}</div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.65rem;">
                <button class="btn btn-primary" data-subj-reveal="${key}">${isRev ? 'Hide Model Answer' : 'Reveal Model Answer'}</button>
                ${isRev ? `<button class="btn" data-subj-grade="${key}:confident">&#10003; Nailed It</button><button class="btn" data-subj-grade="${key}:review">Needs Review</button>` : ''}
              </div>
              ${isRev ? `<div class="quiz-feedback" style="margin-top:0.85rem;"><div>${t.exam[state.subjMarks]}</div><div class="exam-keywords">${t.exam.keywords.map((k) => `<span class="kw-chip">${k}</span>`).join('')}</div></div>` : ''}
            </div>
          `;
        })
        .join('')}
    `;
  }

  function renderMain() {
    const main = $('#mainContent');
    const views = {
      home: renderHome,
      reference: renderReferenceHub,
      syllabus: () => { state.refTab = 'syllabus'; return renderReferenceHub(); },
      unit3: () => renderUnit(D.unit3),
      unit4: () => renderUnit(D.unit4),
      unit5: () => renderUnit(D.unit5),
      definitions: () => { state.refTab = 'definitions'; return renderReferenceHub(); },
      comparisons: () => { state.refTab = 'comparisons'; return renderReferenceHub(); },
      diagrams: () => { state.refTab = 'diagrams'; return renderReferenceHub(); },
      mnemonics: () => { state.refTab = 'mnemonics'; return renderReferenceHub(); },
      'exam-bank': renderExamBank,
      flashcards: renderFlashcards,
      cases: renderMockTest,
      cheatsheets: renderCheatSheets,
      'mock-test': renderMockTest
    };
    main.innerHTML = (views[state.view] || renderHome)();
    applyModes();
  }

  /* ---------- Search Engine ---------- */
  const stripHtml = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const SEARCH_INDEX = [
    ...ALL_TOPICS.map((t) => ({
      title: t.title,
      meta: `${t.unitNumber} · ${t.source}`,
      text: stripHtml(`${t.title} ${t.beginner} ${t.definition} ${t.technical} ${t.memoryTrick} ${t.exam.keywords.join(' ')}`).toLowerCase(),
      view: t.unitId,
      topicId: t.id
    })),
    ...D.diagrams.map((d) => ({
      title: d.title,
      meta: `${d.unit} · Interactive Diagram`,
      text: `${d.title} ${d.caption}`.toLowerCase(),
      view: 'diagrams',
      topicId: `diag-box-${d.id}`
    }))
  ];

  function handleSearchInput(val) {
    const box = $('#searchResults');
    const q = val.trim().toLowerCase();
    state.searchFocusIdx = -1;
    if (!q) {
      box.classList.remove('open');
      box.innerHTML = '';
      return;
    }
    const hits = SEARCH_INDEX.filter((item) => item.text.includes(q)).slice(0, 8);
    if (!hits.length) {
      const safeQ = val.trim().replace(/[<>&"]/g, '');
      box.innerHTML = `<div class="search-item" role="option"><div class="search-item-title">No topics or diagrams match "${safeQ}"</div><div class="search-item-meta">Try "VT-x", "OverlayFS", "VXLAN", "HDFS", or "RPO" - or press Esc to clear</div></div>`;
    } else {
      box.innerHTML = hits
        .map(
          (h) => `
        <div class="search-item" role="option" data-sview="${h.view}" data-stopic="${h.topicId || ''}">
          <div class="search-item-title">${h.title}</div>
          <div class="search-item-meta">${h.meta}</div>
        </div>
      `
        )
        .join('');
    }
    box.classList.add('open');
  }

  /* ---------- Event Delegation ---------- */
  document.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('[data-view]');
    if (viewBtn) {
      navigateTo(viewBtn.dataset.view);
      return;
    }

    const scrollBtn = e.target.closest('[data-scroll]');
    if (scrollBtn) {
      const targetId = scrollBtn.dataset.scroll;
      if (state.slideMode && (state.view === 'unit3' || state.view === 'unit4' || state.view === 'unit5')) {
        const unitObj = D[state.view];
        let list = state.highYieldOnly ? unitObj.topics.filter((tp) => tp.highYield) : unitObj.topics;
        let idx = list.findIndex((tp) => tp.id === targetId);
        if (idx === -1 && state.highYieldOnly) {
          state.highYieldOnly = false;
          idx = unitObj.topics.findIndex((tp) => tp.id === targetId);
        }
        if (idx >= 0) {
          state.slideIdx[state.view] = idx;
          renderSidebar();
          renderMain();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      closeMobileSidebar();
      return;
    }

    const slideGoBtn = e.target.closest('[data-slide-go]');
    if (slideGoBtn) {
      if (state.view === 'unit3' || state.view === 'unit4' || state.view === 'unit5') {
        state.slideIdx[state.view] = Number(slideGoBtn.dataset.slideGo);
        renderSidebar();
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const slideNavBtn = e.target.closest('[data-slide-nav]');
    if (slideNavBtn) {
      if (state.view === 'unit3' || state.view === 'unit4' || state.view === 'unit5') {
        const delta = Number(slideNavBtn.dataset.slideNav);
        const unitObj = D[state.view];
        const list = state.highYieldOnly ? unitObj.topics.filter((tp) => tp.highYield) : unitObj.topics;
        const cur = state.slideIdx[state.view] || 0;
        if (delta < 0 && cur === 0) {
          const prevUnitId = state.view === 'unit5' ? 'unit4' : state.view === 'unit4' ? 'unit3' : null;
          if (prevUnitId) {
            const pList = state.highYieldOnly ? D[prevUnitId].topics.filter((tp) => tp.highYield) : D[prevUnitId].topics;
            state.slideIdx[prevUnitId] = Math.max(0, pList.length - 1);
            navigateTo(prevUnitId);
          }
          return;
        }
        const next = Math.max(0, Math.min(cur + delta, list.length - 1));
        state.slideIdx[state.view] = next;
        renderSidebar();
        renderMain();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (e.target.closest('#togglePresentBtn')) {
      state.slideMode = true;
      state.presentMode = true;
      safeSet(STORAGE_KEYS.SLIDE_MODE, 'true');
      try {
        if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        }
      } catch { /* ignore */ }
      applyModes();
      renderSidebar();
      renderMain();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (e.target.closest('#exitPresentBtn')) {
      state.presentMode = false;
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      } catch { /* ignore */ }
      applyModes();
      renderMain();
      return;
    }

    const presentUnitBtn = e.target.closest('[data-present-unit]');
    if (presentUnitBtn) {
      navigateTo(presentUnitBtn.dataset.presentUnit);
      return;
    }

    if (e.target.closest('[data-present-lang]')) {
      state.lang = state.lang === 'hinglish' ? 'en' : 'hinglish';
      safeSet(STORAGE_KEYS.LANG, state.lang);
      applyModes();
      renderMain();
      return;
    }

    if (e.target.closest('[data-present-theme]')) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      safeSet(STORAGE_KEYS.THEME, state.theme);
      applyModes();
      renderMain();
      return;
    }

    const slideTabBtn = e.target.closest('[data-slide-tab]');
    if (slideTabBtn) {
      state.slideTab = slideTabBtn.dataset.slideTab;
      renderMain();
      return;
    }

    if (e.target.closest('#toggleSlideModeBtn')) {
      state.slideMode = !state.slideMode;
      safeSet(STORAGE_KEYS.SLIDE_MODE, String(state.slideMode));
      renderSidebar();
      renderMain();
      return;
    }

    const jumpBtn = e.target.closest('[data-jump-unit]');
    if (jumpBtn) {
      navigateTo(jumpBtn.dataset.jumpUnit, jumpBtn.dataset.jumpTopic);
      return;
    }

    const searchItem = e.target.closest('[data-sview]');
    if (searchItem) {
      $('#searchResults').classList.remove('open');
      $('#globalSearch').value = '';
      navigateTo(searchItem.dataset.sview, searchItem.dataset.stopic || null);
      return;
    }
    if (!e.target.closest('.search-wrap')) {
      $('#searchResults').classList.remove('open');
    }
    if (!e.target.closest('.theme-menu-wrap')) {
      $('#themeDropdown')?.classList.remove('open');
      $('#themeMenuBtn')?.setAttribute('aria-expanded', 'false');
    }

    const worldBtn = e.target.closest('.theme-opt[data-world]');
    if (worldBtn) {
      state.world = worldBtn.dataset.world;
      safeSet(STORAGE_KEYS.WORLD, state.world);
      $('#themeDropdown')?.classList.remove('open');
      $('#themeMenuBtn')?.setAttribute('aria-expanded', 'false');
      applyModes();
      return;
    }

    const doneBtn = e.target.closest('[data-toggle-done]');
    if (doneBtn) {
      const id = doneBtn.dataset.toggleDone;
      const nowDone = !state.done.has(id);
      if (nowDone) state.done.add(id);
      else state.done.delete(id);
      doneBtn.classList.toggle('checked', nowDone);
      doneBtn.innerHTML = nowDone ? '&#10003; Completed' : 'Mark Complete';
      saveDone();
      return;
    }

    const etab = e.target.closest('[data-etab]');
    if (etab) {
      const box = etab.closest('[data-exam-box]');
      const topicId = box.dataset.examBox;
      const topic = ALL_TOPICS.find((t) => t.id === topicId);
      $$('.exam-tab', box).forEach((b) => b.classList.remove('active'));
      etab.classList.add('active');
      $(`[data-econtent="${topicId}"]`, box).innerHTML = topic.exam[etab.dataset.etab];
      return;
    }

    const singleAnsBtn = e.target.closest('[data-toggle-single-ans]');
    if (singleAnsBtn) {
      const box = singleAnsBtn.closest('.exam-drawer');
      const body = $('.exam-body', box);
      const nowHidden = body.classList.toggle('hidden-ans');
      singleAnsBtn.textContent = nowHidden ? 'Reveal' : 'Blur';
      return;
    }

    const hiddenAnsBody = e.target.closest('.exam-body.hidden-ans');
    if (hiddenAnsBody) {
      hiddenAnsBody.classList.remove('hidden-ans');
      const btn = $('[data-toggle-single-ans]', hiddenAnsBody.closest('.exam-drawer'));
      if (btn) btn.textContent = 'Blur';
      return;
    }

    const diagNode = e.target.closest('.diag-node');
    if (diagNode) {
      const diagBox = diagNode.closest('[data-diag]');
      const diag = D.diagrams.find((d) => d.id === diagBox.dataset.diag);
      const nodeKey = diagNode.dataset.node;
      $$('.diag-node', diagBox).forEach((n) => n.classList.remove('selected'));
      diagNode.classList.add('selected');
      const info = diag.nodes[nodeKey];
      $(`#insp-${diag.id}`).innerHTML = `<strong>${info.label}:</strong> ${info.detail}`;
      return;
    }

    const optBtn = e.target.closest('[data-opt]');
    if (optBtn) {
      const card = optBtn.closest('[data-quiz]');
      const topic = ALL_TOPICS.find((t) => t.id === card.dataset.quiz);
      const chosen = Number(optBtn.dataset.opt);
      const mcq = topic.mcq;
      $$('.quiz-opt', card).forEach((b, idx) => {
        b.disabled = true;
        if (idx === mcq.correct) b.classList.add('correct');
        else if (idx === chosen) b.classList.add('wrong');
      });
      const fb = $('.quiz-feedback', card);
      fb.style.display = 'block';
      fb.innerHTML = `<strong>${chosen === mcq.correct ? 'Correct!' : 'Incorrect.'}</strong> ${mcq.explanation}`;
      applyModes();
      return;
    }

    const mockOpt = e.target.closest('[data-mock-opt]');
    if (mockOpt) {
      const globalIdx = Number(mockOpt.dataset.mockQ);
      const idx = Number(mockOpt.dataset.mockOpt);
      if (state.mockAnswers[globalIdx] === undefined) {
        state.mockAnswers[globalIdx] = idx;
        safeSet(STORAGE_KEYS.MOCK_ANS, JSON.stringify(state.mockAnswers));
        renderMain();
      }
      return;
    }

    if (e.target.closest('#flashcardEl') || e.target.closest('#flashFlipBtn')) {
      state.flashFlipped = !state.flashFlipped;
      const fc = $('#flashcardEl');
      if (fc) fc.classList.toggle('flipped', state.flashFlipped);
      return;
    }
    if (e.target.closest('#flashNext')) {
      const deck = state.flashUnit === 'ALL' ? D.flashcards : D.flashcards.filter((c) => c.unit === state.flashUnit);
      state.flashIdx = (state.flashIdx + 1) % deck.length;
      state.flashFlipped = false;
      renderMain();
      return;
    }
    if (e.target.closest('#flashPrev')) {
      const deck = state.flashUnit === 'ALL' ? D.flashcards : D.flashcards.filter((c) => c.unit === state.flashUnit);
      state.flashIdx = (state.flashIdx - 1 + deck.length) % deck.length;
      state.flashFlipped = false;
      renderMain();
      return;
    }

    const flashUnitBtn = e.target.closest('[data-flash-unit]');
    if (flashUnitBtn) {
      state.flashUnit = flashUnitBtn.dataset.flashUnit;
      state.flashIdx = 0;
      state.flashFlipped = false;
      renderMain();
      return;
    }

    const refTabBtn = e.target.closest('[data-ref-tab]');
    if (refTabBtn) {
      state.refTab = refTabBtn.dataset.refTab;
      if (state.view !== 'reference') {
        navigateTo('reference');
      } else {
        renderMain();
      }
      return;
    }

    const csBtn = e.target.closest('[data-cs-unit]');
    if (csBtn) { state.csFilter = csBtn.dataset.csUnit; renderMain(); return; }
    if (e.target.closest('#printCheatBtn')) { window.print(); return; }

    const subjUnitBtn = e.target.closest('[data-subj-unit]');
    if (subjUnitBtn) { state.subjUnit = subjUnitBtn.dataset.subjUnit; renderMain(); return; }
    const subjMarksBtn = e.target.closest('[data-subj-marks]');
    if (subjMarksBtn) { state.subjMarks = subjMarksBtn.dataset.subjMarks; renderMain(); return; }
    const subjModeBtn = e.target.closest('[data-subj-mode]');
    if (subjModeBtn) {
      state.subjMode = subjModeBtn.dataset.subjMode;
      const targetView = state.subjMode === 'cases' ? 'cases' : 'mock-test';
      navigateTo(targetView);
      return;
    }
    const subjRevBtn = e.target.closest('[data-subj-reveal]');
    if (subjRevBtn) {
      const k = subjRevBtn.dataset.subjReveal;
      state.subjRevealed[k] = !state.subjRevealed[k];
      renderMain();
      return;
    }
    const subjGradeBtn = e.target.closest('[data-subj-grade]');
    if (subjGradeBtn) {
      const [k, grade] = subjGradeBtn.dataset.subjGrade.split(':');
      state.subjSelfScore[k] = grade;
      safeSet(STORAGE_KEYS.SUBJ_SCORE, JSON.stringify(state.subjSelfScore));
      renderMain();
      return;
    }

    if (e.target.closest('#resetSubjBtn')) {
      state.subjSelfScore = {};
      state.subjRevealed = {};
      safeSet(STORAGE_KEYS.SUBJ_SCORE, '{}');
      renderMain();
      return;
    }

    const mockUnitBtn = e.target.closest('[data-mock-unit]');
    if (mockUnitBtn) {
      state.mockFilter = mockUnitBtn.dataset.mockUnit;
      renderMain();
      return;
    }

    if (e.target.closest('#resetMockBtn')) {
      state.mockAnswers = {};
      safeSet(STORAGE_KEYS.MOCK_ANS, '{}');
      renderMain();
      return;
    }

    if (e.target.closest('#toggleHighYieldBtn')) {
      state.highYieldOnly = !state.highYieldOnly;
      renderMain();
      return;
    }

    if (e.target.closest('#resetProgressBtn')) {
      if (confirm('Reset all 24 completed topic marks and saved Subjective Mock Paper grades? This cannot be undone.')) {
        state.done.clear();
        state.mockAnswers = {};
        state.subjSelfScore = {};
        safeSet(STORAGE_KEYS.MOCK_ANS, '{}');
        safeSet(STORAGE_KEYS.SUBJ_SCORE, '{}');
        saveDone();
        renderMain();
      }
    }
  });

  /* ---------- Topbar Controls & Shortcuts ---------- */
  $('#menuToggle').addEventListener('click', () => {
    const nowOpen = $('#sidebar').classList.toggle('open');
    $('#sidebarBackdrop')?.classList.toggle('open', nowOpen);
  });
  $('#mobMenuFab')?.addEventListener('click', () => {
    $('#sidebar').classList.add('open');
    $('#sidebarBackdrop')?.classList.add('open');
  });
  $('#mobTopFab')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('#sidebarClose')?.addEventListener('click', closeMobileSidebar);
  $('#sidebarBackdrop')?.addEventListener('click', closeMobileSidebar);

  $('#themeMenuBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const dd = $('#themeDropdown');
    const nowOpen = dd.classList.toggle('open');
    $('#themeMenuBtn').setAttribute('aria-expanded', String(nowOpen));
  });

  $('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    safeSet(STORAGE_KEYS.THEME, state.theme);
    applyModes();
  });

  $('#modeDepthBtn').addEventListener('click', () => {
    state.depth = state.depth === 'detailed' ? 'beginner' : 'detailed';
    safeSet(STORAGE_KEYS.DEPTH, state.depth);
    applyModes();
  });

  $('#modeLangBtn')?.addEventListener('click', () => {
    state.lang = state.lang === 'hinglish' ? 'en' : 'hinglish';
    safeSet(STORAGE_KEYS.LANG, state.lang);
    applyModes();
    renderMain();
  });

  $('#modeRevBtn').addEventListener('click', () => {
    state.quickRev = !state.quickRev;
    safeSet(STORAGE_KEYS.QUICK, String(state.quickRev));
    applyModes();
  });

  $('#modeHideAnsBtn').addEventListener('click', () => {
    state.hideAns = !state.hideAns;
    safeSet(STORAGE_KEYS.HIDE_ANS, String(state.hideAns));
    applyModes();
  });

  $('#globalSearch').addEventListener('input', (e) => handleSearchInput(e.target.value));

  $('#globalSearch').addEventListener('keydown', (e) => {
    const box = $('#searchResults');
    if (!box.classList.contains('open')) return;
    const items = $$('.search-item[data-sview]', box);
    if (!items.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      state.searchFocusIdx = (state.searchFocusIdx + 1) % items.length;
      items.forEach((it, idx) => it.classList.toggle('active', idx === state.searchFocusIdx));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      state.searchFocusIdx = (state.searchFocusIdx - 1 + items.length) % items.length;
      items.forEach((it, idx) => it.classList.toggle('active', idx === state.searchFocusIdx));
    } else if (e.key === 'Enter' && state.searchFocusIdx >= 0) {
      e.preventDefault();
      items[state.searchFocusIdx].click();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== $('#globalSearch')) {
      e.preventDefault();
      $('#globalSearch').focus();
    } else if (e.key === 'Escape') {
      if (state.presentMode) {
        state.presentMode = false;
        applyModes();
        renderMain();
        return;
      }
      $('#searchResults').classList.remove('open');
      $('#themeDropdown')?.classList.remove('open');
      $('#themeMenuBtn')?.setAttribute('aria-expanded', 'false');
      $('#globalSearch').blur();
      closeMobileSidebar();
    } else if (state.view === 'flashcards' && document.activeElement !== $('#globalSearch')) {
      if (e.key === ' ' || (e.key === 'Enter' && document.activeElement === $('#flashcardEl'))) {
        e.preventDefault();
        state.flashFlipped = !state.flashFlipped;
        const fc = $('#flashcardEl');
        if (fc) fc.classList.toggle('flipped', state.flashFlipped);
      } else if (e.key === 'ArrowRight') {
        $('#flashNext')?.click();
      } else if (e.key === 'ArrowLeft') {
        $('#flashPrev')?.click();
      }
    } else if (
      state.slideMode &&
      (state.view === 'unit3' || state.view === 'unit4' || state.view === 'unit5') &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
    ) {
      if (e.key === 'ArrowRight' || (state.presentMode && e.key === ' ')) {
        e.preventDefault();
        const nextBtn = $('[data-slide-nav="1"]');
        if (nextBtn) nextBtn.click();
        else if (state.presentMode) {
          const nextUnitId = state.view === 'unit3' ? 'unit4' : state.view === 'unit4' ? 'unit5' : null;
          if (nextUnitId) {
            state.slideIdx[nextUnitId] = 0;
            navigateTo(nextUnitId);
          }
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        $('[data-slide-nav="-1"]')?.click();
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const tabMap = { '1': 'concept', '2': 'tech', '3': 'memory', '4': 'exam' };
        state.slideTab = tabMap[e.key];
        renderMain();
      }
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  document.addEventListener('touchstart', (e) => {
    if (!e.target.closest('.slide-deck') || e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (!touchStartX || !e.target.closest('.slide-deck') || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    touchStartX = 0;
    touchStartY = 0;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) $('[data-slide-nav="1"]')?.click();
      else $('[data-slide-nav="-1"]')?.click();
    }
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    $('#readingProgress').style.width = `${Math.min(100, Math.max(0, pct))}%`;
  });

  function syncFromHash() {
    const raw = location.hash.replace(/^#/, '');
    if (!raw) {
      navigateTo('home', null, false);
      return;
    }
    const [view, topicId] = raw.split('/');
    navigateTo(view || 'home', topicId || null, false);
  }

  window.addEventListener('hashchange', syncFromHash);

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && state.presentMode) {
      state.presentMode = false;
      applyModes();
      renderMain();
    }
  });

  /* ---------- Init ---------- */
  updateProgressUI();
  if (location.hash) {
    syncFromHash();
  } else {
    renderSidebar();
    renderMain();
  }
})();
