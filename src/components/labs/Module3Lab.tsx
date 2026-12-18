import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { ThreeOrbitCanvas } from './ThreeOrbitCanvas';

type M3Mode = 'epipolar' | 'rectification' | 'threecam';

interface Module3LabProps {
  externalPreset?: string;
}

export const Module3Lab: React.FC<Module3LabProps> = ({ externalPreset }) => {
  const [mode, setMode] = useState<M3Mode>('epipolar');
  const [baseline, setBaseline] = useState(3.6);
  const [focal, setFocal] = useState(1.4);
  const [pointZ, setPointZ] = useState(4.6);
  const [pointX, setPointX] = useState(0.5);
  const [rectifyPct, setRectifyPct] = useState(0);
  const [showThirdCam, setShowThirdCam] = useState(true);

  useEffect(() => {
    if (externalPreset === 'epipolar' || externalPreset === 'rectification' || externalPreset === 'threecam') {
      setMode(externalPreset);
    }
  }, [externalPreset]);

  // Parallel rectified stereo disparity d = f * B / Z
  const disparity = (focal * baseline) / pointZ;
  const computedZ = (focal * baseline) / disparity;

  return (
    <div className="lab-chamber" id="module-3d-lab">
      <div className="lab-header">
        <div>
          <h3 className="lab-title">Module 3 Interactive 3D Stereo &amp; Epipolar Lab</h3>
          <p className="lab-subtitle">Epipolar plane &amp; triangulation depth Z = fB/d, stereo rectification alignment, and 3-camera ghost-match disambiguation</p>
        </div>
        <span className="lab-hint">Drag to orbit · Scroll to zoom</span>
      </div>

      <ThreeOrbitCanvas
        initialSpherical={{ radius: 10.2, theta: 0.45, phi: 1.05 }}
        target={[0, 0.3, 0.2]}
        deps={[mode, baseline, focal, pointZ, pointX, rectifyPct, showThirdCam]}
        hud={
          mode === 'epipolar' ? (
            <div>
              <div><strong>Stereo Triangulation &amp; Epipolar Geometry</strong></div>
              <div>Baseline B = {baseline.toFixed(2)} | Focal f = {focal.toFixed(2)}</div>
              <div>Disparity d = {disparity.toFixed(3)}</div>
              <div>Depth Z = f·B / d = {computedZ.toFixed(2)}</div>
              <div>Constraint: pᵀ F p&apos; = 0</div>
            </div>
          ) : mode === 'rectification' ? (
            <div>
              <div><strong>Stereo Rectification ({rectifyPct}%)</strong></div>
              <div>{rectifyPct < 95 ? 'Unrectified: epipolar lines converge at e, e\'' : 'Rectified: all epipolar lines horizontal & parallel!'}</div>
              <div>Matching reduces to 1D horizontal scanline search</div>
            </div>
          ) : (
            <div>
              <div><strong>Multi-Camera Disambiguation (O₁, O₂{showThirdCam ? ', O₃' : ''})</strong></div>
              <div>True 3D points: A, B, C, D (4 cyan)</div>
              <div>Ghost intersections (2 cams): 6 gray spheres</div>
              <div style={{ color: showThirdCam ? '#34D399' : '#FBBF24' }}>
                {showThirdCam ? '3rd Camera O₃ ON: rejects all 6 ghost matches!' : '2 Cameras only: 6 ambiguous ghost matches!'}
              </div>
            </div>
          )
        }
        legend={
          mode === 'epipolar'
            ? [
                { color: '#38BDF8', label: '3D Point P & Epipolar Plane' },
                { color: '#F87171', label: 'Left Camera O & Plane Π' },
                { color: '#34D399', label: 'Right Camera O\' & Plane Π\'' },
                { color: '#F59E0B', label: 'Epipolar Lines l, l\'' },
              ]
            : mode === 'rectification'
            ? [
                { color: '#38BDF8', label: 'Image Planes Π, Π\'' },
                { color: '#F59E0B', label: 'Epipolar Lines' },
                { color: '#34D399', label: 'Corresponding Points p, p\'' },
              ]
            : [
                { color: '#38BDF8', label: 'True Points A,B,C,D' },
                { color: '#94A3B8', label: 'Ghost Matches (False)' },
                { color: '#34D399', label: '3rd Camera O₃ Rays' },
              ]
        }
        onSetup={({ scene }) => {
          const grid = new THREE.GridHelper(14, 18, 0x26416b, 0x162642);
          grid.position.y = -1.6;
          scene.add(grid);

          if (mode === 'epipolar') {
            const halfB = baseline / 2;
            const O1 = new THREE.Vector3(-halfB, -0.4, 2.5);
            const O2 = new THREE.Vector3(halfB, -0.4, 2.5);
            const P = new THREE.Vector3(pointX, 1.35, 2.5 - pointZ);

            // Optical centers
            const o1Mesh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), new THREE.MeshBasicMaterial({ color: 0xf87171 }));
            o1Mesh.position.copy(O1);
            const o2Mesh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
            o2Mesh.position.copy(O2);
            const pMesh = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 18), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
            pMesh.position.copy(P);
            scene.add(o1Mesh, o2Mesh, pMesh);

            // Baseline
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([O1, O2]), new THREE.LineBasicMaterial({ color: 0xe2e8f0 })));

            // Epipolar Plane Triangle (O1, O2, P)
            const epiGeo = new THREE.BufferGeometry();
            epiGeo.setAttribute(
              'position',
              new THREE.BufferAttribute(new Float32Array([O1.x, O1.y, O1.z, O2.x, O2.y, O2.z, P.x, P.y, P.z]), 3)
            );
            scene.add(
              new THREE.Mesh(
                epiGeo,
                new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.17, side: THREE.DoubleSide })
              )
            );

            // Rays O1 -> P and O2 -> P
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([O1, P]), new THREE.LineBasicMaterial({ color: 0xf87171 })));
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([O2, P]), new THREE.LineBasicMaterial({ color: 0x34d399 })));

            // Slightly inward-toed image planes Π and Π' in front of O1, O2 at distance focal
            const yaw = 0.24;
            const n1 = new THREE.Vector3(Math.sin(yaw), 0, -Math.cos(yaw)).normalize();
            const n2 = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)).normalize();
            const c1 = O1.clone().addScaledVector(n1, focal);
            const c2 = O2.clone().addScaledVector(n2, focal);

            const makeImgPlane = (center: THREE.Vector3, rotY: number, color: number) => {
              const g = new THREE.Group();
              g.add(
                new THREE.Mesh(
                  new THREE.PlaneGeometry(2.1, 1.5),
                  new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
                ),
                new THREE.LineSegments(
                  new THREE.EdgesGeometry(new THREE.PlaneGeometry(2.1, 1.5)),
                  new THREE.LineBasicMaterial({ color })
                )
              );
              g.position.copy(center);
              g.rotation.y = rotY;
              scene.add(g);
            };
            makeImgPlane(c1, -yaw, 0xf87171);
            makeImgPlane(c2, yaw, 0x34d399);

            // Intersect ray (origin -> target) with plane (center, normal)
            const intersectPlane = (orig: THREE.Vector3, dir: THREE.Vector3, planePt: THREE.Vector3, planeN: THREE.Vector3) => {
              const denom = dir.dot(planeN);
              if (Math.abs(denom) < 1e-4) return null;
              const t = new THREE.Vector3().subVectors(planePt, orig).dot(planeN) / denom;
              return orig.clone().addScaledVector(dir, t);
            };

            const p1 = intersectPlane(O1, new THREE.Vector3().subVectors(P, O1), c1, n1);
            const p2 = intersectPlane(O2, new THREE.Vector3().subVectors(P, O2), c2, n2);
            const e1 = intersectPlane(O1, new THREE.Vector3().subVectors(O2, O1), c1, n1);
            const e2 = intersectPlane(O2, new THREE.Vector3().subVectors(O1, O2), c2, n2);

            if (p1) {
              const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), new THREE.MeshBasicMaterial({ color: 0xf87171 }));
              m.position.copy(p1);
              scene.add(m);
            }
            if (p2) {
              const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
              m.position.copy(p2);
              scene.add(m);
            }
            // Epipolar lines connecting p -> e clipped visually
            if (p1 && e1) {
              const dir1 = new THREE.Vector3().subVectors(e1, p1).normalize();
              const a = p1.clone().addScaledVector(dir1, -0.7);
              const b = p1.clone().addScaledVector(dir1, 0.9);
              scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineBasicMaterial({ color: 0xf59e0b })));
            }
            if (p2 && e2) {
              const dir2 = new THREE.Vector3().subVectors(e2, p2).normalize();
              const a = p2.clone().addScaledVector(dir2, -0.7);
              const b = p2.clone().addScaledVector(dir2, 0.9);
              scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineBasicMaterial({ color: 0xf59e0b })));
            }
            return {};
          }

          if (mode === 'rectification') {
            const t = rectifyPct / 100; // 0 = tilted unrectified, 1 = coplanar rectified
            const yaw = (1 - t) * 0.42;
            const roll = (1 - t) * 0.24;

            const O1 = new THREE.Vector3(-2.1, -0.3, 2.3);
            const O2 = new THREE.Vector3(2.1, -0.3, 2.3);
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([O1, O2]), new THREE.LineBasicMaterial({ color: 0x94a3b8 })));

            const makePlaneWithLines = (center: THREE.Vector3, rotY: number, rotZ: number, side: number) => {
              const g = new THREE.Group();
              g.add(
                new THREE.Mesh(
                  new THREE.PlaneGeometry(2.6, 1.8),
                  new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
                ),
                new THREE.LineSegments(
                  new THREE.EdgesGeometry(new THREE.PlaneGeometry(2.6, 1.8)),
                  new THREE.LineBasicMaterial({ color: 0x38bdf8 })
                )
              );
              // Epipolar lines on plane: fan out from finite epipole when t < 1, parallel horizontal when t = 1
              for (let k = -2; k <= 2; k++) {
                const y0 = k * 0.3;
                const tilt = (1 - t) * 0.22 * k * side;
                const line = new THREE.Line(
                  new THREE.BufferGeometry().setFromPoints([
                    new THREE.Vector3(-1.25, y0 - tilt, 0.01),
                    new THREE.Vector3(1.25, y0 + tilt, 0.01),
                  ]),
                  new THREE.LineBasicMaterial({ color: k === 0 ? 0x34d399 : 0xf59e0b })
                );
                g.add(line);
              }
              const pt = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
              pt.position.set(side * -0.25, 0, 0.02);
              g.add(pt);

              g.position.copy(center);
              g.rotation.set(0, rotY, rotZ);
              scene.add(g);
            };

            makePlaneWithLines(new THREE.Vector3(-1.85, 0.1, 0.4), -yaw, roll, 1);
            makePlaneWithLines(new THREE.Vector3(1.85, 0.1, 0.4), yaw, -roll, -1);

            const P = new THREE.Vector3(0, 0.65, -2.5);
            const pM = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
            pM.position.copy(P);
            scene.add(pM);
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([O1, P]), new THREE.LineBasicMaterial({ color: 0x60a5fa })));
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([O2, P]), new THREE.LineBasicMaterial({ color: 0x60a5fa })));
            return {};
          }

          // Mode === 'threecam': Binocular matching ghost ambiguity vs 3rd Camera O3 (Slides 11 & 38)
          const O1 = new THREE.Vector3(-2.6, 0, 2.4);
          const O2 = new THREE.Vector3(2.6, 0, 2.4);
          const O3 = new THREE.Vector3(0, 0, 2.4);

          const pts3D = [
            new THREE.Vector3(-2.1, 0, -2.0),
            new THREE.Vector3(-0.7, 0, -2.0),
            new THREE.Vector3(0.7, 0, -2.0),
            new THREE.Vector3(2.1, 0, -2.0),
          ];

          // Draw cameras
          const addCam = (pos: THREE.Vector3, col: number) => {
            const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), new THREE.MeshBasicMaterial({ color: col }));
            s.position.copy(pos);
            scene.add(s);
          };
          addCam(O1, 0xf87171);
          addCam(O2, 0x60a5fa);
          if (showThirdCam) addCam(O3, 0x34d399);

          // Draw true 3D points A, B, C, D and rays from O1, O2 (and O3)
          pts3D.forEach((P) => {
            const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 18), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
            m.position.copy(P);
            scene.add(m);

            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([O1, P]), new THREE.LineBasicMaterial({ color: 0xf87171, transparent: true, opacity: 0.7 })));
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([O2, P]), new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.7 })));
            if (showThirdCam) {
              scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([O3, P]), new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.85 })));
            }
          });

          // Compute 2D-plane ray intersections between ray(O1->Pi) and ray(O2->Pj) for i != j (ghost matches!)
          const intersect2D = (a1: THREE.Vector3, a2: THREE.Vector3, b1: THREE.Vector3, b2: THREE.Vector3) => {
            const x1 = a1.x, z1 = a1.z, x2 = a2.x, z2 = a2.z;
            const x3 = b1.x, z3 = b1.z, x4 = b2.x, z4 = b2.z;
            const den = (x1 - x2) * (z3 - z4) - (z1 - z2) * (x3 - x4);
            if (Math.abs(den) < 1e-5) return null;
            const t = ((x1 - x3) * (z3 - z4) - (z1 - z3) * (x3 - x4)) / den;
            const u = -((x1 - x2) * (z1 - z3) - (z1 - z2) * (x1 - x3)) / den;
            if (t > 0.15 && t < 0.96 && u > 0.15 && u < 0.96) {
              return new THREE.Vector3(x1 + t * (x2 - x1), 0, z1 + t * (z2 - z1));
            }
            return null;
          };

          for (let i = 0; i < pts3D.length; i++) {
            for (let j = 0; j < pts3D.length; j++) {
              if (i === j) continue;
              const hit = intersect2D(O1, pts3D[i], O2, pts3D[j]);
              if (hit) {
                const ghost = new THREE.Mesh(
                  new THREE.SphereGeometry(0.11, 14, 14),
                  new THREE.MeshBasicMaterial({
                    color: showThirdCam ? 0x475569 : 0xfbbf24,
                    transparent: true,
                    opacity: showThirdCam ? 0.35 : 0.92,
                  })
                );
                ghost.position.copy(hit);
                scene.add(ghost);
              }
            }
          }

          return {};
        }}
      />

      <div className="lab-controls">
        <div className="lab-mode-row">
          <div className="lab-tabs">
            <button className={`lab-tab-btn ${mode === 'epipolar' ? 'active' : ''}`} onClick={() => setMode('epipolar')}>
              Epipolar &amp; Triangulation
            </button>
            <button className={`lab-tab-btn ${mode === 'rectification' ? 'active' : ''}`} onClick={() => setMode('rectification')}>
              Stereo Rectification
            </button>
            <button className={`lab-tab-btn ${mode === 'threecam' ? 'active' : ''}`} onClick={() => setMode('threecam')}>
              3-Camera Disambiguation
            </button>
          </div>
        </div>

        {mode === 'epipolar' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Baseline B</span>
                <span className="lab-slider-val">{baseline.toFixed(1)}</span>
              </span>
              <input type="range" min="2.2" max="5.4" step="0.1" value={baseline} onChange={(e) => setBaseline(parseFloat(e.target.value))} />
            </label>
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Focal length f</span>
                <span className="lab-slider-val">{focal.toFixed(2)}</span>
              </span>
              <input type="range" min="0.8" max="2.2" step="0.05" value={focal} onChange={(e) => setFocal(parseFloat(e.target.value))} />
            </label>
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>3D Point Depth Z</span>
                <span className="lab-slider-val">{pointZ.toFixed(1)}</span>
              </span>
              <input type="range" min="2.8" max="7.0" step="0.1" value={pointZ} onChange={(e) => setPointZ(parseFloat(e.target.value))} />
            </label>
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>3D Point Horizontal X</span>
                <span className="lab-slider-val">{pointX.toFixed(1)}</span>
              </span>
              <input type="range" min="-2.2" max="2.2" step="0.1" value={pointX} onChange={(e) => setPointX(parseFloat(e.target.value))} />
            </label>
          </div>
        )}

        {mode === 'rectification' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Rectification progress (0% Unrectified → 100% Coplanar)</span>
                <span className="lab-slider-val">{rectifyPct}%</span>
              </span>
              <input type="range" min="0" max="100" step="5" value={rectifyPct} onChange={(e) => setRectifyPct(parseInt(e.target.value, 10))} />
            </label>
          </div>
        )}

        {mode === 'threecam' && (
          <div className="lab-tabs">
            <button className={`lab-tab-btn ${!showThirdCam ? 'active' : ''}`} onClick={() => setShowThirdCam(false)}>
              2 Cameras Only (6 Ghost Matches)
            </button>
            <button className={`lab-tab-btn ${showThirdCam ? 'active' : ''}`} onClick={() => setShowThirdCam(true)}>
              Add 3rd Camera O₃ (Ambiguity Resolved)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
