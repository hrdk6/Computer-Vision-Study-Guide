import React from 'react';
import { DiagramSpec } from '../types';

export const ExamDiagram: React.FC<{ diagram: DiagramSpec }> = ({ diagram }) => {
  return (
    <figure className="exam-diagram-figure">
      <div className="exam-diagram-title">{diagram.title}</div>
      <div style={{ width: '100%', overflowX: 'auto' }}>
        {renderDiagramSvg(diagram.type)}
      </div>
      <figcaption className="exam-diagram-caption">{diagram.caption}</figcaption>
    </figure>
  );
};

function renderDiagramSvg(type: DiagramSpec['type']) {
  const strokeMain = '#101828';
  const strokeMuted = '#64748B';
  const cobalt = '#1D4ED8';
  const amber = '#D97706';
  const emerald = '#059669';
  const rose = '#DC2626';

  switch (type) {
    case 'human-vs-cv':
      return (
        <svg viewBox="0 0 720 260" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Comparison of Human Vision System and Computer Vision System">
          <defs>
            <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={cobalt} />
            </marker>
            <marker id="arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={amber} />
            </marker>
          </defs>
          {/* Human Vision Row */}
          <text x="12" y="24" fontSize="13" fontWeight="700" fill={strokeMain} fontFamily="Space Grotesk, sans-serif">Human Vision System</text>
          <rect x="14" y="38" width="130" height="62" rx="8" fill="#FFFBEB" stroke={amber} strokeWidth="1.6" />
          <text x="79" y="65" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={strokeMain}>Real-World Scene</text>
          <text x="79" y="84" textAnchor="middle" fontSize="11" fill={strokeMuted}>(e.g. Bowl of fruit)</text>

          <line x1="144" y1="69" x2="188" y2="69" stroke={amber} strokeWidth="2" markerEnd="url(#arrA)" />

          <rect x="194" y="38" width="142" height="62" rx="8" fill="#FFFFFF" stroke={strokeMain} strokeWidth="1.5" />
          <text x="265" y="64" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={strokeMain}>Human Eye</text>
          <text x="265" y="83" textAnchor="middle" fontSize="11" fill={strokeMuted}>Sensing device</text>

          <line x1="336" y1="69" x2="380" y2="69" stroke={amber} strokeWidth="2" markerEnd="url(#arrA)" />

          <rect x="386" y="38" width="146" height="62" rx="8" fill="#FFFFFF" stroke={strokeMain} strokeWidth="1.5" />
          <text x="459" y="64" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={strokeMain}>Human Brain</text>
          <text x="459" y="83" textAnchor="middle" fontSize="11" fill={strokeMuted}>Interpreting device</text>

          <line x1="532" y1="69" x2="574" y2="69" stroke={amber} strokeWidth="2" markerEnd="url(#arrA)" />

          <rect x="580" y="38" width="128" height="62" rx="8" fill="#ECFDF5" stroke={emerald} strokeWidth="1.5" />
          <text x="644" y="63" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={strokeMain}>Understanding</text>
          <text x="644" y="81" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>bowl, oranges, bananas</text>

          <line x1="12" y1="126" x2="708" y2="126" stroke="#CBD5E1" strokeDasharray="5 4" />

          {/* Computer Vision Row */}
          <text x="12" y="152" fontSize="13" fontWeight="700" fill={cobalt} fontFamily="Space Grotesk, sans-serif">Computer Vision System</text>
          <rect x="14" y="168" width="130" height="64" rx="8" fill="#EFF6FF" stroke={cobalt} strokeWidth="1.6" />
          <text x="79" y="195" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={strokeMain}>Input Image</text>
          <text x="79" y="214" textAnchor="middle" fontSize="11" fill={strokeMuted}>Visual data</text>

          <line x1="144" y1="200" x2="188" y2="200" stroke={cobalt} strokeWidth="2" markerEnd="url(#arrB)" />

          <rect x="194" y="168" width="142" height="64" rx="8" fill="#FFFFFF" stroke={cobalt} strokeWidth="1.6" />
          <text x="265" y="194" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={strokeMain}>Sensing Device</text>
          <text x="265" y="213" textAnchor="middle" fontSize="11" fill={strokeMuted}>Camera / Webcam</text>

          <line x1="336" y1="200" x2="380" y2="200" stroke={cobalt} strokeWidth="2" markerEnd="url(#arrB)" />

          <rect x="386" y="168" width="146" height="64" rx="8" fill="#FFFFFF" stroke={cobalt} strokeWidth="1.6" />
          <text x="459" y="194" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={strokeMain}>Interpreting Device</text>
          <text x="459" y="213" textAnchor="middle" fontSize="11" fill={strokeMuted}>Computer / CNN / RNN</text>

          <line x1="532" y1="200" x2="574" y2="200" stroke={cobalt} strokeWidth="2" markerEnd="url(#arrB)" />

          <rect x="580" y="168" width="128" height="64" rx="8" fill="#ECFDF5" stroke={emerald} strokeWidth="1.5" />
          <text x="644" y="194" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={strokeMain}>Output Labels</text>
          <text x="644" y="212" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>bowl, oranges, bananas</text>
        </svg>
      );

    case 'pinhole-geometry':
      return (
        <svg viewBox="0 0 720 260" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Pinhole perspective projection with real inverted image and virtual upright image">
          {/* Optical Axis */}
          <line x1="30" y1="130" x2="685" y2="130" stroke={strokeMuted} strokeDasharray="5 4" strokeWidth="1.4" />
          <text x="625" y="122" fontSize="11.5" fill={strokeMuted}>Optical Axis (Z)</text>

          {/* Real Image Plane (left of pinhole) */}
          <line x1="120" y1="45" x2="120" y2="215" stroke={rose} strokeWidth="3" />
          <text x="120" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill={rose}>Real Image Plane</text>
          <text x="120" y="232" textAnchor="middle" fontSize="11" fill={rose}>Inverted image (-f)</text>

          {/* Pinhole Barrier */}
          <line x1="260" y1="36" x2="260" y2="123" stroke={strokeMain} strokeWidth="4" />
          <line x1="260" y1="137" x2="260" y2="224" stroke={strokeMain} strokeWidth="4" />
          <circle cx="260" cy="130" r="4" fill={cobalt} />
          <text x="260" y="242" textAnchor="middle" fontSize="12" fontWeight="700" fill={strokeMain}>Pinhole O</text>

          {/* Virtual Image Plane (in front of pinhole) */}
          <line x1="400" y1="45" x2="400" y2="215" stroke={cobalt} strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="400" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill={cobalt}>Virtual Image Plane</text>
          <text x="400" y="232" textAnchor="middle" fontSize="11" fill={cobalt}>Upright image (+f)</text>

          {/* 3D Object Arrow */}
          <line x1="600" y1="190" x2="600" y2="60" stroke={emerald} strokeWidth="4" />
          <polygon points="600,52 593,66 607,66" fill={emerald} />
          <text x="615" y="65" fontSize="12" fontWeight="700" fill={emerald}>P(X, Y, Z)</text>
          <text x="615" y="195" fontSize="11" fill={strokeMuted}>Object height Y</text>

          {/* Rays from Top and Bottom through Pinhole */}
          <line x1="600" y1="60" x2="120" y2="159" stroke={amber} strokeWidth="1.8" />
          <line x1="600" y1="190" x2="120" y2="105" stroke={amber} strokeWidth="1.8" />

          {/* Upright virtual image segment */}
          <line x1="400" y1="155" x2="400" y2="101" stroke={cobalt} strokeWidth="3.2" />
          <circle cx="400" cy="101" r="4" fill={cobalt} />
          <text x="410" y="96" fontSize="11.5" fontWeight="600" fill={cobalt}>p(x, y) = (fX/Z, fY/Z)</text>

          {/* Inverted real image segment */}
          <line x1="120" y1="105" x2="120" y2="159" stroke={rose} strokeWidth="3.2" />
          <polygon points="120,164 115,154 125,154" fill={rose} />

          {/* Distance annotations */}
          <line x1="260" y1="205" x2="400" y2="205" stroke={strokeMain} strokeWidth="1.2" />
          <text x="330" y="200" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={strokeMain}>f</text>
          <line x1="260" y1="215" x2="600" y2="215" stroke={strokeMuted} strokeWidth="1.2" />
          <text x="485" y="210" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={strokeMuted}>Depth Z</text>
        </svg>
      );

    case 'projection-compare':
      return (
        <svg viewBox="0 0 720 220" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Comparison of Perspective, Orthographic, and Paraperspective Projections">
          {/* Panel 1: Perspective */}
          <rect x="8" y="8" width="224" height="202" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="120" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={cobalt}>1. Perspective</text>
          <circle cx="34" cy="120" r="4.5" fill={rose} />
          <text x="34" y="138" textAnchor="middle" fontSize="10.5" fill={rose}>O</text>
          <line x1="88" y1="60" x2="88" y2="180" stroke={cobalt} strokeWidth="2.4" />
          <line x1="34" y1="120" x2="206" y2="68" stroke={amber} strokeWidth="1.5" />
          <line x1="34" y1="120" x2="206" y2="168" stroke={amber} strokeWidth="1.5" />
          <circle cx="195" cy="71" r="4" fill={emerald} />
          <circle cx="155" cy="154" r="4" fill={emerald} />
          <text x="120" y="198" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>Rays converge at O (x = fX/Z)</text>

          {/* Panel 2: Orthographic / Weak-Perspective */}
          <rect x="248" y="8" width="224" height="202" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="360" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={emerald}>2. Orthographic / Weak</text>
          <line x1="296" y1="60" x2="296" y2="180" stroke={emerald} strokeWidth="2.4" />
          <line x1="436" y1="78" x2="296" y2="78" stroke={amber} strokeWidth="1.6" />
          <line x1="412" y1="120" x2="296" y2="120" stroke={amber} strokeWidth="1.6" />
          <line x1="442" y1="160" x2="296" y2="160" stroke={amber} strokeWidth="1.6" />
          <circle cx="436" cy="78" r="4" fill={cobalt} />
          <circle cx="412" cy="120" r="4" fill={cobalt} />
          <circle cx="442" cy="160" r="4" fill={cobalt} />
          <text x="360" y="198" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>Parallel rays perpendicular to plane</text>

          {/* Panel 3: Paraperspective */}
          <rect x="488" y="8" width="224" height="202" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="600" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={amber}>3. Paraperspective</text>
          <line x1="532" y1="60" x2="532" y2="180" stroke={cobalt} strokeWidth="2.4" />
          <line x1="620" y1="58" x2="620" y2="180" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="620" y="52" textAnchor="middle" fontSize="10" fill={strokeMuted}>Ref Plane Πr</text>
          <circle cx="620" cy="82" r="4" fill={rose} />
          <text x="630" y="85" fontSize="10" fill={rose}>R</text>
          <line x1="680" y1="100" x2="620" y2="122" stroke={amber} strokeWidth="1.6" />
          <line x1="665" y1="140" x2="620" y2="156" stroke={amber} strokeWidth="1.6" />
          <line x1="620" y1="82" x2="532" y2="108" stroke={cobalt} strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1="620" y1="122" x2="532" y2="132" stroke={cobalt} strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="680" cy="100" r="4" fill={emerald} />
          <circle cx="665" cy="140" r="4" fill={emerald} />
          <text x="600" y="198" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>Parallel along OR onto Πr, then scale</text>
        </svg>
      );

    case 'conv-sliding':
      return (
        <svg viewBox="0 0 720 205" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="2D Convolution kernel sliding across input image F to yield R">
          {/* Input Grid F */}
          <text x="95" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={strokeMain}>Input Image F</text>
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const inWin = r >= 1 && r <= 3 && c >= 1 && c <= 3;
              const vals = [
                [20, 20, 20, 90, 90],
                [20, 20, 25, 90, 90],
                [20, 20, 25, 95, 95],
                [20, 20, 20, 90, 90],
                [20, 20, 20, 90, 90],
              ];
              return (
                <g key={`f-${r}-${c}`}>
                  <rect
                    x={20 + c * 30}
                    y={36 + r * 30}
                    width="30"
                    height="30"
                    fill={inWin ? '#DBEAFE' : '#FFFFFF'}
                    stroke={inWin ? cobalt : '#CBD5E1'}
                    strokeWidth={inWin ? 1.8 : 1}
                  />
                  <text x={35 + c * 30} y={55 + r * 30} textAnchor="middle" fontSize="10.5" fill={strokeMain}>
                    {vals[r][c]}
                  </text>
                </g>
              );
            })
          )}

          {/* Star symbol */}
          <text x="208" y="118" textAnchor="middle" fontSize="24" fontWeight="700" fill={cobalt}>*</text>

          {/* Kernel H */}
          <text x="305" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={amber}>Kernel H (dx)</text>
          {[
            [0, 0, 0],
            [1, 0, -1],
            [0, 0, 0],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`k-${r}-${c}`}>
                <rect x={254 + c * 34} y={62 + r * 34} width="34" height="34" fill="#FFFBEB" stroke={amber} strokeWidth="1.5" />
                <text x={271 + c * 34} y={84 + r * 34} textAnchor="middle" fontSize="12" fontWeight="700" fill={strokeMain}>
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="305" y="185" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>Flipped in convolution</text>

          {/* Equals */}
          <text x="394" y="118" textAnchor="middle" fontSize="22" fontWeight="700" fill={strokeMain}>=</text>

          {/* Output Formula Box */}
          <rect x="424" y="42" width="282" height="136" rx="8" fill="#FFFFFF" stroke={cobalt} strokeWidth="1.5" />
          <text x="565" y="68" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={cobalt}>Output Pixel R(i, j)</text>
          <text x="565" y="96" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill={strokeMain}>R(2,2) = F(2,3) - F(2,1)</text>
          <text x="565" y="120" textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill={emerald}>= 95 - 20 = +75 (Strong Edge!)</text>
          <text x="565" y="150" textAnchor="middle" fontSize="11" fill={strokeMuted}>Rapid horizontal change detected</text>
          <text x="565" y="167" textAnchor="middle" fontSize="11" fill={strokeMuted}>along vertical intensity boundary</text>
        </svg>
      );

    case 'aliasing-spectrum':
      return (
        <svg viewBox="0 0 720 210" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Frequency domain sampling without aliasing versus with aliasing">
          {/* Left: Safe sampling */}
          <rect x="8" y="10" width="340" height="190" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="178" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={emerald}>Sufficient Sampling (fs ≥ 2·fmax): No Aliasing</text>
          <line x1="28" y1="145" x2="328" y2="145" stroke={strokeMain} strokeWidth="1.6" />
          <line x1="178" y1="54" x2="178" y2="152" stroke={strokeMain} strokeWidth="1.4" />
          {/* Three separated spectral humps */}
          <path d="M 48 145 Q 84 72 120 145" fill="#DBEAFE" stroke={cobalt} strokeWidth="2" />
          <path d="M 142 145 Q 178 72 214 145" fill="#BFDBFE" stroke={cobalt} strokeWidth="2.4" />
          <path d="M 236 145 Q 272 72 308 145" fill="#DBEAFE" stroke={cobalt} strokeWidth="2" />
          {/* Ideal box low-pass filter */}
          <rect x="134" y="66" width="88" height="79" fill="none" stroke={emerald} strokeWidth="2" strokeDasharray="5 3" />
          <text x="178" y="168" textAnchor="middle" fontSize="10.5" fill={emerald}>Box low-pass filter isolates clean center copy</text>
          <text x="178" y="185" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>Inverse Fourier Transform reconstructs signal</text>

          {/* Right: Aliased sampling */}
          <rect x="372" y="10" width="340" height="190" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="542" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={rose}>Undersampling (fs &lt; 2·fmax): Aliasing!</text>
          <line x1="392" y1="145" x2="692" y2="145" stroke={strokeMain} strokeWidth="1.6" />
          <line x1="542" y1="54" x2="542" y2="152" stroke={strokeMain} strokeWidth="1.4" />
          {/* Overlapping spectral humps */}
          <path d="M 432 145 Q 486 72 540 145" fill="rgba(220,38,38,0.16)" stroke={rose} strokeWidth="2" />
          <path d="M 488 145 Q 542 72 596 145" fill="rgba(29,78,216,0.18)" stroke={cobalt} strokeWidth="2.2" />
          <path d="M 544 145 Q 598 72 652 145" fill="rgba(220,38,38,0.16)" stroke={rose} strokeWidth="2" />
          <text x="542" y="168" textAnchor="middle" fontSize="10.5" fill={rose}>Shifted copies intersect &amp; sum together</text>
          <text x="542" y="185" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>High frequencies appear as lower frequencies</text>
        </svg>
      );

    case 'epipolar-2d':
      return (
        <svg viewBox="0 0 720 250" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Epipolar geometry with optical centers O and O prime, 3D point P, epipoles e and e prime, and epipolar lines">
          {/* Epipolar plane shaded triangle */}
          <polygon points="360,36 150,210 570,210" fill="#EFF6FF" stroke={cobalt} strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="360" y="96" textAnchor="middle" fontSize="12" fontWeight="600" fill={cobalt}>Epipolar Plane</text>

          {/* Left Image Plane */}
          <polygon points="145,105 245,120 225,215 125,198" fill="#FFFFFF" stroke={rose} strokeWidth="2" opacity="0.92" />
          <text x="150" y="96" fontSize="11.5" fontWeight="700" fill={rose}>Left Plane Π</text>

          {/* Right Image Plane */}
          <polygon points="475,120 575,105 595,198 495,215" fill="#FFFFFF" stroke={emerald} strokeWidth="2" opacity="0.92" />
          <text x="505" y="96" fontSize="11.5" fontWeight="700" fill={emerald}>Right Plane Π&apos;</text>

          {/* Baseline */}
          <line x1="150" y1="210" x2="570" y2="210" stroke={strokeMain} strokeWidth="2.4" />
          <text x="360" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill={strokeMain}>Baseline B (Z = f · B / disparity)</text>

          {/* Rays from P to O and O' */}
          <line x1="360" y1="36" x2="150" y2="210" stroke={rose} strokeWidth="2" />
          <line x1="360" y1="36" x2="570" y2="210" stroke={emerald} strokeWidth="2" />

          {/* Epipolar Lines on planes */}
          <line x1="196" y1="172" x2="230" y2="210" stroke={amber} strokeWidth="2.6" />
          <line x1="524" y1="172" x2="490" y2="210" stroke={amber} strokeWidth="2.6" />

          {/* Key points */}
          <circle cx="360" cy="36" r="5.5" fill={cobalt} />
          <text x="372" y="38" fontSize="12.5" fontWeight="700" fill={cobalt}>3D Point P</text>

          <circle cx="150" cy="210" r="5" fill={rose} />
          <text x="134" y="226" fontSize="12" fontWeight="700" fill={rose}>O</text>

          <circle cx="570" cy="210" r="5" fill={emerald} />
          <text x="580" y="226" fontSize="12" fontWeight="700" fill={emerald}>O&apos;</text>

          <circle cx="196" cy="172" r="4" fill={rose} />
          <text x="180" y="168" fontSize="11.5" fontWeight="700" fill={rose}>p</text>

          <circle cx="524" cy="172" r="4" fill={emerald} />
          <text x="534" y="168" fontSize="11.5" fontWeight="700" fill={emerald}>p&apos;</text>

          <circle cx="226" cy="210" r="4" fill={amber} />
          <text x="234" y="204" fontSize="11.5" fontWeight="700" fill={amber}>e (epipole)</text>

          <circle cx="494" cy="210" r="4" fill={amber} />
          <text x="450" y="204" fontSize="11.5" fontWeight="700" fill={amber}>e&apos;</text>
        </svg>
      );

    case 'clustering-dendrogram':
      return (
        <svg viewBox="0 0 720 225" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Single-link clustering scatter plot and dendrogram with horizontal cut threshold">
          {/* Left scatter plot */}
          <rect x="12" y="12" width="260" height="200" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="142" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={strokeMain}>Data Points</text>
          <line x1="42" y1="184" x2="248" y2="184" stroke={strokeMuted} strokeWidth="1.3" />
          <line x1="42" y1="48" x2="42" y2="184" stroke={strokeMuted} strokeWidth="1.3" />
          {/* Cluster A: 4, 5, 6 */}
          <circle cx="88" cy="70" r="5" fill={cobalt} /><text x="74" y="68" fontSize="11" fontWeight="700" fill={cobalt}>6</text>
          <circle cx="82" cy="108" r="5" fill={cobalt} /><text x="68" y="112" fontSize="11" fontWeight="700" fill={cobalt}>4</text>
          <circle cx="112" cy="104" r="5" fill={cobalt} /><text x="122" y="108" fontSize="11" fontWeight="700" fill={cobalt}>5</text>
          {/* Cluster B: 1, 2, 3 */}
          <circle cx="188" cy="146" r="5" fill={emerald} /><text x="188" y="138" fontSize="11" fontWeight="700" fill={emerald}>1</text>
          <circle cx="204" cy="150" r="5" fill={emerald} /><text x="214" y="154" fontSize="11" fontWeight="700" fill={emerald}>2</text>
          <circle cx="174" cy="166" r="5" fill={emerald} /><text x="160" y="170" fontSize="11" fontWeight="700" fill={emerald}>3</text>

          {/* Right dendrogram */}
          <rect x="292" y="12" width="416" height="200" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="500" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={strokeMain}>Dendrogram (Single-Link Agglomerative)</text>
          <line x1="330" y1="182" x2="330" y2="50" stroke={strokeMuted} strokeWidth="1.5" />
          <text x="322" y="116" textAnchor="middle" fontSize="10.5" fill={strokeMuted} transform="rotate(-90 322 116)">Distance</text>

          {/* Leaves 1,2,3,4,5,6 */}
          {[1, 2, 3, 4, 5, 6].map((n, i) => (
            <text key={n} x={374 + i * 56} y="196" textAnchor="middle" fontSize="12" fontWeight="700" fill={n <= 3 ? emerald : cobalt}>{n}</text>
          ))}
          {/* Tree branches */}
          <polyline points="374,178 374,154 430,154 430,178" fill="none" stroke={emerald} strokeWidth="2.2" />
          <polyline points="402,154 402,130 486,130 486,178" fill="none" stroke={emerald} strokeWidth="2.2" />
          <polyline points="542,178 542,140 598,140 598,178" fill="none" stroke={cobalt} strokeWidth="2.2" />
          <polyline points="570,140 570,112 654,112 654,178" fill="none" stroke={cobalt} strokeWidth="2.2" />
          <polyline points="444,130 444,58 612,58 612,112" fill="none" stroke={strokeMain} strokeWidth="2.2" />

          {/* Horizontal Cut Line */}
          <line x1="342" y1="84" x2="684" y2="84" stroke={rose} strokeWidth="2" strokeDasharray="6 4" />
          <text x="528" y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill={rose}>Horizontal cut → 2 well-separated clusters</text>
        </svg>
      );

    case 'hough-duality':
      return (
        <svg viewBox="0 0 720 210" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Hough Transform mapping collinear image points to intersecting sinusoidal curves in accumulator space">
          {/* Left: Image Space */}
          <rect x="10" y="10" width="320" height="190" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="170" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={strokeMain}>Image Space (x, y)</text>
          <line x1="46" y1="172" x2="296" y2="172" stroke={strokeMuted} strokeWidth="1.4" />
          <line x1="46" y1="48" x2="46" y2="172" stroke={strokeMuted} strokeWidth="1.4" />
          <line x1="72" y1="68" x2="262" y2="156" stroke={cobalt} strokeWidth="2" strokeDasharray="5 3" />
          <circle cx="96" cy="79" r="5.5" fill={rose} /><text x="108" y="76" fontSize="11" fontWeight="700" fill={rose}>p1</text>
          <circle cx="164" cy="111" r="5.5" fill={emerald} /><text x="176" y="108" fontSize="11" fontWeight="700" fill={emerald}>p2</text>
          <circle cx="234" cy="143" r="5.5" fill={amber} /><text x="246" y="140" fontSize="11" fontWeight="700" fill={amber}>p3</text>
          <text x="170" y="190" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>Collinear points satisfy x cos θ + y sin θ = r</text>

          {/* Arrow */}
          <text x="360" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill={cobalt}>Hough</text>
          <line x1="336" y1="116" x2="384" y2="116" stroke={cobalt} strokeWidth="2.2" />

          {/* Right: Accumulator Space */}
          <rect x="390" y="10" width="320" height="190" rx="8" fill="#0E1726" stroke="#1E3252" />
          <text x="550" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#F8FAFC">Accumulator Array (θ, r)</text>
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
          <rect x="10" y="10" width="340" height="185" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="180" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={rose}>Standard Least Squares (Pulled by Outlier)</text>
          {/* Inliers */}
          {[[60,152],[86,140],[114,128],[144,114],[174,100],[204,86],[232,74]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="4" fill={cobalt} />
          ))}
          {/* Outlier */}
          <circle cx="298" cy="162" r="5.5" fill={rose} />
          <text x="298" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={rose}>Outlier</text>
          {/* Bad fit line */}
          <line x1="48" y1="126" x2="318" y2="122" stroke={rose} strokeWidth="2.4" />
          <text x="180" y="184" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>Quadratic error u² heavily weights one bad point</text>

          <rect x="370" y="10" width="340" height="185" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="540" y="32" textAnchor="middle" fontSize="12" fontWeight="700" fill={emerald}>RANSAC Consensus Band (±t threshold)</text>
          {/* Inlier band */}
          <polygon points="408,144 630,44 642,68 420,168" fill="#ECFDF5" stroke={emerald} strokeDasharray="4 3" />
          <line x1="414" y1="156" x2="636" y2="56" stroke={emerald} strokeWidth="2.6" />
          {[[420,152],[446,140],[474,128],[504,114],[534,100],[564,86],[592,74]].map(([x,y],i)=>(
            <circle key={i} cx={x} cy={y} r="4" fill={emerald} />
          ))}
          <circle cx="658" cy="162" r="5.5" fill={rose} />
          <text x="658" y="150" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={rose}>Rejected</text>
          <text x="540" y="184" textAnchor="middle" fontSize="10.5" fill={emerald}>Refits line using only inliers within threshold t</text>
        </svg>
      );

    case 'registration-pipeline':
      return (
        <svg viewBox="0 0 720 140" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Image registration and mosaic pipeline">
          {[
            { x: 10, t: '1. Capture', s: '20–40% overlap' },
            { x: 152, t: '2. Features', s: 'SIFT / ORB / SURF' },
            { x: 294, t: '3. Homography', s: '3×3 H + RANSAC' },
            { x: 436, t: '4. Warp', s: 'Align to frame' },
            { x: 578, t: '5. Blend', s: 'Feather / Multi-band' },
          ].map((step, i) => (
            <g key={step.t}>
              <rect x={step.x} y="26" width="128" height="76" rx="8" fill={i === 2 ? '#EFF6FF' : '#FFFFFF'} stroke={i === 2 ? cobalt : strokeMain} strokeWidth="1.6" />
              <text x={step.x + 64} y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill={i === 2 ? cobalt : strokeMain}>{step.t}</text>
              <text x={step.x + 64} y="78" textAnchor="middle" fontSize="10.5" fill={strokeMuted}>{step.s}</text>
              {i < 4 && <line x1={step.x + 128} y1="64" x2={step.x + 150} y2="64" stroke={cobalt} strokeWidth="2" />}
            </g>
          ))}
        </svg>
      );

    case 'surface-contour':
      return (
        <svg viewBox="0 0 720 225" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Smooth 3D surface occluding contour, viewing ray v perpendicular to surface normal N, and image contour">
          {/* 3D ellipsoid top */}
          <ellipse cx="360" cy="78" rx="145" ry="52" fill="#FEF3C7" stroke={amber} strokeWidth="2" />
          <path d="M 216 82 Q 360 124 504 82" fill="none" stroke={rose} strokeWidth="2.8" />
          <text x="360" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill={strokeMain}>Smooth 3D Surface</text>
          <text x="454" y="106" fontSize="11" fontWeight="700" fill={rose}>Occluding contour</text>

          {/* Point P on contour */}
          <circle cx="290" cy="102" r="5" fill={cobalt} />
          <text x="274" y="96" fontSize="12" fontWeight="700" fill={cobalt}>P</text>

          {/* Normal N perpendicular to viewing ray v */}
          <line x1="290" y1="102" x2="232" y2="102" stroke={cobalt} strokeWidth="2.4" />
          <text x="218" y="106" fontSize="12" fontWeight="700" fill={cobalt}>N</text>
          <line x1="290" y1="102" x2="290" y2="188" stroke={emerald} strokeWidth="2.2" strokeDasharray="5 3" />
          <text x="300" y="148" fontSize="11.5" fontWeight="700" fill={emerald}>v (viewing ray, v ⊥ N)</text>
          <rect x="278" y="102" width="12" height="12" fill="none" stroke={strokeMain} strokeWidth="1.2" />

          {/* Bottom 2D image plane */}
          <polygon points="150,166 570,166 610,214 110,214" fill="#EFF6FF" stroke={cobalt} strokeWidth="1.6" />
          <ellipse cx="360" cy="190" rx="142" ry="16" fill="none" stroke={rose} strokeWidth="2.4" />
          <circle cx="290" cy="188" r="4" fill={cobalt} />
          <text x="274" y="198" fontSize="11.5" fontWeight="700" fill={cobalt}>p</text>
          <text x="530" y="206" fontSize="11" fontWeight="700" fill={cobalt}>2D Image Contour</text>
        </svg>
      );
  }
}
