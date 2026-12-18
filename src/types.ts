export interface FormulaItem {
  id: string;
  label: string;
  latex: string;
  where?: string[];
  examNote?: string;
}

export interface DiagramSpec {
  id: string;
  title: string;
  caption: string;
  type:
    | 'human-vs-cv'
    | 'pinhole-geometry'
    | 'projection-compare'
    | 'conv-sliding'
    | 'aliasing-spectrum'
    | 'epipolar-2d'
    | 'clustering-dendrogram'
    | 'hough-duality'
    | 'ransac-outliers'
    | 'registration-pipeline'
    | 'surface-contour';
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface AlgorithmBlock {
  title: string;
  steps: string[];
}

export interface StudySubsection {
  id: string;
  title: string;
  slideRef: string;
  summary?: string;
  points?: string[];
  numberedPoints?: string[];
  formulas?: FormulaItem[];
  table?: ComparisonTable;
  algorithm?: AlgorithmBlock;
  examTip?: string;
  diagram?: DiagramSpec;
  labPreset?: {
    label: string;
    presetId: string;
  };
}

export interface ImportantQuestion {
  id: string;
  number: number;
  question: string;
  marksHint?: string;
  slideRef: string;
  directAnswerIntro: string;
  structuredPoints: {
    heading: string;
    bullets?: string[];
    paragraph?: string;
    latex?: string;
    where?: string[];
    table?: ComparisonTable;
    algorithm?: AlgorithmBlock;
  }[];
  diagramToDraw?: string;
  linkedSectionId?: string;
}

export interface ModuleData {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  syllabusRefs: string;
  syllabusSummary: string;
  contactHours: string;
  slideCount: number;
  labId: 'module1' | 'module2' | 'module3' | 'module4' | 'module5';
  labTitle: string;
  labSubtitle: string;
  sections: StudySubsection[];
  importantQuestions: ImportantQuestion[];
  questionsPendingNote?: string;
}
