import React from 'react';
import { DiagramType } from '../../types';
import { ArrowDefs, FONT_DISPLAY, FONT_MONO, SVG_COLORS as C } from './palette';

/**
 * Reusable crisp 2-row 6-stage horizontal pipeline renderer used by
 * Module 5 Range Detection, Object Recognition, and 3D Range Recognition flows.
 */
const SixStageFlowSvg: React.FC<{
  prefix: string;
  ariaLabel: string;
  stages: { title: string; sub: string; accent?: 'cobalt' | 'amber' | 'emerald' }[];
}> = ({ prefix, ariaLabel, stages }) => {
  const row1 = stages.slice(0, 3);
  const row2 = stages.slice(3, 6);
  const xs = [14, 254, 494];
  const boxW = 212;
  const boxH = 66;

  const getStyle = (accent?: 'cobalt' | 'amber' | 'emerald') => {
    if (accent === 'cobalt') return { fill: C.tintBlue, stroke: C.cobalt, text: C.cobalt };
    if (accent === 'amber') return { fill: C.tintAmber, stroke: C.amber, text: C.amber };
    if (accent === 'emerald') return { fill: C.tintGreen, stroke: C.emerald, text: C.emerald };
    return { fill: C.surface, stroke: C.border, text: C.ink };
  };

  return (
    <svg viewBox="0 0 720 198" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label={ariaLabel}>
      <ArrowDefs prefix={prefix} />
      {/* Top Row (1 -> 2 -> 3) */}
      {row1.map((st, i) => {
        const s = getStyle(st.accent);
        const x = xs[i];
        return (
          <g key={`r1-${i}`}>
            <rect x={x} y="16" width={boxW} height={boxH} rx="8" fill={s.fill} stroke={s.stroke} strokeWidth="1.6" />
            <text x={x + boxW / 2} y="43" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={s.text} fontFamily={FONT_DISPLAY}>
              {i + 1}. {st.title}
            </text>
            <text x={x + boxW / 2} y="63" textAnchor="middle" fontSize="10.2" fill={C.muted}>
              {st.sub}
            </text>
            {i < 2 && (
              <line x1={x + boxW} y1="49" x2={xs[i + 1] - 4} y2="49" stroke={C.cobalt} strokeWidth="2.2" markerEnd={`url(#${prefix}-c)`} />
            )}
          </g>
        );
      })}

      {/* Routed Connector from Box 3 bottom -> Row 2 Box 4 top */}
      <polyline
        points="600,82 600,99 120,99 120,112"
        fill="none"
        stroke={C.cobalt}
        strokeWidth="2"
        markerEnd={`url(#${prefix}-c)`}
      />

      {/* Bottom Row (4 -> 5 -> 6) */}
      {row2.map((st, i) => {
        const s = getStyle(st.accent);
        const x = xs[i];
        return (
          <g key={`r2-${i}`}>
            <rect x={x} y="116" width={boxW} height={boxH} rx="8" fill={s.fill} stroke={s.stroke} strokeWidth="1.6" />
            <text x={x + boxW / 2} y="143" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={s.text} fontFamily={FONT_DISPLAY}>
              {i + 4}. {st.title}
            </text>
            <text x={x + boxW / 2} y="163" textAnchor="middle" fontSize="10.2" fill={C.muted}>
              {st.sub}
            </text>
            {i < 2 && (
              <line x1={x + boxW} y1="149" x2={xs[i + 1] - 4} y2="149" stroke={C.emerald} strokeWidth="2.2" markerEnd={`url(#${prefix}-e)`} />
            )}
          </g>
        );
      })}
    </svg>
  );
};

export function renderModule5Diagram(type: DiagramType): React.ReactNode | null {
  switch (type) {
    case 'registration-pipeline':
      return (
        <svg viewBox="0 0 720 136" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Image registration and mosaic pipeline">
          <ArrowDefs prefix="m5-rpipe" />
          {[
            { x: 10, t: '1. Capture', s: '20–40% overlap' },
            { x: 152, t: '2. Features', s: 'SIFT / ORB / SURF' },
            { x: 294, t: '3. Homography', s: '3×3 H + RANSAC' },
            { x: 436, t: '4. Warp', s: 'Align to frame' },
            { x: 578, t: '5. Blend', s: 'Feather / Multi-band' },
          ].map((step, i) => (
            <g key={step.t}>
              <rect x={step.x} y="24" width="126" height="76" rx="8" fill={i === 2 ? C.tintBlue : C.surface} stroke={i === 2 ? C.cobalt : C.border} strokeWidth="1.6" />
              <text x={step.x + 63} y="56" textAnchor="middle" fontSize="12" fontWeight="700" fill={i === 2 ? C.cobalt : C.ink} fontFamily={FONT_DISPLAY}>{step.t}</text>
              <text x={step.x + 63} y="76" textAnchor="middle" fontSize="10.5" fill={C.muted}>{step.s}</text>
              {i < 4 && <line x1={step.x + 126} y1="62" x2={step.x + 148} y2="62" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m5-rpipe-c)" />}
            </g>
          ))}
        </svg>
      );

    case 'registration-alignment':
      return (
        <svg viewBox="0 0 720 264" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Image registration aligning two misaligned rectangles around origin O onto a common coordinate frame followed by 3-block flow">
          <ArrowDefs prefix="m5-ralign" />
          {/* Left Panel: Misaligned Rectangles */}
          <rect x="12" y="10" width="302" height="156" rx="8" fill={C.surface} stroke={C.border} />
          <text x="163" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.rose} fontFamily={FONT_DISPLAY}>Before Registration (Misaligned)</text>
          {/* Coordinate axes */}
          <line x1="48" y1="102" x2="278" y2="102" stroke={C.muted} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="158" y1="42" x2="158" y2="154" stroke={C.muted} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="158" cy="102" r="3.8" fill={C.ink} />
          <text x="148" y="95" textAnchor="end" fontSize="10.5" fontWeight="700" fill={C.ink}>O</text>

          {/* Reference Image 1 (cobalt) */}
          <rect x="108" y="64" width="96" height="62" rx="4" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="2" />
          <text x="124" y="80" fontSize="10" fontWeight="700" fill={C.cobalt}>Ref I₁</text>
          {/* Misaligned Image 2 (rotated & shifted amber) */}
          <g transform="translate(194, 108) rotate(-24)">
            <rect x="-48" y="-31" width="96" height="62" rx="4" fill={C.tintAmber} stroke={C.amber} strokeWidth="2" strokeDasharray="5 3" />
            <text x="14" y="18" fontSize="10" fontWeight="700" fill={C.amber}>Src I₂</text>
          </g>

          {/* Transformation Arrow */}
          <line x1="318" y1="88" x2="398" y2="88" stroke={C.emerald} strokeWidth="2.4" markerEnd="url(#m5-ralign-e)" />
          <text x="358" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.emerald}>Transform T</text>
          <text x="358" y="106" textAnchor="middle" fontSize="10" fill={C.muted}>(R, t, s)</text>

          {/* Right Panel: Aligned onto Common Frame */}
          <rect x="406" y="10" width="302" height="156" rx="8" fill={C.surface} stroke={C.emerald} strokeWidth="1.5" />
          <text x="557" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>After Registration (Common Frame)</text>
          <line x1="442" y1="102" x2="672" y2="102" stroke={C.muted} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="557" y1="42" x2="557" y2="154" stroke={C.muted} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="557" cy="102" r="3.8" fill={C.ink} />
          <text x="547" y="116" textAnchor="end" fontSize="10.5" fontWeight="700" fill={C.ink}>O</text>

          {/* Both rectangles aligned */}
          <rect x="507" y="68" width="100" height="64" rx="4" fill={C.tintGreen} stroke={C.cobalt} strokeWidth="2.2" />
          <rect x="511" y="72" width="92" height="56" rx="3" fill="none" stroke={C.amber} strokeWidth="1.8" strokeDasharray="5 3" />
          <text x="557" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.emerald}>I₁ &amp; T(I₂) Aligned</text>

          {/* Bottom 3-Block Pipeline */}
          {[
            { x: 12, t: '1. Identify Tokens', s: 'Corners, edges, keypoints' },
            { x: 254, t: '2. Match Features', s: 'Find correspondences' },
            { x: 496, t: '3. Apply Transformation', s: 'Warp onto common frame' },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="186" width="212" height="64" rx="8" fill={i === 2 ? C.tintGreen : C.tintBlue} stroke={i === 2 ? C.emerald : C.cobalt} strokeWidth="1.6" />
              <text x={b.x + 106} y="213" textAnchor="middle" fontSize="12" fontWeight="700" fill={i === 2 ? C.emerald : C.cobalt} fontFamily={FONT_DISPLAY}>{b.t}</text>
              <text x={b.x + 106} y="233" textAnchor="middle" fontSize="10.5" fill={C.muted}>{b.s}</text>
              {i < 2 && <line x1={b.x + 212} y1="218" x2={b.x + 250} y2="218" stroke={C.cobalt} strokeWidth="2.2" markerEnd="url(#m5-ralign-c)" />}
            </g>
          ))}
        </svg>
      );

    case 'feature-vs-intensity-reg':
      return (
        <svg viewBox="0 0 720 256" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Comparison block diagram of Feature-Based Registration versus Intensity-Based Registration">
          <ArrowDefs prefix="m5-fvsi" />
          {/* Top Path: Feature-Based Registration */}
          <text x="14" y="24" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Feature-Based Registration (Sparse Keypoints)</text>
          {[
            { x: 14, w: 124, t: 'Input Images', s: 'Source & Target' },
            { x: 168, w: 160, t: 'Detect Keypoints', s: 'SIFT / ORB / Corners' },
            { x: 358, w: 160, t: 'Match Features', s: 'Descriptor pairs' },
            { x: 548, w: 158, t: 'Estimate Transform', s: 'RANSAC / Homography' },
          ].map((b, i, arr) => (
            <g key={`fb-${i}`}>
              <rect x={b.x} y="36" width={b.w} height="66" rx="8" fill={i === 0 ? C.tintBlue : C.surface} stroke={C.cobalt} strokeWidth="1.6" />
              <text x={b.x + b.w / 2} y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink}>{b.t}</text>
              <text x={b.x + b.w / 2} y="83" textAnchor="middle" fontSize="10" fill={C.muted}>{b.s}</text>
              {i < arr.length - 1 && (
                <line x1={b.x + b.w} y1="69" x2={arr[i + 1].x - 4} y2="69" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m5-fvsi-c)" />
              )}
            </g>
          ))}

          <line x1="14" y1="126" x2="706" y2="126" stroke={C.border} strokeDasharray="5 4" />

          {/* Bottom Path: Intensity-Based Registration */}
          <text x="14" y="152" fontSize="12.5" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>Intensity-Based Registration (Direct Dense Pixels)</text>
          {[
            { x: 14, w: 124, t: 'Input Images', s: 'Source & Target' },
            { x: 176, w: 238, t: 'Compare Pixel Intensities Directly', s: 'SSD / Cross-Correlation / Mutual Info' },
            { x: 452, w: 254, t: 'Iteratively Optimize Transform', s: 'Gradient descent / Coarse-to-fine' },
          ].map((b, i, arr) => (
            <g key={`ib-${i}`}>
              <rect x={b.x} y="164" width={b.w} height="66" rx="8" fill={i === 0 ? C.tintAmber : C.surface} stroke={C.amber} strokeWidth="1.6" />
              <text x={b.x + b.w / 2} y="192" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink}>{b.t}</text>
              <text x={b.x + b.w / 2} y="211" textAnchor="middle" fontSize="10" fill={C.muted}>{b.s}</text>
              {i < arr.length - 1 && (
                <line x1={b.x + b.w} y1="197" x2={arr[i + 1].x - 4} y2="197" stroke={C.amber} strokeWidth="2" markerEnd="url(#m5-fvsi-a)" />
              )}
            </g>
          ))}
          {/* Iterative loop-back arrow under bottom path */}
          <path d="M 579 230 L 579 246 L 295 246 L 295 234" fill="none" stroke={C.amber} strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#m5-fvsi-a)" />
          <text x="437" y="243" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={C.amber}>Iterate until similarity converges</text>
        </svg>
      );

    case 'surface-contour':
      return (
        <svg viewBox="0 0 720 228" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Smooth 3D surface occluding contour, viewing ray v perpendicular to surface normal N, and 2D image contour">
          <ArrowDefs prefix="m5-surf" />
          <ellipse cx="360" cy="76" rx="145" ry="52" fill={C.tintAmber} stroke={C.amber} strokeWidth="2" />
          {/* Back-facing dashed upper contour + Front-facing solid occluding contour */}
          <path d="M 216 78 Q 360 36 504 78" fill="none" stroke={C.rose} strokeWidth="1.6" strokeDasharray="4 3" opacity="0.7" />
          <path d="M 216 78 Q 360 122 504 78" fill="none" stroke={C.rose} strokeWidth="2.8" />
          <text x="360" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Smooth 3D Surface</text>
          <text x="360" y="86" textAnchor="middle" fontSize="9.8" fill={C.muted}>Front-facing vs. Back-facing halves</text>
          <text x="456" y="106" fontSize="11" fontWeight="700" fill={C.rose}>Occluding contour</text>

          <circle cx="290" cy="100" r="5" fill={C.cobalt} />
          <text x="274" y="94" fontSize="12" fontWeight="700" fill={C.cobalt}>P</text>

          <line x1="290" y1="100" x2="232" y2="100" stroke={C.cobalt} strokeWidth="2.4" markerEnd="url(#m5-surf-c)" />
          <text x="214" y="104" fontSize="12" fontWeight="700" fill={C.cobalt}>N</text>
          <line x1="290" y1="100" x2="290" y2="186" stroke={C.emerald} strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#m5-surf-e)" />
          <text x="300" y="148" fontSize="11.5" fontWeight="700" fill={C.emerald}>v (grazing ray, v ⊥ N)</text>
          <rect x="278" y="100" width="12" height="12" fill="none" stroke={C.ink} strokeWidth="1.2" />

          <polygon points="150,166 570,166 610,216 110,216" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.6" />
          <ellipse cx="360" cy="191" rx="142" ry="16" fill="none" stroke={C.rose} strokeWidth="2.4" />
          <circle cx="290" cy="189" r="4.2" fill={C.cobalt} />
          <text x="272" y="206" fontSize="11.5" fontWeight="700" fill={C.cobalt}>p</text>
          <text x="530" y="207" fontSize="11" fontWeight="700" fill={C.cobalt}>2D Image Contour</text>
        </svg>
      );

    case 'range-detection-pipeline':
      return (
        <SixStageFlowSvg
          prefix="m5-rdet"
          ariaLabel="Range Data Object Detection Pipeline from Active Range Sensor to Verified Object Detection"
          stages={[
            { title: 'Active Range Sensor', sub: 'LiDAR / Structured Light / ToF', accent: 'cobalt' },
            { title: '3D Point Cloud', sub: 'Depth map Z(x, y)', accent: 'cobalt' },
            { title: 'Edges & Normals', sub: 'Jump/crease edges + curvature', accent: 'amber' },
            { title: 'Patch Segmentation', sub: 'Planar & curved surfaces' },
            { title: '3D Model Matching', sub: 'Pose alignment via ICP', accent: 'cobalt' },
            { title: 'Verified Detection', sub: 'Confirmed 3D object & pose', accent: 'emerald' },
          ]}
        />
      );

    case 'object-recognition-flow':
      return (
        <SixStageFlowSvg
          prefix="m5-orec"
          ariaLabel="Object Recognition Pipeline from Input Image through Indexing, Alignment, and Verification"
          stages={[
            { title: 'Input Image', sub: '2D intensity / color scene', accent: 'cobalt' },
            { title: 'Features & Grouping', sub: 'Edges, corners, Gestalt groups' },
            { title: 'Model DB Indexing', sub: 'Generate object hypotheses', accent: 'amber' },
            { title: 'Pose Alignment', sub: 'RANSAC / ICP transformation', accent: 'cobalt' },
            { title: 'Render & Verify', sub: 'Compare model & image edges' },
            { title: 'Recognized Object', sub: 'Verified identity + 3D pose', accent: 'emerald' },
          ]}
        />
      );

    case 'generalized-hough-transform':
      return (
        <svg viewBox="0 0 720 242" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Generalized Hough Transform showing arbitrary shape with centroid, boundary gradient angle phi, R-table mapping, and accumulator peak">
          <ArrowDefs prefix="m5-ght" />
          {/* Panel 1: Arbitrary Closed Shape */}
          <rect x="8" y="8" width="244" height="226" rx="8" fill={C.surface} stroke={C.border} />
          <text x="130" y="28" textAnchor="middle" fontSize="11.8" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>1. Arbitrary Shape Geometry</text>

          {/* Irregular closed blob shape */}
          <path
            d="M 74 114 C 66 72 138 56 184 82 C 218 100 222 152 178 178 C 138 202 82 184 74 114 Z"
            fill={C.tintBlue}
            stroke={C.cobalt}
            strokeWidth="2.2"
          />
          {/* Centroid (x_c, y_c) */}
          <circle cx="144" cy="128" r="4.5" fill={C.rose} />
          <text x="152" y="138" fontSize="10.5" fontWeight="700" fill={C.rose}>(x_c, y_c)</text>

          {/* Boundary point (x_b, y_b) at (86, 150) */}
          <circle cx="86" cy="150" r="4.5" fill={C.emerald} />
          <text x="20" y="168" fontSize="10.2" fontWeight="700" fill={C.emerald}>(x_b, y_b)</text>

          {/* Tangent line at boundary point showing angle φ */}
          <line x1="66" y1="118" x2="108" y2="186" stroke={C.amber} strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="86" y1="150" x2="124" y2="150" stroke={C.muted} strokeWidth="1.1" strokeDasharray="2 2" />
          <text x="108" y="176" fontSize="11" fontWeight="700" fill={C.amber}>φ</text>

          {/* Displacement vector (r, α) from boundary to centroid */}
          <line x1="86" y1="150" x2="139" y2="130" stroke={C.emerald} strokeWidth="2.2" markerEnd="url(#m5-ght-e)" />
          <text x="114" y="132" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={C.emerald}>(r, α)</text>
          <text x="130" y="220" textAnchor="middle" fontSize="9.8" fill={C.muted}>x_c = x_b + r·cos α,  y_c = y_b + r·sin α</text>

          {/* Panel 2: R-Table */}
          <rect x="266" y="8" width="210" height="226" rx="8" fill={C.surface} stroke={C.border} />
          <text x="371" y="28" textAnchor="middle" fontSize="11.8" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>2. R-Table (Indexed by φ)</text>

          <rect x="280" y="42" width="182" height="26" fill={C.tintAmber} stroke={C.amber} strokeWidth="1.2" />
          <text x="308" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink}>Angle φ</text>
          <line x1="338" y1="42" x2="338" y2="196" stroke={C.border} strokeWidth="1.2" />
          <text x="400" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink}>Vectors [(r, α)]</text>

          {[
            { phi: 'φ₁', vecs: '(r₁, α₁), (r₂, α₂)' },
            { phi: 'φ₂', vecs: '(r₃, α₃)' },
            { phi: 'φ₃', vecs: '(r₄, α₄), (r₅, α₅)' },
            { phi: '⋮', vecs: '⋮' },
            { phi: 'φ_k', vecs: '(r_m, α_m), ...' },
          ].map((row, i) => (
            <g key={`rt-${i}`}>
              <rect x="280" y={68 + i * 26} width="182" height="26" fill="none" stroke={C.border} strokeWidth="1" />
              <text x="308" y={85 + i * 26} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily={FONT_MONO} fill={C.amber}>{row.phi}</text>
              <text x="400" y={85 + i * 26} textAnchor="middle" fontSize="9.8" fontFamily={FONT_MONO} fill={C.ink}>{row.vecs}</text>
            </g>
          ))}
          <text x="371" y="218" textAnchor="middle" fontSize="9.8" fill={C.muted}>Lookup edge φ → vote all (r, α)</text>

          {/* Panel 3: Accumulator Peak Plot */}
          <rect x="490" y="8" width="222" height="226" rx="8" fill="#080E1B" stroke="#24385A" />
          <text x="601" y="28" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="#F8FAFC" fontFamily={FONT_DISPLAY}>3. Accumulator A(x_c, y_c)</text>

          <line x1="518" y1="186" x2="692" y2="186" stroke="#64748B" strokeWidth="1.3" />
          <line x1="518" y1="48" x2="518" y2="186" stroke="#64748B" strokeWidth="1.3" />
          <text x="690" y="200" textAnchor="end" fontSize="10" fill="#94A3B8">x_c</text>
          <text x="510" y="58" textAnchor="end" fontSize="10" fill="#94A3B8">y_c</text>

          {/* Concentric voting peak glow */}
          <circle cx="606" cy="112" r="42" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="606" cy="112" r="24" fill="rgba(52,211,153,0.22)" stroke="#34D399" strokeWidth="1.3" />
          <circle cx="606" cy="112" r="8" fill="#FBBF24" stroke="#FFFBEB" strokeWidth="1.6" />
          {/* Scattered noise votes */}
          {[[546, 84], [656, 152], [568, 158], [662, 76]].map(([vx, vy], i) => (
            <circle key={`nv-${i}`} cx={vx} cy={vy} r="2.6" fill="#64748B" />
          ))}
          <text x="606" y="168" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FDE68A">Peak at (x_c*, y_c*)</text>
          <text x="601" y="220" textAnchor="middle" fontSize="9.8" fill="#7DD3FC">Max votes locate arbitrary shape</text>
        </svg>
      );

    case 'template-matching':
      return (
        <svg viewBox="0 0 720 232" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Template matching sliding template window T(u,v) over target image I(x,y) to produce a 2D correlation response map with sharp peak">
          <ArrowDefs prefix="m5-tmpl" />
          {/* Left Panel: Target Image I with sliding dashed template window T(u,v) */}
          <rect x="10" y="10" width="310" height="212" rx="8" fill={C.surface} stroke={C.border} />
          <text x="165" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Target Image I(x, y) + Template T(u, v)</text>

          {/* Scene canvas */}
          <rect x="28" y="42" width="274" height="148" rx="6" fill={C.tintBlue} stroke={C.border} strokeWidth="1.4" />
          {/* Distractor shapes */}
          <circle cx="80" cy="84" r="18" fill={C.surface} stroke={C.muted} strokeWidth="1.6" />
          <polygon points="74,166 96,130 118,166" fill={C.surface} stroke={C.muted} strokeWidth="1.6" />
          {/* Target object (star/house) located around (210, 114) */}
          <polygon points="210,88 232,108 224,134 196,134 188,108" fill={C.tintAmber} stroke={C.amber} strokeWidth="2.2" />

          {/* Dashed sliding template window T(u, v) centered at (x, y) over match */}
          <rect x="174" y="76" width="72" height="72" rx="4" fill={C.tintGreen} fillOpacity="0.35" stroke={C.emerald} strokeWidth="2.4" strokeDasharray="6 4" />
          <text x="210" y="70" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.emerald}>Window T(u, v) at (x, y)</text>

          {/* Sliding motion arrow */}
          <line x1="126" y1="112" x2="168" y2="112" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m5-tmpl-c)" />
          <text x="165" y="209" textAnchor="middle" fontSize="10.5" fill={C.muted}>Slide template across all offsets (x, y)</text>

          {/* Middle Correlation Arrow */}
          <line x1="324" y1="116" x2="394" y2="116" stroke={C.amber} strokeWidth="2.4" markerEnd="url(#m5-tmpl-a)" />
          <text x="359" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.amber}>NCC / SSD</text>
          <text x="359" y="134" textAnchor="middle" fontSize="9.8" fill={C.muted}>Correlate</text>

          {/* Right Panel: 2D Correlation Response Map R(x, y) */}
          <rect x="400" y="10" width="310" height="212" rx="8" fill="#080E1B" stroke="#24385A" />
          <text x="555" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F8FAFC" fontFamily={FONT_DISPLAY}>2D Correlation Response Map R(x, y)</text>

          {/* Stylized 2D surface grid with sharp peak at match location */}
          <polygon points="434,174 522,126 686,126 598,174" fill="rgba(59,130,246,0.16)" stroke="#334155" strokeWidth="1.2" />
          {/* Sharp 3D correlation peak rising at (590, 144) up to (590, 60) */}
          <path d="M 526 150 Q 572 146 590 62 Q 608 146 654 150" fill="rgba(52,211,153,0.28)" stroke="#34D399" strokeWidth="2.5" />
          {/* Minor secondary bumps for distractors */}
          <path d="M 464 162 Q 486 144 508 162" fill="rgba(100,116,139,0.28)" stroke="#64748B" strokeWidth="1.4" />
          <circle cx="590" cy="62" r="5.5" fill="#FBBF24" stroke="#FFFBEB" strokeWidth="1.6" />
          <text x="590" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FDE68A">Sharp Peak (x*, y*)</text>
          <line x1="590" y1="68" x2="590" y2="148" stroke="#FBBF24" strokeWidth="1.3" strokeDasharray="3 3" />
          <text x="555" y="206" textAnchor="middle" fontSize="10.5" fill="#7DD3FC">Global maximum locates detected object</text>
        </svg>
      );

    case 'range-3d-recognition-pipeline':
      return (
        <SixStageFlowSvg
          prefix="m5-r3d"
          ariaLabel="3D Object Recognition from Range Data 6-block pipeline from Range Scan to Overlap and Visibility Verification"
          stages={[
            { title: 'Range Scan', sub: 'Raw 3D point cloud', accent: 'cobalt' },
            { title: 'Filter & Normals', sub: 'Denoise + surface curvature' },
            { title: '3D Patch Features', sub: 'Spin-images / local descriptors', accent: 'amber' },
            { title: 'Model Library Match', sub: 'Coarse 3D pose hypothesis', accent: 'cobalt' },
            { title: 'ICP Fine Alignment', sub: 'Iterative closest-point fit' },
            { title: 'Verify Overlap', sub: 'Visibility & surface consistency', accent: 'emerald' },
          ]}
        />
      );

    case 'perceptual-grouping-gestalt':
      return (
        <svg viewBox="0 0 720 264" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Four Gestalt perceptual grouping panels: Proximity, Good Continuity, Closure, and Parallelism / Symmetry">
          {/* Panel 1: Proximity */}
          <rect x="10" y="10" width="342" height="118" rx="8" fill={C.surface} stroke={C.border} />
          <text x="181" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>1. Proximity (Clustered Dots)</text>
          {[
            [72, 66], [88, 60], [80, 82], [96, 78],
            [174, 62], [190, 70], [178, 86], [194, 84],
            [272, 66], [288, 60], [278, 84], [294, 78],
          ].map(([x, y], i) => (
            <circle key={`pg1-${i}`} cx={x} cy={y} r="4.8" fill={i < 4 ? C.cobalt : i < 8 ? C.emerald : C.amber} />
          ))}
          <text x="181" y="114" textAnchor="middle" fontSize="10.2" fill={C.muted}>Nearby elements automatically group into 3 clusters</text>

          {/* Panel 2: Good Continuity */}
          <rect x="368" y="10" width="342" height="118" rx="8" fill={C.surface} stroke={C.border} />
          <text x="539" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>2. Good Continuity (Across Occluder)</text>
          {/* Smooth curve hidden behind occluder */}
          <path d="M 404 94 C 464 50 614 102 674 56" fill="none" stroke={C.emerald} strokeWidth="3.2" />
          {/* Opaque Occluder Bar cleanly hiding the middle curve segment */}
          <rect x="514" y="42" width="48" height="58" rx="4" fill={C.surface} stroke="none" />
          <rect x="514" y="42" width="48" height="58" rx="4" fill={C.tintAmber} stroke={C.amber} strokeWidth="1.8" />
          <text x="538" y="75" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.amber}>Block</text>
          <text x="539" y="114" textAnchor="middle" fontSize="10.2" fill={C.muted}>Smooth curves link across occlusion into one contour</text>

          {/* Panel 3: Closure */}
          <rect x="10" y="138" width="342" height="118" rx="8" fill={C.surface} stroke={C.border} />
          <text x="181" y="158" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>3. Closure (Completed Whole Shape)</text>
          <circle cx="181" cy="200" r="28" fill={C.tintAmber} fillOpacity="0.35" stroke={C.amber} strokeWidth="3.2" strokeDasharray="16 11" />
          <text x="181" y="244" textAnchor="middle" fontSize="10.2" fill={C.muted}>Broken dashed circle perceived as one closed shape</text>

          {/* Panel 4: Parallelism / Symmetry */}
          <rect x="368" y="138" width="342" height="118" rx="8" fill={C.surface} stroke={C.border} />
          <text x="539" y="158" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.rose} fontFamily={FONT_DISPLAY}>4. Parallelism / Symmetry (Object Ribbon)</text>
          {/* Paired symmetric ribbon / vase silhouette */}
          <path d="M 464 172 C 492 186 488 214 464 226 L 522 226 C 498 214 494 186 522 172 Z" fill={C.tintBlue} stroke="none" />
          <path d="M 464 172 C 492 186 488 214 464 226" fill="none" stroke={C.cobalt} strokeWidth="2.6" />
          <path d="M 522 172 C 494 186 498 214 522 226" fill="none" stroke={C.cobalt} strokeWidth="2.6" />
          {/* Parallel curved ribbon beside it */}
          <path d="M 564 222 C 594 180 624 180 656 218" fill="none" stroke={C.rose} strokeWidth="2.5" />
          <path d="M 576 230 C 600 194 620 194 646 226" fill="none" stroke={C.rose} strokeWidth="2.5" />
          <text x="539" y="244" textAnchor="middle" fontSize="10.2" fill={C.muted}>Symmetric &amp; parallel contours group into cohesive objects</text>
        </svg>
      );

    case 'geometric-hashing':
      return (
        <svg viewBox="0 0 720 264" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Geometric Hashing schematic showing offline model indexing into 2D hash grid and online scene lookup voting histogram peaking at true model and basis">
          <ArrowDefs prefix="m5-ghash" />
          {/* Left Half: Offline Model Indexing */}
          <rect x="8" y="8" width="346" height="248" rx="8" fill={C.surface} stroke={C.border} />
          <text x="181" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>1. Offline Model Indexing</text>

          {/* Model points + basis B defining invariant axes (u, v) */}
          <rect x="20" y="42" width="142" height="174" rx="6" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.3" />
          <text x="91" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.cobalt}>Model M + Basis B</text>
          {/* Basis axes u, v */}
          <line x1="56" y1="168" x2="144" y2="168" stroke={C.amber} strokeWidth="2" markerEnd="url(#m5-ghash-a)" />
          <line x1="56" y1="168" x2="56" y2="82" stroke={C.amber} strokeWidth="2" markerEnd="url(#m5-ghash-a)" />
          <text x="148" y="172" fontSize="10.5" fontWeight="700" fill={C.amber}>u</text>
          <text x="48" y="86" textAnchor="end" fontSize="10.5" fontWeight="700" fill={C.amber}>v</text>
          {/* Basis points p1, p2 and extra model points */}
          <circle cx="56" cy="168" r="4.5" fill={C.rose} />
          <circle cx="122" cy="168" r="4.5" fill={C.rose} />
          <text x="89" y="185" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.rose}>Basis B</text>
          <circle cx="88" cy="108" r="4" fill={C.cobalt} />
          <circle cx="128" cy="122" r="4" fill={C.cobalt} />
          <circle cx="76" cy="138" r="4" fill={C.cobalt} />
          <text x="91" y="206" textAnchor="middle" fontSize="9.5" fill={C.muted}>Invariant coords (u, v)</text>

          <line x1="164" y1="128" x2="190" y2="128" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m5-ghash-c)" />

          {/* 2D Hash Grid */}
          <text x="268" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink}>2D Hash Table (u, v)</text>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const filled = (r === 1 && c === 1) || (r === 2 && c === 3) || (r === 0 && c === 2);
              return (
                <g key={`hg-${r}-${c}`}>
                  <rect
                    x={196 + c * 36}
                    y={66 + r * 36}
                    width="36"
                    height="36"
                    fill={filled ? C.tintBlueStrong : C.surface}
                    stroke={filled ? C.cobalt : C.border}
                    strokeWidth={filled ? 1.6 : 1}
                  />
                  {filled && (
                    <text x={214 + c * 36} y={88 + r * 36} textAnchor="middle" fontSize="8.8" fontWeight="700" fontFamily={FONT_MONO} fill={C.cobalt}>(M,B)</text>
                  )}
                </g>
              );
            })
          )}
          <text x="181" y="242" textAnchor="middle" fontSize="10" fill={C.muted}>Store (Model, Basis) in quantized (u, v) buckets</text>

          {/* Right Half: Online Scene Recognition & Vote Histogram */}
          <rect x="366" y="8" width="346" height="248" rx="8" fill={C.surface} stroke={C.border} />
          <text x="539" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>2. Online Scene Lookup &amp; Voting</text>

          {/* Scene basis B_s */}
          <rect x="378" y="42" width="130" height="174" rx="6" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.3" />
          <text x="443" y="59" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.emerald}>Scene Basis B_s</text>
          <line x1="406" y1="166" x2="486" y2="150" stroke={C.amber} strokeWidth="1.8" markerEnd="url(#m5-ghash-a)" />
          <line x1="406" y1="166" x2="394" y2="86" stroke={C.amber} strokeWidth="1.8" markerEnd="url(#m5-ghash-a)" />
          <circle cx="406" cy="166" r="4" fill={C.rose} />
          <circle cx="468" cy="154" r="4" fill={C.rose} />
          <circle cx="436" cy="108" r="4" fill={C.emerald} />
          <circle cx="472" cy="118" r="4" fill={C.emerald} />
          <circle cx="426" cy="134" r="4" fill={C.emerald} />
          <text x="443" y="192" textAnchor="middle" fontSize="9.5" fill={C.muted}>Map scene pts → (u, v)</text>
          <text x="443" y="206" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={C.emerald}>Lookup hash bins</text>

          <line x1="510" y1="128" x2="536" y2="128" stroke={C.emerald} strokeWidth="2" markerEnd="url(#m5-ghash-e)" />

          {/* Vote Histogram Bar Chart */}
          <text x="622" y="56" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink}>Vote Histogram</text>
          <line x1="548" y1="196" x2="698" y2="196" stroke={C.ink} strokeWidth="1.4" />
          <line x1="548" y1="68" x2="548" y2="196" stroke={C.ink} strokeWidth="1.4" />
          {[
            { x: 558, h: 18, lbl: 'M₁', peak: false },
            { x: 590, h: 24, lbl: 'M₂', peak: false },
            { x: 626, h: 108, lbl: '(M*,B*)', peak: true },
            { x: 668, h: 14, lbl: 'M₃', peak: false },
          ].map((b, i) => (
            <g key={`vh-${i}`}>
              <rect x={b.x} y={196 - b.h} width="22" height={b.h} rx="3" fill={b.peak ? C.emerald : C.border} />
              <text x={b.x + 11} y="211" textAnchor="middle" fontSize="8.5" fontWeight={b.peak ? '700' : '500'} fill={b.peak ? C.emerald : C.muted}>{b.lbl}</text>
            </g>
          ))}
          <text x="638" y="82" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={C.emerald}>Peak!</text>
          <text x="539" y="242" textAnchor="middle" fontSize="10" fill={C.muted}>Tall vote peak identifies true model &amp; pose (M*, B*)</text>
        </svg>
      );

    default:
      return null;
  }
}
