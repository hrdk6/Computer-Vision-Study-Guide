export interface FormulaItem {
  id: string;
  label: string;
  latex: string;
  where?: string[];
  examNote?: string;
}

export type DiagramType =
  // Module 1
  | 'human-vs-cv'
  | 'pinhole-geometry'
  | 'similar-triangles'
  | 'sensor-and-calibration'
  | 'fov-triangle'
  | 'projection-compare'
  | 'rodrigues-axis-angle'
  // Module 2
  | 'linear-filter-overview'
  | 'conv-kernel-grid'
  | 'box-vs-gaussian-blur'
  | 'gaussian-bell-sigma'
  | 'discrete-gaussian-grid'
  | 'finite-diff-strip'
  | 'conv-sliding'
  | 'shift-invariance-camera'
  | 'lsi-impulse-derivation'
  | 'impulse-response-2d'
  | 'aliasing-spectrum'
  // Module 3
  | 'stereopsis-horopter'
  | 'epipolar-2d'
  | 'stereo-depth-triangles'
  | 'stereo-triangulation'
  | 'geometric-vs-algebraic-recon'
  | 'stereo-rectification'
  | 'vieth-muller-circle'
  | 'correlation-matching-windows'
  | 'cosine-similarity-vectors'
  | 'ordering-and-dp-stereo'
  | 'three-camera-disambiguation'
  // Module 4
  | 'clustering-segmentation-intro'
  | 'gestalt-four-strips'
  | 'figure-ground-nested'
  | 'clustering-dendrogram'
  | 'hough-duality'
  | 'ransac-outliers'
  | 'm-estimator-curves'
  // Module 5
  | 'registration-pipeline'
  | 'registration-alignment'
  | 'feature-vs-intensity-reg'
  | 'surface-contour'
  | 'range-detection-pipeline'
  | 'object-recognition-flow'
  | 'generalized-hough-transform'
  | 'template-matching'
  | 'range-3d-recognition-pipeline'
  | 'perceptual-grouping-gestalt'
  | 'geometric-hashing';

export interface DiagramSpec {
  id: string;
  title: string;
  caption?: string;
  type: DiagramType;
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
  diagram?: DiagramSpec;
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
