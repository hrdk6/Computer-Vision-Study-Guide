import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface OrbitSceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  resetView: () => void;
}

interface ThreeOrbitCanvasProps {
  className?: string;
  initialSpherical?: { radius: number; theta: number; phi: number };
  target?: [number, number, number];
  autoRotateSpeed?: number;
  onSetup: (ctx: OrbitSceneContext) => {
    update?: (elapsed: number, dt: number) => void;
    cleanup?: () => void;
  };
  deps?: unknown[];
  hud?: React.ReactNode;
  legend?: { color: string; label: string }[];
}

export const ThreeOrbitCanvas: React.FC<ThreeOrbitCanvasProps> = ({
  className = '',
  initialSpherical = { radius: 8.5, theta: 0.65, phi: 1.15 },
  target = [0, 0, 0],
  autoRotateSpeed = 0,
  onSetup,
  deps = [],
  hud,
  legend,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sphericalRef = useRef({ ...initialSpherical });
  const targetRef = useRef(new THREE.Vector3(...target));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 150);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio Darkroom Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.72);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.95);
    keyLight.position.set(7, 11, 8);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
    rimLight.position.set(-8, 4, -7);
    scene.add(rimLight);

    const sph = sphericalRef.current;
    const tgt = targetRef.current;
    tgt.set(...target);

    const updateCameraPos = () => {
      sph.phi = Math.max(0.18, Math.min(Math.PI - 0.18, sph.phi));
      sph.radius = Math.max(2.6, Math.min(26, sph.radius));
      const sinPhi = Math.sin(sph.phi);
      camera.position.set(
        tgt.x + sph.radius * sinPhi * Math.sin(sph.theta),
        tgt.y + sph.radius * Math.cos(sph.phi),
        tgt.z + sph.radius * sinPhi * Math.cos(sph.theta)
      );
      camera.lookAt(tgt);
    };
    updateCameraPos();

    const resetView = () => {
      sph.radius = initialSpherical.radius;
      sph.theta = initialSpherical.theta;
      sph.phi = initialSpherical.phi;
      tgt.set(...target);
      updateCameraPos();
    };

    const hooks = onSetup({ scene, camera, renderer, resetView });

    // Pointer Drag Orbit + Wheel Zoom
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      sph.theta -= dx * 0.008;
      sph.phi -= dy * 0.008;
      updateCameraPos();
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      sph.radius *= 1 + Math.sign(e.deltaY) * 0.08;
      updateCameraPos();
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      if (!dragging && autoRotateSpeed !== 0) {
        sph.theta += autoRotateSpeed * dt;
        updateCameraPos();
      }
      hooks.update?.(elapsed, dt);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      hooks.cleanup?.();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return (
    <div className={`lab-viewport-wrap ${className}`}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      {hud && <div className="lab-hud">{hud}</div>}
      {legend && legend.length > 0 && (
        <div className="lab-legend">
          {legend.map((item) => (
            <span key={item.label} className="legend-item">
              <span className="legend-dot" style={{ background: item.color }} />
              {item.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
