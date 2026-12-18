import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { ThreeOrbitCanvas } from './ThreeOrbitCanvas';

type M5Mode = 'icp' | 'contour' | 'gaussmap';

interface Module5LabProps {
  externalPreset?: string;
}

export const Module5Lab: React.FC<Module5LabProps> = ({ externalPreset }) => {
  const [mode, setMode] = useState<M5Mode>('icp');
  const [icpStep, setIcpStep] = useState(0);
  const [viewAzimuth, setViewAzimuth] = useState(25);
  const [curvePos, setCurvePos] = useState(50);

  useEffect(() => {
    if (externalPreset === 'icp' || externalPreset === 'contour' || externalPreset === 'gaussmap') {
      setMode(externalPreset);
    }
  }, [externalPreset]);

  // Exponential decay error for ICP step 0..8
  const progress = 1 - Math.pow(0.62, icpStep);
  const remAngle = ((1 - progress) * 48).toFixed(1);
  const remErr = ((1 - progress) ** 2 * 14.8).toFixed(2);

  return (
    <div className="lab-chamber" id="module-3d-lab">
      <div className="lab-header">
        <div>
          <h3 className="lab-title">Module 5 Interactive 3D Registration &amp; Surface Contour Lab</h3>
          <p className="lab-subtitle">Iterated Closest Points (ICP) 3D point cloud alignment, smooth surface occluding contours (v ⊥ N), and Gauss Map inflection folding</p>
        </div>
        <span className="lab-hint">Drag to orbit · Scroll to zoom</span>
      </div>

      <ThreeOrbitCanvas
        initialSpherical={{ radius: 8.8, theta: 0.55, phi: 1.08 }}
        target={[0, 0.1, 0]}
        deps={[mode, icpStep, viewAzimuth, curvePos]}
        hud={
          mode === 'icp' ? (
            <div>
              <div><strong>Iterated Closest Points (ICP)</strong></div>
              <div>Iteration: {icpStep} / 8</div>
              <div>Remaining rotation ω ≈ {remAngle}°</div>
              <div>Objective E_dist(ω, T) = {remErr}</div>
            </div>
          ) : mode === 'contour' ? (
            <div>
              <div><strong>Smooth Surface &amp; Occluding Contour</strong></div>
              <div>Viewer angle = {viewAzimuth}°</div>
              <div>Contour condition: v · N = 0 (grazing ray)</div>
              <div>Curvature link: K sin²θ = κ_u · κ_v</div>
            </div>
          ) : (
            <div>
              <div><strong>Gauss Map of a Plane Curve</strong></div>
              <div>Curve position t = {curvePos}%</div>
              <div style={{ color: Math.abs(curvePos - 50) < 10 ? '#F87171' : '#34D399' }}>
                {Math.abs(curvePos - 50) < 10
                  ? 'Near Inflection Point: Gauss map reverses & folds!'
                  : curvePos < 50
                  ? 'Positive curvature region (convex bend)'
                  : 'Negative curvature region (concave bend)'}
              </div>
            </div>
          )
        }
        legend={
          mode === 'icp'
            ? [
                { color: '#34D399', label: 'Reference Cloud Q' },
                { color: '#38BDF8', label: 'Moving Source Cloud P' },
                { color: '#F59E0B', label: 'Nearest-Neighbor Correspondences' },
              ]
            : mode === 'contour'
            ? [
                { color: '#FBBF24', label: 'Front-Facing (v·N > 0)' },
                { color: '#60A5FA', label: 'Back-Facing (v·N < 0)' },
                { color: '#F87171', label: 'Occluding & Image Contour' },
              ]
            : [
                { color: '#38BDF8', label: 'S-Curve γ' },
                { color: '#F59E0B', label: 'Surface Normal N' },
                { color: '#34D399', label: 'Unit Circle Gauss Image' },
              ]
        }
        onSetup={({ scene }) => {
          const grid = new THREE.GridHelper(12, 16, 0x26416b, 0x162642);
          grid.position.y = -1.7;
          scene.add(grid);

          if (mode === 'icp') {
            // 3D curved surface / L-shape point cloud reference Q
            const refPts: THREE.Vector3[] = [];
            for (let i = 0; i < 20; i++) {
              const u = (i / 19) * Math.PI * 1.4 - 0.7;
              refPts.push(new THREE.Vector3(Math.cos(u) * 1.9, Math.sin(u * 2) * 0.65, Math.sin(u) * 1.6));
            }
            const angleRad = ((1 - progress) * 48 * Math.PI) / 180;
            const shift = new THREE.Vector3(1.5 * (1 - progress), 0.7 * (1 - progress), -1.1 * (1 - progress));
            const rotMat = new THREE.Matrix4().makeRotationY(angleRad);

            const srcPts = refPts.map((p) => p.clone().applyMatrix4(rotMat).add(shift));

            const refMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
            const srcMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
            const corrMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.65 });

            refPts.forEach((rp, idx) => {
              const rm = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), refMat);
              rm.position.copy(rp);
              scene.add(rm);

              const sp = srcPts[idx];
              const sm = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), srcMat);
              sm.position.copy(sp);
              scene.add(sm);

              // Nearest neighbor in Q for sp
              let nearest = refPts[0];
              let bestD = Infinity;
              for (const cand of refPts) {
                const d = sp.distanceToSquared(cand);
                if (d < bestD) { bestD = d; nearest = cand; }
              }
              if (icpStep < 8) {
                scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([sp, nearest]), corrMat));
              }
            });

            // Connect clouds smoothly to show 3D object shape
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(refPts), new THREE.LineBasicMaterial({ color: 0x34d399 })));
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(srcPts), new THREE.LineBasicMaterial({ color: 0x38bdf8 })));
            return {};
          }

          if (mode === 'contour') {
            // Smooth 3D ellipsoid/peanut surface above a 2D image plane
            const az = (viewAzimuth * Math.PI) / 180;
            const viewDir = new THREE.Vector3(Math.sin(az), 0.35, Math.cos(az)).normalize();

            const geo = new THREE.SphereGeometry(1.55, 42, 30);
            const pos = geo.attributes.position as THREE.BufferAttribute;
            for (let i = 0; i < pos.count; i++) {
              const x = pos.getX(i);
              const y = pos.getY(i);
              const z = pos.getZ(i);
              // Gentle organic smooth modulation (ellipsoid + subtle waist)
              const waist = 1 + 0.14 * Math.cos(x * 1.9);
              pos.setXYZ(i, x * 1.25, y * 0.85 * waist + 0.65, z * 0.9 * waist);
            }
            geo.computeVertexNormals();
            const norm = geo.attributes.normal as THREE.BufferAttribute;
            const cols = new Float32Array(pos.count * 3);
            const cFront = new THREE.Color(0xfbbf24);
            const cBack = new THREE.Color(0x60a5fa);
            const cEdge = new THREE.Color(0xf87171);

            const contourPts: THREE.Vector3[] = [];
            for (let i = 0; i < pos.count; i++) {
              const n = new THREE.Vector3(norm.getX(i), norm.getY(i), norm.getZ(i));
              const dot = n.dot(viewDir);
              let col: THREE.Color;
              if (Math.abs(dot) < 0.11) {
                col = cEdge;
                contourPts.push(new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i)));
              } else if (dot > 0) {
                col = cFront;
              } else {
                col = cBack;
              }
              cols[i * 3] = col.r;
              cols[i * 3 + 1] = col.g;
              cols[i * 3 + 2] = col.b;
            }
            geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
            scene.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 })));

            // Bottom 2D image plane perpendicular to vertical projection showing projected image contour
            const imgY = -1.6;
            const imgPlane = new THREE.Mesh(
              new THREE.PlaneGeometry(5.6, 4.2),
              new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.14, side: THREE.DoubleSide })
            );
            imgPlane.rotation.x = -Math.PI / 2;
            imgPlane.position.y = imgY;
            scene.add(imgPlane);

            // Project contour points onto bottom plane & highlight a sample point P with N and v
            const projMat = new THREE.MeshBasicMaterial({ color: 0xf87171 });
            contourPts.filter((_, i) => i % 2 === 0).forEach((pt) => {
              const d = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), projMat);
              d.position.set(pt.x, imgY + 0.03, pt.z);
              scene.add(d);
            });

            if (contourPts.length > 0) {
              const sample = contourPts[Math.floor(contourPts.length / 3)];
              const camPos = sample.clone().addScaledVector(viewDir, 3.0);
              const camOrb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
              camOrb.position.copy(camPos);
              scene.add(camOrb);
              // Grazing viewing ray v
              scene.add(new THREE.ArrowHelper(viewDir, sample, 2.4, 0x34d399, 0.22, 0.12));
              // Outward normal perpendicular to v
              const approxN = new THREE.Vector3(sample.x, sample.y - 0.65, sample.z).normalize();
              approxN.addScaledVector(viewDir, -approxN.dot(viewDir)).normalize();
              scene.add(new THREE.ArrowHelper(approxN, sample, 1.45, 0x38bdf8, 0.2, 0.11));
            }
            return {};
          }

          // Mode === 'gaussmap': S-shaped plane curve on left mapped to Unit Circle Gauss Image on right (Slide 49)
          const curvePts: THREE.Vector3[] = [];
          const evalCurve = (u: number) => {
            // u in [-1.5, 1.5] -> S-curve x = u, y = 0.75 * sin(u * 1.4)
            const x = -2.2 + u * 1.05;
            const y = Math.sin(u * 1.35) * 1.15;
            return new THREE.Vector3(x, y, 0);
          };
          const evalNormal = (u: number) => {
            const dx = 1.05;
            const dy = Math.cos(u * 1.35) * 1.35 * 1.15;
            // Unit outward normal (-dy, dx)
            return new THREE.Vector3(-dy, dx, 0).normalize();
          };
          for (let i = 0; i <= 80; i++) {
            const u = -1.5 + (i / 80) * 3.0;
            curvePts.push(evalCurve(u));
          }
          scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curvePts), new THREE.LineBasicMaterial({ color: 0x38bdf8 })));

          // Unit circle (Gauss sphere slice) on the right at x = +2.3
          const gCenter = new THREE.Vector3(2.3, 0, 0);
          const circlePts: THREE.Vector3[] = [];
          for (let i = 0; i <= 64; i++) {
            const a = (i / 64) * Math.PI * 2;
            circlePts.push(new THREE.Vector3(gCenter.x + Math.cos(a) * 1.35, Math.sin(a) * 1.35, 0));
          }
          scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(circlePts), new THREE.LineBasicMaterial({ color: 0x34d399 })));
          // Translucent unit sphere
          const gSphere = new THREE.Mesh(
            new THREE.SphereGeometry(1.35, 24, 18),
            new THREE.MeshBasicMaterial({ color: 0x34d399, wireframe: true, transparent: true, opacity: 0.14 })
          );
          gSphere.position.copy(gCenter);
          scene.add(gSphere);

          // Sample active point P(u) along curvePos (0..100 -> u in -1.5..1.5; u=0 is inflection!)
          const uAct = -1.5 + (curvePos / 100) * 3.0;
          const pAct = evalCurve(uAct);
          const nAct = evalNormal(uAct);

          const pOrb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 14), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
          pOrb.position.copy(pAct);
          scene.add(pOrb);
          scene.add(new THREE.ArrowHelper(nAct, pAct, 1.15, 0xf59e0b, 0.2, 0.1));

          // Mapped point Q on Gauss circle
          const qPt = gCenter.clone().addScaledVector(nAct, 1.35);
          scene.add(new THREE.ArrowHelper(nAct, gCenter, 1.35, 0xf59e0b, 0.2, 0.1));
          const qOrb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 14), new THREE.MeshBasicMaterial({ color: 0xf87171 }));
          qOrb.position.copy(qPt);
          scene.add(qOrb);

          // Highlight traced Gauss arc up to current position
          const arcPts: THREE.Vector3[] = [];
          for (let i = 0; i <= Math.max(1, curvePos); i++) {
            const uu = -1.5 + (i / 100) * 3.0;
            const nn = evalNormal(uu);
            // Offset slightly in Z after inflection (u > 0) to visually reveal double-covering fold!
            const zOff = uu > 0 ? 0.12 : -0.04;
            arcPts.push(new THREE.Vector3(gCenter.x + nn.x * 1.35, gCenter.y + nn.y * 1.35, zOff));
          }
          scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arcPts), new THREE.LineBasicMaterial({ color: 0xf87171 })));

          return {};
        }}
      />

      <div className="lab-controls">
        <div className="lab-mode-row">
          <div className="lab-tabs">
            <button className={`lab-tab-btn ${mode === 'icp' ? 'active' : ''}`} onClick={() => setMode('icp')}>
              3D ICP Registration
            </button>
            <button className={`lab-tab-btn ${mode === 'contour' ? 'active' : ''}`} onClick={() => setMode('contour')}>
              Occluding Contours
            </button>
            <button className={`lab-tab-btn ${mode === 'gaussmap' ? 'active' : ''}`} onClick={() => setMode('gaussmap')}>
              Gauss Map Folding
            </button>
          </div>
          {mode === 'icp' && (
            <button className="lab-tab-btn" onClick={() => setIcpStep((s) => (s >= 8 ? 0 : s + 1))}>
              {icpStep >= 8 ? 'Reset ICP' : 'Next ICP iteration'}
            </button>
          )}
        </div>

        {mode === 'icp' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>ICP Iteration (0 = Misaligned → 8 = Converged)</span>
                <span className="lab-slider-val">Step {icpStep}</span>
              </span>
              <input type="range" min="0" max="8" step="1" value={icpStep} onChange={(e) => setIcpStep(parseInt(e.target.value, 10))} />
            </label>
          </div>
        )}

        {mode === 'contour' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Viewer azimuth angle (watch occluding contour shift)</span>
                <span className="lab-slider-val">{viewAzimuth}°</span>
              </span>
              <input type="range" min="-180" max="180" step="5" value={viewAzimuth} onChange={(e) => setViewAzimuth(parseInt(e.target.value, 10))} />
            </label>
          </div>
        )}

        {mode === 'gaussmap' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Move point P along curve γ (50% = Inflection Point!)</span>
                <span className="lab-slider-val">{curvePos}%</span>
              </span>
              <input type="range" min="0" max="100" step="2" value={curvePos} onChange={(e) => setCurvePos(parseInt(e.target.value, 10))} />
            </label>
          </div>
        )}
      </div>
    </div>
  );
};
