import React from 'react';
import { DiagramType } from '../../types';
import { ArrowDefs, FONT_DISPLAY, FONT_MONO, SVG_COLORS as C } from './palette';

export function renderModule2Diagram(type: DiagramType): React.ReactNode | null {
  switch (type) {
    case 'linear-filter-overview':
      return (
        <svg viewBox="0 0 720 236" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Linear filter weighted neighborhood feeding output pixel R(i,j) and comparison of Gaussian blur versus Sobel edge detection">
          <ArrowDefs prefix="m2-lin" />
          {/* Left Panel: (2k+1)x(2k+1) neighborhood -> weighted sum -> R(i,j) */}
          <rect x="8" y="8" width="388" height="220" rx="8" fill={C.surface} stroke={C.border} />
          <text x="202" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>(2k+1)×(2k+1) Weighted Neighborhood</text>

          {/* 3x3 Input window */}
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const isCenter = r === 1 && c === 1;
              return (
                <g key={`lf-${r}-${c}`}>
                  <rect
                    x={26 + c * 38}
                    y={58 + r * 38}
                    width="38"
                    height="38"
                    fill={isCenter ? C.tintBlueStrong : C.tintBlue}
                    stroke={isCenter ? C.cobalt : C.border}
                    strokeWidth={isCenter ? 2 : 1.1}
                  />
                  <text x={45 + c * 38} y={81 + r * 38} textAnchor="middle" fontSize="10" fontWeight={isCenter ? '700' : '500'} fill={C.ink}>
                    {isCenter ? '(i, j)' : `p${r * 3 + c + 1}`}
                  </text>
                </g>
              );
            })
          )}
          <text x="83" y="190" textAnchor="middle" fontSize="10.5" fill={C.muted}>Input neighborhood F</text>

          {/* Weighted arrows into Sigma */}
          <line x1="142" y1="77" x2="212" y2="108" stroke={C.amber} strokeWidth="1.5" markerEnd="url(#m2-lin-a)" />
          <line x1="142" y1="115" x2="210" y2="115" stroke={C.amber} strokeWidth="1.8" markerEnd="url(#m2-lin-a)" />
          <line x1="142" y1="153" x2="212" y2="122" stroke={C.amber} strokeWidth="1.5" markerEnd="url(#m2-lin-a)" />
          <text x="182" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.amber}>w_u,v</text>

          {/* Summation node */}
          <circle cx="236" cy="115" r="24" fill={C.tintAmber} stroke={C.amber} strokeWidth="2" />
          <text x="236" y="122" textAnchor="middle" fontSize="20" fontWeight="700" fill={C.ink}>Σ</text>

          <line x1="260" y1="115" x2="296" y2="115" stroke={C.cobalt} strokeWidth="2.2" markerEnd="url(#m2-lin-c)" />

          {/* Output pixel R(i,j) */}
          <rect x="302" y="92" width="78" height="46" rx="7" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.8" />
          <text x="341" y="119" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.emerald} fontFamily={FONT_MONO}>R(i, j)</text>
          <text x="202" y="214" textAnchor="middle" fontSize="10.5" fill={C.muted}>Linear (superposition &amp; scaling) + Shift-Invariant</text>

          {/* Right Panel: Original -> Gaussian Blur vs Sobel Edge Detection */}
          <rect x="410" y="8" width="302" height="220" rx="8" fill={C.surface} stroke={C.border} />
          <text x="561" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Linear Filtering Effects</text>

          {/* Original Patch */}
          <rect x="426" y="82" width="66" height="66" rx="6" fill={C.tintBlue} stroke={C.border} strokeWidth="1.4" />
          <rect x="441" y="97" width="36" height="36" fill={C.cobalt} />
          <text x="459" y="164" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.ink}>Original</text>

          {/* Branch arrows */}
          <path d="M 494 102 Q 526 74 558 74" fill="none" stroke={C.emerald} strokeWidth="1.8" markerEnd="url(#m2-lin-e)" />
          <path d="M 494 128 Q 526 164 558 164" fill="none" stroke={C.amber} strokeWidth="1.8" markerEnd="url(#m2-lin-a)" />

          {/* Gaussian Blur Result */}
          <rect x="564" y="42" width="60" height="60" rx="6" fill={C.tintBlue} stroke={C.emerald} strokeWidth="1.5" />
          <rect x="574" y="52" width="40" height="40" rx="10" fill={C.cobalt} opacity="0.28" />
          <rect x="580" y="58" width="28" height="28" rx="7" fill={C.cobalt} opacity="0.55" />
          <rect x="586" y="64" width="16" height="16" rx="4" fill={C.cobalt} opacity="0.85" />
          <text x="668" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.emerald}>Gaussian</text>
          <text x="668" y="84" textAnchor="middle" fontSize="10.5" fill={C.muted}>Blur / Smooth</text>

          {/* Sobel Edge Result */}
          <rect x="564" y="132" width="60" height="60" rx="6" fill="#0B1324" stroke={C.amber} strokeWidth="1.5" />
          <rect x="577" y="145" width="34" height="34" fill="none" stroke="#FBBF24" strokeWidth="2.8" />
          <text x="668" y="158" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.amber}>Sobel</text>
          <text x="668" y="174" textAnchor="middle" fontSize="10.5" fill={C.muted}>Edge Detect</text>
        </svg>
      );

    case 'conv-kernel-grid':
      return (
        <svg viewBox="0 0 720 220" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="2D convolution of input image grid F with 3x3 kernel H producing output pixel R(i,j)">
          <ArrowDefs prefix="m2-kgrid" />
          {/* Input Grid F (5x5) */}
          <text x="95" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Input Image Grid F</text>
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const inWin = r >= 1 && r <= 3 && c >= 1 && c <= 3;
              const isCenter = r === 2 && c === 2;
              return (
                <g key={`cg-${r}-${c}`}>
                  <rect
                    x={20 + c * 30}
                    y={36 + r * 30}
                    width="30"
                    height="30"
                    fill={isCenter ? C.tintBlueStrong : inWin ? C.tintBlue : C.surface}
                    stroke={inWin ? C.cobalt : C.border}
                    strokeWidth={inWin ? 1.7 : 1}
                  />
                  {inWin && (
                    <text x={35 + c * 30} y={54 + r * 30} textAnchor="middle" fontSize="9.5" fontWeight={isCenter ? '700' : '500'} fill={C.ink}>
                      {isCenter ? 'F_ij' : 'F_uv'}
                    </text>
                  )}
                </g>
              );
            })
          )}
          <text x="95" y="204" textAnchor="middle" fontSize="10.5" fill={C.cobalt}>3×3 window at (i, j)</text>

          <text x="206" y="118" textAnchor="middle" fontSize="24" fontWeight="700" fill={C.cobalt}>*</text>

          {/* 3x3 Kernel H */}
          <text x="302" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>3×3 Kernel H</text>
          {[
            ['h₁₁', 'h₁₂', 'h₁₃'],
            ['h₂₁', 'h₂₂', 'h₂₃'],
            ['h₃₁', 'h₃₂', 'h₃₃'],
          ].map((row, r) =>
            row.map((lbl, c) => (
              <g key={`kh-${r}-${c}`}>
                <rect x={242 + c * 40} y={56 + r * 38} width="40" height="38" fill={C.tintAmber} stroke={C.amber} strokeWidth="1.5" />
                <text x={262 + c * 40} y={79 + r * 38} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink}>{lbl}</text>
              </g>
            ))
          )}
          <text x="302" y="190" textAnchor="middle" fontSize="10.5" fill={C.muted}>Flipped weights H_(i−u, j−v)</text>

          <line x1="382" y1="112" x2="432" y2="112" stroke={C.cobalt} strokeWidth="2.4" markerEnd="url(#m2-kgrid-c)" />

          {/* Output Grid R */}
          <text x="576" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>Output Image R</text>
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const isOut = r === 2 && c === 2;
              return (
                <g key={`ro-${r}-${c}`}>
                  <rect
                    x={448 + c * 28}
                    y={38 + r * 28}
                    width="28"
                    height="28"
                    fill={isOut ? C.tintGreen : C.surface}
                    stroke={isOut ? C.emerald : C.border}
                    strokeWidth={isOut ? 2.2 : 1}
                  />
                  {isOut && (
                    <text x={462 + c * 28} y={55 + r * 28} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.emerald}>R_ij</text>
                  )}
                </g>
              );
            })
          )}
          {/* Formula box on far right */}
          <rect x="598" y="64" width="114" height="90" rx="7" fill={C.surface} stroke={C.emerald} strokeWidth="1.4" />
          <text x="655" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.emerald}>Weighted Sum</text>
          <text x="655" y="112" textAnchor="middle" fontSize="10.5" fontFamily={FONT_MONO} fill={C.ink}>R_ij = Σ_u Σ_v</text>
          <text x="655" y="132" textAnchor="middle" fontSize="10.5" fontFamily={FONT_MONO} fill={C.cobalt}>H_(i−u,j−v) F_uv</text>
          <text x="518" y="202" textAnchor="middle" fontSize="10.5" fill={C.muted}>Single output pixel R(i, j)</text>
        </svg>
      );

    case 'box-vs-gaussian-blur':
      return (
        <svg viewBox="0 0 720 232" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Comparison of Original textured image, Box averaging with boxy artifacts, and Gaussian smooth blur">
          <ArrowDefs prefix="m2-boxg" />
          {/* Panel 1: Original */}
          <rect x="10" y="10" width="212" height="212" rx="8" fill={C.surface} stroke={C.border} />
          <text x="116" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>1. Original Image</text>
          {/* Crisp high-frequency stripes + dots */}
          <rect x="44" y="44" width="144" height="90" rx="4" fill="#0B1324" stroke={C.border} />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <rect key={`s-${k}`} x={54 + k * 22} y="54" width="11" height="70" fill="#E8EFFA" />
          ))}
          <circle cx="88" cy="70" r="3" fill={C.rose} />
          <circle cx="148" cy="108" r="3" fill={C.rose} />
          <text x="116" y="156" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.ink}>Sharp edges + pixel noise</text>
          <text x="116" y="176" textAnchor="middle" fontSize="10" fill={C.muted}>High-frequency detail &amp;</text>
          <text x="116" y="191" textAnchor="middle" fontSize="10" fill={C.muted}>abrupt intensity transitions</text>

          <line x1="224" y1="112" x2="250" y2="112" stroke={C.amber} strokeWidth="2.2" markerEnd="url(#m2-boxg-a)" />

          {/* Panel 2: Box Averaging */}
          <rect x="254" y="10" width="212" height="212" rx="8" fill={C.surface} stroke={C.amber} strokeWidth="1.5" />
          <text x="360" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>2. Box Averaging</text>
          {/* Boxy ringing bands */}
          <rect x="288" y="44" width="144" height="90" rx="4" fill="#1E293B" stroke={C.border} />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <g key={`b-${k}`}>
              <rect x={294 + k * 22} y="50" width="18" height="78" fill="#94A3B8" opacity="0.4" />
              <rect x={298 + k * 22} y="54" width="10" height="70" fill="#CBD5E1" opacity="0.65" />
            </g>
          ))}
          {/* Flat box profile */}
          <polyline points="308,184 334,184 334,154 386,154 386,184 412,184" fill="none" stroke={C.amber} strokeWidth="2.2" />
          <text x="360" y="201" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.amber}>Flat box → boxy artifacts</text>
          <text x="360" y="215" textAnchor="middle" fontSize="9.8" fill={C.muted}>Equal weights cause vertical/horiz. blocks</text>

          <line x1="468" y1="112" x2="494" y2="112" stroke={C.emerald} strokeWidth="2.2" markerEnd="url(#m2-boxg-e)" />

          {/* Panel 3: Gaussian Fuzzy Blob Smoothing */}
          <rect x="498" y="10" width="212" height="212" rx="8" fill={C.surface} stroke={C.emerald} strokeWidth="1.5" />
          <text x="604" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>3. Gaussian Smoothing</text>
          {/* Smooth isotropic fuzzy blobs */}
          <defs>
            <radialGradient id="m2-boxg-rad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E8EFFA" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#94A8C7" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#1E293B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="532" y="44" width="144" height="90" rx="4" fill="#1E293B" stroke={C.border} />
          <ellipse cx="604" cy="89" rx="64" ry="38" fill="url(#m2-boxg-rad)" />
          {/* Smooth Gaussian bell profile */}
          <path d="M 550 184 C 574 184 584 152 604 152 C 624 152 634 184 658 184" fill="none" stroke={C.emerald} strokeWidth="2.4" />
          <text x="604" y="201" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.emerald}>Smooth bell → clean blur</text>
          <text x="604" y="215" textAnchor="middle" fontSize="9.8" fill={C.muted}>Isotropic decay; no blocky artifacts</text>
        </svg>
      );

    case 'gaussian-bell-sigma':
      return (
        <svg viewBox="0 0 720 242" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="3D symmetric Gaussian bell surface over x and y axes and comparison of narrow small sigma versus wide large sigma">
          <ArrowDefs prefix="m2-gbell" />
          {/* Left Panel: 3D Isometric Bell Surface */}
          <rect x="8" y="8" width="336" height="226" rx="8" fill={C.surface} stroke={C.border} />
          <text x="176" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>3D Symmetric Bell G_σ(x, y)</text>

          {/* Base plane grid */}
          <polygon points="176,134 304,174 176,214 48,174" fill={C.tintBlue} stroke={C.border} strokeWidth="1.2" />
          <line x1="176" y1="214" x2="176" y2="46" stroke={C.muted} strokeWidth="1.3" strokeDasharray="3 3" />
          <line x1="68" y1="180" x2="294" y2="168" stroke={C.muted} strokeWidth="1.2" markerEnd="url(#m2-gbell-m)" />
          <line x1="108" y1="152" x2="254" y2="198" stroke={C.muted} strokeWidth="1.2" markerEnd="url(#m2-gbell-m)" />
          <text x="298" y="166" fontSize="11" fontWeight="700" fill={C.ink}>x</text>
          <text x="260" y="206" fontSize="11" fontWeight="700" fill={C.ink}>y</text>

          {/* Concentric height contours forming a 3D bell */}
          <ellipse cx="176" cy="170" rx="88" ry="26" fill="none" stroke={C.cobalt} strokeWidth="1.2" opacity="0.45" />
          <ellipse cx="176" cy="150" rx="60" ry="18" fill="none" stroke={C.cobalt} strokeWidth="1.4" opacity="0.65" />
          <ellipse cx="176" cy="122" rx="34" ry="11" fill="none" stroke={C.cobalt} strokeWidth="1.6" opacity="0.85" />
          <ellipse cx="176" cy="94" rx="14" ry="5" fill={C.tintBlueStrong} stroke={C.cobalt} strokeWidth="1.7" />

          {/* Outer 3D bell silhouette curves */}
          <path d="M 88 170 C 122 164 148 76 176 76 C 204 76 230 164 264 170" fill={C.tintBlue} fillOpacity="0.45" stroke={C.cobalt} strokeWidth="2.4" />
          <circle cx="176" cy="76" r="4.2" fill={C.amber} />
          <text x="190" y="70" fontSize="11" fontWeight="700" fill={C.amber}>Peak at (0, 0)</text>
          <text x="190" y="84" fontSize="10" fontFamily={FONT_MONO} fill={C.muted}>1 / (2πσ²)</text>
          <text x="176" y="226" textAnchor="middle" fontSize="10.5" fill={C.muted}>Rotationally symmetric (depends on x² + y²)</text>

          {/* Right Panel: Small σ vs Large σ Cross-Section */}
          <rect x="360" y="8" width="352" height="226" rx="8" fill={C.surface} stroke={C.border} />
          <text x="536" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Role of Standard Deviation σ</text>

          {/* Axes */}
          <line x1="388" y1="190" x2="688" y2="190" stroke={C.ink} strokeWidth="1.5" markerEnd="url(#m2-gbell-i)" />
          <line x1="538" y1="196" x2="538" y2="46" stroke={C.ink} strokeWidth="1.5" markerEnd="url(#m2-gbell-i)" />
          <text x="688" y="205" textAnchor="end" fontSize="11" fontWeight="700" fill={C.ink}>x</text>
          <text x="546" y="54" fontSize="10.5" fontWeight="700" fill={C.ink}>G_σ(x)</text>
          <text x="538" y="206" textAnchor="middle" fontSize="10.5" fill={C.muted}>0</text>

          {/* Small sigma (tall narrow bell) */}
          <path d="M 454 190 C 498 190 512 62 538 62 C 564 62 578 190 622 190" fill={C.tintBlue} fillOpacity="0.45" stroke={C.cobalt} strokeWidth="2.5" />
          <text x="614" y="78" fontSize="11" fontWeight="700" fill={C.cobalt}>Small σ</text>
          <text x="614" y="92" fontSize="10" fill={C.muted}>Narrow, sharp peak</text>
          <text x="614" y="105" fontSize="10" fill={C.muted}>(light smoothing)</text>
          <line x1="610" y1="84" x2="554" y2="84" stroke={C.cobalt} strokeWidth="1.2" strokeDasharray="3 2" />

          {/* Large sigma (short wide bell) */}
          <path d="M 392 188 C 446 184 480 132 538 132 C 596 132 630 184 684 188" fill={C.tintAmber} fillOpacity="0.45" stroke={C.amber} strokeWidth="2.5" />
          <text x="400" y="128" fontSize="11" fontWeight="700" fill={C.amber}>Large σ</text>
          <text x="400" y="142" fontSize="10" fill={C.muted}>Wide, flat spread</text>
          <text x="400" y="155" fontSize="10" fill={C.muted}>(strong blur)</text>
          <line x1="464" y1="142" x2="494" y2="152" stroke={C.amber} strokeWidth="1.2" strokeDasharray="3 2" />

          <text x="536" y="224" textAnchor="middle" fontSize="10.5" fill={C.muted}>Larger σ averages wider neighborhood; peak scales as 1/σ²</text>
        </svg>
      );

    case 'discrete-gaussian-grid':
      return (
        <svg viewBox="0 0 720 248" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Continuous Gaussian bell sampled onto a (2k+1) by (2k+1) discrete grid centered at cell (k+1, k+1)">
          <ArrowDefs prefix="m2-dgrid" />
          {/* Left: Continuous bell sampled onto discrete 1D/2D stems */}
          <rect x="8" y="8" width="332" height="232" rx="8" fill={C.surface} stroke={C.border} />
          <text x="174" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Continuous G_σ(x, y) Sampled</text>

          {/* Continuous bell */}
          <path d="M 32 162 C 88 160 124 54 174 54 C 224 54 260 160 316 162" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="2.4" />
          <line x1="28" y1="162" x2="322" y2="162" stroke={C.ink} strokeWidth="1.5" />

          {/* Discrete sample stems at -2, -1, 0, +1, +2 */}
          {[
            { x: 74, y: 147, lbl: '-2', i: '1' },
            { x: 124, y: 102, lbl: '-1', i: '2' },
            { x: 174, y: 54, lbl: '0', i: 'k+1' },
            { x: 224, y: 102, lbl: '+1', i: '4' },
            { x: 274, y: 147, lbl: '+2', i: '5' },
          ].map((pt, idx) => (
            <g key={idx}>
              <line x1={pt.x} y1="162" x2={pt.x} y2={pt.y} stroke={idx === 2 ? C.amber : C.emerald} strokeWidth={idx === 2 ? 2.6 : 1.8} />
              <circle cx={pt.x} cy={pt.y} r={idx === 2 ? 5 : 3.8} fill={idx === 2 ? C.amber : C.emerald} />
              <text x={pt.x} y="178" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={idx === 2 ? C.amber : C.ink}>{pt.lbl}</text>
              <text x={pt.x} y="194" textAnchor="middle" fontSize="9.5" fill={C.muted}>i={pt.i}</text>
            </g>
          ))}
          <text x="174" y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.amber}>Peak at (0, 0)</text>
          <text x="174" y="220" textAnchor="middle" fontSize="10.5" fontFamily={FONT_MONO} fill={C.ink}>x = i − k − 1,  y = j − k − 1</text>

          <line x1="342" y1="120" x2="372" y2="120" stroke={C.cobalt} strokeWidth="2.4" markerEnd="url(#m2-dgrid-c)" />

          {/* Right: (2k+1)x(2k+1) discrete 5x5 matrix H_ij */}
          <rect x="378" y="8" width="334" height="232" rx="8" fill={C.surface} stroke={C.border} />
          <text x="545" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>Discrete Grid H_ij (2k+1 = 5, k = 2)</text>

          {[
            ['.003', '.013', '.022', '.013', '.003'],
            ['.013', '.059', '.097', '.059', '.013'],
            ['.022', '.097', '.159', '.097', '.022'],
            ['.013', '.059', '.097', '.059', '.013'],
            ['.003', '.013', '.022', '.013', '.003'],
          ].map((row, r) =>
            row.map((val, c) => {
              const isCenter = r === 2 && c === 2;
              const dist = Math.max(Math.abs(r - 2), Math.abs(c - 2));
              const fill = isCenter ? C.tintAmber : dist === 1 ? C.tintBlueStrong : C.tintBlue;
              return (
                <g key={`dg-${r}-${c}`}>
                  <rect
                    x={420 + c * 50}
                    y={42 + r * 32}
                    width="50"
                    height="32"
                    fill={fill}
                    stroke={isCenter ? C.amber : C.border}
                    strokeWidth={isCenter ? 2.2 : 1}
                  />
                  <text x={445 + c * 50} y={62 + r * 32} textAnchor="middle" fontSize="10.5" fontWeight={isCenter ? '700' : '500'} fontFamily={FONT_MONO} fill={isCenter ? C.amber : C.ink}>
                    {val}
                  </text>
                </g>
              );
            })
          )}
          <text x="545" y="218" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={C.amber}>Center cell (k+1, k+1) = (3, 3) aligns with (0, 0)</text>
          <text x="545" y="233" textAnchor="middle" fontSize="10" fill={C.muted}>Weights peak at center and decay symmetrically outward</text>
        </svg>
      );

    case 'finite-diff-strip':
      return (
        <svg viewBox="0 0 720 218" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Horizontal strip of three pixels h(i-1, j), h(i, j), h(i+1, j) computing symmetric finite difference">
          <ArrowDefs prefix="m2-fdiff" />
          {/* x-axis direction */}
          <line x1="60" y1="156" x2="660" y2="156" stroke={C.muted} strokeWidth="1.6" markerEnd="url(#m2-fdiff-m)" />
          <text x="652" y="176" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.ink}>x-direction (columns i)</text>

          {/* 3 adjacent horizontal pixels */}
          <rect x="130" y="72" width="146" height="68" rx="6" fill={C.tintRose} stroke={C.rose} strokeWidth="2" />
          <text x="203" y="102" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily={FONT_MONO} fill={C.ink}>h(i − 1, j)</text>
          <text x="203" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.rose}>Weight: −1 (left)</text>

          <rect x="286" y="72" width="148" height="68" rx="6" fill={C.surface} stroke={C.border} strokeWidth="1.6" strokeDasharray="5 3" />
          <text x="360" y="102" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily={FONT_MONO} fill={C.muted}>h(i, j)</text>
          <text x="360" y="124" textAnchor="middle" fontSize="11" fill={C.muted}>Center (Weight: 0)</text>

          <rect x="444" y="72" width="146" height="68" rx="6" fill={C.tintGreen} stroke={C.emerald} strokeWidth="2" />
          <text x="517" y="102" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily={FONT_MONO} fill={C.ink}>h(i + 1, j)</text>
          <text x="517" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.emerald}>Weight: +1 (right)</text>

          {/* Symmetric difference arc connecting i-1 and i+1 */}
          <path d="M 203 70 C 203 24 517 24 517 70" fill="none" stroke={C.cobalt} strokeWidth="2.2" markerEnd="url(#m2-fdiff-c)" />
          <rect x="242" y="14" width="236" height="32" rx="6" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.5" />
          <text x="360" y="35" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily={FONT_MONO} fill={C.cobalt}>∂h/∂x ≈ h(i+1, j) − h(i−1, j)</text>

          <text x="360" y="204" textAnchor="middle" fontSize="10.8" fill={C.muted}>Kernel H = [0 0 0 ; 1 0 −1 ; 0 0 0] flips during convolution so right − left is computed</text>
        </svg>
      );

    case 'conv-sliding':
      return (
        <svg viewBox="0 0 720 220" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="2D Convolution kernel [0 0 0; 1 0 -1; 0 0 0] sliding across step edge image F producing zero on flat regions and +75 peak at the boundary">
          <text x="95" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Step Edge Input F</text>
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const inWin = r >= 1 && r <= 3 && c >= 1 && c <= 3;
              const vals = [
                [20, 20, 20, 95, 95],
                [20, 20, 20, 95, 95],
                [20, 20, 20, 95, 95],
                [20, 20, 20, 95, 95],
                [20, 20, 20, 95, 95],
              ];
              return (
                <g key={`f-${r}-${c}`}>
                  <rect
                    x={20 + c * 30}
                    y={36 + r * 30}
                    width="30"
                    height="30"
                    fill={inWin ? C.tintBlueStrong : c >= 3 ? C.tintAmber : C.surface}
                    stroke={inWin ? C.cobalt : C.border}
                    strokeWidth={inWin ? 1.8 : 1}
                  />
                  <text x={35 + c * 30} y={55 + r * 30} textAnchor="middle" fontSize="10.5" fill={C.ink}>
                    {vals[r][c]}
                  </text>
                </g>
              );
            })
          )}
          <text x="95" y="204" textAnchor="middle" fontSize="10.5" fill={C.muted}>Dark left (20) | Bright right (95)</text>

          <text x="206" y="116" textAnchor="middle" fontSize="24" fontWeight="700" fill={C.cobalt}>*</text>

          <text x="296" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>Kernel H (∂/∂x)</text>
          {[
            [0, 0, 0],
            [1, 0, -1],
            [0, 0, 0],
          ].map((row, r) =>
            row.map((val, c) => (
              <g key={`k-${r}-${c}`}>
                <rect x={245 + c * 34} y={60 + r * 34} width="34" height="34" fill={C.tintAmber} stroke={C.amber} strokeWidth="1.5" />
                <text x={262 + c * 34} y={82 + r * 34} textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>
                  {val}
                </text>
              </g>
            ))
          )}
          <text x="296" y="184" textAnchor="middle" fontSize="10.5" fill={C.muted}>Flipped in convolution</text>

          <text x="378" y="116" textAnchor="middle" fontSize="22" fontWeight="700" fill={C.ink}>=</text>

          {/* Response Output Card with 1D row bar profile */}
          <rect x="404" y="28" width="306" height="172" rx="8" fill={C.surface} stroke={C.cobalt} strokeWidth="1.5" />
          <text x="557" y="52" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Output Derivative Response R(i, j)</text>
          <text x="557" y="76" textAnchor="middle" fontSize="11.5" fontFamily={FONT_MONO} fill={C.ink}>R(2,2) = F(2,3) − F(2,1) = 95 − 20</text>
          <text x="557" y="96" textAnchor="middle" fontSize="12.5" fontWeight="700" fontFamily={FONT_MONO} fill={C.emerald}>= +75 (Strong Edge Peak!)</text>

          {/* Visual response strip across columns: 0 | 0 | +75 | +75 | 0 */}
          <line x1="434" y1="168" x2="680" y2="168" stroke={C.muted} strokeWidth="1.2" />
          {[
            { x: 460, h: 4, lbl: '0', active: false },
            { x: 508, h: 4, lbl: '0', active: false },
            { x: 556, h: 52, lbl: '+75', active: true },
            { x: 604, h: 52, lbl: '+75', active: true },
            { x: 652, h: 4, lbl: '0', active: false },
          ].map((bar, i) => (
            <g key={i}>
              <rect x={bar.x - 14} y={168 - bar.h} width="28" height={bar.h} rx="2" fill={bar.active ? C.emerald : C.border} />
              <text x={bar.x} y={bar.active ? 112 : 158} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={bar.active ? C.emerald : C.muted}>{bar.lbl}</text>
            </g>
          ))}
          <text x="557" y="189" textAnchor="middle" fontSize="10.5" fill={C.muted}>Flat areas → 0 response; vertical boundary → strong peak</text>
        </svg>
      );

    case 'shift-invariance-camera':
      return (
        <svg viewBox="0 0 720 220" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Shift invariance camera experiment showing bright blob at center versus identically translated blob when light shifts">
          <ArrowDefs prefix="m2-shift" />
          <defs>
            <radialGradient id="m2-shift-blob" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="1" />
              <stop offset="40%" stopColor="#FBBF24" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Left Frame: Light at Center */}
          <rect x="14" y="10" width="330" height="200" rx="8" fill={C.surface} stroke={C.border} />
          <text x="179" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>1. Point Light at Center</text>
          <rect x="44" y="42" width="270" height="128" rx="6" fill="#080E1B" stroke={C.cobalt} strokeWidth="1.6" />
          {/* Crosshair */}
          <line x1="179" y1="42" x2="179" y2="170" stroke="#334155" strokeWidth="1" strokeDasharray="4 3" />
          <line x1="44" y1="106" x2="314" y2="106" stroke="#334155" strokeWidth="1" strokeDasharray="4 3" />
          {/* Bright blob at center */}
          <circle cx="179" cy="106" r="32" fill="url(#m2-shift-blob)" />
          <circle cx="179" cy="106" r="5" fill="#FFFBEB" />
          <text x="179" y="188" textAnchor="middle" fontSize="11" fill={C.ink}>Input at (0, 0) → Output blob centered at (0, 0)</text>
          <text x="179" y="203" textAnchor="middle" fontSize="10" fill={C.muted}>R(f) produces bright PSF blob</text>

          {/* Right Frame: Shifted Light toward Periphery */}
          <rect x="376" y="10" width="330" height="200" rx="8" fill={C.surface} stroke={C.border} />
          <text x="541" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>2. Shifted Light Toward Periphery</text>
          <rect x="406" y="42" width="270" height="128" rx="6" fill="#080E1B" stroke={C.emerald} strokeWidth="1.6" />
          {/* Crosshair */}
          <line x1="541" y1="42" x2="541" y2="170" stroke="#334155" strokeWidth="1" strokeDasharray="4 3" />
          <line x1="406" y1="106" x2="676" y2="106" stroke="#334155" strokeWidth="1" strokeDasharray="4 3" />
          {/* Ghost old center */}
          <circle cx="541" cy="106" r="14" fill="none" stroke="#64748B" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Identical shifted blob */}
          <circle cx="615" cy="74" r="32" fill="url(#m2-shift-blob)" />
          <circle cx="615" cy="74" r="5" fill="#FFFBEB" />
          {/* Shift arrow */}
          <line x1="547" y1="103" x2="606" y2="78" stroke="#34D399" strokeWidth="2" markerEnd="url(#m2-shift-e)" />
          <text x="588" y="105" fontSize="10.5" fontWeight="700" fill="#34D399">(Δx, Δy)</text>

          <text x="541" y="188" textAnchor="middle" fontSize="11" fill={C.ink}>Shifted input → Identical blob shifted by (Δx, Δy)</text>
          <text x="541" y="203" textAnchor="middle" fontSize="10" fontFamily={FONT_MONO} fill={C.emerald}>R(Shift(f)) = Shift(R(f))</text>
        </svg>
      );

    case 'lsi-impulse-derivation':
      return (
        <svg viewBox="0 0 720 206" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Derivation flow showing signal f decomposed into shifted impulses passing through shift-invariant linear system R to give R(f) = g * f">
          <ArrowDefs prefix="m2-lsi" />
          {/* Stage 1: Impulse Decomposition */}
          <rect x="10" y="24" width="158" height="156" rx="8" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.6" />
          <text x="89" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>1. Impulse Expansion</text>
          <line x1="26" y1="118" x2="152" y2="118" stroke={C.ink} strokeWidth="1.3" />
          {[
            { x: 48, h: 28 },
            { x: 76, h: 46 },
            { x: 104, h: 36 },
            { x: 132, h: 20 },
          ].map((s, i) => (
            <g key={i}>
              <line x1={s.x} y1="118" x2={s.x} y2={118 - s.h} stroke={C.cobalt} strokeWidth="2.4" />
              <circle cx={s.x} cy={118 - s.h} r="3.2" fill={C.cobalt} />
            </g>
          ))}
          <text x="89" y="146" textAnchor="middle" fontSize="10.5" fontFamily={FONT_MONO} fill={C.ink}>f = Σ f_i·Shift(e₀, i)</text>
          <text x="89" y="166" textAnchor="middle" fontSize="9.8" fill={C.muted}>Weighted shifted impulses</text>

          <line x1="168" y1="102" x2="196" y2="102" stroke={C.cobalt} strokeWidth="2.2" markerEnd="url(#m2-lsi-c)" />

          {/* Stage 2: Shift-Invariant Linear System R */}
          <rect x="200" y="34" width="144" height="136" rx="8" fill={C.tintAmber} stroke={C.amber} strokeWidth="1.8" />
          <text x="272" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>2. LSI System R</text>
          <text x="272" y="84" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.ink}>Linearity:</text>
          <text x="272" y="100" textAnchor="middle" fontSize="9.8" fill={C.muted}>Superposition &amp; Scaling</text>
          <text x="272" y="126" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.ink}>Shift Invariance:</text>
          <text x="272" y="142" textAnchor="middle" fontSize="9.8" fontFamily={FONT_MONO} fill={C.ink}>R(Shift) = Shift(R)</text>
          <text x="272" y="160" textAnchor="middle" fontSize="9.8" fontFamily={FONT_MONO} fill={C.amber}>g = R(e₀)</text>

          <line x1="344" y1="102" x2="372" y2="102" stroke={C.amber} strokeWidth="2.2" markerEnd="url(#m2-lsi-a)" />

          {/* Stage 3: Shifted Impulse Responses */}
          <rect x="376" y="24" width="174" height="156" rx="8" fill={C.surface} stroke={C.emerald} strokeWidth="1.6" />
          <text x="463" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>3. Shifted Responses</text>
          <line x1="392" y1="118" x2="534" y2="118" stroke={C.ink} strokeWidth="1.3" />
          {/* Overlapping shifted scaled impulse response bumps */}
          <path d="M 398 118 Q 422 86 446 118" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.8" />
          <path d="M 426 118 Q 456 64 486 118" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.8" />
          <path d="M 462 118 Q 492 78 522 118" fill={C.tintAmber} stroke={C.amber} strokeWidth="1.8" />
          <text x="463" y="146" textAnchor="middle" fontSize="10.5" fontFamily={FONT_MONO} fill={C.ink}>Σ f_i·Shift(g, i)</text>
          <text x="463" y="166" textAnchor="middle" fontSize="9.8" fill={C.muted}>Scaled &amp; shifted copies of g</text>

          <line x1="550" y1="102" x2="578" y2="102" stroke={C.emerald} strokeWidth="2.2" markerEnd="url(#m2-lsi-e)" />

          {/* Stage 4: Final Convolution Result */}
          <rect x="582" y="48" width="128" height="108" rx="8" fill={C.tintGreen} stroke={C.emerald} strokeWidth="2" />
          <text x="646" y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>4. Sum Output</text>
          <text x="646" y="108" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily={FONT_MONO} fill={C.ink}>R(f) = g * f</text>
          <text x="646" y="136" textAnchor="middle" fontSize="10" fill={C.muted}>Discrete convolution</text>
        </svg>
      );

    case 'impulse-response-2d':
      return (
        <svg viewBox="0 0 720 226" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="2D unit impulse matrix E_00 feeding into system R to produce impulse response G, giving G * F = R">
          <ArrowDefs prefix="m2-imp2d" />
          {/* 5x5 Unit Impulse E_00 */}
          <text x="98" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>2D Unit Impulse E₀₀</text>
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const isOne = r === 2 && c === 2;
              return (
                <g key={`e00-${r}-${c}`}>
                  <rect
                    x={28 + c * 28}
                    y={32 + r * 26}
                    width="28"
                    height="26"
                    fill={isOne ? C.tintAmber : C.surface}
                    stroke={isOne ? C.amber : C.border}
                    strokeWidth={isOne ? 2 : 1}
                  />
                  <text x={42 + c * 28} y={49 + r * 26} textAnchor="middle" fontSize="11" fontWeight={isOne ? '700' : '400'} fontFamily={FONT_MONO} fill={isOne ? C.amber : C.muted}>
                    {isOne ? '1' : '0'}
                  </text>
                </g>
              );
            })
          )}

          <line x1="174" y1="97" x2="210" y2="97" stroke={C.cobalt} strokeWidth="2.2" markerEnd="url(#m2-imp2d-c)" />

          {/* System Box R */}
          <rect x="216" y="64" width="102" height="66" rx="8" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.8" />
          <text x="267" y="92" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>LSI System</text>
          <text x="267" y="114" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily={FONT_MONO} fill={C.ink}>R(·)</text>

          <line x1="318" y1="97" x2="354" y2="97" stroke={C.emerald} strokeWidth="2.2" markerEnd="url(#m2-imp2d-e)" />

          {/* 5x5 Impulse Response Matrix G */}
          <text x="430" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>Impulse Response G = R(E₀₀)</text>
          {[
            ['0', '.1', '.2', '.1', '0'],
            ['.1', '.4', '.6', '.4', '.1'],
            ['.2', '.6', '1.0', '.6', '.2'],
            ['.1', '.4', '.6', '.4', '.1'],
            ['0', '.1', '.2', '.1', '0'],
          ].map((row, r) =>
            row.map((val, c) => {
              const dist = Math.abs(r - 2) + Math.abs(c - 2);
              const bg = dist === 0 ? C.tintGreen : dist <= 1 ? C.tintBlueStrong : dist <= 2 ? C.tintBlue : C.surface;
              return (
                <g key={`gm-${r}-${c}`}>
                  <rect x={360 + c * 28} y={32 + r * 26} width="28" height="26" fill={bg} stroke={dist === 0 ? C.emerald : C.border} strokeWidth={dist === 0 ? 1.8 : 1} />
                  <text x={374 + c * 28} y={49 + r * 26} textAnchor="middle" fontSize="9.8" fontWeight={dist === 0 ? '700' : '500'} fontFamily={FONT_MONO} fill={dist === 0 ? C.emerald : C.ink}>
                    {val}
                  </text>
                </g>
              );
            })
          )}

          {/* General Input Formula Card on Right */}
          <rect x="512" y="32" width="198" height="130" rx="8" fill={C.surface} stroke={C.emerald} strokeWidth="1.6" />
          <text x="611" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>Predict Any Input F</text>
          <text x="611" y="88" textAnchor="middle" fontSize="15" fontWeight="700" fontFamily={FONT_MONO} fill={C.ink}>R = G * F</text>
          <text x="611" y="114" textAnchor="middle" fontSize="9.4" fontFamily={FONT_MONO} fill={C.cobalt}>R_ij = Σ_u Σ_v G_(i−u,j−v) F_uv</text>
          <text x="611" y="142" textAnchor="middle" fontSize="10" fill={C.muted}>Single response G defines R</text>

          {/* Bottom summary bar */}
          <rect x="28" y="176" width="680" height="36" rx="6" fill={C.tintBlue} stroke={C.border} />
          <text x="368" y="199" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.ink}>
            1D: R(f) = g * f  (g = R(e₀))    |    2D: R(F) = G * F  (G = R(E₀₀))
          </text>
        </svg>
      );

    case 'aliasing-spectrum':
      return (
        <svg viewBox="0 0 720 210" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Frequency domain sampling without aliasing versus with aliasing">
          <rect x="8" y="10" width="340" height="190" rx="8" fill={C.surface} stroke={C.border} />
          <text x="178" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>Sufficient Sampling (fs ≥ 2·fmax): No Aliasing</text>
          <line x1="28" y1="145" x2="328" y2="145" stroke={C.ink} strokeWidth="1.6" />
          <line x1="178" y1="54" x2="178" y2="152" stroke={C.ink} strokeWidth="1.4" />
          <path d="M 48 145 Q 84 72 120 145" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="2" />
          <path d="M 142 145 Q 178 72 214 145" fill={C.tintBlueStrong} stroke={C.cobalt} strokeWidth="2.4" />
          <path d="M 236 145 Q 272 72 308 145" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="2" />
          <rect x="134" y="66" width="88" height="79" fill="none" stroke={C.emerald} strokeWidth="2" strokeDasharray="5 3" />
          <text x="178" y="168" textAnchor="middle" fontSize="10.5" fill={C.emerald}>Box low-pass filter isolates clean center copy</text>
          <text x="178" y="185" textAnchor="middle" fontSize="10.5" fill={C.muted}>Inverse Fourier Transform reconstructs signal</text>

          <rect x="372" y="10" width="340" height="190" rx="8" fill={C.surface} stroke={C.border} />
          <text x="542" y="32" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.rose} fontFamily={FONT_DISPLAY}>Undersampling (fs &lt; 2·fmax): Aliasing!</text>
          <line x1="392" y1="145" x2="692" y2="145" stroke={C.ink} strokeWidth="1.6" />
          <line x1="542" y1="54" x2="542" y2="152" stroke={C.ink} strokeWidth="1.4" />
          <path d="M 432 145 Q 486 72 540 145" fill={C.tintRose} stroke={C.rose} strokeWidth="2" />
          <path d="M 488 145 Q 542 72 596 145" fill={C.tintBlueStrong} stroke={C.cobalt} strokeWidth="2.2" />
          <path d="M 544 145 Q 598 72 652 145" fill={C.tintRose} stroke={C.rose} strokeWidth="2" />
          <text x="542" y="168" textAnchor="middle" fontSize="10.5" fill={C.rose}>Shifted copies intersect &amp; sum together</text>
          <text x="542" y="185" textAnchor="middle" fontSize="10.5" fill={C.muted}>High frequencies appear as lower frequencies</text>
        </svg>
      );

    default:
      return null;
  }
}
