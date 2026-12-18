import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Home,
  ListTree,
  Menu,
  Moon,
  Printer,
  Search,
  Sigma,
  Sun,
  X,
} from 'lucide-react';
import { allModules } from './data';
import { HeroOpticalStage } from './components/labs/HeroOpticalStage';
import { ModuleView } from './components/ModuleView';
import { FormulaSheetView } from './components/FormulaSheetView';
import { LabSandboxView } from './components/LabSandboxView';

type ActiveRoute =
  | { view: 'overview' }
  | {
      view: 'module';
      moduleId: number;
      initialTab: 'notes' | 'questions';
      targetId?: string;
      targetNonce?: number;
    }
  | { view: 'formulas' }
  | { view: 'labs' };

const STORAGE_KEY = 'cv-18ai742-mastered-v1';
const THEME_KEY = 'cv-18ai742-theme-v1';

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>({ view: 'overview' });
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [expandedRailModules, setExpandedRailModules] = useState<Set<number>>(() => new Set([3, 4]));
  const [railSubMode, setRailSubMode] = useState<Record<number, 'topics' | 'questions'>>({});
  const [expandedOverviewMods, setExpandedOverviewMods] = useState<Set<number>>(() => new Set());
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  const totalQuestions = useMemo(
    () => allModules.reduce((acc, m) => acc + m.importantQuestions.length, 0),
    []
  );

  const masteredTotal = useMemo(
    () =>
      allModules.reduce(
        (acc, m) => acc + m.importantQuestions.filter((q) => masteredIds.has(q.id)).length,
        0
      ),
    [masteredIds]
  );

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleRailExpand = (moduleId: number) => {
    setExpandedRailModules((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) next.delete(moduleId);
      else next.add(moduleId);
      return next;
    });
  };

  const toggleOverviewExpand = (moduleId: number) => {
    setExpandedOverviewMods((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) next.delete(moduleId);
      else next.add(moduleId);
      return next;
    });
  };

  const navigate = (nextRoute: ActiveRoute) => {
    setRoute(nextRoute);
    setSearchQuery('');
    setMobileMenuOpen(false);
    if (nextRoute.view === 'module') {
      setExpandedRailModules((prev) => {
        const next = new Set(prev);
        next.add(nextRoute.moduleId);
        return next;
      });
      setRailSubMode((prev) => ({
        ...prev,
        [nextRoute.moduleId]: nextRoute.initialTab === 'questions' ? 'questions' : 'topics',
      }));
      if (nextRoute.targetId && nextRoute.initialTab === 'notes') {
        setActiveSectionId(nextRoute.targetId);
      } else if (!nextRoute.targetId) {
        const mod = allModules.find((m) => m.id === nextRoute.moduleId);
        setActiveSectionId(mod?.sections[0]?.id || '');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const jumpToSubtopic = (moduleId: number, sectionId: string) => {
    navigate({
      view: 'module',
      moduleId,
      initialTab: 'notes',
      targetId: sectionId,
      targetNonce: Date.now(),
    });
  };

  const jumpToQuestion = (moduleId: number, questionId: string) => {
    navigate({
      view: 'module',
      moduleId,
      initialTab: 'questions',
      targetId: questionId,
      targetNonce: Date.now(),
    });
  };

  const searchHits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: {
      kind: 'Section' | 'Important Q';
      moduleId: number;
      title: string;
      snippet: string;
      targetId: string;
    }[] = [];

    for (const mod of allModules) {
      for (const sec of mod.sections) {
        const blob = [
          sec.title,
          sec.summary || '',
          ...(sec.points || []),
          ...(sec.numberedPoints || []),
          ...(sec.formulas || []).map((f) => f.label),
        ]
          .join(' ')
          .toLowerCase();
        if (blob.includes(q)) {
          results.push({
            kind: 'Section',
            moduleId: mod.id,
            title: sec.title,
            snippet: sec.summary || (sec.points && sec.points[0]) || sec.slideRef,
            targetId: sec.id,
          });
        }
      }
      for (const iq of mod.importantQuestions) {
        const blob = [
          iq.question,
          iq.directAnswerIntro,
          ...iq.structuredPoints.map(
            (sp) => sp.heading + ' ' + (sp.paragraph || '') + ' ' + (sp.bullets || []).join(' ')
          ),
        ]
          .join(' ')
          .toLowerCase();
        if (blob.includes(q)) {
          results.push({
            kind: 'Important Q',
            moduleId: mod.id,
            title: `Q${iq.number}: ${iq.question}`,
            snippet: iq.directAnswerIntro,
            targetId: iq.id,
          });
        }
      }
    }
    return results.slice(0, 24);
  }, [searchQuery]);

  const activeModule =
    route.view === 'module' ? allModules.find((m) => m.id === route.moduleId) : undefined;

  return (
    <div className="app-shell">
      <div
        className={`mobile-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      <aside className={`course-rail ${mobileMenuOpen ? 'open' : ''}`} aria-label="Course Navigation">
        <div className="rail-brand">
          <h1 className="rail-brand-title">Computer Vision</h1>
          <p className="rail-brand-sub">Subject Code 18AI742 (Semester VII)</p>
          <div className="rail-progress-wrap">
            <div className="rail-progress-row">
              <span>Exam Question Mastery</span>
              <strong>
                {masteredTotal} / {totalQuestions}
              </strong>
            </div>
            <div className="rail-progress-track">
              <div
                className="rail-progress-fill"
                style={{
                  width: `${totalQuestions > 0 ? Math.round((masteredTotal / totalQuestions) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="rail-nav-group">
          <div className="rail-group-label">Study Workbench</div>
          <button
            className={`rail-btn ${route.view === 'overview' ? 'active' : ''}`}
            onClick={() => navigate({ view: 'overview' })}
          >
            <Home size={17} />
            Course Overview
          </button>
          <button
            className={`rail-btn ${route.view === 'labs' ? 'active' : ''}`}
            onClick={() => navigate({ view: 'labs' })}
          >
            <Box size={17} />
            3D Optical Labs
          </button>
          <button
            className={`rail-btn ${route.view === 'formulas' ? 'active' : ''}`}
            onClick={() => navigate({ view: 'formulas' })}
          >
            <Sigma size={17} />
            Complete Formula Sheet
          </button>
        </div>

        <div className="rail-nav-group" style={{ flex: 1 }}>
          <div className="rail-group-label">Modules &amp; Sub-Topics</div>
          {allModules.map((mod) => {
            const isActive = route.view === 'module' && route.moduleId === mod.id;
            const isExpanded = expandedRailModules.has(mod.id);
            const subMode = railSubMode[mod.id] || 'topics';
            const qDone = mod.importantQuestions.filter((q) => masteredIds.has(q.id)).length;
            const qCount = mod.importantQuestions.length;

            return (
              <div key={mod.id} className="rail-module-tree">
                <div className={`rail-module-row ${isActive ? 'active' : ''}`}>
                  <button
                    className="rail-module-main"
                    onClick={() => navigate({ view: 'module', moduleId: mod.id, initialTab: 'notes' })}
                  >
                    <span className="module-num-badge">{mod.id}</span>
                    <span className="rail-module-text">
                      <div className="rail-module-name">{mod.shortTitle}</div>
                      <div className="rail-module-meta">
                        {mod.sections.length} topics — {qDone}/{qCount} Qs
                      </div>
                    </span>
                  </button>
                  <button
                    className="rail-expand-btn"
                    onClick={() => toggleRailExpand(mod.id)}
                    aria-expanded={isExpanded}
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} Module ${mod.id} sub-topics`}
                    title={isExpanded ? 'Hide sub-topics' : 'Show sub-topics'}
                  >
                    {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </button>
                </div>

                {isExpanded && (
                  <div className="rail-sub-panel">
                    <div className="rail-sub-switch">
                      <button
                        className={`rail-sub-tab ${subMode === 'topics' ? 'active' : ''}`}
                        onClick={() => setRailSubMode((prev) => ({ ...prev, [mod.id]: 'topics' }))}
                      >
                        Sub-topics ({mod.sections.length})
                      </button>
                      <button
                        className={`rail-sub-tab ${subMode === 'questions' ? 'active' : ''}`}
                        onClick={() => setRailSubMode((prev) => ({ ...prev, [mod.id]: 'questions' }))}
                      >
                        Exam Qs ({qCount})
                      </button>
                    </div>

                    {subMode === 'topics' ? (
                      <ul className="rail-sub-list">
                        {mod.sections.map((sec) => {
                          const secActive = isActive && route.initialTab === 'notes' && activeSectionId === sec.id;
                          return (
                            <li key={sec.id}>
                              <button
                                className={`rail-sub-link ${secActive ? 'active' : ''}`}
                                onClick={() => jumpToSubtopic(mod.id, sec.id)}
                                title={`${sec.title} (${sec.slideRef})`}
                              >
                                <span className="rail-sub-link-title">{sec.title}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <ul className="rail-sub-list">
                        {mod.importantQuestions.map((iq) => {
                          const isDone = masteredIds.has(iq.id);
                          const qActive = isActive && route.initialTab === 'questions' && route.targetId === iq.id;
                          return (
                            <li key={iq.id}>
                              <button
                                className={`rail-sub-link ${qActive ? 'active' : ''} ${isDone ? 'mastered' : ''}`}
                                onClick={() => jumpToQuestion(mod.id, iq.id)}
                                title={iq.question}
                              >
                                <span className="rail-q-tag">Q{iq.number}</span>
                                <span className="rail-sub-link-title">{iq.question}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rail-footer">
          <button className="print-action-btn" onClick={() => window.print()}>
            <Printer size={15} />
            Print current view
          </button>
          <div>Strictly derived from your attached 18AI742 lecture slides and question banks.</div>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="top-utility-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle course navigation"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="search"
                className="search-input"
                placeholder="Search any definition, equation, algorithm, or important question..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="top-bar-right">
            <button
              className="theme-toggle-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              {theme === 'dark' ? 'Light mode' : 'Dark mode'}
            </button>
            <span className="fidelity-badge">
              <CheckCircle2 size={15} />
              Strictly Course-Faithful (Zero Extra Material)
            </span>
          </div>
        </header>

        <main className="workspace-inner">
          {searchQuery.trim().length >= 2 ? (
            <div className="search-results-sheet">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h2 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: '1.25rem' }}>
                  Search results for &ldquo;{searchQuery}&rdquo; ({searchHits.length})
                </h2>
                <button
                  className="btn-secondary"
                  style={{ padding: '5px 11px', fontSize: '0.84rem' }}
                  onClick={() => setSearchQuery('')}
                >
                  Clear search
                </button>
              </div>
              {searchHits.length === 0 ? (
                <p style={{ color: 'var(--ink-secondary)' }}>
                  No matching course topic or question found. Try terms like &ldquo;pinhole&rdquo;, &ldquo;Gaussian&rdquo;, &ldquo;RANSAC&rdquo;, &ldquo;epipolar&rdquo;, &ldquo;ICP&rdquo;, or &ldquo;Hough&rdquo;.
                </p>
              ) : (
                searchHits.map((hit, i) => (
                  <div key={`${hit.moduleId}-${hit.targetId}-${i}`} className="search-hit">
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--cobalt)', fontWeight: 600 }}>
                        Module {hit.moduleId} ({hit.kind})
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginTop: 2 }}>
                        {hit.title}
                      </div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginTop: 3 }}>
                        {hit.snippet.slice(0, 175)}
                        {hit.snippet.length > 175 ? '…' : ''}
                      </div>
                    </div>
                    <button
                      className="btn-secondary"
                      style={{ padding: '7px 12px', fontSize: '0.84rem', flexShrink: 0 }}
                      onClick={() => {
                        if (hit.kind === 'Important Q') {
                          jumpToQuestion(hit.moduleId, hit.targetId);
                        } else {
                          jumpToSubtopic(hit.moduleId, hit.targetId);
                        }
                      }}
                    >
                      Open
                    </button>
                  </div>
                ))
              )}
            </div>
          ) : route.view === 'overview' ? (
            <>
              <section className="hero-workbench">
                <div>
                  <h1 className="hero-heading">Computer Vision Exam Study Guide</h1>
                  <p className="hero-lead">
                    Built strictly from your five attached lecture decks (390 slides), official syllabus (18AI742), and all 65 exam questions. Every definition, derivation, formula, diagram, and model answer is structured so you can study directly and write with precision in your exam.
                  </p>
                  <div className="hero-actions">
                    <button
                      className="btn-primary"
                      onClick={() => navigate({ view: 'module', moduleId: 1, initialTab: 'notes' })}
                    >
                      <BookOpen size={17} />
                      Start Module 1
                    </button>
                    <button className="btn-secondary" onClick={() => navigate({ view: 'labs' })}>
                      <Box size={17} />
                      Explore 3D Labs
                    </button>
                    <button className="btn-secondary" onClick={() => navigate({ view: 'formulas' })}>
                      <Sigma size={17} />
                      Formula Sheet
                    </button>
                  </div>
                </div>
                <HeroOpticalStage />
              </section>

              <section className="exam-structure-strip" aria-label="University Exam Pattern">
                <div>
                  <div className="exam-fact-label">Subject &amp; Credits</div>
                  <div className="exam-fact-value">18AI742 (3 Credits)</div>
                </div>
                <div>
                  <div className="exam-fact-label">Paper Pattern</div>
                  <div className="exam-fact-value">Answer 5 of 10 Questions</div>
                </div>
                <div>
                  <div className="exam-fact-label">Marks Split</div>
                  <div className="exam-fact-value">20 Marks / Module (1 from each)</div>
                </div>
                <div>
                  <div className="exam-fact-label">Evaluation</div>
                  <div className="exam-fact-value">CIE 40 + SEE 60 (3 Hours)</div>
                </div>
              </section>

              <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', margin: 0 }}>
                    Five-Module Syllabus &amp; Sub-Topics Directory
                  </h2>
                  <span style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    Expand any module below or in the left sidebar to jump directly to a sub-topic
                  </span>
                </div>

                <div className="module-index-list">
                  {allModules.map((mod) => {
                    const qCount = mod.importantQuestions.length;
                    const qDone = mod.importantQuestions.filter((q) => masteredIds.has(q.id)).length;
                    const showSubs = expandedOverviewMods.has(mod.id);
                    return (
                      <div key={mod.id} className="module-index-entry">
                        <div className="module-index-row">
                          <div className="index-num">{mod.id}</div>
                          <div>
                            <h3 className="index-title">{mod.title}</h3>
                            <p className="index-desc">{mod.syllabusSummary}</p>
                            <div className="index-meta">
                              {mod.syllabusRefs} — {mod.slideCount} lecture slides — {qCount} Important Questions ({qDone} mastered)
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                            <button
                              className="btn-secondary"
                              style={{ padding: '8px 12px', fontSize: '0.85rem' }}
                              onClick={() => toggleOverviewExpand(mod.id)}
                              aria-expanded={showSubs}
                            >
                              <ListTree size={15} />
                              Sub-topics ({mod.sections.length})
                              {showSubs ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                            </button>
                            <button
                              className="btn-primary"
                              style={{ padding: '8px 13px', fontSize: '0.86rem' }}
                              onClick={() => navigate({ view: 'module', moduleId: mod.id, initialTab: 'notes' })}
                            >
                              <FileText size={15} />
                              Notes &amp; 3D Lab
                            </button>
                            <button
                              className="btn-secondary"
                              style={{ padding: '8px 13px', fontSize: '0.86rem' }}
                              onClick={() => navigate({ view: 'module', moduleId: mod.id, initialTab: 'questions' })}
                            >
                              Exam Qs ({qCount})
                            </button>
                          </div>
                        </div>

                        {showSubs && (
                          <div className="overview-subtopics-drawer">
                            {mod.sections.map((sec) => (
                              <button
                                key={sec.id}
                                className="subtopics-dir-item"
                                onClick={() => jumpToSubtopic(mod.id, sec.id)}
                              >
                                <span className="subtopics-dir-name">{sec.title}</span>
                                <span className="subtopics-dir-ref">{sec.slideRef}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          ) : route.view === 'formulas' ? (
            <FormulaSheetView
              modules={allModules}
              onOpenModule={(id) => navigate({ view: 'module', moduleId: id, initialTab: 'notes' })}
            />
          ) : route.view === 'labs' ? (
            <LabSandboxView />
          ) : activeModule ? (
            <ModuleView
              key={activeModule.id}
              moduleData={activeModule}
              initialTab={route.initialTab}
              targetId={route.targetId}
              targetNonce={route.targetNonce}
              activeSectionId={activeSectionId}
              onActiveSectionChange={setActiveSectionId}
              onTabChange={(nextTab) => {
                setRoute((prev) =>
                  prev.view === 'module' ? { ...prev, initialTab: nextTab, targetId: undefined } : prev
                );
                setRailSubMode((prev) => ({
                  ...prev,
                  [activeModule.id]: nextTab === 'questions' ? 'questions' : 'topics',
                }));
              }}
              masteredIds={masteredIds}
              onToggleMastered={toggleMastered}
              onNavigateModule={(id) => navigate({ view: 'module', moduleId: id, initialTab: 'notes' })}
            />
          ) : null}
        </main>
      </div>
    </div>
  );
}
