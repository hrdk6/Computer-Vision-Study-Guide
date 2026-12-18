import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { ThreeOrbitCanvas } from './ThreeOrbitCanvas';

type M2Mode = 'gaussian' | 'convolution' | 'sampling';
type FilterKind = 'original' | 'box' | 'gaussian' | 'derivative';

interface Module2LabProps {
  externalPreset?: string;
}

export const Module2Lab: React.FC<Module2LabProps> = ({ externalPreset }) => {
  const [mode, setMode] = useState<M2Mode>('gaussian');
  const [sigma, setSigma] = useState(1.25);
  const [kSize, setKSize] = useState(3);
  const [filterKind, setFilterKind] = useState<FilterKind>('gaussian');
  const [sigFreq, setSigFreq] = useState(1.2);
  const [sampleRate, setSampleRate] = useState(3.0);

  useEffect(() => {
    if (externalPreset === 'gaussian' || externalPreset === 'convolution' || externalPreset === 'sampling') {
      setMode(externalPreset);
    }
  }, [externalPreset]);

  const peakVal = (1 / (2 * Math.PI * sigma * sigma)).toFixed(4);
  const nyquistOk = sampleRate >= 2 * sigFreq;

  return (
    <div className="lab-chamber" id="module-3d-lab">
      <div className="lab-header">
        <div>
          <h3 className="lab-title">Module 2 Interactive 3D Signal &amp; Filter Lab</h3>
          <p className="lab-subtitle">3D symmetric Gaussian bell kernel, sliding linear convolution &amp; edge derivatives, and 2D Nyquist sampling/aliasing</p>
        </div>
        <span className="lab-hint">Drag to orbit · Scroll to zoom</span>
      </div>

      <ThreeOrbitCanvas
        initialSpherical={{ radius: 9.2, theta: 0.65, phi: 1.02 }}
        target={[0, 0.3, 0]}
        deps={[mode, sigma, kSize, filterKind, sigFreq, sampleRate]}
        hud={
          mode === 'gaussian' ? (
            <div>
              <div><strong>Symmetric Gaussian G_σ(x, y)</strong></div>
              <div>σ = {sigma.toFixed(2)} | Array: {2 * kSize + 1} × {2 * kSize + 1} (k={kSize})</div>
              <div>Peak G_σ(0, 0) = 1/(2πσ²) = {peakVal}</div>
              <div>Larger σ → wider, flatter blur kernel</div>
            </div>
          ) : mode === 'convolution' ? (
            <div>
              <div><strong>2D Linear Convolution R = H * F</strong></div>
              <div>Active filter: {filterKind}</div>
              {filterKind === 'derivative' && <div>Kernel H = [1, 0, −1] → spikes at edge</div>}
              {filterKind === 'box' && <div>Uniform (2k+1)×(2k+1) averaging</div>}
              {filterKind === 'gaussian' && <div>Gaussian smooths noise cleanly</div>}
              {filterKind === 'original' && <div>Raw step edge with additive noise</div>}
            </div>
          ) : (
            <div>
              <div><strong>Nyquist Sampling Theorem</strong></div>
              <div>Signal f_max = {sigFreq.toFixed(1)} | Sampling f_s = {sampleRate.toFixed(1)}</div>
              <div style={{ color: nyquistOk ? '#34D399' : '#F87171', fontWeight: 700 }}>
                {nyquistOk ? 'SAFE: f_s ≥ 2·f_max (Reconstructable)' : 'ALIASED: f_s < 2·f_max (False low freq!)'}
              </div>
            </div>
          )
        }
        legend={
          mode === 'gaussian'
            ? [
                { color: '#38BDF8', label: 'Continuous Surface G_σ(x,y)' },
                { color: '#F59E0B', label: 'Discrete Samples H_ij' },
              ]
            : mode === 'convolution'
            ? [
                { color: '#38BDF8', label: 'Image Intensity Terrain R(x,y)' },
                { color: '#F59E0B', label: 'Sliding Convolution Kernel' },
              ]
            : [
                { color: '#38BDF8', label: 'True Continuous Signal' },
                { color: '#F59E0B', label: 'Discrete Samples (Sample_2D)' },
                { color: nyquistOk ? '#34D399' : '#F87171', label: nyquistOk ? 'Accurate Reconstruction' : 'Aliased False Wave' },
              ]
        }
        onSetup={({ scene }) => {
          const grid = new THREE.GridHelper(12, 16, 0x26416b, 0x162642);
          grid.position.y = -1.1;
          scene.add(grid);

          if (mode === 'gaussian') {
            // Continuous 3D Gaussian surface mesh
            const seg = 46;
            const span = 8.4;
            const geo = new THREE.PlaneGeometry(span, span, seg, seg);
            geo.rotateX(-Math.PI / 2);
            const pos = geo.attributes.position as THREE.BufferAttribute;
            const colors = new Float32Array(pos.count * 3);
            const cLow = new THREE.Color(0x1e3a8a);
            const cHigh = new THREE.Color(0x38bdf8);

            const maxG = 1 / (2 * Math.PI * sigma * sigma);
            const heightScale = 2.6 / Math.max(maxG, 0.04);

            for (let i = 0; i < pos.count; i++) {
              const x = pos.getX(i);
              const z = pos.getZ(i);
              const g = Math.exp(-(x * x + z * z) / (2 * sigma * sigma)) * maxG;
              const y = g * heightScale - 1.05;
              pos.setY(i, y);
              const t = Math.min(1, g / maxG);
              const col = cLow.clone().lerp(cHigh, t);
              colors[i * 3] = col.r;
              colors[i * 3 + 1] = col.g;
              colors[i * 3 + 2] = col.b;
            }
            geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
            geo.computeVertexNormals();

            const mesh = new THREE.Mesh(
              geo,
              new THREE.MeshStandardMaterial({
                vertexColors: true,
                transparent: true,
                opacity: 0.72,
                side: THREE.DoubleSide,
                roughness: 0.4,
              })
            );
            scene.add(mesh);

            const wire = new THREE.Mesh(
              geo,
              new THREE.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: 0.25 })
            );
            scene.add(wire);

            // Discrete H_ij bars for (2k+1) x (2k+1)
            const barMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.2, roughness: 0.3 });
            const step = Math.min(0.9, 6.2 / (2 * kSize + 1));
            for (let i = -kSize; i <= kSize; i++) {
              for (let j = -kSize; j <= kSize; j++) {
                const gx = i * step;
                const gz = j * step;
                const g = Math.exp(-(gx * gx + gz * gz) / (2 * sigma * sigma)) * maxG;
                const h = Math.max(0.06, g * heightScale);
                const bar = new THREE.Mesh(new THREE.BoxGeometry(step * 0.34, h, step * 0.34), barMat);
                bar.position.set(gx, -1.05 + h / 2, gz);
                scene.add(bar);
              }
            }
            return {};
          }

          if (mode === 'convolution') {
            // Deterministic noisy step edge image 24x24
            const N = 24;
            const raw: number[][] = [];
            for (let r = 0; r < N; r++) {
              raw[r] = [];
              for (let c = 0; c < N; c++) {
                const base = c >= N / 2 ? 1.8 : 0.2;
                const noise = (Math.sin(r * 12.7 + c * 7.3) * 0.28 + Math.cos(r * 5.1 - c * 11.2) * 0.2);
                raw[r][c] = base + noise;
              }
            }

            const out: number[][] = [];
            for (let r = 0; r < N; r++) {
              out[r] = [];
              for (let c = 0; c < N; c++) {
                if (filterKind === 'original') {
                  out[r][c] = raw[r][c];
                } else if (filterKind === 'box') {
                  let s = 0;
                  let cnt = 0;
                  for (let dr = -1; dr <= 1; dr++) {
                    for (let dc = -1; dc <= 1; dc++) {
                      const rr = Math.max(0, Math.min(N - 1, r + dr));
                      const cc = Math.max(0, Math.min(N - 1, c + dc));
                      s += raw[rr][cc];
                      cnt++;
                    }
                  }
                  out[r][c] = s / cnt;
                } else if (filterKind === 'gaussian') {
                  const gK = [
                    [1, 2, 1],
                    [2, 4, 2],
                    [1, 2, 1],
                  ];
                  let s = 0;
                  for (let dr = -1; dr <= 1; dr++) {
                    for (let dc = -1; dc <= 1; dc++) {
                      const rr = Math.max(0, Math.min(N - 1, r + dr));
                      const cc = Math.max(0, Math.min(N - 1, c + dc));
                      s += raw[rr][cc] * gK[dr + 1][dc + 1];
                    }
                  }
                  out[r][c] = s / 16;
                } else {
                  // Partial derivative wrt x: h_{i+1,j} - h_{i-1,j}
                  const cR = Math.min(N - 1, c + 1);
                  const cL = Math.max(0, c - 1);
                  out[r][c] = (raw[r][cR] - raw[r][cL]) * 1.1;
                }
              }
            }

            const span = 7.6;
            const geo = new THREE.PlaneGeometry(span, span, N - 1, N - 1);
            geo.rotateX(-Math.PI / 2);
            const pos = geo.attributes.position as THREE.BufferAttribute;
            const cols = new Float32Array(pos.count * 3);
            const cLo = new THREE.Color(0x1e3a8a);
            const cHi = new THREE.Color(filterKind === 'derivative' ? 0xf59e0b : 0x38bdf8);

            for (let r = 0; r < N; r++) {
              for (let c = 0; c < N; c++) {
                const idx = r * N + c;
                const val = out[r][c];
                pos.setY(idx, val - 0.8);
                const t = Math.max(0, Math.min(1, (val + 0.4) / 2.4));
                const col = cLo.clone().lerp(cHi, t);
                cols[idx * 3] = col.r;
                cols[idx * 3 + 1] = col.g;
                cols[idx * 3 + 2] = col.b;
              }
            }
            geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
            geo.computeVertexNormals();
            scene.add(
              new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.45 }))
            );
            scene.add(
              new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xe0f2fe, wireframe: true, transparent: true, opacity: 0.16 }))
            );

            // Sliding 3x3 Kernel Box indicator
            const kernelFrame = new THREE.LineSegments(
              new THREE.EdgesGeometry(new THREE.BoxGeometry(1.05, 0.35, 1.05)),
              new THREE.LineBasicMaterial({ color: 0xf59e0b })
            );
            scene.add(kernelFrame);

            return {
              update: (elapsed) => {
                const u = ((elapsed * 0.32) % 1) * 2 - 1; // -1 to 1 across x
                const v = Math.sin(elapsed * 0.6) * 0.65;
                kernelFrame.position.set(u * 3.0, 0.6, v * 3.0);
              },
            };
          }

          // Mode === 'sampling': Continuous 2D wave + discrete sample stems + aliased wave
          const span = 8.0;
          const seg = 60;
          const waveGeo = new THREE.PlaneGeometry(span, 3.4, seg, 12);
          waveGeo.rotateX(-Math.PI / 2);
          const wPos = waveGeo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < wPos.count; i++) {
            const x = wPos.getX(i);
            wPos.setY(i, Math.cos(2 * Math.PI * sigFreq * (x / 4)) * 0.95);
          }
          waveGeo.computeVertexNormals();
          scene.add(
            new THREE.Mesh(
              waveGeo,
              new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.38 })
            )
          );

          // Sample stems spaced by T = 4 / sampleRate along x
          const stepX = 4 / sampleRate;
          const stemMat = new THREE.LineBasicMaterial({ color: 0xf59e0b });
          const dotMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
          for (let x = -4; x <= 4.001; x += stepX) {
            const y = Math.cos(2 * Math.PI * sigFreq * (x / 4)) * 0.95;
            scene.add(
              new THREE.Line(
                new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, -1.05, 0), new THREE.Vector3(x, y, 0)]),
                stemMat
              )
            );
            const dot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), dotMat);
            dot.position.set(x, y, 0);
            scene.add(dot);
          }

          // Apparent reconstructed frequency (folded modulo sampleRate)
          let fApp = sigFreq % sampleRate;
          if (fApp > sampleRate / 2) fApp = sampleRate - fApp;
          const aliasPts: THREE.Vector3[] = [];
          for (let i = 0; i <= 120; i++) {
            const x = -4 + (i / 120) * 8;
            const y = Math.cos(2 * Math.PI * fApp * (x / 4)) * 0.95;
            aliasPts.push(new THREE.Vector3(x, y, 0.06));
          }
          scene.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(aliasPts),
              new THREE.LineBasicMaterial({ color: nyquistOk ? 0x34d399 : 0xf87171 })
            )
          );

          return {};
        }}
      />

      <div className="lab-controls">
        <div className="lab-mode-row">
          <div className="lab-tabs">
            <button className={`lab-tab-btn ${mode === 'gaussian' ? 'active' : ''}`} onClick={() => setMode('gaussian')}>
              3D Gaussian Kernel
            </button>
            <button className={`lab-tab-btn ${mode === 'convolution' ? 'active' : ''}`} onClick={() => setMode('convolution')}>
              Convolution &amp; Edges
            </button>
            <button className={`lab-tab-btn ${mode === 'sampling' ? 'active' : ''}`} onClick={() => setMode('sampling')}>
              Sampling &amp; Aliasing
            </button>
          </div>
        </div>

        {mode === 'gaussian' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Standard deviation σ</span>
                <span className="lab-slider-val">{sigma.toFixed(2)}</span>
              </span>
              <input type="range" min="0.55" max="2.6" step="0.05" value={sigma} onChange={(e) => setSigma(parseFloat(e.target.value))} />
            </label>
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Discrete radius k ({2 * kSize + 1}×{2 * kSize + 1})</span>
                <span className="lab-slider-val">k = {kSize}</span>
              </span>
              <input type="range" min="1" max="5" step="1" value={kSize} onChange={(e) => setKSize(parseInt(e.target.value, 10))} />
            </label>
          </div>
        )}

        {mode === 'convolution' && (
          <div className="lab-tabs">
            <button className={`lab-tab-btn ${filterKind === 'original' ? 'active' : ''}`} onClick={() => setFilterKind('original')}>
              Original Noisy Edge
            </button>
            <button className={`lab-tab-btn ${filterKind === 'box' ? 'active' : ''}`} onClick={() => setFilterKind('box')}>
              Smoothing by Averaging
            </button>
            <button className={`lab-tab-btn ${filterKind === 'gaussian' ? 'active' : ''}`} onClick={() => setFilterKind('gaussian')}>
              Gaussian Smoothing
            </button>
            <button className={`lab-tab-btn ${filterKind === 'derivative' ? 'active' : ''}`} onClick={() => setFilterKind('derivative')}>
              Derivative ∂/∂x [1, 0, −1]
            </button>
          </div>
        )}

        {mode === 'sampling' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Signal frequency f_max</span>
                <span className="lab-slider-val">{sigFreq.toFixed(1)} Hz</span>
              </span>
              <input type="range" min="0.5" max="2.5" step="0.1" value={sigFreq} onChange={(e) => setSigFreq(parseFloat(e.target.value))} />
            </label>
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Sampling rate f_s</span>
                <span className="lab-slider-val">{sampleRate.toFixed(1)} Hz</span>
              </span>
              <input type="range" min="1.0" max="5.5" step="0.1" value={sampleRate} onChange={(e) => setSampleRate(parseFloat(e.target.value))} />
            </label>
          </div>
        )}
      </div>
    </div>
  );
};
