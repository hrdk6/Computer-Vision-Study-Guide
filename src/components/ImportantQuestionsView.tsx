import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, Circle, BookOpen, Pencil } from 'lucide-react';
import { ImportantQuestion } from '../types';
import { MathDisplay, RichText } from './MathBlock';

interface ImportantQuestionsViewProps {
  moduleNumber: number;
  questions: ImportantQuestion[];
  pendingNote?: string;
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
  onJumpToSection?: (sectionId: string) => void;
  focusedQuestionId?: string;
  focusNonce?: number;
}

export const ImportantQuestionsView: React.FC<ImportantQuestionsViewProps> = ({
  moduleNumber,
  questions,
  pendingNote,
  masteredIds,
  onToggleMastered,
  onJumpToSection,
  focusedQuestionId,
  focusNonce,
}) => {
  const [openIds, setOpenIds] = useState<Set<string>>(() => {
    if (focusedQuestionId) return new Set([focusedQuestionId]);
    return questions.length > 0 ? new Set([questions[0].id]) : new Set();
  });

  useEffect(() => {
    if (!focusedQuestionId) return;
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.add(focusedQuestionId);
      return next;
    });
    const timer = setTimeout(() => {
      document.getElementById(focusedQuestionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => clearTimeout(timer);
  }, [focusedQuestionId, focusNonce]);

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setOpenIds(new Set(questions.map((q) => q.id)));
  const collapseAll = () => setOpenIds(new Set());

  if (questions.length === 0) {
    return (
      <div className="pending-banner">
        <h3>Module {moduleNumber} Important Questions Pending</h3>
        <p style={{ margin: 0 }}>{pendingNote}</p>
      </div>
    );
  }

  const masteredCount = questions.filter((q) => masteredIds.has(q.id)).length;

  return (
    <div>
      <div className="iq-toolbar">
        <div>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>
            Exam Question Bank ({questions.length} Questions)
          </strong>
          <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
            {masteredCount} of {questions.length} mastered — structured directly for writing in your 18AI742 exam paper
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-secondary" style={{ padding: '7px 13px', fontSize: '0.85rem' }} onClick={expandAll}>
            Expand all answers
          </button>
          <button className="btn-secondary" style={{ padding: '7px 13px', fontSize: '0.85rem' }} onClick={collapseAll}>
            Collapse all
          </button>
        </div>
      </div>

      <div className="iq-list">
        {questions.map((q) => {
          const isOpen = openIds.has(q.id);
          const isMastered = masteredIds.has(q.id);
          return (
            <article key={q.id} id={q.id} className={`iq-item ${isMastered ? 'mastered' : ''} ${focusedQuestionId === q.id ? 'focused' : ''}`}>
              <button
                className="iq-header"
                onClick={() => toggleOpen(q.id)}
                aria-expanded={isOpen}
              >
                <div className="iq-q-left">
                  <span className="iq-num">Q{q.number}</span>
                  <div>
                    <div className="iq-question-text">{q.question}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                      Source: {q.slideRef}
                      {isMastered ? ' — Mastered' : ''}
                    </div>
                  </div>
                </div>
                <span style={{ color: 'var(--ink-muted)', flexShrink: 0, marginTop: 3 }}>
                  {isOpen ? <ChevronDown size={19} /> : <ChevronRight size={19} />}
                </span>
              </button>

              {isOpen && (
                <div className="iq-body">
                  <div className="iq-answer-bar">
                    <span style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                      Exam-Ready Model Answer
                    </span>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {q.linkedSectionId && onJumpToSection && (
                        <button
                          className="master-toggle-btn"
                          onClick={() => onJumpToSection(q.linkedSectionId!)}
                        >
                          <BookOpen size={15} />
                          Open source notes
                        </button>
                      )}
                      <button
                        className={`master-toggle-btn ${isMastered ? 'done' : ''}`}
                        onClick={() => onToggleMastered(q.id)}
                      >
                        {isMastered ? <CheckCircle2 size={15} /> : <Circle size={15} />}
                        {isMastered ? 'Mastered' : 'Mark as mastered'}
                      </button>
                    </div>
                  </div>

                  <p className="prose-measure" style={{ marginTop: 0, marginBottom: 16 }}>
                    <RichText text={q.directAnswerIntro} />
                  </p>

                  {q.structuredPoints.map((block, bIdx) => (
                    <div key={bIdx} className="iq-subblock">
                      <h4 className="iq-subblock-heading">{block.heading}</h4>
                      {block.paragraph && (
                        <p style={{ margin: '0 0 8px' }}>
                          <RichText text={block.paragraph} />
                        </p>
                      )}
                      {block.latex && (
                        <MathDisplay latex={block.latex} where={block.where} />
                      )}
                      {block.bullets && (
                        <ul className="study-list" style={{ marginBottom: 8 }}>
                          {block.bullets.map((b, i) => (
                            <li key={i}>
                              <RichText text={b} />
                            </li>
                          ))}
                        </ul>
                      )}
                      {block.algorithm && (
                        <div className="algo-box">
                          <div className="algo-title">{block.algorithm.title}</div>
                          <ol className="algo-lines">
                            {block.algorithm.steps.map((s, si) => (
                              <li key={si}>{s}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                      {block.table && (
                        <div className="table-wrap">
                          <table className="study-table">
                            <thead>
                              <tr>
                                {block.table.headers.map((h, hi) => (
                                  <th key={hi}>{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {block.table.rows.map((row, ri) => (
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
                    </div>
                  ))}

                  {q.diagramToDraw && (
                    <div className="iq-diagram-note">
                      <Pencil size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                      <strong>Diagram to draw in exam:</strong> {q.diagramToDraw}
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
