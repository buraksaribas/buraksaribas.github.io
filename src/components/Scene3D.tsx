import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

interface SceneProps {
  accentColor: string;
  scrollProgress: React.MutableRefObject<number>;
}

const NODE_POSITIONS: [number, number, number][] = [
  [2.1, 0.9, -0.4],
  [-2.0, 1.15, 0.6],
  [1.75, -1.35, 0.7],
  [-1.85, -1.1, -0.6],
  [0.2, 2.15, 0.4],
  [-0.35, -2.05, 0.25],
];

function ArchitecturalCore({
  accentColor,
  scrollProgress,
}: {
  accentColor: string;
  scrollProgress: React.MutableRefObject<number>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const accentLightRef = useRef<THREE.PointLight>(null);
  const targetColor = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  // Subtle ambient dust particles
  const particlePositions = useMemo(() => {
    const count = 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4.2 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgress.current;

    // Smoothly transition accent light color on project hover
    if (accentLightRef.current) {
      accentLightRef.current.color.lerp(targetColor, Math.min(1, delta * 4));
    }

    // Scroll-driven spatial choreography + gentle mouse parallax
    if (rootRef.current) {
      const targetX = THREE.MathUtils.lerp(1.45, -1.35, Math.min(1, scroll * 1.4)) + state.pointer.x * 0.28;
      const targetY = THREE.MathUtils.lerp(0.08, -0.35, scroll) + state.pointer.y * 0.22;
      const targetZ = THREE.MathUtils.lerp(0.2, -1.2, scroll);

      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, delta * 2.5);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, delta * 2.5);
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, delta * 2.5);

      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        t * 0.08 + scroll * Math.PI * 0.85 + state.pointer.x * 0.25,
        delta * 2.2
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        scroll * 0.35 - state.pointer.y * 0.18,
        delta * 2.2
      );
    }

    if (innerRef.current) {
      innerRef.current.rotation.y = t * 0.16;
      innerRef.current.rotation.z = t * 0.08;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.1;
      wireRef.current.rotation.x = t * 0.06;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.12;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.09;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 4]} intensity={1.1} color="#f8fafc" />
      <pointLight ref={accentLightRef} position={[-3, 2, 3]} intensity={14} distance={14} color={accentColor} />
      <pointLight position={[3, -3, -2]} intensity={6} distance={12} color="#94a3b8" />

      <group ref={rootRef} position={[1.45, 0.08, 0.2]}>
        <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.32}>
          {/* Central matte-metallic monolith */}
          <mesh ref={innerRef}>
            <icosahedronGeometry args={[1.05, 0]} />
            <meshStandardMaterial
              color="#111318"
              metalness={0.88}
              roughness={0.22}
              flatShading
            />
          </mesh>

          {/* Outer architectural wireframe shell */}
          <mesh ref={wireRef} scale={1.36}>
            <icosahedronGeometry args={[1.05, 0]} />
            <meshBasicMaterial
              color={accentColor}
              wireframe
              transparent
              opacity={0.18}
            />
          </mesh>

          {/* Fine orbital rings */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.35, 0]}>
            <torusGeometry args={[2.05, 0.006, 16, 120]} />
            <meshBasicMaterial color="#e2e8f0" transparent opacity={0.2} />
          </mesh>

          <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.5, 0.2]}>
            <torusGeometry args={[2.55, 0.0045, 16, 120]} />
            <meshBasicMaterial color={accentColor} transparent opacity={0.15} />
          </mesh>

          {/* Minimal connected system nodes */}
          {NODE_POSITIONS.map((pos, idx) => (
            <group key={idx}>
              <mesh position={pos}>
                <octahedronGeometry args={[0.065, 0]} />
                <meshStandardMaterial
                  color="#e2e8f0"
                  emissive={accentColor}
                  emissiveIntensity={0.45}
                  roughness={0.3}
                  metalness={0.6}
                />
              </mesh>
              <Line
                points={[[0, 0, 0], pos]}
                color="#94a3b8"
                transparent
                opacity={0.11}
                lineWidth={1}
              />
            </group>
          ))}
        </Float>
      </group>

      {/* Spatial dust field */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.024}
          color="#cbd5e1"
          transparent
          opacity={0.35}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export function Scene3D({ accentColor, scrollProgress }: SceneProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <CanvasErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ArchitecturalCore
            accentColor={accentColor}
            scrollProgress={scrollProgress}
          />
        </Canvas>
      </CanvasErrorBoundary>
      <div className="bg-vignette absolute inset-0" />
    </div>
  );
}
