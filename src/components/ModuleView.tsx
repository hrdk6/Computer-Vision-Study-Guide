import React, { useEffect, useState } from 'react';
import { Box, BookOpen, HelpCircle, ListTree, ChevronDown, ChevronRight } from 'lucide-react';
import { ModuleData } from '../types';
import { MathDisplay, RichText } from './MathBlock';
import { ExamDiagram } from './ExamDiagrams';
import { ImportantQuestionsView } from './ImportantQuestionsView';
import { Module1Lab } from './labs/Module1Lab';
import { Module2Lab } from './labs/Module2Lab';
import { Module3Lab } from './labs/Module3Lab';
import { Module4Lab } from './labs/Module4Lab';
import { Module5Lab } from './labs/Module5Lab';

interface ModuleViewProps {
  moduleData: ModuleData;
  initialTab?: 'notes' | 'questions';
  targetId?: string;
  targetNonce?: number;
  activeSectionId?: string;
  onActiveSectionChange?: (sectionId: string) => void;
  onTabChange?: (tab: 'notes' | 'questions') => void;
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
  onNavigateModule?: (moduleId: number) => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  moduleData,
  initialTab = 'notes',
  targetId,
  targetNonce,
  activeSectionId,
  onActiveSectionChange,
  onTabChange,
  masteredIds,
  onToggleMastered,
  onNavigateModule,
}) => {
  const [tab, setTab] = useState<'notes' | 'questions'>(initialTab);
  const [labPreset, setLabPreset] = useState<string | undefined>(undefined);
  const [tocOpen, setTocOpen] = useState(true);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, moduleData.id]);

  useEffect(() => {
    if (tab === 'notes' && targetId) {
      const timer = setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        onActiveSectionChange?.(targetId);
      }, 70);
      return () => clearTimeout(timer);
    }
  }, [tab, targetId, targetNonce, onActiveSectionChange]);

  // Scroll-spy for active sub-topic highlight in sidebar
  useEffect(() => {
    if (tab !== 'notes' || !onActiveSectionChange) return;
    const sectionEls = moduleData.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          onActiveSectionChange(visible[0].target.id);
        }
      },
      { rootMargin: '-84px 0px -65% 0px', threshold: 0.05 }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tab, moduleData.sections, onActiveSectionChange]);

  const switchTab = (next: 'notes' | 'questions') => {
    setTab(next);
    onTabChange?.(next);
  };

  const handleActivatePreset = (presetId: string) => {
    setLabPreset(presetId);
    const labEl = document.getElementById('module-3d-lab');
    labEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleJumpToSection = (sectionId: string) => {
    switchTab('notes');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      onActiveSectionChange?.(sectionId);
    }, 60);
  };

  const renderLab = () => {
    switch (moduleData.labId) {
      case 'module1':
        return <Module1Lab externalPreset={labPreset} />;
      case 'module2':
        return <Module2Lab externalPreset={labPreset} />;
      case 'module3':
        return <Module3Lab externalPreset={labPreset} />;
      case 'module4':
        return <Module4Lab externalPreset={labPreset} />;
      case 'module5':
        return <Module5Lab externalPreset={labPreset} />;
    }
  };

  return (
    <div>
      <header className="module-header">
        <div style={{ fontSize: '0.88rem', color: 'var(--cobalt)', fontWeight: 600, marginBottom: 4 }}>
          Module {moduleData.id} of 5 — {moduleData.contactHours} ({moduleData.slideCount} lecture slides)
        </div>
        <h1 className="module-title">{moduleData.title}</h1>
        <p className="module-syllabus-note">
          <strong>Syllabus coverage:</strong> {moduleData.syllabusSummary} ({moduleData.syllabusRefs})
        </p>

        <div className="view-segment" role="tablist">
          <button
            role="tab"
            aria-selected={tab === 'notes'}
            className={`segment-btn ${tab === 'notes' ? 'active' : ''}`}
            onClick={() => switchTab('notes')}
          >
            <BookOpen size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            Full Study Notes ({moduleData.sections.length})
          </button>
          <button
            role="tab"
            aria-selected={tab === 'questions'}
            className={`segment-btn ${tab === 'questions' ? 'active' : ''}`}
            onClick={() => switchTab('questions')}
          >
            <HelpCircle size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            Important Questions ({moduleData.importantQuestions.length > 0 ? moduleData.importantQuestions.length : 'Pending'})
          </button>
        </div>
      </header>

      {tab === 'notes' ? (
        <>
          <nav className="subtopics-directory" aria-label={`Module ${moduleData.id} sub-topics`}>
            <button
              className="subtopics-dir-header"
              onClick={() => setTocOpen((o) => !o)}
              aria-expanded={tocOpen}
            >
              <span className="subtopics-dir-title">
                <ListTree size={16} />
                Sub-Topics in Module {moduleData.id} ({moduleData.sections.length})
              </span>
              <span className="subtopics-dir-toggle">
                {tocOpen ? 'Hide list' : 'Show list'}
                {tocOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              </span>
            </button>
            {tocOpen && (
              <div className="subtopics-dir-grid">
                {moduleData.sections.map((sec) => (
                  <button
                    key={sec.id}
                    className={`subtopics-dir-item ${activeSectionId === sec.id ? 'active' : ''}`}
                    onClick={() => handleJumpToSection(sec.id)}
                  >
                    <span className="subtopics-dir-name">{sec.title}</span>
                    <span className="subtopics-dir-ref">{sec.slideRef}</span>
                  </button>
                ))}
              </div>
            )}
          </nav>

          {renderLab()}

          <div className="study-sheet">
            {moduleData.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="study-section">
                <div className="section-header-row">
                  <h2 className="section-title">{sec.title}</h2>
                  <span className="slide-ref-tag">{sec.slideRef}</span>
                </div>

                {sec.summary && (
                  <p className="section-summary prose-measure">
                    <RichText text={sec.summary} />
                  </p>
                )}

                {sec.points && sec.points.length > 0 && (
                  <ul className="study-list">
                    {sec.points.map((pt, idx) => (
                      <li key={idx}>
                        <RichText text={pt} />
                      </li>
                    ))}
                  </ul>
                )}

                {sec.numberedPoints && sec.numberedPoints.length > 0 && (
                  <ol className="study-list">
                    {sec.numberedPoints.map((pt, idx) => (
                      <li key={idx}>
                        <RichText text={pt} />
                      </li>
                    ))}
                  </ol>
                )}

                {sec.formulas &&
                  sec.formulas.map((f) => (
                    <MathDisplay
                      key={f.id}
                      label={f.label}
                      latex={f.latex}
                      where={f.where}
                      examNote={f.examNote}
                    />
                  ))}

                {sec.diagram && <ExamDiagram diagram={sec.diagram} />}

                {sec.algorithm && (
                  <div className="algo-box">
                    <div className="algo-title">{sec.algorithm.title}</div>
                    <ol className="algo-lines">
                      {sec.algorithm.steps.map((step, sIdx) => (
                        <li key={sIdx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {sec.table && (
                  <div className="table-wrap">
                    <table className="study-table">
                      <thead>
                        <tr>
                          {sec.table.headers.map((h, hi) => (
                            <th key={hi}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci}>
                                <RichText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sec.examTip && (
                  <div className="exam-tip-box">
                    <strong>Exam writing note: </strong>
                    <RichText text={sec.examTip} />
                  </div>
                )}

                {sec.labPreset && (
                  <button
                    className="lab-jump-btn"
                    onClick={() => handleActivatePreset(sec.labPreset!.presetId)}
                  >
                    <Box size={15} />
                    {sec.labPreset.label}
                  </button>
                )}
              </section>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginTop: 28,
              paddingTop: 20,
              borderTop: '1px solid var(--border-hairline)',
            }}
          >
            <button
              className="btn-primary"
              onClick={() => {
                switchTab('questions');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <HelpCircle size={16} />
              Practice Module {moduleData.id} Important Questions
            </button>
            <div style={{ display: 'flex', gap: 10 }}>
              {moduleData.id > 1 && onNavigateModule && (
                <button className="btn-secondary" onClick={() => onNavigateModule(moduleData.id - 1)}>
                  Previous: Module {moduleData.id - 1}
                </button>
              )}
              {moduleData.id < 5 && onNavigateModule && (
                <button className="btn-secondary" onClick={() => onNavigateModule(moduleData.id + 1)}>
                  Next: Module {moduleData.id + 1}
                </button>
              )}
            </div>
          </div>
        </>
      ) : (
        <ImportantQuestionsView
          moduleNumber={moduleData.id}
          questions={moduleData.importantQuestions}
          pendingNote={moduleData.questionsPendingNote}
          masteredIds={masteredIds}
          onToggleMastered={onToggleMastered}
          onJumpToSection={handleJumpToSection}
          focusedQuestionId={targetId}
          focusNonce={targetNonce}
        />
      )}
    </div>
  );
};
