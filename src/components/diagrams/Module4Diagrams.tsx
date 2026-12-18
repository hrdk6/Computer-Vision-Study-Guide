import React from 'react';
import { DiagramType } from '../../types';
import { ArrowDefs, FONT_DISPLAY, FONT_MONO, SVG_COLORS as C } from './palette';

function buildMEstimatorPath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  steps: number,
  toSvgX: (x: number) => number,
  toSvgY: (y: number) => number,
  yCap = 2.45
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (i / steps) * (xMax - xMin);
    const y = fn(x);
    if (y <= yCap) {
      pts.push(`${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`);
    }
  }
  return pts.join(' ');
}

export function renderModule4Diagram(type: DiagramType): React.ReactNode | null {
  switch (type) {
    case 'clustering-segmentation-intro':
      return (
        <svg viewBox="0 0 720 236" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Unsupervised clustering in feature space producing three color-coded clusters and corresponding segmented image regions">
          <ArrowDefs prefix="m4-cseg" />
          {/* Left Panel: Feature Space Unlabeled -> 3 Clusters */}
          <rect x="8" y="8" width="368" height="220" rx="8" fill={C.surface} stroke={C.border} />
          <text x="192" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>1. Feature-Space Clustering (Unsupervised)</text>

          {/* Mini Unlabeled Scatter */}
          <line x1="26" y1="184" x2="156" y2="184" stroke={C.muted} strokeWidth="1.2" />
          <line x1="26" y1="54" x2="26" y2="184" stroke={C.muted} strokeWidth="1.2" />
          {[
            [48, 82], [60, 74], [54, 96], [68, 88],
            [116, 78], [130, 86], [122, 98], [136, 74],
            [80, 146], [92, 158], [104, 148], [88, 166],
          ].map(([x, y], i) => (
            <circle key={`u-${i}`} cx={x} cy={y} r="3.8" fill={C.muted} />
          ))}
          <text x="90" y="204" textAnchor="middle" fontSize="10.2" fill={C.muted}>Unlabeled pixels</text>

          <line x1="164" y1="120" x2="200" y2="120" stroke={C.cobalt} strokeWidth="2.2" markerEnd="url(#m4-cseg-c)" />
          <text x="182" y="110" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.cobalt}>Cluster</text>

          {/* Clustered Scatter (3 Color-Coded Clusters) */}
          <line x1="214" y1="184" x2="356" y2="184" stroke={C.muted} strokeWidth="1.2" />
          <line x1="214" y1="54" x2="214" y2="184" stroke={C.muted} strokeWidth="1.2" />
          {/* Cluster 1 (Sky - cobalt) */}
          <ellipse cx="246" cy="84" rx="22" ry="20" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.3" strokeDasharray="3 2" />
          {[[236, 82], [248, 74], [242, 94], [256, 86]].map(([x, y], i) => (
            <circle key={`c1-${i}`} cx={x} cy={y} r="3.8" fill={C.cobalt} />
          ))}
          {/* Cluster 2 (Sun/Roof - amber) */}
          <ellipse cx="320" cy="84" rx="22" ry="20" fill={C.tintAmber} stroke={C.amber} strokeWidth="1.3" strokeDasharray="3 2" />
          {[[310, 78], [324, 86], [316, 96], [330, 74]].map(([x, y], i) => (
            <circle key={`c2-${i}`} cx={x} cy={y} r="3.8" fill={C.amber} />
          ))}
          {/* Cluster 3 (Hills - emerald) */}
          <ellipse cx="282" cy="154" rx="26" ry="20" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.3" strokeDasharray="3 2" />
          {[[268, 146], [280, 158], [294, 148], [276, 166]].map(([x, y], i) => (
            <circle key={`c3-${i}`} cx={x} cy={y} r="3.8" fill={C.emerald} />
          ))}
          <text x="285" y="204" textAnchor="middle" fontSize="10.2" fontWeight="600" fill={C.cobalt}>3 Color-Coded Clusters</text>

          {/* Right Panel: Split-Screen Scene -> Segmented Regions */}
          <rect x="390" y="8" width="322" height="220" rx="8" fill={C.surface} stroke={C.border} />
          <text x="551" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>2. Image Partitioned into Segments</text>

          {/* Left half: Original Scene */}
          <g>
            <rect x="408" y="48" width="124" height="130" rx="6" fill={C.tintBlue} stroke={C.border} strokeWidth="1.4" />
            <circle cx="496" cy="78" r="16" fill={C.amber} opacity="0.85" />
            <path d="M 408 142 Q 448 104 492 134 T 532 130 L 532 178 L 408 178 Z" fill={C.emerald} opacity="0.7" />
            {/* subtle texture strokes */}
            <line x1="426" y1="156" x2="462" y2="156" stroke={C.surface} strokeWidth="1" opacity="0.5" />
            <line x1="472" y1="164" x2="514" y2="164" stroke={C.surface} strokeWidth="1" opacity="0.5" />
            <text x="470" y="198" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.ink}>Original Scene</text>
          </g>

          <line x1="538" y1="112" x2="564" y2="112" stroke={C.emerald} strokeWidth="2.2" markerEnd="url(#m4-cseg-e)" />

          {/* Right half: Segmented Label Mask */}
          <g>
            <rect x="570" y="48" width="124" height="130" rx="6" fill={C.cobalt} stroke={C.ink} strokeWidth="1.4" />
            <circle cx="658" cy="78" r="16" fill={C.amber} stroke={C.ink} strokeWidth="1.6" />
            <path d="M 570 142 Q 610 104 654 134 T 694 130 L 694 178 L 570 178 Z" fill={C.emerald} stroke={C.ink} strokeWidth="1.6" />
            <text x="604" y="76" fontSize="10" fontWeight="700" fill="#FFFFFF">Seg 1</text>
            <text x="658" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0B1120">S2</text>
            <text x="632" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0B1120">Segment 3</text>
            <text x="632" y="198" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.emerald}>Segmented Regions</text>
          </g>

          <text x="551" y="217" textAnchor="middle" fontSize="10" fill={C.muted}>Each cluster in feature space maps to one image segment</text>
        </svg>
      );

    case 'gestalt-four-strips':
      return (
        <svg viewBox="0 0 720 268" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Four Gestalt grouping strips from Slide 12: Proximity, Similarity, Common Fate, and Common Region">
          <ArrowDefs prefix="m4-gest" />
          {/* Strip 1: Proximity */}
          <rect x="10" y="10" width="700" height="56" rx="8" fill={C.surface} stroke={C.border} />
          <text x="26" y="42" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>1. Proximity</text>
          <text x="150" y="42" fontSize="10.5" fill={C.muted}>(3 close pairs)</text>
          {[286, 316, 424, 454, 562, 592].map((cx, i) => (
            <circle key={`pr-${i}`} cx={cx} cy="38" r="11" fill={C.tintBlueStrong} stroke={C.cobalt} strokeWidth="2.2" />
          ))}

          {/* Strip 2: Similarity */}
          <rect x="10" y="74" width="700" height="56" rx="8" fill={C.surface} stroke={C.border} />
          <text x="26" y="106" fontSize="12.5" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>2. Similarity</text>
          <text x="150" y="106" fontSize="10.5" fill={C.muted}>(hollow vs. solid)</text>
          {[294, 352, 410, 468, 526, 584].map((cx, i) => {
            const solid = i === 2 || i === 3;
            return (
              <circle
                key={`sm-${i}`}
                cx={cx}
                cy="102"
                r="11"
                fill={solid ? C.emerald : C.surface}
                stroke={solid ? C.emerald : C.ink}
                strokeWidth="2.2"
              />
            );
          })}

          {/* Strip 3: Common Fate */}
          <rect x="10" y="138" width="700" height="56" rx="8" fill={C.surface} stroke={C.border} />
          <text x="26" y="170" fontSize="12.5" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>3. Common Fate</text>
          <text x="150" y="170" fontSize="10.5" fill={C.muted}>(shared motion)</text>
          {[294, 352, 410, 468, 526, 584].map((cx, i) => {
            const isMiddle = i === 2 || i === 3;
            return (
              <g key={`cf-${i}`}>
                <circle cx={cx} cy="166" r="10.5" fill={isMiddle ? C.tintRose : C.tintAmber} stroke={isMiddle ? C.rose : C.amber} strokeWidth="2" />
                {isMiddle ? (
                  <line x1={cx + 5} y1="154" x2={cx - 12} y2="144" stroke={C.rose} strokeWidth="2" markerEnd="url(#m4-gest-r)" />
                ) : (
                  <line x1={cx - 4} y1="154" x2={cx + 14} y2="144" stroke={C.amber} strokeWidth="2" markerEnd="url(#m4-gest-a)" />
                )}
              </g>
            );
          })}

          {/* Strip 4: Common Region */}
          <rect x="10" y="202" width="700" height="56" rx="8" fill={C.surface} stroke={C.border} />
          <text x="26" y="234" fontSize="12.5" fontWeight="700" fill={C.rose} fontFamily={FONT_DISPLAY}>4. Common Region</text>
          <text x="150" y="234" fontSize="10.5" fill={C.muted}>(enclosed ovals)</text>
          {[323, 439, 555].map((ox, i) => (
            <rect key={`ov-${i}`} x={ox - 47} y="212" width="94" height="36" rx="18" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.8" />
          ))}
          {[294, 352, 410, 468, 526, 584].map((cx, i) => (
            <circle key={`cr-${i}`} cx={cx} cy="230" r="10.5" fill={C.surface} stroke={C.ink} strokeWidth="2" />
          ))}
        </svg>
      );

    case 'figure-ground-nested':
      return (
        <svg viewBox="0 0 720 242" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Figure-ground ambiguity nested boxes from Slide 9 showing white circle inside black rectangle with two interpretations">
          <ArrowDefs prefix="m4-fg" />
          {/* Left Panel: Nested Slide 9 Ambiguous Stimulus */}
          <rect x="12" y="10" width="290" height="222" rx="8" fill="#1E293B" stroke={C.border} strokeWidth="1.6" />
          <text x="157" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F8FAFC" fontFamily={FONT_DISPLAY}>Nested Stimulus (Slide 9)</text>

          {/* Outer white square outline */}
          <rect x="67" y="42" width="180" height="174" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
          {/* Inner white rectangle outline */}
          <rect x="92" y="58" width="130" height="142" fill="#FFFFFF" stroke="#475569" strokeWidth="1.8" />
          {/* Solid black rectangle */}
          <rect x="114" y="76" width="86" height="106" fill="#0B1120" stroke="#0B1120" strokeWidth="1.5" />
          {/* Centered solid white circle */}
          <circle cx="157" cy="129" r="22" fill="#FFFFFF" />

          {/* Leader arrows from centered white circle to both interpretation cards */}
          <path d="M 180 120 Q 275 82 344 74" fill="none" stroke={C.cobalt} strokeWidth="2.2" markerEnd="url(#m4-fg-c)" />
          <path d="M 180 138 Q 275 174 344 176" fill="none" stroke={C.amber} strokeWidth="2.2" markerEnd="url(#m4-fg-a)" />

          {/* Right Panel: Interpretation 1 (Figure) */}
          <rect x="350" y="24" width="356" height="90" rx="8" fill={C.surface} stroke={C.cobalt} strokeWidth="1.7" />
          <text x="368" y="48" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Interpretation 1: Circle as Figure</text>
          <text x="368" y="70" fontSize="11.5" fill={C.ink}>White circle perceived as a solid white disk</text>
          <text x="368" y="88" fontSize="11.5" fill={C.ink}>attached on top of the black rectangle object.</text>
          <text x="368" y="106" fontSize="10.2" fill={C.muted}>(Part of the foreground object)</text>

          {/* Right Panel: Interpretation 2 (Ground / Hole) */}
          <rect x="350" y="130" width="356" height="90" rx="8" fill={C.surface} stroke={C.amber} strokeWidth="1.7" />
          <text x="368" y="154" fontSize="12.5" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>Interpretation 2: Circle as Background Hole</text>
          <text x="368" y="176" fontSize="11.5" fill={C.ink}>White circle perceived as a circular cutout hole</text>
          <text x="368" y="194" fontSize="11.5" fill={C.ink}>in the black shape revealing the white ground.</text>
          <text x="368" y="212" fontSize="10.2" fill={C.muted}>(Background seen through foreground)</text>
        </svg>
      );

    case 'clustering-dendrogram':
      return (
        <svg viewBox="0 0 720 225" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Single-link clustering scatter plot and dendrogram with horizontal cut threshold">
          <rect x="12" y="12" width="260" height="200" rx="8" fill={C.surface} stroke={C.border} />
          <text x="142" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Data Points</text>
          <line x1="42" y1="184" x2="248" y2="184" stroke={C.muted} strokeWidth="1.3" />
          <line x1="42" y1="48" x2="42" y2="184" stroke={C.muted} strokeWidth="1.3" />
          <circle cx="88" cy="70" r="5" fill={C.cobalt} /><text x="74" y="68" fontSize="11" fontWeight="700" fill={C.cobalt}>6</text>
          <circle cx="82" cy="108" r="5" fill={C.cobalt} /><text x="68" y="112" fontSize="11" fontWeight="700" fill={C.cobalt}>4</text>
          <circle cx="112" cy="104" r="5" fill={C.cobalt} /><text x="122" y="108" fontSize="11" fontWeight="700" fill={C.cobalt}>5</text>
          <circle cx="188" cy="146" r="5" fill={C.emerald} /><text x="188" y="138" fontSize="11" fontWeight="700" fill={C.emerald}>1</text>
          <circle cx="204" cy="150" r="5" fill={C.emerald} /><text x="214" y="154" fontSize="11" fontWeight="700" fill={C.emerald}>2</text>
          <circle cx="174" cy="166" r="5" fill={C.emerald} /><text x="160" y="170" fontSize="11" fontWeight="700" fill={C.emerald}>3</text>

          <rect x="292" y="12" width="416" height="200" rx="8" fill={C.surface} stroke={C.border} />
          <text x="500" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Dendrogram (Single-Link Agglomerative)</text>
          <line x1="330" y1="182" x2="330" y2="50" stroke={C.muted} strokeWidth="1.5" />
          <text x="322" y="116" textAnchor="middle" fontSize="10.5" fill={C.muted} transform="rotate(-90 322 116)">Distance</text>

          {[1, 2, 3, 4, 5, 6].map((n, i) => (
            <text key={n} x={374 + i * 56} y="196" textAnchor="middle" fontSize="12" fontWeight="700" fill={n <= 3 ? C.emerald : C.cobalt}>{n}</text>
          ))}
          <polyline points="374,178 374,154 430,154 430,178" fill="none" stroke={C.emerald} strokeWidth="2.2" />
          <polyline points="402,154 402,130 486,130 486,178" fill="none" stroke={C.emerald} strokeWidth="2.2" />
          <polyline points="542,178 542,140 598,140 598,178" fill="none" stroke={C.cobalt} strokeWidth="2.2" />
          <polyline points="570,140 570,112 654,112 654,178" fill="none" stroke={C.cobalt} strokeWidth="2.2" />
          <polyline points="444,130 444,58 612,58 612,112" fill="none" stroke={C.ink} strokeWidth="2.2" />

          <line x1="342" y1="88" x2="684" y2="88" stroke={C.rose} strokeWidth="2" strokeDasharray="6 4" />
          <text x="528" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.rose}>Horizontal cut → 2 well-separated clusters</text>
        </svg>
      );

    case 'hough-duality':
      return (
        <svg viewBox="0 0 720 210" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Hough Transform mapping collinear image points to intersecting sinusoidal curves in accumulator space">
          <ArrowDefs prefix="m4-hough" />
          <rect x="10" y="10" width="320" height="190" rx="8" fill={C.surface} stroke={C.border} />
          <text x="170" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Image Space (x, y)</text>
          <line x1="46" y1="172" x2="296" y2="172" stroke={C.muted} strokeWidth="1.4" />
          <line x1="46" y1="48" x2="46" y2="172" stroke={C.muted} strokeWidth="1.4" />
          <line x1="72" y1="68" x2="262" y2="156" stroke={C.cobalt} strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="96" cy="79" r="5.5" fill={C.rose} /><text x="108" y="76" fontSize="11" fontWeight="700" fill={C.rose}>p1</text>
          <circle cx="164" cy="111" r="5.5" fill={C.emerald} /><text x="176" y="108" fontSize="11" fontWeight="700" fill={C.emerald}>p2</text>
          <circle cx="234" cy="143" r="5.5" fill={C.amber} /><text x="246" y="140" fontSize="11" fontWeight="700" fill={C.amber}>p3</text>
          <text x="170" y="190" textAnchor="middle" fontSize="10.5" fill={C.muted}>Collinear points satisfy x cos θ + y sin θ = r</text>

          <text x="360" y="104" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.cobalt}>Hough</text>
          <line x1="334" y1="114" x2="384" y2="114" stroke={C.cobalt} strokeWidth="2.2" markerEnd="url(#m4-hough-c)" />

          <rect x="390" y="10" width="320" height="190" rx="8" fill="#080E1B" stroke="#24385A" />
          <text x="550" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#F8FAFC" fontFamily={FONT_DISPLAY}>Accumulator Array (θ, r)</text>
          <line x1="422" y1="166" x2="684" y2="166" stroke="#64748B" strokeWidth="1.2" />
          <line x1="422" y1="48" x2="422" y2="166" stroke="#64748B" strokeWidth="1.2" />
          <path d="M 426 142 Q 510 56 565 106 T 680 132" fill="none" stroke="#F87171" strokeWidth="2" />
          <path d="M 426 88 Q 505 148 565 106 T 680 78" fill="none" stroke="#34D399" strokeWidth="2" />
          <path d="M 426 118 Q 500 94 565 106 T 680 104" fill="none" stroke="#FBBF24" strokeWidth="2" />
          <circle cx="565" cy="106" r="7" fill="rgba(56,189,248,0.35)" stroke="#38BDF8" strokeWidth="2.2" />
          <text x="565" y="186" textAnchor="middle" fontSize="10.5" fill="#7DD3FC">Peak vote cell (θ*, r*) = detected line</text>
        </svg>
      );

    case 'ransac-outliers':
      return (
        <svg viewBox="0 0 720 205" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Least squares pulled by outlier versus RANSAC consensus inlier band">
          <rect x="10" y="10" width="340" height="185" rx="8" fill={C.surface} stroke={C.border} />
          <text x="180" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.rose} fontFamily={FONT_DISPLAY}>Standard Least Squares (Pulled by Outlier)</text>
          {[[60,152],[86,140],[114,128],[144,114],[174,100],[204,86],[232,74]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="4" fill={C.cobalt} />
          ))}
          <circle cx="298" cy="162" r="5.5" fill={C.rose} />
          <text x="298" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.rose}>Outlier</text>
          <line x1="48" y1="126" x2="318" y2="122" stroke={C.rose} strokeWidth="2.4" />
          <text x="180" y="184" textAnchor="middle" fontSize="10.5" fill={C.muted}>Quadratic error u² heavily weights one bad point</text>

          <rect x="370" y="10" width="340" height="185" rx="8" fill={C.surface} stroke={C.border} />
          <text x="540" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>RANSAC Consensus Band (±t threshold)</text>
          <polygon points="408,144 630,44 642,68 420,168" fill={C.tintGreen} stroke={C.emerald} strokeDasharray="4 3" />
          <line x1="414" y1="156" x2="636" y2="56" stroke={C.emerald} strokeWidth="2.6" />
          {[[420,152],[446,140],[474,128],[504,114],[534,100],[564,86],[592,74]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="4" fill={C.emerald} />
          ))}
          <circle cx="658" cy="162" r="5.5" fill={C.rose} />
          <text x="658" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.rose}>Rejected</text>
          <text x="540" y="184" textAnchor="middle" fontSize="10.5" fill={C.emerald}>Refits line using only inliers within threshold t</text>
        </svg>
      );

    case 'm-estimator-curves': {
      const toX = (x: number) => 272 + x * 60;
      const toY = (y: number) => 210 - y * 70;
      const parabola = buildMEstimatorPath((x) => x * x, -1.56, 1.56, 60, toX, toY, 2.45);
      const rho01 = buildMEstimatorPath((x) => (x * x) / (0.1 + x * x), -3.5, 3.5, 110, toX, toY);
      const rho1 = buildMEstimatorPath((x) => (x * x) / (1.0 + x * x), -3.5, 3.5, 110, toX, toY);
      const rho10 = buildMEstimatorPath((x) => (x * x) / (10.0 + x * x), -3.5, 3.5, 110, toX, toY);
      return (
        <svg viewBox="0 0 720 250" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Plot comparing unbounded quadratic loss y equals x squared with bounded M-estimator curves saturating at y equals 1 for sigma squared 0.1, 1, and 10">
          <ArrowDefs prefix="m4-mest" />
          {/* Plot Panel */}
          <rect x="10" y="10" width="504" height="230" rx="8" fill={C.surface} stroke={C.border} />
          <text x="262" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Quadratic Loss vs. Bounded M-Estimator ρ(x; σ) (Slide 69)</text>

          {/* Axes */}
          <line x1="48" y1="210" x2="496" y2="210" stroke={C.ink} strokeWidth="1.5" markerEnd="url(#m4-mest-i)" />
          <line x1="272" y1="216" x2="272" y2="38" stroke={C.ink} strokeWidth="1.5" markerEnd="url(#m4-mest-i)" />
          <text x="494" y="202" textAnchor="end" fontSize="10.5" fontWeight="700" fill={C.ink}>Residual x</text>
          <text x="280" y="48" fontSize="10.5" fontWeight="700" fill={C.ink}>Penalty ρ(x)</text>

          {/* Tick marks */}
          {[-3, -2, -1, 1, 2, 3].map((v) => (
            <g key={`xt-${v}`}>
              <line x1={toX(v)} y1="206" x2={toX(v)} y2="214" stroke={C.muted} strokeWidth="1" />
              <text x={toX(v)} y="226" textAnchor="middle" fontSize="9.8" fill={C.muted}>{v}</text>
            </g>
          ))}
          {/* y = 1 saturation asymptote */}
          <line x1="56" y1={toY(1)} x2="488" y2={toY(1)} stroke={C.muted} strokeWidth="1.4" strokeDasharray="5 4" />
          <text x="60" y={toY(1) - 6} fontSize="10.5" fontWeight="700" fill={C.muted}>y = 1 (saturation cap)</text>
          <text x="266" y={toY(2) + 4} textAnchor="end" fontSize="9.8" fill={C.muted}>2</text>

          {/* Curves */}
          <polyline points={parabola} fill="none" stroke={C.rose} strokeWidth="2.4" strokeDasharray="6 3" />
          <polyline points={rho01} fill="none" stroke={C.emerald} strokeWidth="2.4" />
          <polyline points={rho1} fill="none" stroke={C.cobalt} strokeWidth="2.4" />
          <polyline points={rho10} fill="none" stroke={C.amber} strokeWidth="2.4" />

          {/* Inline curve labels cleanly clear of strokes */}
          <text x="368" y="54" fontSize="11" fontWeight="700" fill={C.rose}>y = x² (unbounded)</text>
          <text x="406" y="132" fontSize="10" fontWeight="700" fill={C.emerald}>σ² = 0.1</text>
          <text x="412" y="156" fontSize="10" fontWeight="700" fill={C.cobalt}>σ² = 1</text>
          <text x="412" y="194" fontSize="10" fontWeight="700" fill={C.amber}>σ² = 10</text>

          {/* Legend Card on Right */}
          <rect x="526" y="10" width="184" height="230" rx="8" fill={C.surface} stroke={C.border} />
          <text x="618" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Robust Loss Formula</text>
          <rect x="538" y="46" width="160" height="40" rx="6" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.2" />
          <text x="618" y="71" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily={FONT_MONO} fill={C.ink}>ρ(x;σ) = x²/(σ²+x²)</text>

          <line x1="540" y1="110" x2="564" y2="110" stroke={C.rose} strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="572" y="114" fontSize="10.5" fontWeight="700" fill={C.rose}>y = x² (LSQ)</text>

          <line x1="540" y1="136" x2="564" y2="136" stroke={C.emerald} strokeWidth="2.4" />
          <text x="572" y="140" fontSize="10.5" fontWeight="700" fill={C.emerald}>σ² = 0.1 (tight)</text>

          <line x1="540" y1="162" x2="564" y2="162" stroke={C.cobalt} strokeWidth="2.4" />
          <text x="572" y="166" fontSize="10.5" fontWeight="700" fill={C.cobalt}>σ² = 1 (balanced)</text>

          <line x1="540" y1="188" x2="564" y2="188" stroke={C.amber} strokeWidth="2.4" />
          <text x="572" y="192" fontSize="10.5" fontWeight="700" fill={C.amber}>σ² = 10 (wide)</text>

          <text x="618" y="216" textAnchor="middle" fontSize="10" fontWeight="600" fill={C.ink}>Caps outlier penalty at 1</text>
          <text x="618" y="230" textAnchor="middle" fontSize="9.8" fill={C.ink} opacity="0.78">so bad points cannot dominate</text>
        </svg>
      );
    }

    default:
      return null;
  }
}
