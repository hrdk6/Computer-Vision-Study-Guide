import React from 'react';
import { DiagramType } from '../../types';
import { ArrowDefs, FONT_DISPLAY, FONT_MONO, SVG_COLORS as C } from './palette';

export function renderModule3Diagram(type: DiagramType): React.ReactNode | null {
  switch (type) {
    case 'stereopsis-horopter':
      return (
        <svg viewBox="0 0 720 302" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Stereopsis horopter diagram with two eyes viewing a fixated man and background tree, plus left and right eye perception views">
          <ArrowDefs prefix="m3-hor" />
          {/* Top scene panel */}
          <rect x="10" y="8" width="700" height="176" rx="8" fill={C.surface} stroke={C.border} />

          {/* Curved Horopter Arc passing through fixated man */}
          <path d="M 110 132 Q 360 32 610 132" fill="none" stroke={C.cobalt} strokeWidth="2" strokeDasharray="6 4" />
          <text x="546" y="84" fontSize="11" fontWeight="700" fill={C.cobalt}>Horopter Arc</text>
          <text x="546" y="98" fontSize="9.8" fill={C.muted}>(Zero disparity)</text>

          {/* Background Tree behind horopter */}
          <g>
            <rect x="356" y="42" width="8" height="18" rx="1" fill={C.amber} />
            <circle cx="360" cy="34" r="13" fill={C.tintGreen} stroke={C.emerald} strokeWidth="2" />
            <text x="382" y="34" fontSize="11.5" fontWeight="700" fill={C.emerald}>Tree (farther)</text>
          </g>

          {/* Fixated Man on horopter */}
          <g>
            <circle cx="360" cy="77" r="6" fill={C.cobalt} />
            <line x1="360" y1="83" x2="360" y2="100" stroke={C.cobalt} strokeWidth="2.4" />
            <line x1="350" y1="90" x2="370" y2="90" stroke={C.cobalt} strokeWidth="2" />
            <line x1="360" y1="100" x2="353" y2="112" stroke={C.cobalt} strokeWidth="2" />
            <line x1="360" y1="100" x2="367" y2="112" stroke={C.cobalt} strokeWidth="2" />
            <text x="382" y="96" fontSize="11.5" fontWeight="700" fill={C.cobalt}>Man (fixated)</text>
          </g>

          {/* Rays from Left Eye (250, 154) and Right Eye (470, 154) */}
          <line x1="250" y1="154" x2="360" y2="84" stroke={C.rose} strokeWidth="1.8" />
          <line x1="470" y1="154" x2="360" y2="84" stroke={C.emerald} strokeWidth="1.8" />
          <line x1="250" y1="154" x2="360" y2="38" stroke={C.rose} strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="470" y1="154" x2="360" y2="38" stroke={C.emerald} strokeWidth="1.4" strokeDasharray="4 3" />

          {/* Left Eye */}
          <ellipse cx="250" cy="156" rx="18" ry="12" fill={C.surface} stroke={C.rose} strokeWidth="2" />
          <circle cx="254" cy="152" r="5" fill={C.rose} />
          <text x="206" y="160" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.rose}>Left Eye</text>

          {/* Right Eye */}
          <ellipse cx="470" cy="156" rx="18" ry="12" fill={C.surface} stroke={C.emerald} strokeWidth="2" />
          <circle cx="466" cy="152" r="5" fill={C.emerald} />
          <text x="514" y="160" fontSize="11.5" fontWeight="700" fill={C.emerald}>Right Eye</text>

          {/* Interpupillary Distance span */}
          <line x1="274" y1="162" x2="446" y2="162" stroke={C.muted} strokeWidth="1.4" markerStart="url(#m3-hor-m)" markerEnd="url(#m3-hor-m)" />
          <text x="360" y="176" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.muted}>Interpupillary Distance (Baseline)</text>

          {/* Bottom Perception Boxes */}
          {/* Left Eye Perception Box */}
          <rect x="40" y="196" width="296" height="96" rx="8" fill={C.surface} stroke={C.rose} strokeWidth="1.6" />
          <text x="188" y="216" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.rose} fontFamily={FONT_DISPLAY}>Left Eye View</text>
          {/* Tree shifted LEFT of man */}
          <rect x="136" y="246" width="7" height="18" fill={C.amber} />
          <circle cx="139.5" cy="240" r="11" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.8" />
          {/* Man at center */}
          <circle cx="192" cy="236" r="5.5" fill={C.cobalt} />
          <line x1="192" y1="242" x2="192" y2="258" stroke={C.cobalt} strokeWidth="2.2" />
          <line x1="183" y1="248" x2="201" y2="248" stroke={C.cobalt} strokeWidth="1.8" />
          <line x1="192" y1="258" x2="186" y2="269" stroke={C.cobalt} strokeWidth="1.8" />
          <line x1="192" y1="258" x2="198" y2="269" stroke={C.cobalt} strokeWidth="1.8" />
          <text x="188" y="284" textAnchor="middle" fontSize="10.5" fill={C.muted}>Tree appears LEFT of man</text>

          {/* Fusion badge in middle */}
          <text x="360" y="240" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.amber}>Disparity</text>
          <text x="360" y="256" textAnchor="middle" fontSize="10.5" fill={C.muted}>→ Brain</text>
          <text x="360" y="270" textAnchor="middle" fontSize="10.5" fill={C.muted}>Depth</text>

          {/* Right Eye Perception Box */}
          <rect x="384" y="196" width="296" height="96" rx="8" fill={C.surface} stroke={C.emerald} strokeWidth="1.6" />
          <text x="532" y="216" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>Right Eye View</text>
          {/* Man at center */}
          <circle cx="528" cy="236" r="5.5" fill={C.cobalt} />
          <line x1="528" y1="242" x2="528" y2="258" stroke={C.cobalt} strokeWidth="2.2" />
          <line x1="519" y1="248" x2="537" y2="248" stroke={C.cobalt} strokeWidth="1.8" />
          <line x1="528" y1="258" x2="522" y2="269" stroke={C.cobalt} strokeWidth="1.8" />
          <line x1="528" y1="258" x2="534" y2="269" stroke={C.cobalt} strokeWidth="1.8" />
          {/* Tree shifted RIGHT of man */}
          <rect x="577" y="246" width="7" height="18" fill={C.amber} />
          <circle cx="580.5" cy="240" r="11" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.8" />
          <text x="532" y="284" textAnchor="middle" fontSize="10.5" fill={C.muted}>Tree appears RIGHT of man</text>
        </svg>
      );

    case 'epipolar-2d':
      return (
        <svg viewBox="0 0 720 254" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Epipolar geometry with optical centers O and O prime, 3D point P, epipoles e and e prime, and epipolar lines l and l prime">
          <polygon points="360,36 150,210 570,210" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="360" y="96" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Epipolar Plane (O–O′–P)</text>

          <polygon points="145,105 245,120 225,215 125,198" fill={C.surface} stroke={C.rose} strokeWidth="2" opacity="0.92" />
          <text x="148" y="96" fontSize="11.5" fontWeight="700" fill={C.rose}>Left Plane Π</text>

          <polygon points="475,120 575,105 595,198 495,215" fill={C.surface} stroke={C.emerald} strokeWidth="2" opacity="0.92" />
          <text x="502" y="96" fontSize="11.5" fontWeight="700" fill={C.emerald}>Right Plane Π′</text>

          <line x1="150" y1="210" x2="570" y2="210" stroke={C.ink} strokeWidth="2.4" />
          <text x="360" y="236" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>Baseline B (Z = f · B / disparity)</text>

          <line x1="360" y1="36" x2="150" y2="210" stroke={C.rose} strokeWidth="2" />
          <line x1="360" y1="36" x2="570" y2="210" stroke={C.emerald} strokeWidth="2" />

          {/* Epipolar lines l and l' */}
          <line x1="184" y1="158" x2="230" y2="210" stroke={C.amber} strokeWidth="2.6" />
          <text x="190" y="198" fontSize="12" fontWeight="700" fill={C.amber}>l</text>
          <line x1="536" y1="158" x2="490" y2="210" stroke={C.amber} strokeWidth="2.6" />
          <text x="526" y="198" fontSize="12" fontWeight="700" fill={C.amber}>l′</text>

          <circle cx="360" cy="36" r="5.5" fill={C.cobalt} />
          <text x="372" y="38" fontSize="12.5" fontWeight="700" fill={C.cobalt}>3D Point P</text>

          <circle cx="150" cy="210" r="5" fill={C.rose} />
          <text x="134" y="226" fontSize="12" fontWeight="700" fill={C.rose}>O</text>

          <circle cx="570" cy="210" r="5" fill={C.emerald} />
          <text x="580" y="226" fontSize="12" fontWeight="700" fill={C.emerald}>O′</text>

          <circle cx="196" cy="172" r="4.2" fill={C.rose} />
          <text x="174" y="160" fontSize="11.5" fontWeight="700" fill={C.rose}>p</text>

          <circle cx="524" cy="172" r="4.2" fill={C.emerald} />
          <text x="538" y="160" fontSize="11.5" fontWeight="700" fill={C.emerald}>p′</text>

          <circle cx="226" cy="210" r="4.2" fill={C.amber} />
          <text x="234" y="202" fontSize="11.5" fontWeight="700" fill={C.amber}>e (epipole)</text>

          <circle cx="494" cy="210" r="4.2" fill={C.amber} />
          <text x="468" y="202" fontSize="11.5" fontWeight="700" fill={C.amber}>e′</text>
        </svg>
      );

    case 'stereo-depth-triangles':
      return (
        <svg viewBox="0 0 720 272" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Canonical parallel stereo camera similar triangles deriving depth Z equals f times B divided by disparity">
          <ArrowDefs prefix="m3-depth" />
          {/* Outer triangle P-O-O' & inner similar triangle P-pL-pR */}
          <polygon points="274,36 144,226 464,226" fill={C.tintAmber} opacity="0.38" />
          <polygon points="274,36 198,148 386,148" fill={C.tintBlueStrong} stroke={C.cobalt} strokeWidth="1.6" />

          {/* Optical axes (parallel vertical dashed lines) */}
          <line x1="144" y1="226" x2="144" y2="54" stroke={C.muted} strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="464" y1="226" x2="464" y2="54" stroke={C.muted} strokeWidth="1.3" strokeDasharray="4 4" />

          {/* Coplanar image planes at y = 148 (distance f above baseline y = 226) */}
          <line x1="88" y1="148" x2="242" y2="148" stroke={C.rose} strokeWidth="3.2" />
          <text x="116" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.rose}>Left Plane</text>
          <line x1="346" y1="148" x2="518" y2="148" stroke={C.emerald} strokeWidth="3.2" />
          <text x="488" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.emerald}>Right Plane</text>

          {/* Baseline O-O' */}
          <line x1="144" y1="226" x2="464" y2="226" stroke={C.ink} strokeWidth="2.4" />
          <text x="304" y="246" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink}>Baseline B</text>

          {/* Projection rays O->P and O'->P */}
          <line x1="144" y1="226" x2="274" y2="36" stroke={C.rose} strokeWidth="2.2" />
          <line x1="464" y1="226" x2="274" y2="36" stroke={C.emerald} strokeWidth="2.2" />

          {/* Points P, O, O', x_L, x_R */}
          <circle cx="274" cy="36" r="5.5" fill={C.cobalt} />
          <text x="286" y="38" fontSize="12.5" fontWeight="700" fill={C.cobalt}>3D Point P(X, Y, Z)</text>

          <circle cx="144" cy="226" r="5" fill={C.rose} />
          <text x="128" y="232" textAnchor="end" fontSize="12" fontWeight="700" fill={C.rose}>O</text>
          <circle cx="464" cy="226" r="5" fill={C.emerald} />
          <text x="478" y="232" fontSize="12" fontWeight="700" fill={C.emerald}>O′</text>

          {/* Image crossings x_L and x_R */}
          <circle cx="198" cy="148" r="4.2" fill={C.rose} />
          <text x="171" y="166" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.rose}>x_L</text>
          <line x1="146" y1="154" x2="196" y2="154" stroke={C.rose} strokeWidth="1.4" />

          <circle cx="386" cy="148" r="4.2" fill={C.emerald} />
          <text x="425" y="166" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.emerald}>x_R</text>
          <line x1="388" y1="154" x2="462" y2="154" stroke={C.emerald} strokeWidth="1.4" />

          {/* Depth Z and Focal length f vertical dimension bars */}
          <line x1="56" y1="40" x2="56" y2="222" stroke={C.cobalt} strokeWidth="1.5" markerStart="url(#m3-depth-c)" markerEnd="url(#m3-depth-c)" />
          <text x="46" y="132" textAnchor="end" fontSize="12" fontWeight="700" fill={C.cobalt}>Z</text>
          <line x1="56" y1="36" x2="268" y2="36" stroke={C.cobalt} strokeWidth="1" strokeDasharray="3 3" />

          <line x1="94" y1="152" x2="94" y2="222" stroke={C.amber} strokeWidth="1.5" markerStart="url(#m3-depth-a)" markerEnd="url(#m3-depth-a)" />
          <text x="86" y="190" textAnchor="end" fontSize="12" fontWeight="700" fill={C.amber}>f</text>

          <line x1="274" y1="36" x2="274" y2="148" stroke={C.cobalt} strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="282" y="102" fontSize="11" fontWeight="700" fill={C.cobalt}>Z − f</text>

          {/* Derivation box on right */}
          <rect x="528" y="42" width="182" height="178" rx="8" fill={C.surface} stroke={C.border} strokeWidth="1.5" />
          <text x="619" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Similar Triangles</text>
          <text x="619" y="94" textAnchor="middle" fontSize="11" fontFamily={FONT_MONO} fill={C.muted}>(Z − f) / Z</text>
          <text x="619" y="114" textAnchor="middle" fontSize="11" fontFamily={FONT_MONO} fill={C.ink}>= (B − d) / B</text>
          <text x="619" y="138" textAnchor="middle" fontSize="10.5" fill={C.muted}>where d = x_L − x_R</text>
          <line x1="544" y1="152" x2="694" y2="152" stroke={C.border} />
          <text x="619" y="178" textAnchor="middle" fontSize="13.5" fontWeight="700" fontFamily={FONT_MONO} fill={C.cobalt}>Z = f · B / d</text>
          <text x="619" y="202" textAnchor="middle" fontSize="10" fill={C.emerald}>Larger d ⇒ Closer P</text>
        </svg>
      );

    case 'stereo-triangulation':
      return (
        <svg viewBox="0 0 720 264" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="3D reconstruction via stereo triangulation showing rays p-O-P and p prime-O prime-P intersecting at 3D point P">
          <ArrowDefs prefix="m3-tri" />
          {/* 3D Point P at top */}
          <circle cx="360" cy="42" r="6" fill={C.cobalt} />
          <text x="374" y="46" fontSize="13" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>3D Point P (Reconstructed)</text>

          {/* Left angled image plane behind O */}
          <polygon points="84,186 154,162 178,238 108,260" fill={C.tintRose} stroke={C.rose} strokeWidth="2" />
          <text x="120" y="154" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.rose}>Left Plane Π</text>

          {/* Right angled image plane behind O' */}
          <polygon points="566,162 636,186 612,260 542,238" fill={C.tintGreen} stroke={C.emerald} strokeWidth="2" />
          <text x="600" y="154" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.emerald}>Right Plane Π′</text>

          {/* Baseline joining O=(212,162) and O'=(508,162) */}
          <line x1="212" y1="162" x2="508" y2="162" stroke={C.muted} strokeWidth="1.8" strokeDasharray="6 4" />
          <text x="360" y="180" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink}>Baseline B</text>

          {/* Back-projected rays p -> O -> P and p' -> O' -> P */}
          <line x1="135" y1="224" x2="354" y2="47" stroke={C.rose} strokeWidth="2.4" markerEnd="url(#m3-tri-r)" />
          <text x="242" y="92" textAnchor="end" fontSize="11" fontWeight="700" fill={C.rose}>Ray p → O → P</text>

          <line x1="585" y1="224" x2="366" y2="47" stroke={C.emerald} strokeWidth="2.4" markerEnd="url(#m3-tri-e)" />
          <text x="478" y="92" fontSize="11" fontWeight="700" fill={C.emerald}>Ray p′ → O′ → P</text>

          {/* Optical Centers O and O' */}
          <circle cx="212" cy="162" r="5.5" fill={C.rose} />
          <text x="225" y="180" fontSize="12.5" fontWeight="700" fill={C.rose}>O</text>

          <circle cx="508" cy="162" r="5.5" fill={C.emerald} />
          <text x="495" y="180" textAnchor="end" fontSize="12.5" fontWeight="700" fill={C.emerald}>O′</text>

          {/* Image points p and p' */}
          <circle cx="135" cy="224" r="4.5" fill={C.rose} />
          <text x="122" y="236" fontSize="12" fontWeight="700" fill={C.rose}>p</text>

          <circle cx="585" cy="224" r="4.5" fill={C.emerald} />
          <text x="594" y="236" fontSize="12" fontWeight="700" fill={C.emerald}>p′</text>

          {/* Bottom Summary Pill */}
          <rect x="224" y="206" width="272" height="44" rx="7" fill={C.surface} stroke={C.border} />
          <text x="360" y="225" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.ink}>Ray Intersection = Triangulation</text>
          <text x="360" y="242" textAnchor="middle" fontSize="11" fontFamily={FONT_MONO} fill={C.cobalt}>Z = (f · B) / disparity</text>
        </svg>
      );

    case 'geometric-vs-algebraic-recon':
      return (
        <svg viewBox="0 0 720 270" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Geometric midpoint triangulation of skew rays R and R prime versus non-linear reprojection point Q with image points p, q and p prime, q prime">
          <ArrowDefs prefix="m3-geoalg" />
          {/* Left image plane Π */}
          <polygon points="108,144 214,162 194,250 88,232" fill={C.surface} stroke={C.rose} strokeWidth="2" />
          <text x="108" y="135" fontSize="12" fontWeight="700" fill={C.rose}>Π</text>

          {/* Right image plane Π' */}
          <polygon points="506,162 612,144 632,232 526,250" fill={C.surface} stroke={C.emerald} strokeWidth="2" />
          <text x="602" y="135" fontSize="12" fontWeight="700" fill={C.emerald}>Π′</text>

          {/* Optical Centers O and O' */}
          <circle cx="80" cy="242" r="5" fill={C.rose} />
          <text x="64" y="254" fontSize="12" fontWeight="700" fill={C.rose}>O</text>
          <circle cx="640" cy="242" r="5" fill={C.emerald} />
          <text x="648" y="254" fontSize="12" fontWeight="700" fill={C.emerald}>O′</text>

          {/* Skew Rays R (through p) and R' (through p') that miss each other in 3D */}
          <line x1="80" y1="242" x2="410" y2="28" stroke={C.rose} strokeWidth="2.2" />
          <text x="242" y="114" fontSize="12" fontWeight="700" fill={C.rose}>Ray R</text>
          <line x1="640" y1="242" x2="314" y2="54" stroke={C.cobalt} strokeWidth="2.2" />
          <text x="486" y="128" fontSize="12" fontWeight="700" fill={C.cobalt}>Ray R′</text>

          {/* Shortest perpendicular bridge between skew rays R and R' + Midpoint P */}
          {/* On R at x=362: y = 242 + (362-80)/330 * (-214) = 59.1 */}
          {/* On R' at x=362: y = 242 + (362-640)/(-326) * (-188) = 81.7 */}
          <line x1="362" y1="59" x2="362" y2="82" stroke={C.amber} strokeWidth="3" />
          <circle cx="362" cy="70.5" r="5" fill={C.amber} />
          <text x="380" y="64" fontSize="12" fontWeight="700" fill={C.amber}>P (Geometric Midpoint)</text>
          <text x="380" y="79" fontSize="10" fill={C.muted}>Shortest ⊥ segment between skew R, R′</text>

          {/* Optimal Non-Linear Point Q and reprojection rays to q, q' */}
          <circle cx="332" cy="96" r="5.2" fill={C.emerald} />
          <text x="320" y="96" textAnchor="end" fontSize="12" fontWeight="700" fill={C.emerald}>Q (Non-linear opt.)</text>
          <line x1="332" y1="96" x2="80" y2="242" stroke={C.emerald} strokeWidth="1.7" strokeDasharray="5 3" />
          <line x1="332" y1="96" x2="640" y2="242" stroke={C.emerald} strokeWidth="1.7" strokeDasharray="5 3" />

          {/* Observed p, p' and Reprojected q, q' on Π and Π' */}
          <circle cx="154" cy="194" r="4" fill={C.rose} />
          <text x="142" y="188" fontSize="11.5" fontWeight="700" fill={C.rose}>p</text>
          <circle cx="164" cy="193" r="3.8" fill={C.emerald} />
          <text x="174" y="206" fontSize="11.5" fontWeight="700" fill={C.emerald}>q</text>

          <circle cx="566" cy="199" r="4" fill={C.cobalt} />
          <text x="576" y="192" fontSize="11.5" fontWeight="700" fill={C.cobalt}>p′</text>
          <circle cx="556" cy="202" r="3.8" fill={C.emerald} />
          <text x="538" y="216" fontSize="11.5" fontWeight="700" fill={C.emerald}>q′</text>

          {/* Bottom formula comparison */}
          <rect x="218" y="206" width="284" height="52" rx="7" fill={C.surface} stroke={C.border} />
          <text x="360" y="226" textAnchor="middle" fontSize="10.8" fontWeight="700" fill={C.amber}>Geometric: Midpoint P of shortest ⊥ bridge</text>
          <text x="360" y="246" textAnchor="middle" fontSize="10.8" fontWeight="700" fontFamily={FONT_MONO} fill={C.emerald}>Non-linear: min_Q [d²(p,q) + d²(p′,q′)]</text>
        </svg>
      );

    case 'stereo-rectification':
      return (
        <svg viewBox="0 0 720 270" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Stereo rectification mapping tilted image planes with slanted epipolar lines onto coplanar rectified planes with horizontal epipolar lines">
          <ArrowDefs prefix="m3-rect" />
          {/* Baseline O -- O' */}
          <line x1="150" y1="62" x2="570" y2="62" stroke={C.ink} strokeWidth="2.2" />
          <text x="360" y="52" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink}>Baseline B</text>
          <circle cx="150" cy="62" r="5" fill={C.rose} />
          <text x="134" y="66" textAnchor="end" fontSize="12" fontWeight="700" fill={C.rose}>O</text>
          <circle cx="570" cy="62" r="5" fill={C.emerald} />
          <text x="586" y="66" fontSize="12" fontWeight="700" fill={C.emerald}>O′</text>

          {/* Original Tilted Planes Π and Π' */}
          <polygon points="154,82 262,102 246,162 138,142" fill={C.tintRose} stroke={C.rose} strokeWidth="1.8" />
          <text x="148" y="160" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.rose}>Tilted Π</text>
          {/* Slanted converging epipolar lines meeting at e */}
          <line x1="152" y1="100" x2="255" y2="128" stroke={C.amber} strokeWidth="1.5" />
          <line x1="146" y1="126" x2="255" y2="128" stroke={C.amber} strokeWidth="1.5" />
          <circle cx="255" cy="128" r="3.6" fill={C.amber} />
          <text x="266" y="132" fontSize="11" fontWeight="700" fill={C.amber}>e</text>
          <circle cx="192" cy="111" r="3.8" fill={C.rose} />
          <text x="192" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.rose}>p</text>
          <text x="220" y="114" fontSize="10" fontWeight="700" fill={C.amber}>l</text>

          <polygon points="458,102 566,82 582,142 474,162" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.8" />
          <text x="574" y="160" fontSize="11.5" fontWeight="700" fill={C.emerald}>Tilted Π′</text>
          {/* Slanted converging epipolar lines meeting at e' */}
          <line x1="568" y1="100" x2="465" y2="128" stroke={C.amber} strokeWidth="1.5" />
          <line x1="574" y1="126" x2="465" y2="128" stroke={C.amber} strokeWidth="1.5" />
          <circle cx="465" cy="128" r="3.6" fill={C.amber} />
          <text x="454" y="132" textAnchor="end" fontSize="11" fontWeight="700" fill={C.amber}>e′</text>
          <circle cx="526" cy="111" r="3.8" fill={C.emerald} />
          <text x="526" y="102" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.emerald}>p′</text>
          <text x="498" y="114" fontSize="10" fontWeight="700" fill={C.amber}>l′</text>

          {/* Downward Rectification Homography Arrows */}
          <line x1="202" y1="158" x2="202" y2="184" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m3-rect-c)" />
          <text x="210" y="176" fontSize="10" fontWeight="700" fill={C.cobalt}>Rectify</text>
          <line x1="518" y1="158" x2="518" y2="184" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m3-rect-c)" />
          <text x="508" y="176" textAnchor="end" fontSize="10" fontWeight="700" fill={C.cobalt}>Rectify</text>

          {/* Coplanar Rectified Planes Π̄ and Π̄' */}
          <rect x="76" y="190" width="232" height="68" rx="6" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="2" />
          <text x="90" y="206" fontSize="11.5" fontWeight="700" fill={C.cobalt}>Rectified Plane Π̄</text>

          <rect x="412" y="190" width="232" height="68" rx="6" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="2" />
          <text x="630" y="206" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.cobalt}>Rectified Plane Π̄′</text>

          {/* Parallel Horizontal Epipolar Lines l̄ and l̄' aligned across both planes */}
          <line x1="76" y1="224" x2="644" y2="224" stroke={C.amber} strokeWidth="2" />
          <line x1="76" y1="242" x2="644" y2="242" stroke={C.amber} strokeWidth="1.3" strokeDasharray="5 3" />
          <circle cx="192" cy="224" r="4.5" fill={C.rose} />
          <text x="192" y="218" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.rose}>p̄</text>
          <text x="284" y="220" fontSize="11" fontWeight="700" fill={C.amber}>l̄</text>

          <circle cx="526" cy="224" r="4.5" fill={C.emerald} />
          <text x="526" y="218" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.emerald}>p̄′</text>
          <text x="434" y="220" fontSize="11" fontWeight="700" fill={C.amber}>l̄′</text>

          <text x="360" y="216" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.ink}>Same scanline v</text>
          <text x="360" y="266" textAnchor="middle" fontSize="10.5" fill={C.muted}>Epipoles moved to ∞ → Correspondence search reduces from 2D to 1D horizontal scan</text>
        </svg>
      );

    case 'vieth-muller-circle':
      return (
        <svg viewBox="0 0 720 264" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Vieth-Müller circle passing through optical centers of two eyes and fixated dot with convergence angle F versus disparate dot outside circle with angle D">
          {/* Vieth-Müller Circle centered at (375, 132), r = 108 */}
          <circle cx="375" cy="132" r="108" fill={C.tintBlue} fillOpacity="0.45" stroke={C.cobalt} strokeWidth="2.2" />
          <text x="375" y="18" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Vieth–Müller Circle (Theoretical Horopter)</text>

          {/* Eye 1 (Upper right on circle: center (469, 78)) */}
          <circle cx="493" cy="68" r="28" fill={C.surface} stroke={C.ink} strokeWidth="2" />
          {/* Optical center of upper eye on circle */}
          <circle cx="469" cy="78" r="4" fill={C.cobalt} />
          {/* Eye 2 (Lower right on circle: center (469, 186)) */}
          <circle cx="493" cy="196" r="28" fill={C.surface} stroke={C.ink} strokeWidth="2" />
          <circle cx="469" cy="186" r="4" fill={C.cobalt} />

          {/* Fixated Dot on left rim of Vieth-Müller circle: (267, 132) */}
          {/* Rays from Fixated Dot (267, 132) through (469, 78) -> back retina (519, 64.6) */}
          <line x1="267" y1="132" x2="519" y2="65" stroke={C.emerald} strokeWidth="2" />
          {/* Rays from Fixated Dot (267, 132) through (469, 186) -> back retina (519, 199.4) */}
          <line x1="267" y1="132" x2="519" y2="199" stroke={C.emerald} strokeWidth="2" />
          <circle cx="519" cy="65" r="3.5" fill={C.emerald} />
          <circle cx="519" cy="199" r="3.5" fill={C.emerald} />
          <text x="530" y="62" fontSize="10.5" fontWeight="700" fill={C.emerald}>Fovea (0 disp.)</text>
          <text x="530" y="206" fontSize="10.5" fontWeight="700" fill={C.emerald}>Fovea (0 disp.)</text>

          {/* Angle F arc at Fixated Dot */}
          <path d="M 308 121 A 42 42 0 0 1 308 143" fill="none" stroke={C.emerald} strokeWidth="2" />
          <text x="318" y="136" fontSize="12" fontWeight="700" fill={C.emerald}>F</text>

          <circle cx="267" cy="132" r="5.5" fill={C.emerald} />
          <text x="256" y="114" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.emerald}>Fixated dot</text>
          <text x="256" y="128" textAnchor="end" fontSize="9.8" fill={C.muted}>(on circle)</text>

          {/* Disparate Dot farther left outside circle: (96, 132) */}
          {/* Ray (96,132) -> (469, 78) -> back retina (520, 70.6) */}
          <line x1="96" y1="132" x2="520" y2="71" stroke={C.rose} strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Ray (96,132) -> (469, 186) -> back retina (520, 193.4) */}
          <line x1="96" y1="132" x2="520" y2="193" stroke={C.rose} strokeWidth="1.8" strokeDasharray="5 3" />
          <circle cx="520" cy="72" r="3.5" fill={C.rose} />
          <circle cx="520" cy="192" r="3.5" fill={C.rose} />
          <text x="530" y="80" fontSize="11" fontWeight="700" fill={C.rose}>offset r</text>
          <text x="530" y="188" fontSize="11" fontWeight="700" fill={C.rose}>offset l</text>

          {/* Angle D arc at Disparate Dot */}
          <path d="M 146 125 A 50 50 0 0 1 146 139" fill="none" stroke={C.rose} strokeWidth="2" />
          <text x="155" y="136" fontSize="12" fontWeight="700" fill={C.rose}>D</text>

          <circle cx="96" cy="132" r="5.5" fill={C.rose} />
          <text x="96" y="112" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.rose}>Disparate dot</text>
          <text x="96" y="152" textAnchor="middle" fontSize="9.8" fill={C.muted}>(outside circle)</text>

          {/* Formula callout bottom right */}
          <rect x="526" y="106" width="184" height="54" rx="7" fill={C.surface} stroke={C.border} />
          <text x="618" y="128" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily={FONT_MONO} fill={C.amber}>Disparity = F − D</text>
          <text x="618" y="148" textAnchor="middle" fontSize="10.5" fill={C.muted}>Retinal shift: r − l</text>

          <text x="360" y="254" textAnchor="middle" fontSize="10.5" fill={C.muted}>All points on the Vieth–Müller circle project to zero disparity (identical retinal angles)</text>
        </svg>
      );

    case 'correlation-matching-windows':
      return (
        <svg viewBox="0 0 720 240" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Local correlation stereo matching showing 3x5 windows on epipolar line v reshaped to vectors w and w prime and compared by angle theta">
          <ArrowDefs prefix="m3-corr" />
          {/* Left Stage: Left & Right images with 3x5 windows */}
          <rect x="8" y="10" width="236" height="220" rx="8" fill={C.surface} stroke={C.border} />
          <text x="126" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>1. 3×5 Matching Windows</text>

          {/* Left image mini-frame */}
          <rect x="24" y="42" width="204" height="72" rx="4" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.4" />
          <line x1="24" y1="78" x2="228" y2="78" stroke={C.amber} strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="32" y="56" fontSize="10" fontWeight="700" fill={C.cobalt}>Left Image</text>
          <text x="220" y="73" textAnchor="end" fontSize="9.5" fill={C.amber}>line v</text>
          {/* 3x5 window grid at (u, v) */}
          <rect x="78" y="63" width="50" height="30" fill={C.tintBlueStrong} stroke={C.cobalt} strokeWidth="2" />
          <text x="103" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.ink}>(u, v)</text>

          {/* Right image mini-frame */}
          <rect x="24" y="128" width="204" height="72" rx="4" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.4" />
          <line x1="24" y1="164" x2="228" y2="164" stroke={C.amber} strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="32" y="142" fontSize="10" fontWeight="700" fill={C.emerald}>Right Image</text>
          <text x="220" y="159" textAnchor="end" fontSize="9.5" fill={C.amber}>line v</text>
          {/* Shifted 3x5 window at (u+d, v) */}
          <rect x="122" y="149" width="56" height="30" fill={C.tintGreen} stroke={C.emerald} strokeWidth="2" />
          <text x="150" y="168" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.ink}>(u+d, v)</text>
          <text x="126" y="218" textAnchor="middle" fontSize="10" fill={C.muted}>Slide along epipolar line v by disparity d</text>

          <line x1="246" y1="120" x2="274" y2="120" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m3-corr-c)" />

          {/* Middle Stage: 15-element Column Vectors w and w' */}
          <rect x="278" y="10" width="164" height="220" rx="8" fill={C.surface} stroke={C.border} />
          <text x="360" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>2. Flatten (15×1)</text>

          {/* Column vector w */}
          <rect x="304" y="54" width="38" height="132" rx="4" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.8" />
          <text x="323" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt}>w</text>
          {['w₁', 'w₂', '⋮', 'w₁₅'].map((lbl, i) => (
            <text key={lbl} x="323" y={78 + i * 32} textAnchor="middle" fontSize="10.5" fontFamily={FONT_MONO} fill={C.ink}>{lbl}</text>
          ))}

          {/* Column vector w' */}
          <rect x="378" y="54" width="38" height="132" rx="4" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.8" />
          <text x="397" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald}>w′</text>
          {['w′₁', 'w′₂', '⋮', 'w′₁₅'].map((lbl, i) => (
            <text key={lbl} x="397" y={78 + i * 32} textAnchor="middle" fontSize="10.5" fontFamily={FONT_MONO} fill={C.ink}>{lbl}</text>
          ))}
          <text x="360" y="212" textAnchor="middle" fontSize="10" fill={C.muted}>Subtract mean w̄, w̄′</text>

          <line x1="444" y1="120" x2="472" y2="120" stroke={C.amber} strokeWidth="2" markerEnd="url(#m3-corr-a)" />

          {/* Right Stage: Mean-subtracted vectors & angle θ */}
          <rect x="476" y="10" width="236" height="220" rx="8" fill={C.surface} stroke={C.border} />
          <text x="594" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>3. Vector Angle (NCC)</text>

          {/* 3D-style axes at origin (524, 168) */}
          <line x1="524" y1="168" x2="524" y2="54" stroke={C.muted} strokeWidth="1.4" markerEnd="url(#m3-corr-m)" />
          <line x1="524" y1="168" x2="686" y2="168" stroke={C.muted} strokeWidth="1.4" markerEnd="url(#m3-corr-m)" />
          <line x1="524" y1="168" x2="492" y2="196" stroke={C.muted} strokeWidth="1.4" markerEnd="url(#m3-corr-m)" />
          <text x="514" y="60" textAnchor="end" fontSize="10" fill={C.muted}>w_p</text>
          <text x="688" y="182" textAnchor="end" fontSize="10" fill={C.muted}>w₂</text>
          <text x="488" y="206" fontSize="10" fill={C.muted}>w₁</text>

          {/* Mean-subtracted vectors */}
          <line x1="524" y1="168" x2="620" y2="70" stroke={C.cobalt} strokeWidth="2.6" markerEnd="url(#m3-corr-c)" />
          <text x="628" y="72" fontSize="11.5" fontWeight="700" fill={C.cobalt}>w − w̄</text>
          <line x1="524" y1="168" x2="668" y2="124" stroke={C.emerald} strokeWidth="2.6" markerEnd="url(#m3-corr-e)" />
          <text x="668" y="114" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.emerald}>w′ − w̄′</text>

          {/* Angle θ arc */}
          <path d="M 564 128 A 56 56 0 0 1 577 152" fill="none" stroke={C.amber} strokeWidth="2.2" />
          <text x="582" y="138" fontSize="12.5" fontWeight="700" fill={C.amber}>θ</text>
          <text x="594" y="216" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily={FONT_MONO} fill={C.ink}>Score = cos θ (max → 1)</text>
        </svg>
      );

    case 'cosine-similarity-vectors':
      return (
        <svg viewBox="0 0 720 242" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="3D vector space with axes w1, w2, wp showing mean-subtracted vectors w minus w-bar and w prime minus w-bar prime separated by angle theta">
          <ArrowDefs prefix="m3-cos" />
          {/* Left: Spacious 3D Vector Space (Figure 7.9) */}
          <rect x="10" y="10" width="388" height="222" rx="8" fill={C.surface} stroke={C.border} />
          <text x="204" y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Mean-Subtracted Feature Space (Fig. 7.9)</text>

          {/* Origin O = (128, 172) */}
          <line x1="128" y1="172" x2="128" y2="46" stroke={C.ink} strokeWidth="1.7" markerEnd="url(#m3-cos-i)" />
          <text x="118" y="54" textAnchor="end" fontSize="12" fontWeight="700" fill={C.ink}>w_p</text>

          <line x1="128" y1="172" x2="364" y2="172" stroke={C.ink} strokeWidth="1.7" markerEnd="url(#m3-cos-i)" />
          <text x="366" y="190" textAnchor="end" fontSize="12" fontWeight="700" fill={C.ink}>w₂</text>

          <line x1="128" y1="172" x2="62" y2="216" stroke={C.ink} strokeWidth="1.7" markerEnd="url(#m3-cos-i)" />
          <text x="54" y="220" textAnchor="end" fontSize="12" fontWeight="700" fill={C.ink}>w₁</text>

          {/* Shaded angle wedge */}
          <path d="M 128 172 L 191 102 A 94 94 0 0 1 218 144 Z" fill={C.tintAmber} opacity="0.7" />
          <path d="M 191 102 A 94 94 0 0 1 218 144" fill="none" stroke={C.amber} strokeWidth="2.4" />
          <text x="218" y="118" fontSize="14" fontWeight="700" fill={C.amber}>θ</text>

          {/* Vector (w - w̄) */}
          <line x1="128" y1="172" x2="262" y2="62" stroke={C.cobalt} strokeWidth="3" markerEnd="url(#m3-cos-c)" />
          <text x="272" y="64" fontSize="13" fontWeight="700" fill={C.cobalt}>w − w̄</text>

          {/* Vector (w' - w̄') */}
          <line x1="128" y1="172" x2="338" y2="124" stroke={C.emerald} strokeWidth="3" markerEnd="url(#m3-cos-e)" />
          <text x="342" y="116" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.emerald}>w′ − w̄′</text>

          <circle cx="128" cy="172" r="4.5" fill={C.rose} />
          <text x="136" y="188" fontSize="11" fontWeight="700" fill={C.rose}>0 (Zero-mean origin)</text>

          {/* Right: Formula & Properties Card */}
          <rect x="412" y="10" width="298" height="222" rx="8" fill={C.surface} stroke={C.border} />
          <text x="561" y="34" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Normalized Correlation (Cosine)</text>

          <rect x="428" y="48" width="266" height="52" rx="6" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.4" />
          <text x="561" y="70" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily={FONT_MONO} fill={C.ink}>cos θ = (w−w̄)·(w′−w̄′)</text>
          <text x="561" y="89" textAnchor="middle" fontSize="11.5" fontFamily={FONT_MONO} fill={C.cobalt}>/ ( ‖w−w̄‖ · ‖w′−w̄′‖ )</text>

          <text x="432" y="124" fontSize="11.5" fontWeight="700" fill={C.emerald}>• Mean Subtraction (− w̄):</text>
          <text x="444" y="142" fontSize="10.8" fill={C.muted}>Removes constant brightness bias</text>

          <text x="432" y="168" fontSize="11.5" fontWeight="700" fill={C.amber}>• Norm Division (÷ ‖·‖):</text>
          <text x="444" y="186" fontSize="10.8" fill={C.muted}>Removes contrast / gain scaling</text>

          <text x="432" y="212" fontSize="11.2" fontWeight="700" fill={C.ink}>Range: −1 to +1  (θ = 0° ⇒ perfect match)</text>
        </svg>
      );

    case 'ordering-and-dp-stereo':
      return (
        <svg viewBox="0 0 720 302" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Ordering constraint preserved versus violated by foreground occlusion alongside 6x6 dynamic programming stereo correspondence grid">
          <ArrowDefs prefix="m3-dp" />
          {/* Left Panel: Ordering Constraint (Slide 30) */}
          <rect x="8" y="8" width="336" height="286" rx="8" fill={C.surface} stroke={C.border} />
          <text x="176" y="27" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>1. Ordering Constraint (Slide 30)</text>

          {/* Top Sub-box: Preserved Order */}
          <rect x="20" y="36" width="312" height="118" rx="6" fill={C.tintGreen} fillOpacity="0.45" stroke={C.emerald} strokeWidth="1.2" />
          <text x="30" y="52" fontSize="10.2" fontWeight="700" fill={C.emerald}>Preserved: A, B, C → (c, b, a) &amp; (c′, b′, a′)</text>
          {/* Smooth background surface curve with A, B, C cleanly spaced below header */}
          <path d="M 52 86 Q 176 74 298 86" fill="none" stroke={C.ink} strokeWidth="2.4" />
          <circle cx="116" cy="82" r="4" fill={C.rose} /><text x="116" y="73" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.rose}>A</text>
          <circle cx="176" cy="79" r="4" fill={C.cobalt} /><text x="176" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.cobalt}>B</text>
          <circle cx="236" cy="82" r="4" fill={C.amber} /><text x="236" y="73" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.amber}>C</text>

          {/* Left & Right camera views */}
          <line x1="56" y1="128" x2="146" y2="128" stroke={C.cobalt} strokeWidth="2" />
          <text x="101" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.cobalt}>Left: a — b — c</text>
          <line x1="204" y1="128" x2="294" y2="128" stroke={C.emerald} strokeWidth="2" />
          <text x="249" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.emerald}>Right: a′ — b′ — c′</text>
          {/* Connecting rays */}
          <line x1="116" y1="82" x2="78" y2="128" stroke={C.rose} strokeWidth="1.2" opacity="0.7" />
          <line x1="176" y1="79" x2="101" y2="128" stroke={C.cobalt} strokeWidth="1.2" opacity="0.7" />
          <line x1="236" y1="82" x2="124" y2="128" stroke={C.amber} strokeWidth="1.2" opacity="0.7" />
          <line x1="116" y1="82" x2="226" y2="128" stroke={C.rose} strokeWidth="1.2" opacity="0.7" />
          <line x1="176" y1="79" x2="249" y2="128" stroke={C.cobalt} strokeWidth="1.2" opacity="0.7" />
          <line x1="236" y1="82" x2="272" y2="128" stroke={C.amber} strokeWidth="1.2" opacity="0.7" />

          {/* Bottom Sub-box: Foreground Object D Violating Order */}
          <rect x="20" y="162" width="312" height="122" rx="6" fill={C.tintRose} fillOpacity="0.45" stroke={C.rose} strokeWidth="1.2" />
          <text x="30" y="178" fontSize="10.2" fontWeight="700" fill={C.rose}>Violation: Foreground D causes occlusion &amp; order flip</text>
          <path d="M 52 212 Q 176 202 298 212" fill="none" stroke={C.muted} strokeWidth="2" />
          <circle cx="116" cy="208" r="3.5" fill={C.muted} /><text x="116" y="199" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={C.muted}>A</text>
          <circle cx="176" cy="206" r="3.5" fill={C.muted} /><text x="176" y="197" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={C.muted}>B</text>
          <circle cx="236" cy="208" r="3.5" fill={C.muted} /><text x="236" y="199" textAnchor="middle" fontSize="9.8" fontWeight="600" fill={C.muted}>C</text>

          {/* Small foreground object D in front */}
          <circle cx="176" cy="232" r="6" fill={C.rose} />
          <text x="188" y="236" fontSize="10.5" fontWeight="700" fill={C.rose}>D (front)</text>

          {/* Rays through D shifting to opposite sides in left vs right view */}
          <line x1="101" y1="260" x2="176" y2="232" stroke={C.rose} strokeWidth="1.7" />
          <line x1="176" y1="232" x2="236" y2="208" stroke={C.rose} strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="251" y1="260" x2="176" y2="232" stroke={C.rose} strokeWidth="1.7" />
          <line x1="176" y1="232" x2="116" y2="208" stroke={C.rose} strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="101" y="276" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.rose}>Left: a, b, d (c occ.)</text>
          <text x="251" y="276" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.rose}>Right: d′, b′, c′ (a occ.)</text>

          {/* Right Panel: 6x6 Dynamic Programming Matching Grid (Slide 34) */}
          <rect x="358" y="8" width="354" height="286" rx="8" fill={C.surface} stroke={C.border} />
          <text x="535" y="27" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>2. 6×6 Dynamic Programming Grid (Slide 34)</text>

          {/* Grid lattice (6x6) */}
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <g key={`dpr-${r}`}>
              <line x1="414" y1={210 - r * 29} x2="559" y2={210 - r * 29} stroke={C.border} strokeWidth="1" />
              <text x="400" y={214 - r * 29} textAnchor="end" fontSize="10.5" fontWeight="600" fill={C.muted}>{r + 1}</text>
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5].map((c) => (
            <g key={`dpc-${c}`}>
              <line x1={414 + c * 29} y1="65" x2={414 + c * 29} y2="210" stroke={C.border} strokeWidth="1" />
              <text x={414 + c * 29} y="226" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.muted}>{c + 1}</text>
            </g>
          ))}
          <text x="486" y="246" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink}>Left Scanline Index (i)</text>
          <text x="380" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.ink} transform="rotate(-90 380 138)">Right Index (j)</text>

          {/* Optimal DP Path from (1,1) to (6,6) */}
          <line x1="414" y1="210" x2="443" y2="181" stroke={C.emerald} strokeWidth="3.2" />
          <line x1="443" y1="181" x2="472" y2="181" stroke={C.amber} strokeWidth="3.2" />
          <line x1="472" y1="181" x2="501" y2="152" stroke={C.emerald} strokeWidth="3.2" />
          <line x1="501" y1="152" x2="530" y2="123" stroke={C.emerald} strokeWidth="3.2" />
          <line x1="530" y1="123" x2="530" y2="94" stroke={C.rose} strokeWidth="3.2" />
          <line x1="530" y1="94" x2="559" y2="65" stroke={C.emerald} strokeWidth="3.2" />

          {[
            [414, 210],
            [443, 181],
            [472, 181],
            [501, 152],
            [530, 123],
            [530, 94],
            [559, 65],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.2" fill={i === 0 || i === 6 ? C.cobalt : C.ink} stroke={C.surface} strokeWidth="1.2" />
          ))}

          {/* Step Legend on Right of Grid */}
          <rect x="576" y="64" width="124" height="148" rx="6" fill={C.tintBlue} stroke={C.border} />
          <text x="638" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.ink}>DP Transitions</text>

          <line x1="586" y1="112" x2="606" y2="100" stroke={C.emerald} strokeWidth="3" />
          <text x="612" y="109" fontSize="10.2" fontWeight="700" fill={C.emerald}>Diagonal</text>
          <text x="612" y="122" fontSize="9.5" fill={C.muted}>Matched pair</text>

          <line x1="586" y1="146" x2="606" y2="146" stroke={C.amber} strokeWidth="3" />
          <text x="612" y="149" fontSize="10.2" fontWeight="700" fill={C.amber}>Horizontal</text>
          <text x="612" y="161" fontSize="9.5" fill={C.muted}>Left occluded</text>

          <line x1="596" y1="196" x2="596" y2="176" stroke={C.rose} strokeWidth="3" />
          <text x="612" y="186" fontSize="10.2" fontWeight="700" fill={C.rose}>Vertical</text>
          <text x="612" y="198" fontSize="9.5" fill={C.muted}>Right occluded</text>

          <text x="535" y="276" textAnchor="middle" fontSize="10" fill={C.muted}>Monotonic min-cost path from (1,1) to (6,6)</text>
        </svg>
      );

    case 'three-camera-disambiguation':
      return (
        <svg viewBox="0 0 720 278" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Three-camera trinocular stereo disambiguation eliminating 6 false ghost intersections using third camera O3">
          <ArrowDefs prefix="m3-tri3" />
          {/* Rays from O1=(150,210) and O2=(570,210) to true 3D points A(220,46), B(305,46), C(415,46), D(500,46) */}
          {[220, 305, 415, 500].map((tx, idx) => (
            <g key={`ray-${idx}`} opacity="0.58">
              <line x1="150" y1="210" x2={tx} y2="46" stroke={C.cobalt} strokeWidth="1.5" />
              <line x1="570" y1="210" x2={tx} y2="46" stroke={C.emerald} strokeWidth="1.5" />
            </g>
          ))}

          {/* 4 True 3D points A, B, C, D */}
          {[
            { x: 220, lbl: 'A' },
            { x: 305, lbl: 'B' },
            { x: 415, lbl: 'C' },
            { x: 500, lbl: 'D' },
          ].map((pt) => (
            <g key={pt.lbl}>
              <circle cx={pt.x} cy="46" r="6" fill={C.emerald} stroke={C.surface} strokeWidth="1.5" />
              <text x={pt.x} y="30" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.emerald}>{pt.lbl}</text>
            </g>
          ))}

          {/* Exact 6 false ghost intersections (gray discs 1-6) */}
          {/* Computed from O1=(150,210), O2=(570,210), y_top=46 (height=164): */}
          {/* 1:(B,A) t=420/505=.8317 -> (278.9, 73.6) */}
          {/* 2:(C,B) t=420/530=.7925 -> (360.0, 80.0) */}
          {/* 3:(D,C) t=420/505=.8317 -> (441.1, 73.6) */}
          {/* 4:(C,A) t=420/615=.6829 -> (331.0, 98.0) */}
          {/* 5:(D,B) t=420/615=.6829 -> (389.0, 98.0) */}
          {/* 6:(D,A) t=420/700=.6000 -> (360.0, 111.6) */}
          {[
            { x: 278.9, y: 73.6, n: '1', hi: true },
            { x: 360.0, y: 80.0, n: '2', hi: false },
            { x: 441.1, y: 73.6, n: '3', hi: false },
            { x: 331.0, y: 98.0, n: '4', hi: false },
            { x: 389.0, y: 98.0, n: '5', hi: false },
            { x: 360.0, y: 111.6, n: '6', hi: false },
          ].map((g) => (
            <g key={g.n}>
              <circle cx={g.x} cy={g.y} r={g.hi ? 8.5 : 7} fill={g.hi ? C.tintRose : C.border} stroke={g.hi ? C.rose : C.muted} strokeWidth={g.hi ? 2 : 1.4} />
              <text x={g.x} y={g.y + 3.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={g.hi ? C.rose : C.ink}>{g.n}</text>
            </g>
          ))}

          {/* Third Camera O3=(360,236) Image Plane at y=184 */}
          <line x1="278" y1="184" x2="442" y2="184" stroke={C.amber} strokeWidth="3.2" />
          <text x="452" y="188" fontSize="11" fontWeight="700" fill={C.amber}>3rd Image Plane</text>

          {/* True projections on O3 plane: t = (236-184)/(236-46) = 52/190 = 0.2737 */}
          {/* a3=321.7, b3=344.9, c3=375.1, d3=398.3 */}
          {[
            { x: 321.7, lbl: 'a₃', lx: 318 },
            { x: 344.9, lbl: 'b₃', lx: 351 },
            { x: 375.1, lbl: 'c₃', lx: 375 },
            { x: 398.3, lbl: 'd₃', lx: 400 },
          ].map((p) => (
            <g key={p.lbl}>
              <circle cx={p.x} cy="184" r="3.6" fill={C.emerald} />
              <text x={p.lx} y="200" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={C.emerald}>{p.lbl}</text>
            </g>
          ))}

          {/* Verification ray from false Ghost Disc 1 (278.9, 73.6) through O3=(360, 236) */}
          <line x1="278.9" y1="73.6" x2="360" y2="236" stroke={C.rose} strokeWidth="2.3" strokeDasharray="5 3" />
          <circle cx="334" cy="184" r="5" fill="none" stroke={C.rose} strokeWidth="2.2" />
          <line x1="330.5" y1="180.5" x2="337.5" y2="187.5" stroke={C.rose} strokeWidth="1.8" />
          <line x1="337.5" y1="180.5" x2="330.5" y2="187.5" stroke={C.rose} strokeWidth="1.8" />

          {/* Clean opaque callout pill on far left clear of O1 rays */}
          <rect x="10" y="96" width="152" height="46" rx="6" fill={C.surface} stroke={C.rose} strokeWidth="1.3" />
          <text x="86" y="115" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.rose}>Empty gap (a₃ to b₃)</text>
          <text x="86" y="132" textAnchor="middle" fontSize="9.8" fill={C.ink}>⇒ False match 1 rejected!</text>
          <path d="M 162 128 Q 246 150 325 182" fill="none" stroke={C.rose} strokeWidth="1.5" markerEnd="url(#m3-tri3-r)" />

          {/* Left & Right Camera planes (small tilted indicators) */}
          <line x1="128" y1="170" x2="196" y2="194" stroke={C.cobalt} strokeWidth="2.6" />
          <line x1="592" y1="170" x2="524" y2="194" stroke={C.emerald} strokeWidth="2.6" />

          {/* Optical Centers O1, O2, O3 */}
          <circle cx="150" cy="210" r="5.5" fill={C.cobalt} />
          <text x="150" y="230" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt}>O₁ (Left)</text>

          <circle cx="360" cy="236" r="5.5" fill={C.amber} />
          <text x="360" y="255" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.amber}>O₃ (3rd Camera)</text>

          <circle cx="570" cy="210" r="5.5" fill={C.emerald} />
          <text x="570" y="230" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.emerald}>O₂ (Right)</text>

          {/* Legend */}
          <circle cx="526" cy="256" r="5" fill={C.emerald} />
          <text x="536" y="260" fontSize="10.5" fill={C.ink}>True 3D points (A–D)</text>
          <circle cx="88" cy="256" r="5.5" fill={C.border} stroke={C.muted} strokeWidth="1.3" />
          <text x="99" y="260" fontSize="10.5" fill={C.muted}>False ghost matches (1–6)</text>
        </svg>
      );

    default:
      return null;
  }
}
