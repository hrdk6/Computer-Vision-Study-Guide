import React from 'react';
import { ModuleData } from '../types';
import { MathDisplay } from './MathBlock';

interface FormulaSheetViewProps {
  modules: ModuleData[];
  onOpenModule: (moduleId: number) => void;
}

export const FormulaSheetView: React.FC<FormulaSheetViewProps> = ({ modules, onOpenModule }) => {
  return (
    <div>
      <div className="module-header">
        <h1 className="module-title">Complete Exam Formula Sheet</h1>
        <p className="module-syllabus-note">
          Every mathematical equation, matrix, and derivation from Modules 1 to 5 in one fast revision sheet. Nothing outside your attached course slides is included.
        </p>
      </div>

      {modules.map((mod) => {
        const allFormulas = mod.sections.flatMap((sec) =>
          (sec.formulas || []).map((f) => ({ ...f, sectionTitle: sec.title, slideRef: sec.slideRef }))
        );
        return (
          <section key={mod.id} className="formula-module-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: 0 }}>
                Module {mod.id}: {mod.title}
              </h2>
              <button
                className="btn-secondary"
                style={{ padding: '6px 12px', fontSize: '0.84rem' }}
                onClick={() => onOpenModule(mod.id)}
              >
                Open Module {mod.id} notes
              </button>
            </div>
            {allFormulas.map((f) => (
              <MathDisplay
                key={`${mod.id}-${f.id}`}
                label={`${f.label} (${f.slideRef})`}
                latex={f.latex}
                where={f.where}
                examNote={f.examNote}
              />
            ))}
          </section>
        );
      })}
    </div>
  );
};
