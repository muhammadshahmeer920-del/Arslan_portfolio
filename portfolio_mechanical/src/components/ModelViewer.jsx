import { useRef, useMemo, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, Html } from '@react-three/drei';
import * as THREE from 'three';

const calloutStyle = {
  background: 'rgba(255, 255, 255, 0.85)',
  border: '1px solid #ADB5BD',
  borderRadius: 999,
  padding: '2px 10px',
  fontSize: 12,
  fontWeight: 600,
  color: '#495057',
  pointerEvents: 'none',
  userSelect: 'none',
  whiteSpace: 'nowrap',
};

export function ProceduralAssembly({ explode = 0, wireframe = false, scrollY = 0 }) {
  const group = useRef();

  const parts = useMemo(
    () => [
      { id: 'base', type: 'box', args: [3, 0.2, 2], pos: [0, 0, 0], exp: [0, 0, 0], color: '#E9ECEF' },
      { id: 'post', type: 'cylinder', args: [0.22, 0.22, 2, 32], pos: [0, 1.1, 0], exp: [0, 1, 0], color: '#ADB5BD' },
      { id: 'cap', type: 'sphere', args: [0.55, 32, 32], pos: [0, 2.35, 0], exp: [0, 1.3, 0], color: '#6C757D' },
      { id: 'armL', type: 'box', args: [1.2, 0.14, 0.14], pos: [-0.9, 1.7, 0], exp: [-1, 0, 0], color: '#CED4DA' },
      { id: 'armR', type: 'box', args: [1.2, 0.14, 0.14], pos: [0.9, 1.7, 0], exp: [1, 0, 0], color: '#CED4DA' },
    ],
    []
  );

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = t * 0.08 + scrollY * 0.0004;
    group.current.position.y = Math.sin(t * 0.4) * 0.04;
  });

  return (
    <group ref={group}>
      {parts.map((p) => {
        const [x, y, z] = p.pos;
        const [ex, ey, ez] = p.exp;
        const position = [
          x + ex * explode * 0.9,
          y + ey * explode * 1.1,
          z + ez * explode * 0.6,
        ];
        return (
          <mesh key={p.id} position={position} castShadow receiveShadow>
            {p.type === 'box' && <boxGeometry args={p.args} />}
            {p.type === 'cylinder' && <cylinderGeometry args={p.args} />}
            {p.type === 'sphere' && <sphereGeometry args={p.args} />}
            <meshStandardMaterial
              color={p.color}
              wireframe={wireframe}
              metalness={0.35}
              roughness={0.45}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function DimensionCallouts() {
  return (
    <>
      <Html position={[0, -0.28, 1.1]} center>
        <span style={calloutStyle}>120 × 80 mm</span>
      </Html>
      <Html position={[0, 1.1, 0.32]} center>
        <span style={calloutStyle}>Ø 44 mm</span>
      </Html>
      <Html position={[0, 2.75, 0]} center>
        <span style={calloutStyle}>Housing cap</span>
      </Html>
    </>
  );
}

function LoadedModel({ url, explode, wireframe }) {
  const { scene } = useGLTF(url);
  const ref = useRef();
  const originals = useRef(new Map()).current;

  useEffect(() => {
    if (!ref.current) return;
    const center = new THREE.Vector3();
    let count = 0;

    ref.current.traverse((child) => {
      if (child.isMesh) {
        child.geometry.computeBoundingSphere();
        const c = child.geometry.boundingSphere.center.clone();
        c.applyMatrix4(child.matrixWorld);
        center.add(c);
        count += 1;
      }
    });
    if (count) center.divideScalar(count);

    ref.current.traverse((child) => {
      if (child.isMesh) {
        if (!originals.has(child.uuid)) {
          originals.set(child.uuid, child.position.clone());
        }
        child.material.wireframe = wireframe;
        const base = originals.get(child.uuid);
        const dir = base.clone().sub(center);
        if (dir.lengthSq() === 0) dir.set(0, 1, 0);
        dir.normalize().multiplyScalar(explode * 1.2);
        child.position.copy(base).add(dir);
      }
    });
  }, [scene, explode, wireframe, originals]);

  return <primitive object={scene} ref={ref} scale={1.4} />;
}

const base = import.meta.env.BASE_URL;
const getAssetUrl = (src) => {
  if (!src) return src;
  if (src.startsWith('http')) return src;
  return src.startsWith('/') ? base + src.slice(1) : base + src;
};

export default function ModelViewer({ glbUrl = 'assets/models/sample_assembly.glb', explode = 0, wireframe = false, scrollY = 0 }) {
  const [hasModel, setHasModel] = useState(null);
  const fullUrl = getAssetUrl(glbUrl);

  useEffect(() => {
    fetch(fullUrl, { method: 'HEAD' })
      .then((res) => setHasModel(res.ok))
      .catch(() => setHasModel(false));
  }, [fullUrl]);

  if (hasModel === null) {
    return (
      <Html center>
        <span style={calloutStyle}>Checking CAD model…</span>
      </Html>
    );
  }

  return (
    <>
      {hasModel ? (
        <LoadedModel url={fullUrl} explode={explode} wireframe={wireframe} />
      ) : (
        <ProceduralAssembly explode={explode} wireframe={wireframe} scrollY={scrollY} />
      )}
      <DimensionCallouts />
    </>
  );
}
