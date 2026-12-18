import React from 'react';
import { DiagramSpec, DiagramType } from '../types';
import { renderModule1Diagram } from './diagrams/Module1Diagrams';
import { renderModule2Diagram } from './diagrams/Module2Diagrams';
import { renderModule3Diagram } from './diagrams/Module3Diagrams';
import { renderModule4Diagram } from './diagrams/Module4Diagrams';
import { renderModule5Diagram } from './diagrams/Module5Diagrams';

export const ExamDiagram: React.FC<{ diagram: DiagramSpec }> = ({ diagram }) => {
  return (
    <figure className="exam-diagram-figure">
      <div className="exam-diagram-title">{diagram.title}</div>
      <div style={{ width: '100%', overflowX: 'auto' }}>
        {renderDiagramSvg(diagram.type)}
      </div>
      {diagram.caption && (
        <figcaption className="exam-diagram-caption">{diagram.caption}</figcaption>
      )}
    </figure>
  );
};

function renderDiagramSvg(type: DiagramType): React.ReactNode {
  return (
    renderModule1Diagram(type) ??
    renderModule2Diagram(type) ??
    renderModule3Diagram(type) ??
    renderModule4Diagram(type) ??
    renderModule5Diagram(type)
  );
}
