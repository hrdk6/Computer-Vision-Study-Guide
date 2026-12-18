import React from 'react';
import * as THREE from 'three';
import { ThreeOrbitCanvas } from './ThreeOrbitCanvas';

/**
 * Interactive 3D Hero Stage: A live dual-camera optical vision rig observing a rotating 3D scene object,
 * projecting rays onto stereo image planes with an illuminated epipolar plane.
 */
export const HeroOpticalStage: React.FC = () => {
  return (
    <div className="lab-chamber" style={{ marginBottom: 0 }}>
      <div className="lab-header">
        <div>
          <h3 className="lab-title">3D Vision Workbench</h3>
          <p className="lab-subtitle">Live stereo projection rig spanning image formation to 3D geometry</p>
        </div>
        <span className="lab-hint">Drag to orbit, scroll to zoom</span>
      </div>
      <ThreeOrbitCanvas
        className="hero-stage"
        initialSpherical={{ radius: 8.6, theta: 0.55, phi: 1.15 }}
        target={[0, 0.2, 0]}
        autoRotateSpeed={0.18}
        hud={
          <div>
            <div><strong>Stereo Projection Rig</strong></div>
            <div>3D Point P → Left p, Right p&apos;</div>
            <div>Z = f · B / disparity</div>
          </div>
        }
        legend={[
          { color: '#38BDF8', label: '3D Object & P' },
          { color: '#F59E0B', label: 'Optical Rays' },
          { color: '#34D399', label: 'Image Planes' },
        ]}
        onSetup={({ scene }) => {
          // Optical bench floor grid
          const grid = new THREE.GridHelper(12, 16, 0x26416b, 0x172947);
          grid.position.y = -1.8;
          scene.add(grid);

          // Left & Right Camera Centers O and O'
          const O1 = new THREE.Vector3(-2.1, -0.3, 2.6);
          const O2 = new THREE.Vector3(2.1, -0.3, 2.6);

          const camMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.4, roughness: 0.3 });
          const c1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), camMat);
          c1.position.copy(O1);
          scene.add(c1);

          const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), camMat);
          c2.position.copy(O2);
          scene.add(c2);

          // Baseline O - O'
          const baseGeo = new THREE.BufferGeometry().setFromPoints([O1, O2]);
          const baseLine = new THREE.Line(baseGeo, new THREE.LineBasicMaterial({ color: 0x94a3b8 }));
          scene.add(baseLine);

          // Image Planes in front of each optical center
          const planeMat = new THREE.MeshBasicMaterial({
            color: 0x34d399,
            transparent: true,
            opacity: 0.2,
            side: THREE.DoubleSide,
          });
          const frameMat = new THREE.LineBasicMaterial({ color: 0x34d399 });

          const makePlane = (center: THREE.Vector3, yaw: number) => {
            const g = new THREE.Group();
            const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.2), planeMat);
            const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.7, 1.2)), frameMat);
            g.add(m, edges);
            g.position.copy(center);
            g.rotation.y = yaw;
            scene.add(g);
            return g;
          };
          makePlane(new THREE.Vector3(-1.65, -0.15, 1.35), 0.3);
          makePlane(new THREE.Vector3(1.65, -0.15, 1.35), -0.3);

          // Rotating 3D polyhedron target
          const targetObj = new THREE.Mesh(
            new THREE.IcosahedronGeometry(0.85, 0),
            new THREE.MeshStandardMaterial({
              color: 0x38bdf8,
              wireframe: false,
              flatShading: true,
              transparent: true,
              opacity: 0.78,
            })
          );
          targetObj.position.set(0, 0.75, -1.6);
          const targetWire = new THREE.LineSegments(
            new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.86, 0)),
            new THREE.LineBasicMaterial({ color: 0xe0f2fe })
          );
          targetObj.add(targetWire);
          scene.add(targetObj);

          // Moving tracked 3D point P on orbiting path around target
          const pDot = new THREE.Mesh(
            new THREE.SphereGeometry(0.11, 16, 16),
            new THREE.MeshBasicMaterial({ color: 0xf59e0b })
          );
          scene.add(pDot);

          // Dynamic rays & epipolar triangle
          const rayGeo1 = new THREE.BufferGeometry().setFromPoints([O1, new THREE.Vector3()]);
          const rayGeo2 = new THREE.BufferGeometry().setFromPoints([O2, new THREE.Vector3()]);
          const rayMat = new THREE.LineBasicMaterial({ color: 0xf59e0b });
          scene.add(new THREE.Line(rayGeo1, rayMat));
          scene.add(new THREE.Line(rayGeo2, rayMat));

          const epiGeo = new THREE.BufferGeometry();
          const epiPositions = new Float32Array(9);
          epiGeo.setAttribute('position', new THREE.BufferAttribute(epiPositions, 3));
          const epiMesh = new THREE.Mesh(
            epiGeo,
            new THREE.MeshBasicMaterial({
              color: 0x38bdf8,
              transparent: true,
              opacity: 0.14,
              side: THREE.DoubleSide,
            })
          );
          scene.add(epiMesh);

          return {
            update: (elapsed) => {
              targetObj.rotation.y = elapsed * 0.45;
              targetObj.rotation.x = Math.sin(elapsed * 0.35) * 0.22;

              const P = new THREE.Vector3(
                Math.sin(elapsed * 0.9) * 1.15,
                0.8 + Math.cos(elapsed * 0.7) * 0.55,
                -1.6 + Math.cos(elapsed * 0.9) * 0.5
              );
              pDot.position.copy(P);

              const a1 = rayGeo1.attributes.position as THREE.BufferAttribute;
              a1.setXYZ(1, P.x, P.y, P.z);
              a1.needsUpdate = true;

              const a2 = rayGeo2.attributes.position as THREE.BufferAttribute;
              a2.setXYZ(1, P.x, P.y, P.z);
              a2.needsUpdate = true;

              const ep = epiGeo.attributes.position as THREE.BufferAttribute;
              ep.setXYZ(0, O1.x, O1.y, O1.z);
              ep.setXYZ(1, O2.x, O2.y, O2.z);
              ep.setXYZ(2, P.x, P.y, P.z);
              ep.needsUpdate = true;
            },
          };
        }}
      />
    </div>
  );
};
