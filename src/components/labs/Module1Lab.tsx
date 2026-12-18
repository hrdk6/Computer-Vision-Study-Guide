import React, { useEffect, useState } from 'react';
import * as THREE from 'three';
import { ThreeOrbitCanvas } from './ThreeOrbitCanvas';

type M1Mode = 'pinhole' | 'projections' | 'rodrigues' | 'shading';

interface Module1LabProps {
  externalPreset?: string;
}

export const Module1Lab: React.FC<Module1LabProps> = ({ externalPreset }) => {
  const [mode, setMode] = useState<M1Mode>('pinhole');
  const [focalLength, setFocalLength] = useState(1.8);
  const [objDepth, setObjDepth] = useState(4.8);
  const [objHeight, setObjHeight] = useState(1.7);
  const [projType, setProjType] = useState<'perspective' | 'orthographic' | 'paraperspective'>('perspective');
  const [rotDeg, setRotDeg] = useState(55);
  const [animating, setAnimating] = useState(true);
  const [lightAngle, setLightAngle] = useState(38);

  useEffect(() => {
    if (externalPreset === 'pinhole' || externalPreset === 'projections' || externalPreset === 'rodrigues' || externalPreset === 'shading') {
      setMode(externalPreset);
    }
  }, [externalPreset]);

  const sensorW = 2.6;
  const fovDeg = ((2 * Math.atan(sensorW / (2 * focalLength)) * 180) / Math.PI).toFixed(1);
  const projY = ((focalLength * objHeight) / objDepth).toFixed(2);
  const rad = (lightAngle * Math.PI) / 180;
  const ndotl = Math.max(0, Math.cos(rad)).toFixed(2);

  return (
    <div className="lab-chamber" id="module-3d-lab">
      <div className="lab-header">
        <div>
          <h3 className="lab-title">Module 1 Interactive 3D Optical Lab</h3>
          <p className="lab-subtitle">Pinhole perspective, 3D-to-2D projection models, Rodrigues axis-angle rotation, and photometric BRDF shading</p>
        </div>
        <span className="lab-hint">Drag to orbit · Scroll to zoom</span>
      </div>

      <ThreeOrbitCanvas
        initialSpherical={
          mode === 'rodrigues'
            ? { radius: 6.4, theta: 0.72, phi: 1.05 }
            : mode === 'shading'
            ? { radius: 6.2, theta: 0.6, phi: 1.15 }
            : { radius: 9.6, theta: 0.52, phi: 1.2 }
        }
        target={[0, 0.1, 0]}
        deps={[mode, focalLength, objDepth, objHeight, projType, rotDeg, animating, lightAngle]}
        hud={
          mode === 'pinhole' ? (
            <div>
              <div><strong>Pinhole Perspective Model</strong></div>
              <div>f = {focalLength.toFixed(2)} | Z = {objDepth.toFixed(2)} | Y = {objHeight.toFixed(2)}</div>
              <div>Virtual y = f·Y/Z = +{projY}</div>
              <div>Real image y = −f·Y/Z = −{projY}</div>
              <div>Horizontal FOV θ_H = {fovDeg}°</div>
            </div>
          ) : mode === 'projections' ? (
            <div>
              <div><strong>3D → 2D Projection: {projType}</strong></div>
              {projType === 'perspective' && <div>x = f·X / Z (rays converge at O)</div>}
              {projType === 'orthographic' && <div>x = [s·I | 0]·p (rays ⊥ to plane)</div>}
              {projType === 'paraperspective' && <div>Parallel along OR → Πr, then scale</div>}
            </div>
          ) : mode === 'rodrigues' ? (
            <div>
              <div><strong>Rodrigues Axis-Angle Rotation</strong></div>
              <div>R(n̂, θ) = I + sinθ[n̂]× + (1−cosθ)[n̂]×²</div>
              <div>Axis n̂ = (0, 1, 0) | Angle θ = {rotDeg}°</div>
              <div>v = v∥ + v⊥ (v∥ invariant)</div>
            </div>
          ) : (
            <div>
              <div><strong>Photometric Shading &amp; BRDF</strong></div>
              <div>Incidence angle θ_i = {lightAngle}°</div>
              <div>Lambertian [v̂_i · n̂]⁺ = {ndotl}</div>
              <div>Specular ŝ_i = (2n̂n̂ᵀ − I)v̂_i</div>
            </div>
          )
        }
        legend={
          mode === 'pinhole'
            ? [
                { color: '#34D399', label: '3D Object P(X,Y,Z)' },
                { color: '#F59E0B', label: 'Light Rays through O' },
                { color: '#38BDF8', label: 'Virtual Upright (+f)' },
                { color: '#F87171', label: 'Real Inverted (−f)' },
              ]
            : mode === 'projections'
            ? [
                { color: '#38BDF8', label: '3D Cube' },
                { color: '#F59E0B', label: 'Projection Rays' },
                { color: '#34D399', label: 'Projected 2D Footprint' },
              ]
            : mode === 'rodrigues'
            ? [
                { color: '#38BDF8', label: 'Axis n̂ & v∥' },
                { color: '#F59E0B', label: 'Original v & v⊥' },
                { color: '#34D399', label: 'Rotated u = R(n̂,θ)v' },
                { color: '#F472B6', label: 'Cross v× = n̂ × v' },
              ]
            : [
                { color: '#FBBF24', label: 'Incident Light v̂_i' },
                { color: '#38BDF8', label: 'Surface Normal n̂' },
                { color: '#34D399', label: 'Specular Reflection ŝ_i' },
              ]
        }
        onSetup={({ scene }) => {
          const grid = new THREE.GridHelper(14, 18, 0x26416b, 0x162642);
          grid.position.y = -2.2;
          scene.add(grid);

          if (mode === 'pinhole') {
            // Optical axis Z along X in Three.js for clean side-3D viewing:
            // Pinhole at x = -0.6; Real plane at x = -0.6 - f; Virtual plane at x = -0.6 + f; Object at x = -0.6 + Z
            const ox = -0.6;
            const axisLine = new THREE.Line(
              new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(ox - 4.2, 0, 0),
                new THREE.Vector3(ox + 8.0, 0, 0),
              ]),
              new THREE.LineDashedMaterial({ color: 0x64748b, dashSize: 0.2, gapSize: 0.12 })
            );
            axisLine.computeLineDistances();
            scene.add(axisLine);

            // Pinhole camera box shell (wireframe + glowing pinhole ring)
            const pinholeRing = new THREE.Mesh(
              new THREE.TorusGeometry(0.14, 0.035, 14, 32),
              new THREE.MeshBasicMaterial({ color: 0xf8fafc })
            );
            pinholeRing.rotation.y = Math.PI / 2;
            pinholeRing.position.set(ox, 0, 0);
            scene.add(pinholeRing);

            // Real Image Plane at ox - f
            const realPlane = new THREE.Mesh(
              new THREE.PlaneGeometry(sensorW, 2.2),
              new THREE.MeshBasicMaterial({ color: 0xf87171, transparent: true, opacity: 0.2, side: THREE.DoubleSide })
            );
            realPlane.rotation.y = Math.PI / 2;
            realPlane.position.set(ox - focalLength, 0, 0);
            const realEdges = new THREE.LineSegments(
              new THREE.EdgesGeometry(new THREE.PlaneGeometry(sensorW, 2.2)),
              new THREE.LineBasicMaterial({ color: 0xf87171 })
            );
            realPlane.add(realEdges);
            scene.add(realPlane);

            // Virtual Image Plane at ox + f
            const virtPlane = new THREE.Mesh(
              new THREE.PlaneGeometry(sensorW, 2.2),
              new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.18, side: THREE.DoubleSide })
            );
            virtPlane.rotation.y = Math.PI / 2;
            virtPlane.position.set(ox + focalLength, 0, 0);
            const virtEdges = new THREE.LineSegments(
              new THREE.EdgesGeometry(new THREE.PlaneGeometry(sensorW, 2.2)),
              new THREE.LineBasicMaterial({ color: 0x38bdf8 })
            );
            virtPlane.add(virtEdges);
            scene.add(virtPlane);

            // 3D Subject (glowing candle/arrow from y = -0.5 to y = objHeight - 0.5)
            const objX = ox + objDepth;
            const yTop = objHeight;
            const yBot = -0.6;
            const objCyl = new THREE.Mesh(
              new THREE.CylinderGeometry(0.12, 0.14, yTop - yBot, 16),
              new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x064e3b })
            );
            objCyl.position.set(objX, (yTop + yBot) / 2, 0);
            scene.add(objCyl);
            const flame = new THREE.Mesh(
              new THREE.ConeGeometry(0.18, 0.42, 16),
              new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
            );
            flame.position.set(objX, yTop + 0.16, 0);
            scene.add(flame);

            // Exact projected endpoints on real (-f) and virtual (+f) planes
            const vTop = (focalLength * yTop) / objDepth;
            const vBot = (focalLength * yBot) / objDepth;
            const rTop = -vTop;
            const rBot = -vBot;

            // Virtual upright image bar
            const virtBar = new THREE.Mesh(
              new THREE.CylinderGeometry(0.05, 0.05, Math.abs(vTop - vBot), 12),
              new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
            );
            virtBar.position.set(ox + focalLength, (vTop + vBot) / 2, 0);
            scene.add(virtBar);
            const virtTip = new THREE.Mesh(
              new THREE.ConeGeometry(0.09, 0.2, 12),
              new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
            );
            virtTip.position.set(ox + focalLength, vTop + 0.08, 0);
            scene.add(virtTip);

            // Real inverted image bar
            const realBar = new THREE.Mesh(
              new THREE.CylinderGeometry(0.05, 0.05, Math.abs(rTop - rBot), 12),
              new THREE.MeshBasicMaterial({ color: 0xf87171 })
            );
            realBar.position.set(ox - focalLength, (rTop + rBot) / 2, 0);
            scene.add(realBar);
            const realTip = new THREE.Mesh(
              new THREE.ConeGeometry(0.09, 0.2, 12),
              new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
            );
            realTip.rotation.z = Math.PI;
            realTip.position.set(ox - focalLength, rTop - 0.08, 0);
            scene.add(realTip);

            // Straight optical rays passing through pinhole O
            const rayMat = new THREE.LineBasicMaterial({ color: 0xf59e0b });
            scene.add(
              new THREE.Line(
                new THREE.BufferGeometry().setFromPoints([
                  new THREE.Vector3(objX, yTop, 0),
                  new THREE.Vector3(ox, 0, 0),
                  new THREE.Vector3(ox - focalLength, rTop, 0),
                ]),
                rayMat
              )
            );
            scene.add(
              new THREE.Line(
                new THREE.BufferGeometry().setFromPoints([
                  new THREE.Vector3(objX, yBot, 0),
                  new THREE.Vector3(ox, 0, 0),
                  new THREE.Vector3(ox - focalLength, rBot, 0),
                ]),
                rayMat
              )
            );

            // Horizontal FOV wedge on virtual plane
            const fovMat = new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.6 });
            scene.add(
              new THREE.Line(
                new THREE.BufferGeometry().setFromPoints([
                  new THREE.Vector3(ox, 0, 0),
                  new THREE.Vector3(ox + focalLength, 0, sensorW / 2),
                ]),
                fovMat
              ),
              new THREE.Line(
                new THREE.BufferGeometry().setFromPoints([
                  new THREE.Vector3(ox, 0, 0),
                  new THREE.Vector3(ox + focalLength, 0, -sensorW / 2),
                ]),
                fovMat
              )
            );

            // Animated photon pulses traveling along top ray
            const photon = new THREE.Mesh(
              new THREE.SphereGeometry(0.09, 12, 12),
              new THREE.MeshBasicMaterial({ color: 0xfef08a })
            );
            scene.add(photon);

            return {
              update: (elapsed) => {
                const t = animating ? (elapsed * 0.45) % 1 : 0.35;
                const start = new THREE.Vector3(objX, yTop, 0);
                const end = new THREE.Vector3(ox - focalLength, rTop, 0);
                photon.position.lerpVectors(start, end, t);
              },
            };
          }

          if (mode === 'projections') {
            const planeX = -2.2;
            const refX = 1.6;
            const camO = new THREE.Vector3(-4.2, 0, 0);

            // Image Plane
            const imgPlane = new THREE.Mesh(
              new THREE.PlaneGeometry(3.6, 3.2),
              new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
            );
            imgPlane.rotation.y = Math.PI / 2;
            imgPlane.position.set(planeX, 0, 0);
            imgPlane.add(
              new THREE.LineSegments(
                new THREE.EdgesGeometry(new THREE.PlaneGeometry(3.6, 3.2)),
                new THREE.LineBasicMaterial({ color: 0x38bdf8 })
              )
            );
            scene.add(imgPlane);

            if (projType === 'paraperspective') {
              const refPlane = new THREE.Mesh(
                new THREE.PlaneGeometry(3.8, 3.4),
                new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.12, side: THREE.DoubleSide })
              );
              refPlane.rotation.y = Math.PI / 2;
              refPlane.position.set(refX, 0, 0);
              refPlane.add(
                new THREE.LineSegments(
                  new THREE.EdgesGeometry(new THREE.PlaneGeometry(3.8, 3.4)),
                  new THREE.LineBasicMaterial({ color: 0x94a3b8 })
                )
              );
              scene.add(refPlane);
            }

            if (projType !== 'orthographic') {
              const oMesh = new THREE.Mesh(
                new THREE.SphereGeometry(0.13, 16, 16),
                new THREE.MeshBasicMaterial({ color: 0xf87171 })
              );
              oMesh.position.copy(camO);
              scene.add(oMesh);
            }

            // 3D Cube vertices around (2.0, 0.35, 0)
            const corners = [
              new THREE.Vector3(1.1, -0.4, -0.7),
              new THREE.Vector3(2.5, -0.4, -0.7),
              new THREE.Vector3(2.5, 1.0, -0.7),
              new THREE.Vector3(1.1, 1.0, -0.7),
              new THREE.Vector3(1.1, -0.4, 0.7),
              new THREE.Vector3(2.5, -0.4, 0.7),
              new THREE.Vector3(2.5, 1.0, 0.7),
              new THREE.Vector3(1.1, 1.0, 0.7),
            ];
            const cubeEdgesIdx = [
              [0, 1], [1, 2], [2, 3], [3, 0],
              [4, 5], [5, 6], [6, 7], [7, 4],
              [0, 4], [1, 5], [2, 6], [3, 7],
            ];

            const cubeMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
            const projMat = new THREE.LineBasicMaterial({ color: 0x34d399 });
            const rayMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.7 });

            const refPointR = new THREE.Vector3(refX, 0.3, 0);
            const paraDir = new THREE.Vector3().subVectors(refPointR, camO).normalize();
            const fDist = planeX - camO.x;

            const projectPt = (pt: THREE.Vector3): THREE.Vector3 => {
              if (projType === 'orthographic') {
                return new THREE.Vector3(planeX, pt.y * 0.75, pt.z * 0.75);
              }
              if (projType === 'perspective') {
                const dx = pt.x - camO.x;
                const s = fDist / dx;
                return new THREE.Vector3(planeX, camO.y + (pt.y - camO.y) * s, camO.z + (pt.z - camO.z) * s);
              }
              // Paraperspective: project along paraDir onto x = refX, then perspective through camO
              const tPara = (refX - pt.x) / paraDir.x;
              const pRef = new THREE.Vector3().copy(pt).addScaledVector(paraDir, tPara);
              const s = fDist / (refX - camO.x);
              return new THREE.Vector3(planeX, camO.y + (pRef.y - camO.y) * s, camO.z + (pRef.z - camO.z) * s);
            };

            const projected = corners.map(projectPt);

            cubeEdgesIdx.forEach(([a, b]) => {
              scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([corners[a], corners[b]]), cubeMat));
              scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([projected[a], projected[b]]), projMat));
            });

            [0, 2, 5, 7].forEach((idx) => {
              const p3 = corners[idx];
              const p2 = projected[idx];
              const pts = projType === 'perspective' ? [p3, p2, camO] : [p3, p2];
              scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), rayMat));
            });

            return {};
          }

          if (mode === 'rodrigues') {
            // Vertical unit axis n_hat along Y
            const origin = new THREE.Vector3(0, -0.5, 0);
            const nHat = new THREE.Vector3(0, 1, 0);
            const axisArrow = new THREE.ArrowHelper(nHat, origin, 2.7, 0x38bdf8, 0.25, 0.14);
            scene.add(axisArrow);

            // Plane perpendicular to n_hat at y = 1.0 (height of v_parallel)
            const vParH = 1.4;
            const rPerp = 1.75;
            const disk = new THREE.Mesh(
              new THREE.CircleGeometry(rPerp + 0.2, 48),
              new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.12, side: THREE.DoubleSide })
            );
            disk.rotation.x = -Math.PI / 2;
            disk.position.set(0, origin.y + vParH, 0);
            scene.add(disk);

            const circlePts: THREE.Vector3[] = [];
            for (let i = 0; i <= 64; i++) {
              const a = (i / 64) * Math.PI * 2;
              circlePts.push(new THREE.Vector3(Math.cos(a) * rPerp, origin.y + vParH, Math.sin(a) * rPerp));
            }
            scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(circlePts), new THREE.LineBasicMaterial({ color: 0x60a5fa })));

            // Original vector v = (rPerp, vParH, 0)
            const vVec = new THREE.Vector3(rPerp, vParH, 0);
            scene.add(new THREE.ArrowHelper(vVec.clone().normalize(), origin, vVec.length(), 0xf59e0b, 0.22, 0.12));

            // v_perp in plane
            const planeCenter = new THREE.Vector3(0, origin.y + vParH, 0);
            scene.add(new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), planeCenter, rPerp, 0xf59e0b, 0.18, 0.1));
            // v_x = n_hat x v_perp along -Z (or +Z right-handed: (0,1,0) x (1,0,0) = (0,0,-1))
            scene.add(new THREE.ArrowHelper(new THREE.Vector3(0, 0, -1), planeCenter, rPerp, 0xf472b6, 0.18, 0.1));

            // Dynamic rotated vector u(theta)
            const uArrow = new THREE.ArrowHelper(vVec.clone().normalize(), origin, vVec.length(), 0x34d399, 0.24, 0.13);
            const uPerpArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), planeCenter, rPerp, 0x34d399, 0.18, 0.1);
            scene.add(uArrow, uPerpArrow);

            const applyAngle = (thetaRad: number) => {
              const ux = Math.cos(thetaRad) * rPerp;
              const uz = -Math.sin(thetaRad) * rPerp;
              const uFull = new THREE.Vector3(ux, vParH, uz);
              uArrow.setDirection(uFull.clone().normalize());
              uArrow.setLength(uFull.length(), 0.24, 0.13);
              uPerpArrow.setDirection(new THREE.Vector3(ux, 0, uz).normalize());
              uPerpArrow.setLength(rPerp, 0.18, 0.1);
            };
            applyAngle((rotDeg * Math.PI) / 180);

            return {
              update: (elapsed) => {
                if (animating) {
                  applyAngle(((rotDeg * Math.PI) / 180 + elapsed * 0.75) % (Math.PI * 2));
                }
              },
            };
          }

          // Mode === 'shading': Photometric Lambertian + Specular BRDF
          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(1.35, 40, 32),
            new THREE.MeshPhongMaterial({ color: 0x3b82f6, specular: 0xfef08a, shininess: 65 })
          );
          sphere.position.set(0, -0.35, 0);
          scene.add(sphere);

          // Patch point at top of sphere (0, 1.0, 0), Normal n = (0, 1, 0)
          const pSurf = new THREE.Vector3(0, 1.0, 0);
          const nVec = new THREE.Vector3(0, 1, 0);
          const vInc = new THREE.Vector3(-Math.sin(rad), Math.cos(rad), 0).normalize();
          const sSpec = new THREE.Vector3(Math.sin(rad), Math.cos(rad), 0).normalize();

          const ptLight = new THREE.PointLight(0xfff7ed, 28, 20);
          ptLight.position.copy(pSurf).addScaledVector(vInc, 2.8);
          scene.add(ptLight);

          const sunOrb = new THREE.Mesh(
            new THREE.SphereGeometry(0.18, 16, 16),
            new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
          );
          sunOrb.position.copy(ptLight.position);
          scene.add(sunOrb);

          // Tangent plane patch
          const tPatch = new THREE.Mesh(
            new THREE.PlaneGeometry(1.7, 1.7),
            new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
          );
          tPatch.rotation.x = -Math.PI / 2;
          tPatch.position.copy(pSurf);
          scene.add(tPatch);

          scene.add(new THREE.ArrowHelper(nVec, pSurf, 2.0, 0x38bdf8, 0.22, 0.12));
          scene.add(new THREE.ArrowHelper(vInc, pSurf, 2.3, 0xfbbf24, 0.22, 0.12));
          scene.add(new THREE.ArrowHelper(sSpec, pSurf, 2.3, 0x34d399, 0.22, 0.12));

          return {};
        }}
      />

      <div className="lab-controls">
        <div className="lab-mode-row">
          <div className="lab-tabs">
            <button className={`lab-tab-btn ${mode === 'pinhole' ? 'active' : ''}`} onClick={() => setMode('pinhole')}>
              Pinhole &amp; FOV
            </button>
            <button className={`lab-tab-btn ${mode === 'projections' ? 'active' : ''}`} onClick={() => setMode('projections')}>
              3D→2D Projections
            </button>
            <button className={`lab-tab-btn ${mode === 'rodrigues' ? 'active' : ''}`} onClick={() => setMode('rodrigues')}>
              Axis-Angle Rotation
            </button>
            <button className={`lab-tab-btn ${mode === 'shading' ? 'active' : ''}`} onClick={() => setMode('shading')}>
              Photometric BRDF
            </button>
          </div>
          {(mode === 'pinhole' || mode === 'rodrigues') && (
            <button className="lab-tab-btn" onClick={() => setAnimating((a) => !a)}>
              {animating ? 'Pause animation' : 'Play animation'}
            </button>
          )}
        </div>

        {mode === 'pinhole' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Focal length f</span>
                <span className="lab-slider-val">{focalLength.toFixed(2)}</span>
              </span>
              <input type="range" min="0.9" max="3.0" step="0.05" value={focalLength} onChange={(e) => setFocalLength(parseFloat(e.target.value))} />
            </label>
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Object depth Z</span>
                <span className="lab-slider-val">{objDepth.toFixed(2)}</span>
              </span>
              <input type="range" min="3.2" max="7.4" step="0.1" value={objDepth} onChange={(e) => setObjDepth(parseFloat(e.target.value))} />
            </label>
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Object height Y</span>
                <span className="lab-slider-val">{objHeight.toFixed(2)}</span>
              </span>
              <input type="range" min="0.6" max="2.5" step="0.05" value={objHeight} onChange={(e) => setObjHeight(parseFloat(e.target.value))} />
            </label>
          </div>
        )}

        {mode === 'projections' && (
          <div className="lab-tabs">
            <button className={`lab-tab-btn ${projType === 'perspective' ? 'active' : ''}`} onClick={() => setProjType('perspective')}>
              Perspective Projection
            </button>
            <button className={`lab-tab-btn ${projType === 'orthographic' ? 'active' : ''}`} onClick={() => setProjType('orthographic')}>
              Orthographic / Scaled Orthography
            </button>
            <button className={`lab-tab-btn ${projType === 'paraperspective' ? 'active' : ''}`} onClick={() => setProjType('paraperspective')}>
              Paraperspective Projection
            </button>
          </div>
        )}

        {mode === 'rodrigues' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Rotation angle θ</span>
                <span className="lab-slider-val">{rotDeg}°</span>
              </span>
              <input type="range" min="0" max="360" step="5" value={rotDeg} onChange={(e) => { setAnimating(false); setRotDeg(parseInt(e.target.value, 10)); }} />
            </label>
          </div>
        )}

        {mode === 'shading' && (
          <div className="lab-sliders-grid">
            <label className="lab-slider-field">
              <span className="lab-slider-label">
                <span>Incident light angle θ_i</span>
                <span className="lab-slider-val">{lightAngle}°</span>
              </span>
              <input type="range" min="0" max="88" step="2" value={lightAngle} onChange={(e) => setLightAngle(parseInt(e.target.value, 10))} />
            </label>
          </div>
        )}
      </div>
    </div>
  );
};
