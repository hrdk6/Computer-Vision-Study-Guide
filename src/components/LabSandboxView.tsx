import React, { useState } from 'react';
import { Module1Lab } from './labs/Module1Lab';
import { Module2Lab } from './labs/Module2Lab';
import { Module3Lab } from './labs/Module3Lab';
import { Module4Lab } from './labs/Module4Lab';
import { Module5Lab } from './labs/Module5Lab';

export const LabSandboxView: React.FC = () => {
  const [selected, setSelected] = useState<number>(1);

  const labs = [
    { id: 1, title: 'Module 1: Pinhole, Projections, Rodrigues & BRDF' },
    { id: 2, title: 'Module 2: 3D Gaussian, Convolution & Nyquist Aliasing' },
    { id: 3, title: 'Module 3: Epipolar Geometry, Rectification & 3-Camera Stereo' },
    { id: 4, title: 'Module 4: Mean Shift, K-Means, 3D Hough & RANSAC' },
    { id: 5, title: 'Module 5: 3D ICP, Occluding Contours & Gauss Map' },
  ];

  return (
    <div>
      <div className="module-header">
        <h1 className="module-title">Interactive 3D Vision Laboratories</h1>
        <p className="module-syllabus-note">
          Explore every geometric and mathematical concept from Modules 1 to 5 in real-time WebGL 3D. Drag any scene to inspect angles, adjust parameters, and see the exact exam formulas respond live.
        </p>
        <div className="topic-jump-bar" style={{ marginBottom: 0 }}>
          {labs.map((l) => (
            <button
              key={l.id}
              className="topic-chip"
              style={
                selected === l.id
                  ? { background: 'var(--cobalt-btn)', color: '#FFFFFF', borderColor: 'var(--cobalt-btn)' }
                  : undefined
              }
              onClick={() => setSelected(l.id)}
            >
              {l.title}
            </button>
          ))}
        </div>
      </div>

      {selected === 1 && <Module1Lab />}
      {selected === 2 && <Module2Lab />}
      {selected === 3 && <Module3Lab />}
      {selected === 4 && <Module4Lab />}
      {selected === 5 && <Module5Lab />}
    </div>
  );
};
