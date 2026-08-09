import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  Grid,
  Html,
  AdaptiveDpr,
  AdaptiveEvents,
  useDetectGPU,
  ContactShadows,
} from '@react-three/drei';
import ModelViewer from './ModelViewer.jsx';

const loaderStyle = {
  background: 'rgba(255, 255, 255, 0.9)',
  border: '1px solid #ADB5BD',
  borderRadius: 999,
  padding: '6px 14px',
  fontSize: 13,
  color: '#495057',
};

export default function HeroCanvas() {
  const [explode, setExplode] = useState(0);
  const [wireframe, setWireframe] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [webgl, setWebgl] = useState(true);
  const gpu = useDetectGPU();

  useEffect(() => {
    let ok = false;
    try {
      const canvas = document.createElement('canvas');
      ok =
        !!window.WebGLRenderingContext &&
        !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch {
      ok = false;
    }
    setWebgl(ok);

    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!webgl || (gpu && gpu.isMobile && gpu.tier < 1)) {
    return (
      <section className="hero-section">
        <div className="fallback-hero">
          <h3>3D preview unavailable</h3>
          <p>
            WebGL is disabled or the GPU is in a low-power state. The CAD showcase renders
            best on a desktop GPU.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="hero-section" id="cad-hero">
      <div className="hero-canvas-wrapper">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [6, 4.5, 7], fov: 42, near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#F8F9FA']} />
          <fog attach="fog" args={['#F8F9FA', 12, 40]} />
          <AdaptiveDpr pixelated />
          <AdaptiveEvents />

          <ambientLight intensity={0.65} />
          <directionalLight
            position={[8, 14, 8]}
            intensity={1.2}
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-bias={-0.0001}
          />
          <directionalLight position={[-6, 6, -6]} intensity={0.35} color="#E9ECEF" />
          <pointLight position={[0, 5, 3]} intensity={0.22} />

          <Suspense fallback={<Html center><span style={loaderStyle}>Loading CAD scene…</span></Html>}>
            <ModelViewer explode={explode} wireframe={wireframe} scrollY={scrollY} />
            <ContactShadows
              position={[0, -0.18, 0]}
              opacity={0.32}
              scale={14}
              blur={2.5}
              far={6}
            />
          </Suspense>

          <Grid
            position={[0, -0.18, 0]}
            args={[20, 20]}
            cellColor="#ADB5BD"
            sectionColor="#495057"
            cellThickness={0.6}
            sectionThickness={1.2}
            fadeDistance={28}
            fadeStrength={1.5}
            infiniteGrid
            followCamera
          />

          <OrbitControls
            autoRotate
            autoRotateSpeed={0.6}
            enablePan={false}
            minDistance={4}
            maxDistance={16}
            target={[0, 1.2, 0]}
          />
        </Canvas>
      </div>

      <div className="controls">
        <label>
          Explode
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={explode}
            onChange={(e) => setExplode(parseFloat(e.target.value))}
          />
        </label>
        <button type="button" onClick={() => setWireframe((w) => !w)}>
          {wireframe ? 'Solid View' : 'Wireframe'}
        </button>
      </div>
    </section>
  );
}
