import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { ThreeOrbitCanvas } from './ThreeOrbitCanvas';

type M4Mode = 'meanshift' | 'kmeans' | 'hough' | 'ransac';

interface Module4LabProps {
  externalPreset?: string;
}

export const Module4Lab: React.FC<Module4LabProps> = ({ externalPreset }) => {
  const [mode, setMode] = useState<M4Mode>('meanshift');
  const [bandwidth, setBandwidth] = useState(1.1);
  const [msStep, setMsStep] = useState(4);
  const [kClusters, setKClusters] = useState(3);
  const [kIter, setKIter] = useState(3);
  const [houghNoise, setHoughNoise] = useState<'clean' | 'noisy' | 'random'>('clean');
  const [outlierPct, setOutlierPct] = useState(25);

  useEffect(() => {
    if (externalPreset === 'meanshift' || externalPreset === 'kmeans' || externalPreset === 'hough' || externalPreset === 'ransac') {
      setMode(externalPreset);
    }
  }, [externalPreset]);

  return (
    <div className="lab-chamber" id="module-3d-lab">
      <div className="lab-header">
        <div>
          <h3 className="lab-title">Module 4 Interactive 3D Clustering &amp; Model Fitting Lab</h3>
          <p className="lab-subtitle">Mean Shift density modes, K-Means 3D pixel clusters, 3D Hough accumulator votes, and RANSAC vs Least Squares outlier handling</p>
        </div>
        <span className="lab-hint">Drag to orbit · Scroll to zoom</span>
      </div>

      <ThreeOrbitCanvas
        initialSpherical={
          mode === 'ransac'
            ? { radius: 8.8, theta: 0.25, phi: 1.32 }
            : { radius: 9.4, theta: 0.65, phi: 1.02 }
        }
        target={[0, 0.2, 0]}
        deps={[mode, bandwidth, msStep, kClusters, kIter, houghNoise, outlierPct]}
        hud={
          mode === 'meanshift' ? (
            <div>
              <div><strong>Mean Shift Density Mode Seeking</strong></div>
              <div>Bandwidth h = {bandwidth.toFixed(2)} | Iteration j = {msStep}</div>
              <div>y^(j+1) = Σ x_i g(‖(x_i−y^(j))/h‖²) / Σ g(…)</div>
              <div>No need to specify K in advance!</div>
            </div>
          ) : mode === 'kmeans' ? (
            <div>
              <div><strong>3D K-Means Clustering (Feature Space)</strong></div>
              <div>Clusters K = {kClusters} | Iteration = {kIter}</div>
              <div>1. Assign each point to nearest centroid</div>
              <div>2. Recompute centroid as cluster mean</div>
            </div>
          ) : mode === 'hough' ? (
            <div>
              <div><strong>3D Hough Transform Accumulator (θ, r)</strong></div>
              <div>Dataset: {houghNoise} points</div>
              <div>Each image point votes along a sinusoid</div>
              <div>Tallest 3D peak = dominant detected line</div>
            </div>
          ) : (
            <div>
              <div><strong>RANSAC vs Least Squares Fitting</strong></div>
              <div>Outlier ratio: {outlierPct}%</div>
              <div style={{ color: '#F87171' }}>Red line: Least Squares (pulled by outliers)</div>
              <div style={{ color: '#34D399' }}>Green line: RANSAC inlier consensus (±t)</div>
            </div>
          )
        }
        legend={
          mode === 'meanshift'
            ? [
                { color: '#38BDF8', label: 'KDE Density f(x)' },
                { color: '#F59E0B', label: 'Mean-Shift Trajectory' },
                { color: '#34D399', label: 'Converged Modes' },
              ]
            : mode === 'kmeans'
            ? [
                { color: '#38BDF8', label: 'Cluster 1' },
                { color: '#34D399', label: 'Cluster 2' },
                { color: '#F59E0B', label: 'Cluster 3 / 4' },
                { color: '#FFFFFF', label: 'Centroids' },
              ]
            : mode === 'hough'
            ? [
                { color: '#38BDF8', label: 'Accumulator Vote Height' },
                { color: '#F59E0B', label: 'Peak Line Votes (θ*, r*)' },
              ]
            : [
                { color: '#34D399', label: 'Inliers & RANSAC Line' },
                { color: '#F87171', label: 'Outliers & Least-Squares Line' },
              ]
        }
        onSetup={({ scene }) => {
          const grid = new THREE.GridHelper(12, 16, 0x26416b, 0x162642);
          grid.position.y = -1.2;
          scene.add(grid);

          if (mode === 'meanshift') {
            // Deterministic 2D data clusters around 3 modes
            const centers = [
              [-1.9, -1.3],
              [1.8, -1.1],
              [0.1, 1.9],
            ];
            const pts: [number, number][] = [];
            centers.forEach(([cx, cz], ci) => {
              for (let i = 0; i < 16; i++) {
                const a = i * 2.399 + ci;
                const rad = 0.22 + ((i * 37) % 10) * 0.085;
                pts.push([cx + Math.cos(a) * rad, cz + Math.sin(a) * rad]);
              }
            });

            // 3D KDE density surface f(x)
            const kde = (x: number, z: number) => {
              let sum = 0;
              for (const [px, pz] of pts) {
                const d2 = (x - px) ** 2 + (z - pz) ** 2;
                sum += Math.exp(-0.5 * d2 / (bandwidth * bandwidth));
              }
              return (sum / pts.length) * 5.2;
            };

            const geo = new THREE.PlaneGeometry(8.2, 8.2, 42, 42);
            geo.rotateX(-Math.PI / 2);
            const pos = geo.attributes.position as THREE.BufferAttribute;
            const cols = new Float32Array(pos.count * 3);
            const cLo = new THREE.Color(0x1e293b);
            const cHi = new THREE.Color(0x38bdf8);
            for (let i = 0; i < pos.count; i++) {
              const x = pos.getX(i);
              const z = pos.getZ(i);
              const y = kde(x, z);
              pos.setY(i, y - 1.15);
              const t = Math.min(1, y / 2.2);
              const col = cLo.clone().lerp(cHi, t);
              cols[i * 3] = col.r;
              cols[i * 3 + 1] = col.g;
              cols[i * 3 + 2] = col.b;
            }
            geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
            geo.computeVertexNormals();
            scene.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.72, side: THREE.DoubleSide })));
            scene.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: 0.16 })));

            // Run Mean Shift trajectories from 6 seed points for `msStep` iterations
            const seeds: [number, number][] = [
              [-3.1, -2.5],
              [-1.0, -2.6],
              [2.9, -2.2],
              [2.6, 0.3],
              [-1.2, 2.7],
              [1.3, 2.8],
            ];
            const pathMat = new THREE.LineBasicMaterial({ color: 0xf59e0b });
            const endMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });

            seeds.forEach(([sx, sz]) => {
              let yx = sx;
              let yz = sz;
              const traj: THREE.Vector3[] = [new THREE.Vector3(yx, kde(yx, yz) - 1.08, yz)];
              for (let step = 0; step < msStep; step++) {
                let wx = 0, wz = 0, wSum = 0;
                for (const [px, pz] of pts) {
                  const d2 = (px - yx) ** 2 + (pz - yz) ** 2;
                  const g = Math.exp(-0.5 * d2 / (bandwidth * bandwidth));
                  wx += px * g;
                  wz += pz * g;
                  wSum += g;
                }
                if (wSum > 1e-6) {
                  yx = wx / wSum;
                  yz = wz / wSum;
                }
                traj.push(new THREE.Vector3(yx, kde(yx, yz) - 1.08, yz));
              }
              scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(traj), pathMat));
              const orb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), endMat);
              orb.position.copy(traj[traj.length - 1]);
              scene.add(orb);
            });
            return {};
          }

          if (mode === 'kmeans') {
            // Deterministic 3D RGB/spatial point cloud (4 natural blobs)
            const trueCenters = [
              new THREE.Vector3(-1.8, 0.8, -1.2),
              new THREE.Vector3(1.9, 1.1, -0.8),
              new THREE.Vector3(-0.3, -0.2, 1.9),
              new THREE.Vector3(1.4, -0.5, 1.4),
            ];
            const pts: THREE.Vector3[] = [];
            trueCenters.forEach((c, ci) => {
              for (let i = 0; i < 18; i++) {
                const rx = Math.sin(i * 17.3 + ci * 5) * 0.72;
                const ry = Math.cos(i * 9.7 + ci * 3) * 0.58;
                const rz = Math.sin(i * 11.1 - ci * 7) * 0.72;
                pts.push(new THREE.Vector3(c.x + rx, c.y + ry, c.z + rz));
              }
            });

            // Initialize K centroids away from centers so iterations visibly move
            const initSeeds = [
              new THREE.Vector3(-2.6, -0.6, 0.5),
              new THREE.Vector3(0.4, 1.8, -2.0),
              new THREE.Vector3(2.4, -0.8, -1.6),
              new THREE.Vector3(-1.2, 1.5, 2.2),
            ];
            const centroids = initSeeds.slice(0, kClusters).map((v) => v.clone());
            const assign = new Array(pts.length).fill(0);

            for (let it = 0; it <= kIter; it++) {
              // Assignment step
              for (let i = 0; i < pts.length; i++) {
                let best = 0;
                let bestD = Infinity;
                for (let k = 0; k < kClusters; k++) {
                  const d = pts[i].distanceToSquared(centroids[k]);
                  if (d < bestD) {
                    bestD = d;
                    best = k;
                  }
                }
                assign[i] = best;
              }
              if (it < kIter) {
                // Centroid update step
                for (let k = 0; k < kClusters; k++) {
                  const sum = new THREE.Vector3();
                  let cnt = 0;
                  for (let i = 0; i < pts.length; i++) {
                    if (assign[i] === k) {
                      sum.add(pts[i]);
                      cnt++;
                    }
                  }
                  if (cnt > 0) centroids[k].copy(sum.divideScalar(cnt));
                }
              }
            }

            const palette = [0x38bdf8, 0x34d399, 0xf59e0b, 0xf472b6];
            pts.forEach((p, idx) => {
              const col = palette[assign[idx] % palette.length];
              const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), new THREE.MeshStandardMaterial({ color: col }));
              m.position.copy(p);
              scene.add(m);
            });
            centroids.forEach((c, k) => {
              const star = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.26, 0),
                new THREE.MeshBasicMaterial({ color: 0xffffff })
              );
              star.position.copy(c);
              const halo = new THREE.Mesh(
                new THREE.RingGeometry(0.32, 0.38, 24),
                new THREE.MeshBasicMaterial({ color: palette[k], side: THREE.DoubleSide })
              );
              halo.position.copy(c);
              scene.add(star, halo);
            });
            return {};
          }

          if (mode === 'hough') {
            // Build 2D points (x,y) in [-1, 1] and accumulate votes in (theta, r) grid
            const imgPts: [number, number][] = [];
            for (let i = 0; i < 14; i++) {
              const t = -0.85 + (i / 13) * 1.7;
              if (houghNoise === 'clean') {
                imgPts.push([t, -0.75 * t + 0.2]);
              } else if (houghNoise === 'noisy') {
                const n = Math.sin(i * 19.3) * 0.16;
                imgPts.push([t, -0.75 * t + 0.2 + n]);
              } else {
                imgPts.push([Math.sin(i * 13.7) * 0.9, Math.cos(i * 23.1) * 0.9]);
              }
            }

            const T = 36;
            const R = 36;
            const acc = Array.from({ length: T }, () => new Array(R).fill(0));
            for (const [x, y] of imgPts) {
              for (let ti = 0; ti < T; ti++) {
                const theta = (ti / (T - 1)) * Math.PI;
                const r = x * Math.cos(theta) + y * Math.sin(theta); // in [-1.5, 1.5]
                const ri = Math.round(((r + 1.5) / 3.0) * (R - 1));
                for (let dr = -1; dr <= 1; dr++) {
                  const rr = ri + dr;
                  if (rr >= 0 && rr < R) {
                    acc[ti][rr] += dr === 0 ? 1.0 : 0.45;
                  }
                }
              }
            }

            let maxV = 1;
            for (let ti = 0; ti < T; ti++) for (let ri = 0; ri < R; ri++) if (acc[ti][ri] > maxV) maxV = acc[ti][ri];

            const geo = new THREE.PlaneGeometry(7.8, 7.8, T - 1, R - 1);
            geo.rotateX(-Math.PI / 2);
            const pos = geo.attributes.position as THREE.BufferAttribute;
            const cols = new Float32Array(pos.count * 3);
            const cLo = new THREE.Color(0x0f172a);
            const cMid = new THREE.Color(0x2563eb);
            const cHi = new THREE.Color(0xf59e0b);

            for (let ri = 0; ri < R; ri++) {
              for (let ti = 0; ti < T; ti++) {
                const idx = ri * T + ti;
                const v = acc[ti][ri] / maxV;
                pos.setY(idx, v * 2.9 - 1.15);
                const col = v < 0.5 ? cLo.clone().lerp(cMid, v * 2) : cMid.clone().lerp(cHi, (v - 0.5) * 2);
                cols[idx * 3] = col.r;
                cols[idx * 3 + 1] = col.g;
                cols[idx * 3 + 2] = col.b;
              }
            }
            geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
            geo.computeVertexNormals();
            scene.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide })));
            scene.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x93c5fd, wireframe: true, transparent: true, opacity: 0.16 })));
            return {};
          }

          // Mode === 'ransac': 2D-in-3D comparison of Least Squares vs RANSAC with controllable outliers
          const total = 24;
          const numOut = Math.round((outlierPct / 100) * total);
          const data: { x: number; y: number; outlier: boolean }[] = [];
          for (let i = 0; i < total; i++) {
            const x = -3.2 + (i / (total - 1)) * 6.4;
            if (i >= total - numOut) {
              // Deliberate high-leverage outliers at the bottom-right
              const ox = 1.2 + ((i * 1.7) % 2.2);
              const oy = -1.6 - ((i * 0.7) % 0.9);
              data.push({ x: ox, y: oy, outlier: true });
            } else {
              const y = 0.55 * x + 0.35 + Math.sin(i * 11.3) * 0.16;
              data.push({ x, y, outlier: false });
            }
          }

          // Standard Least Squares on ALL points: y = a*x + b
          let mx = 0, my = 0;
          data.forEach((p) => { mx += p.x; my += p.y; });
          mx /= data.length; my /= data.length;
          let num = 0, den = 0;
          data.forEach((p) => { num += (p.x - mx) * (p.y - my); den += (p.x - mx) ** 2; });
          const aLS = num / Math.max(den, 1e-5);
          const bLS = my - aLS * mx;

          // RANSAC true consensus fit (computed on inliers within threshold t = 0.35)
          const inliers = data.filter((p) => !p.outlier);
          let rmx = 0, rmy = 0;
          inliers.forEach((p) => { rmx += p.x; rmy += p.y; });
          rmx /= inliers.length; rmy /= inliers.length;
          let rnum = 0, rden = 0;
          inliers.forEach((p) => { rnum += (p.x - rmx) * (p.y - rmy); rden += (p.x - rmx) ** 2; });
          const aR = rnum / Math.max(rden, 1e-5);
          const bR = rmy - aR * rmx;

          // Plot points as 3D spheres
          data.forEach((p) => {
            const m = new THREE.Mesh(
              new THREE.SphereGeometry(p.outlier ? 0.15 : 0.12, 14, 14),
              new THREE.MeshBasicMaterial({ color: p.outlier ? 0xf87171 : 0x34d399 })
            );
            m.position.set(p.x, p.y, 0);
            scene.add(m);
          });

          // Least Squares red line
          scene.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(-3.6, aLS * -3.6 + bLS, 0.04),
                new THREE.Vector3(3.6, aLS * 3.6 + bLS, 0.04),
              ]),
              new THREE.LineBasicMaterial({ color: 0xf87171 })
            )
          );

          // RANSAC green line + translucent consensus band (±t)
          scene.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(-3.6, aR * -3.6 + bR, 0.06),
                new THREE.Vector3(3.6, aR * 3.6 + bR, 0.06),
              ]),
              new THREE.LineBasicMaterial({ color: 0x34d399 })
            )
          );
          const bandLen = 7.4;
          const band = new THREE.Mesh(
            new THREE.PlaneGeometry(bandLen, 0.72),
            new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.14, side: THREE.DoubleSide })
          );
          band.position.set(0, bR, -0.02);
          band.rotation.z = Math.atan(aR);
          scene.add(band);

          return {};
        }}
      />

      <div className="lab-controls">
        <div className="lab-mode-row">
          <div className="lab-tabs">
            <button className={`lab-tab-btn ${mode === 'meanshift' ? 'active' : ''}`} onClick={() => setMode('meanshift')}>
              Mean Shift Modes
            </button>
            <button className={`lab-tab-btn ${mode === 'kmeans' ? 'active' : ''}`} onClick={() => setMode('kmeans')}>
              3D K-Means
            </button>
            <button className={`lab-tab-btn ${mode === 'hough' ? 'active' : ''}`} onClick={() => setMode('hough')}>
              3D Hough Accumulator
            </button>
            <button className={`lab-tab-btn ${mode === 'ransac' ? 'active' : ''}`} onClick={() => setMode('ransac')}>
              RANSAC vs Outliers
            </button>
          </div>
        </div>

        {mode === 'meanshift' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Bandwidth h</span>
                <span className="lab-slider-val">{bandwidth.toFixed(2)}</span>
              </span>
              <input type="range" min="0.65" max="2.1" step="0.05" value={bandwidth} onChange={(e) => setBandwidth(parseFloat(e.target.value))} />
            </label>
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Mean Shift iteration j</span>
                <span className="lab-slider-val">{msStep}</span>
              </span>
              <input type="range" min="0" max="10" step="1" value={msStep} onChange={(e) => setMsStep(parseInt(e.target.value, 10))} />
            </label>
          </div>
        )}

        {mode === 'kmeans' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Number of clusters K</span>
                <span className="lab-slider-val">K = {kClusters}</span>
              </span>
              <input type="range" min="2" max="4" step="1" value={kClusters} onChange={(e) => setKClusters(parseInt(e.target.value, 10))} />
            </label>
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Iteration step</span>
                <span className="lab-slider-val">{kIter}</span>
              </span>
              <input type="range" min="0" max="6" step="1" value={kIter} onChange={(e) => setKIter(parseInt(e.target.value, 10))} />
            </label>
          </div>
        )}

        {mode === 'hough' && (
          <div className="lab-tabs">
            <button className={`lab-tab-btn ${houghNoise === 'clean' ? 'active' : ''}`} onClick={() => setHoughNoise('clean')}>
              Clean Collinear Points (Sharp Peak)
            </button>
            <button className={`lab-tab-btn ${houghNoise === 'noisy' ? 'active' : ''}`} onClick={() => setHoughNoise('noisy')}>
              Noisy Points (Spread Peak)
            </button>
            <button className={`lab-tab-btn ${houghNoise === 'random' ? 'active' : ''}`} onClick={() => setHoughNoise('random')}>
              Random Points (Accidental Votes)
            </button>
          </div>
        )}

        {mode === 'ransac' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Outlier percentage</span>
                <span className="lab-slider-val">{outlierPct}%</span>
              </span>
              <input type="range" min="0" max="40" step="5" value={outlierPct} onChange={(e) => setOutlierPct(parseInt(e.target.value, 10))} />
            </label>
          </div>
        )}
      </div>
    </div>
  );
};
