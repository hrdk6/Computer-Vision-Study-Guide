import React from 'react';
import { DiagramType } from '../../types';
import { ArrowDefs, FONT_DISPLAY, FONT_MONO, SVG_COLORS as C } from './palette';

export function renderModule1Diagram(type: DiagramType): React.ReactNode | null {
  switch (type) {
    case 'human-vs-cv':
      return (
        <svg viewBox="0 0 720 260" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Comparison of Human Vision System and Computer Vision System">
          <ArrowDefs prefix="m1-hvcv" />
          {/* Human Vision Row */}
          <text x="12" y="24" fontSize="13" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Human Vision System</text>
          <rect x="14" y="38" width="130" height="62" rx="8" fill={C.tintAmber} stroke={C.amber} strokeWidth="1.6" />
          <text x="79" y="65" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.ink}>Real-World Scene</text>
          <text x="79" y="84" textAnchor="middle" fontSize="11" fill={C.muted}>(Bowl of fruit)</text>

          <line x1="144" y1="69" x2="188" y2="69" stroke={C.amber} strokeWidth="2" markerEnd="url(#m1-hvcv-a)" />

          <rect x="194" y="38" width="142" height="62" rx="8" fill={C.surface} stroke={C.border} strokeWidth="1.5" />
          <text x="265" y="64" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink}>Human Eye</text>
          <text x="265" y="83" textAnchor="middle" fontSize="11" fill={C.muted}>Sensing device</text>

          <line x1="336" y1="69" x2="380" y2="69" stroke={C.amber} strokeWidth="2" markerEnd="url(#m1-hvcv-a)" />

          <rect x="386" y="38" width="146" height="62" rx="8" fill={C.surface} stroke={C.border} strokeWidth="1.5" />
          <text x="459" y="64" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink}>Human Brain</text>
          <text x="459" y="83" textAnchor="middle" fontSize="11" fill={C.muted}>Interpreting device</text>

          <line x1="532" y1="69" x2="574" y2="69" stroke={C.amber} strokeWidth="2" markerEnd="url(#m1-hvcv-a)" />

          <rect x="580" y="38" width="128" height="62" rx="8" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.5" />
          <text x="644" y="61" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.ink}>Understanding</text>
          <text x="644" y="77" textAnchor="middle" fontSize="10" fill={C.muted}>bowl, oranges,</text>
          <text x="644" y="91" textAnchor="middle" fontSize="10" fill={C.muted}>bananas, peaches</text>

          <line x1="12" y1="126" x2="708" y2="126" stroke={C.border} strokeDasharray="5 4" />

          {/* Computer Vision Row */}
          <text x="12" y="152" fontSize="13" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>Computer Vision System</text>
          <rect x="14" y="168" width="130" height="64" rx="8" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.6" />
          <text x="79" y="195" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.ink}>Input Image</text>
          <text x="79" y="214" textAnchor="middle" fontSize="11" fill={C.muted}>Visual data</text>

          <line x1="144" y1="200" x2="188" y2="200" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m1-hvcv-c)" />

          <rect x="194" y="168" width="142" height="64" rx="8" fill={C.surface} stroke={C.cobalt} strokeWidth="1.6" />
          <text x="265" y="194" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink}>Sensing Device</text>
          <text x="265" y="213" textAnchor="middle" fontSize="11" fill={C.muted}>Camera / Webcam</text>

          <line x1="336" y1="200" x2="380" y2="200" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m1-hvcv-c)" />

          <rect x="386" y="168" width="146" height="64" rx="8" fill={C.surface} stroke={C.cobalt} strokeWidth="1.6" />
          <text x="459" y="194" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.ink}>Interpreting Device</text>
          <text x="459" y="213" textAnchor="middle" fontSize="11" fill={C.muted}>Computer / CNN / RNN</text>

          <line x1="532" y1="200" x2="574" y2="200" stroke={C.cobalt} strokeWidth="2" markerEnd="url(#m1-hvcv-c)" />

          <rect x="580" y="168" width="128" height="64" rx="8" fill={C.tintGreen} stroke={C.emerald} strokeWidth="1.5" />
          <text x="644" y="192" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.ink}>Output Labels</text>
          <text x="644" y="208" textAnchor="middle" fontSize="10" fill={C.muted}>bowl, oranges,</text>
          <text x="644" y="222" textAnchor="middle" fontSize="10" fill={C.muted}>bananas, peaches</text>
        </svg>
      );

    case 'pinhole-geometry':
      return (
        <svg viewBox="0 0 720 264" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Pinhole camera box showing real inverted image at -f and virtual upright image at +f">
          {/* Dark box enclosure between back plane and pinhole wall */}
          <rect x="116" y="42" width="144" height="176" fill={C.tintBlue} opacity="0.28" stroke={C.border} strokeWidth="1.4" />
          <text x="188" y="60" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={C.muted}>Dark Camera Box</text>

          {/* Optical Axis */}
          <line x1="30" y1="130" x2="685" y2="130" stroke={C.muted} strokeDasharray="5 4" strokeWidth="1.4" />
          <text x="628" y="122" fontSize="11.5" fill={C.muted}>Optical Axis (Z)</text>

          {/* Back Real Image Plane (-f) */}
          <line x1="116" y1="42" x2="116" y2="218" stroke={C.rose} strokeWidth="3.2" />
          <text x="116" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.rose}>Real Image Plane</text>
          <text x="116" y="236" textAnchor="middle" fontSize="11" fill={C.rose}>Inverted image (−f)</text>

          {/* Front wall with small pinhole aperture O */}
          <line x1="260" y1="36" x2="260" y2="122" stroke={C.ink} strokeWidth="4" />
          <line x1="260" y1="138" x2="260" y2="224" stroke={C.ink} strokeWidth="4" />
          <circle cx="260" cy="130" r="4" fill={C.cobalt} />
          <text x="260" y="244" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>Pinhole O</text>

          {/* Virtual Image Plane (+f) */}
          <line x1="404" y1="45" x2="404" y2="215" stroke={C.cobalt} strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="404" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt}>Virtual Image Plane</text>
          <text x="404" y="236" textAnchor="middle" fontSize="11" fill={C.cobalt}>Upright image (+f)</text>

          {/* Real-world Upright Object */}
          <line x1="600" y1="190" x2="600" y2="60" stroke={C.emerald} strokeWidth="4" />
          <polygon points="600,51 593,66 607,66" fill={C.emerald} />
          <text x="615" y="64" fontSize="12" fontWeight="700" fill={C.emerald}>P(X, Y, Z)</text>
          <text x="615" y="194" fontSize="11" fill={C.muted}>Upright Object</text>

          {/* Straight Light Rays crossing through O */}
          <line x1="600" y1="60" x2="116" y2="160" stroke={C.amber} strokeWidth="1.8" />
          <line x1="600" y1="190" x2="116" y2="104" stroke={C.amber} strokeWidth="1.8" />

          {/* Upright virtual image at +f */}
          <line x1="404" y1="155" x2="404" y2="100" stroke={C.cobalt} strokeWidth="3.2" />
          <polygon points="404,94 399,104 409,104" fill={C.cobalt} />
          <text x="415" y="92" fontSize="11.5" fontWeight="600" fill={C.cobalt}>p(x, y) = (fX/Z, fY/Z)</text>

          {/* Inverted real image at -f */}
          <line x1="116" y1="104" x2="116" y2="160" stroke={C.rose} strokeWidth="3.2" />
          <polygon points="116,166 111,156 121,156" fill={C.rose} />

          {/* Focal length & depth bars */}
          <line x1="116" y1="204" x2="260" y2="204" stroke={C.rose} strokeWidth="1.2" />
          <text x="188" y="199" textAnchor="middle" fontSize="11" fontWeight="600" fill={C.rose}>−f</text>
          <line x1="260" y1="204" x2="404" y2="204" stroke={C.cobalt} strokeWidth="1.2" />
          <text x="332" y="199" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.cobalt}>+f</text>
          <line x1="260" y1="216" x2="600" y2="216" stroke={C.muted} strokeWidth="1.2" />
          <text x="488" y="211" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={C.muted}>Depth Z</text>
        </svg>
      );

    case 'similar-triangles':
      return (
        <svg viewBox="0 0 720 250" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Side-view similar triangles deriving y equals f times Y divided by Z">
          <ArrowDefs prefix="m1-simtri" />
          {/* Large triangle shading & small triangle shading */}
          <polygon points="62,184 584,184 584,46" fill={C.tintAmber} opacity="0.45" />
          <polygon points="62,184 252,184 252,134" fill={C.tintBlueStrong} stroke={C.cobalt} strokeWidth="1.8" />

          {/* Optical Axis Z */}
          <line x1="34" y1="184" x2="682" y2="184" stroke={C.ink} strokeWidth="1.8" markerEnd="url(#m1-simtri-i)" />
          <text x="668" y="174" textAnchor="end" fontSize="12" fontWeight="700" fill={C.ink}>Optical Axis Z</text>

          {/* Virtual Image Plane at z = f */}
          <line x1="252" y1="36" x2="252" y2="202" stroke={C.cobalt} strokeWidth="2.2" strokeDasharray="6 4" />
          <text x="252" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt}>Virtual Image Plane (z = f)</text>

          {/* Right angle symbols */}
          <rect x="240" y="172" width="12" height="12" fill="none" stroke={C.cobalt} strokeWidth="1.3" />
          <rect x="572" y="172" width="12" height="12" fill="none" stroke={C.emerald} strokeWidth="1.3" />

          {/* Projection ray OP */}
          <line x1="62" y1="184" x2="584" y2="46" stroke={C.amber} strokeWidth="2.4" />

          {/* Vertical height y on image plane */}
          <line x1="252" y1="184" x2="252" y2="134" stroke={C.cobalt} strokeWidth="3.2" />
          <circle cx="252" cy="134" r="4.8" fill={C.cobalt} />
          <text x="262" y="156" fontSize="12" fontWeight="700" fill={C.cobalt}>y = f·Y / Z</text>
          <text x="240" y="124" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.cobalt}>p(x, y)</text>

          {/* Vertical height Y at depth Z */}
          <line x1="584" y1="184" x2="584" y2="46" stroke={C.emerald} strokeWidth="3.2" />
          <circle cx="584" cy="46" r="5.2" fill={C.emerald} />
          <text x="596" y="48" fontSize="12.5" fontWeight="700" fill={C.emerald}>P(X, Y, Z)</text>
          <text x="596" y="122" fontSize="12.5" fontWeight="700" fill={C.emerald}>Height Y</text>

          {/* Optical center O */}
          <circle cx="62" cy="184" r="5.2" fill={C.rose} />
          <text x="52" y="205" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.rose}>O (0,0,0)</text>

          {/* Dimension spans for f and Z */}
          <line x1="66" y1="210" x2="248" y2="210" stroke={C.cobalt} strokeWidth="1.5" markerStart="url(#m1-simtri-c)" markerEnd="url(#m1-simtri-c)" />
          <text x="157" y="226" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt}>Focal length f</text>

          <line x1="66" y1="234" x2="580" y2="234" stroke={C.muted} strokeWidth="1.5" markerStart="url(#m1-simtri-m)" markerEnd="url(#m1-simtri-m)" />
          <text x="390" y="246" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>Depth Z</text>

          {/* Formula Callout */}
          <rect x="330" y="16" width="214" height="58" rx="8" fill={C.surface} stroke={C.border} strokeWidth="1.4" />
          <text x="437" y="37" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Similar Right Triangles</text>
          <text x="437" y="59" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_MONO}>y / f = Y / Z  ⇒  y = f·Y/Z</text>
        </svg>
      );

    case 'sensor-and-calibration':
      return (
        <svg viewBox="0 0 720 266" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Camera sensor plane geometry and 3D corner calibration rig">
          <ArrowDefs prefix="m1-sens" />
          {/* Left Panel: Sensor Plane Geometry (Slide 44) */}
          <rect x="8" y="8" width="344" height="250" rx="8" fill={C.surface} stroke={C.border} />
          <text x="180" y="28" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>1. Camera Sensor Plane (Slide 44)</text>

          {/* Sensor plane rectangle (slight perspective) */}
          <polygon points="150,58 320,76 300,204 130,186" fill={C.tintBlue} stroke={C.cobalt} strokeWidth="1.8" />
          {/* Faint pixel grid lines */}
          {[1, 2, 3, 4].map((k) => {
            const t = k / 5;
            const x1 = 150 + t * 170;
            const y1 = 58 + t * 18;
            const x2 = 130 + t * 170;
            const y2 = 186 + t * 18;
            return <line key={`vg-${k}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.cobalt} strokeWidth="0.7" opacity="0.35" />;
          })}
          {[1, 2, 3].map((k) => {
            const t = k / 4;
            const x1 = 150 - t * 20;
            const y1 = 58 + t * 128;
            const x2 = 320 - t * 20;
            const y2 = 76 + t * 128;
            return <line key={`hg-${k}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.cobalt} strokeWidth="0.7" opacity="0.35" />;
          })}

          {/* Sensor origin c_s and axes x_s, y_s */}
          <circle cx="150" cy="58" r="4" fill={C.amber} />
          <text x="136" y="54" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.amber}>c_s</text>
          <line x1="150" y1="58" x2="294" y2="73" stroke={C.amber} strokeWidth="2" markerEnd="url(#m1-sens-a)" />
          <text x="304" y="68" fontSize="11.5" fontWeight="700" fill={C.amber}>x_s</text>
          <line x1="150" y1="58" x2="134" y2="164" stroke={C.amber} strokeWidth="2" markerEnd="url(#m1-sens-a)" />
          <text x="122" y="168" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.amber}>y_s</text>

          {/* Pixel spacing ticks s_x and s_y */}
          <line x1="184" y1="56" x2="184" y2="66" stroke={C.emerald} strokeWidth="2" />
          <line x1="218" y1="60" x2="218" y2="70" stroke={C.emerald} strokeWidth="2" />
          <text x="201" y="52" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.emerald}>s_x</text>

          <line x1="140" y1="90" x2="150" y2="91" stroke={C.emerald} strokeWidth="2" />
          <line x1="135" y1="122" x2="145" y2="123" stroke={C.emerald} strokeWidth="2" />
          <text x="126" y="110" textAnchor="end" fontSize="10.5" fontWeight="700" fill={C.emerald}>s_y</text>

          {/* Optical center O_c and optical axis to principal point */}
          <circle cx="48" cy="212" r="5" fill={C.rose} />
          <text x="48" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.rose}>O_c</text>
          <line x1="48" y1="212" x2="226" y2="132" stroke={C.rose} strokeWidth="1.9" strokeDasharray="5 3" />
          <circle cx="226" cy="132" r="4.5" fill={C.rose} />
          <text x="234" y="146" fontSize="10.5" fontWeight="700" fill={C.rose}>(c_x, c_y)</text>
          <text x="108" y="198" fontSize="11" fontWeight="600" fill={C.muted}>f</text>

          {/* Projected pixel p(u,v) */}
          <line x1="48" y1="212" x2="262" y2="108" stroke={C.emerald} strokeWidth="1.5" />
          <circle cx="262" cy="108" r="4" fill={C.emerald} />
          <text x="272" y="106" fontSize="10.5" fontWeight="700" fill={C.emerald}>p(u, v)</text>
          <text x="180" y="247" textAnchor="middle" fontSize="10.5" fill={C.muted}>K encodes f, (c_x, c_y), s_x, s_y, skew</text>

          {/* Right Panel: 3D Corner Calibration Rig (Slide 112) */}
          <rect x="368" y="8" width="344" height="250" rx="8" fill={C.surface} stroke={C.border} />
          <text x="540" y="28" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>2. 3D Corner Calibration Rig (Slide 112)</text>

          {/* 3 orthogonal gridded planes meeting at O_w = (475, 162) */}
          {/* Left vertical wall */}
          <polygon points="475,162 475,70 398,108 398,200" fill={C.tintBlue} stroke={C.border} strokeWidth="1.3" />
          {/* Right vertical wall */}
          <polygon points="475,162 558,198 558,106 475,70" fill={C.tintAmber} stroke={C.border} strokeWidth="1.3" />
          {/* Floor plane */}
          <polygon points="475,162 398,200 481,236 558,198" fill={C.tintGreen} stroke={C.border} strokeWidth="1.3" />

          {/* Grid lines on the 3 walls */}
          {[0.33, 0.66].map((t, idx) => (
            <g key={`rig-${idx}`} stroke={C.muted} strokeWidth="0.75" opacity="0.55">
              {/* Left wall */}
              <line x1={475 - t * 77} y1={162 + t * 38} x2={475 - t * 77} y2={70 + t * 38} />
              <line x1={475} y1={162 - t * 92} x2={398} y2={200 - t * 92} />
              {/* Right wall */}
              <line x1={475 + t * 83} y1={162 + t * 36} x2={475 + t * 83} y2={70 + t * 36} />
              <line x1={475} y1={162 - t * 92} x2={558} y2={198 - t * 92} />
              {/* Floor */}
              <line x1={475 - t * 77} y1={162 + t * 38} x2={558 - t * 77} y2={198 + t * 38} />
              <line x1={475 + t * 83} y1={162 + t * 36} x2={398 + t * 83} y2={200 + t * 36} />
            </g>
          ))}

          {/* World frame axes O_w, i_w, j_w, k_w */}
          <circle cx="475" cy="162" r="4" fill={C.ink} />
          <text x="466" y="157" textAnchor="end" fontSize="10.5" fontWeight="700" fill={C.ink}>O_w</text>
          <line x1="475" y1="162" x2="475" y2="52" stroke={C.ink} strokeWidth="1.8" markerEnd="url(#m1-sens-i)" />
          <text x="483" y="56" fontSize="11" fontWeight="700" fill={C.ink}>k_w</text>
          <line x1="475" y1="162" x2="386" y2="206" stroke={C.ink} strokeWidth="1.8" markerEnd="url(#m1-sens-i)" />
          <text x="380" y="216" fontSize="11" fontWeight="700" fill={C.ink}>i_w</text>
          <line x1="475" y1="162" x2="568" y2="203" stroke={C.ink} strokeWidth="1.8" markerEnd="url(#m1-sens-i)" />
          <text x="572" y="211" fontSize="11" fontWeight="700" fill={C.ink}>j_w</text>

          {/* Known 3D calibration corner P_i */}
          <circle cx="449" cy="112" r="4.5" fill={C.emerald} />
          <text x="438" y="106" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.emerald}>P_i</text>

          {/* Camera image plane & camera center O_c */}
          <polygon points="592,76 638,64 638,128 592,140" fill={C.tintBlueStrong} stroke={C.cobalt} strokeWidth="1.6" />
          <circle cx="678" cy="108" r="4.8" fill={C.rose} />
          <text x="684" y="124" fontSize="11" fontWeight="700" fill={C.rose}>O_c</text>

          {/* Camera axes i_c, j_c, k_c */}
          <line x1="674" y1="108" x2="674" y2="72" stroke={C.cobalt} strokeWidth="1.5" markerEnd="url(#m1-sens-c)" />
          <text x="682" y="74" fontSize="10" fontWeight="700" fill={C.cobalt}>j_c</text>
          <line x1="674" y1="108" x2="698" y2="96" stroke={C.cobalt} strokeWidth="1.5" markerEnd="url(#m1-sens-c)" />
          <text x="702" y="90" textAnchor="end" fontSize="10" fontWeight="700" fill={C.cobalt}>i_c</text>
          <line x1="674" y1="108" x2="642" y2="112" stroke={C.cobalt} strokeWidth="1.5" markerEnd="url(#m1-sens-c)" />
          <text x="648" y="128" fontSize="10" fontWeight="700" fill={C.cobalt}>k_c</text>

          {/* Ray P_i -> p_i -> O_c */}
          <line x1="449" y1="112" x2="674" y2="108" stroke={C.amber} strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="614" cy="109" r="4" fill={C.amber} />
          <text x="614" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.amber}>p_i</text>

          <text x="540" y="247" textAnchor="middle" fontSize="10.5" fill={C.muted}>Known 3D corners P_i ↔ 2D pixels p_i solve K, R, t</text>
        </svg>
      );

    case 'fov-triangle':
      return (
        <svg viewBox="0 0 720 256" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Right-triangle projection diagram relating focal length f, sensor width W, and horizontal field of view theta_H">
          <ArrowDefs prefix="m1-fov" />
          {/* Highlighted upper right triangle (O -> (f,0) -> (f, W/2)) */}
          <polygon points="62,126 278,126 278,44" fill={C.tintBlueStrong} stroke={C.cobalt} strokeWidth="1.8" />

          {/* Optical axis Z */}
          <line x1="36" y1="126" x2="686" y2="126" stroke={C.ink} strokeWidth="1.7" markerEnd="url(#m1-fov-i)" />
          <text x="676" y="117" textAnchor="end" fontSize="11.5" fontWeight="700" fill={C.ink}>Optical Axis (Z)</text>

          {/* Vertical image plane at distance f (width W) */}
          <line x1="278" y1="44" x2="278" y2="208" stroke={C.cobalt} strokeWidth="3.2" />
          <text x="278" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.cobalt}>Image Plane (Width W)</text>

          {/* Right angle box */}
          <rect x="266" y="114" width="12" height="12" fill="none" stroke={C.cobalt} strokeWidth="1.4" />

          {/* Upper and lower FOV boundary rays */}
          <line x1="62" y1="126" x2="364" y2="12" stroke={C.amber} strokeWidth="2.2" />
          <line x1="62" y1="126" x2="364" y2="240" stroke={C.amber} strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Angle arc for theta_H / 2 */}
          <path d="M 134 126 A 72 72 0 0 0 129 101" fill="none" stroke={C.amber} strokeWidth="2.2" />
          <text x="142" y="113" fontSize="12" fontWeight="700" fill={C.amber}>θ_H / 2</text>

          {/* W/2 height callout cleanly right of upper plane */}
          <line x1="292" y1="47" x2="292" y2="122" stroke={C.cobalt} strokeWidth="1.4" markerStart="url(#m1-fov-c)" markerEnd="url(#m1-fov-c)" />
          <text x="303" y="88" fontSize="12" fontWeight="700" fill={C.cobalt}>W / 2</text>

          {/* Formula summary box cleanly in top-right */}
          <rect x="412" y="16" width="292" height="82" rx="8" fill={C.surface} stroke={C.border} strokeWidth="1.4" />
          <text x="558" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Horizontal Field of View (Slide 45)</text>
          <text x="558" y="62" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_MONO}>tan(θ_H / 2) = W / (2f)</text>
          <text x="558" y="84" textAnchor="middle" fontSize="12" fontWeight="600" fill={C.amber} fontFamily={FONT_MONO}>θ_H = 2 · arctan(W / 2f)</text>

          {/* Ray in lower half passing through (x, y, 1) to 3D point P(X, Y, Z) — zero label crossing */}
          <line x1="62" y1="126" x2="588" y2="206" stroke={C.emerald} strokeWidth="2.1" />
          <circle cx="278" cy="159" r="4.3" fill={C.emerald} />
          <text x="336" y="152" fontSize="10.8" fontWeight="700" fill={C.emerald}>(x, y, 1)</text>
          <line x1="332" y1="150" x2="284" y2="158" stroke={C.emerald} strokeWidth="1" strokeDasharray="2 2" />

          <circle cx="588" cy="206" r="5" fill={C.emerald} />
          <text x="600" y="210" fontSize="12" fontWeight="700" fill={C.emerald}>P(X, Y, Z)</text>
          <line x1="588" y1="126" x2="588" y2="206" stroke={C.emerald} strokeWidth="1.3" strokeDasharray="4 3" />
          <text x="598" y="170" fontSize="11" fill={C.muted}>Depth Z</text>

          {/* Focal point O */}
          <circle cx="62" cy="126" r="5" fill={C.rose} />
          <text x="48" y="146" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.rose}>O</text>

          {/* Focal length f span cleanly at bottom-left */}
          <line x1="66" y1="230" x2="274" y2="230" stroke={C.ink} strokeWidth="1.4" markerStart="url(#m1-fov-i)" markerEnd="url(#m1-fov-i)" />
          <text x="170" y="247" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink}>Focal length f</text>
        </svg>
      );

    case 'projection-compare':
      return (
        <svg viewBox="0 0 720 232" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Comparison of Perspective, Weak-Perspective / Orthographic, and Paraperspective Projections">
          {/* Panel 1: Perspective */}
          <rect x="8" y="8" width="224" height="216" rx="8" fill={C.surface} stroke={C.border} />
          <text x="120" y="29" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.cobalt} fontFamily={FONT_DISPLAY}>1. Perspective</text>
          <circle cx="32" cy="126" r="4.5" fill={C.rose} />
          <text x="32" y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.rose}>O</text>
          <line x1="88" y1="54" x2="88" y2="188" stroke={C.cobalt} strokeWidth="2.5" />
          <text x="88" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.cobalt}>π</text>
          <line x1="32" y1="126" x2="206" y2="70" stroke={C.amber} strokeWidth="1.7" />
          <line x1="32" y1="126" x2="184" y2="168" stroke={C.amber} strokeWidth="1.7" />
          <circle cx="206" cy="70" r="4.2" fill={C.emerald} />
          <text x="206" y="61" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.emerald}>P</text>
          <circle cx="184" cy="168" r="4.2" fill={C.emerald} />
          <text x="195" y="172" fontSize="10.5" fontWeight="700" fill={C.emerald}>Q</text>
          <circle cx="88" cy="108" r="3" fill={C.cobalt} />
          <circle cx="88" cy="141" r="3" fill={C.cobalt} />
          <text x="120" y="209" textAnchor="middle" fontSize="10.5" fill={C.muted}>Rays converge at O (x = fX/Z)</text>

          {/* Panel 2: Weak-Perspective / Orthographic */}
          <rect x="248" y="8" width="224" height="216" rx="8" fill={C.surface} stroke={C.border} />
          <text x="360" y="29" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.emerald} fontFamily={FONT_DISPLAY}>2. Weak-Persp. / Ortho.</text>
          <circle cx="268" cy="126" r="4.5" fill={C.rose} />
          <text x="268" y="144" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.rose}>O</text>
          <line x1="312" y1="54" x2="312" y2="188" stroke={C.cobalt} strokeWidth="2.4" />
          <text x="312" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.cobalt}>π</text>
          <line x1="392" y1="54" x2="392" y2="188" stroke={C.emerald} strokeDasharray="4 3" strokeWidth="1.8" />
          <text x="392" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.emerald}>Π_r</text>

          {/* Horizontal perpendicular projections onto Π_r */}
          <line x1="450" y1="78" x2="392" y2="78" stroke={C.amber} strokeWidth="1.8" />
          <line x1="436" y1="164" x2="392" y2="164" stroke={C.amber} strokeWidth="1.8" />
          <circle cx="450" cy="78" r="4.2" fill={C.emerald} />
          <text x="450" y="69" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.emerald}>P</text>
          <circle cx="436" cy="164" r="4.2" fill={C.emerald} />
          <text x="448" y="168" fontSize="10.5" fontWeight="700" fill={C.emerald}>Q</text>

          {/* Perspective scaling rays from Π_r through O */}
          <line x1="392" y1="78" x2="268" y2="126" stroke={C.cobalt} strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1="392" y1="164" x2="268" y2="126" stroke={C.cobalt} strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="392" cy="78" r="3" fill={C.amber} />
          <circle cx="392" cy="164" r="3" fill={C.amber} />
          <text x="360" y="209" textAnchor="middle" fontSize="10.5" fill={C.muted}>Ortho. onto Π_r, then scale via O</text>

          {/* Panel 3: Paraperspective */}
          <rect x="488" y="8" width="224" height="216" rx="8" fill={C.surface} stroke={C.border} />
          <text x="600" y="29" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.amber} fontFamily={FONT_DISPLAY}>3. Paraperspective</text>
          <circle cx="508" cy="136" r="4.5" fill={C.rose} />
          <text x="508" y="154" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.rose}>O</text>
          <line x1="552" y1="54" x2="552" y2="188" stroke={C.cobalt} strokeWidth="2.4" />
          <text x="552" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.cobalt}>π</text>
          <line x1="628" y1="54" x2="628" y2="188" stroke={C.emerald} strokeDasharray="4 3" strokeWidth="1.8" />
          <text x="628" y="48" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.emerald}>Π_r</text>

          {/* Reference ray O -> R */}
          <line x1="508" y1="136" x2="628" y2="86" stroke={C.rose} strokeWidth="1.7" />
          <circle cx="628" cy="86" r="4" fill={C.rose} />
          <text x="637" y="84" fontSize="10.5" fontWeight="700" fill={C.rose}>R</text>

          {/* Slanted rays parallel to OR projecting P, Q onto Π_r */}
          <line x1="690" y1="92" x2="628" y2="118" stroke={C.amber} strokeWidth="1.8" />
          <line x1="680" y1="142" x2="628" y2="164" stroke={C.amber} strokeWidth="1.8" />
          <circle cx="690" cy="92" r="4.2" fill={C.emerald} />
          <text x="690" y="83" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={C.emerald}>P</text>
          <circle cx="680" cy="142" r="4.2" fill={C.emerald} />
          <text x="692" y="146" fontSize="10.5" fontWeight="700" fill={C.emerald}>Q</text>

          {/* Rays from Π_r through O */}
          <line x1="628" y1="118" x2="508" y2="136" stroke={C.cobalt} strokeWidth="1.3" strokeDasharray="3 2" />
          <line x1="628" y1="164" x2="508" y2="136" stroke={C.cobalt} strokeWidth="1.3" strokeDasharray="3 2" />
          <circle cx="628" cy="118" r="3" fill={C.amber} />
          <circle cx="628" cy="164" r="3" fill={C.amber} />
          <text x="600" y="209" textAnchor="middle" fontSize="10.5" fill={C.muted}>Parallel to OR onto Π_r, then via O</text>
        </svg>
      );

    case 'rodrigues-axis-angle':
      return (
        <svg viewBox="0 0 720 264" width="100%" style={{ maxWidth: 700, display: 'block' }} role="img" aria-label="Axis-angle 3D geometric rotation diagram decomposing v into parallel, perpendicular, and cross components">
          <ArrowDefs prefix="m1-rod" />
          {/* Tilted perpendicular plane */}
          <polygon points="88,158 206,74 494,94 376,184" fill={C.tintBlue} stroke={C.border} strokeWidth="1.4" />
          <text x="122" y="148" fontSize="10.5" fill={C.muted}>Plane ⊥ n̂</text>

          {/* Dashed rotation circle in the tilted plane centered at C=(290, 128) */}
          <ellipse cx="290" cy="128" rx="126" ry="42" fill="none" stroke={C.cobalt} strokeWidth="1.3" strokeDasharray="5 4" />

          {/* Vertical axis n̂ */}
          <line x1="290" y1="234" x2="290" y2="24" stroke={C.ink} strokeWidth="2.2" markerEnd="url(#m1-rod-i)" />
          <text x="301" y="34" fontSize="13.5" fontWeight="700" fill={C.ink}>n̂ (unit axis)</text>

          {/* Parallel component v_∥ along n̂ from O=(290,234) to C=(290,128) */}
          <line x1="290" y1="234" x2="290" y2="133" stroke={C.cobalt} strokeWidth="3.2" markerEnd="url(#m1-rod-c)" />
          <text x="282" y="202" textAnchor="end" fontSize="12" fontWeight="700" fill={C.cobalt}>v_∥</text>

          {/* Right angle mark at C */}
          <rect x="279" y="117" width="11" height="11" fill="none" stroke={C.muted} strokeWidth="1.2" />

          {/* v_⊥ in plane: C(290,128) -> V(206,160) */}
          <line x1="290" y1="128" x2="210" y2="158" stroke={C.amber} strokeWidth="2.2" markerEnd="url(#m1-rod-a)" />
          <text x="234" y="138" textAnchor="end" fontSize="12" fontWeight="700" fill={C.amber}>v_⊥</text>

          {/* v_× = n̂ × v in plane: C(290,128) -> X(402,146) */}
          <line x1="290" y1="128" x2="397" y2="145" stroke={C.muted} strokeWidth="2" strokeDasharray="5 3" markerEnd="url(#m1-rod-m)" />
          <text x="410" y="148" fontSize="12" fontWeight="700" fill={C.muted}>v_× = n̂ × v</text>

          {/* Rotated in-plane vector u_⊥: C(290,128) -> U(336,167) */}
          <line x1="290" y1="128" x2="332" y2="164" stroke={C.emerald} strokeWidth="2.3" markerEnd="url(#m1-rod-e)" />
          <text x="352" y="167" fontSize="12" fontWeight="700" fill={C.emerald}>u_⊥</text>

          {/* Angle theta arc from v_⊥ toward u_⊥ */}
          <path d="M 250 144 A 46 22 0 0 0 314 148" fill="none" stroke={C.rose} strokeWidth="2" markerEnd="url(#m1-rod-r)" />
          <text x="275" y="164" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={C.rose}>θ</text>

          {/* Original 3D vector v: O(290,234) -> V(206,160) */}
          <line x1="290" y1="234" x2="210" y2="163" stroke={C.amber} strokeWidth="2.8" markerEnd="url(#m1-rod-a)" />
          <text x="228" y="212" textAnchor="end" fontSize="13.5" fontWeight="700" fill={C.amber}>v</text>

          {/* Final rotated 3D vector u: O(290,234) -> U(336,167) */}
          <line x1="290" y1="234" x2="334" y2="171" stroke={C.emerald} strokeWidth="2.8" markerEnd="url(#m1-rod-e)" />
          <text x="334" y="216" fontSize="13.5" fontWeight="700" fill={C.emerald}>u</text>

          {/* Origin dot */}
          <circle cx="290" cy="234" r="4.8" fill={C.ink} />
          <text x="290" y="252" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={C.ink}>Origin O</text>

          {/* Decomposition Legend Box */}
          <rect x="498" y="34" width="212" height="196" rx="8" fill={C.surface} stroke={C.border} strokeWidth="1.4" />
          <text x="604" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill={C.ink} fontFamily={FONT_DISPLAY}>Rodrigues Decomposition</text>
          <text x="512" y="86" fontSize="11.5" fontFamily={FONT_MONO} fill={C.cobalt}>v_∥ = (n̂ · v) n̂</text>
          <text x="512" y="104" fontSize="10.5" fill={C.muted}>Unchanged along axis n̂</text>
          <text x="512" y="130" fontSize="11.5" fontFamily={FONT_MONO} fill={C.amber}>v_⊥ = v − v_∥</text>
          <text x="512" y="148" fontSize="10.5" fill={C.muted}>In-plane part rotated by θ</text>
          <text x="512" y="174" fontSize="11.5" fontFamily={FONT_MONO} fill={C.emerald}>u_⊥ = cosθ·v_⊥ + sinθ·v_×</text>
          <line x1="512" y1="188" x2="696" y2="188" stroke={C.border} />
          <text x="512" y="212" fontSize="12" fontWeight="700" fontFamily={FONT_MONO} fill={C.ink}>u = v_∥ + u_⊥</text>
        </svg>
      );

    default:
      return null;
  }
}
