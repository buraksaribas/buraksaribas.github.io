import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { Float, Grid, Html, Line, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { DATA_SHARDS, STATIONS, Station } from '../data/portfolio';

export interface GameWorldProps {
  activeStationId: string | null;
  nearbyStationId: string | null;
  discoveredIds: Set<string>;
  collectedShards: Set<string>;
  warpTarget: { position: [number, number, number]; seq: number } | null;
  onNearbyChange: (stationId: string | null) => void;
  onSelectStation: (station: Station) => void;
  onCollectShard: (shardId: string) => void;
  dronePosRef: React.MutableRefObject<{ x: number; z: number }>;
}

const ARENA_LIMIT = 14.5;
const PROXIMITY_RADIUS = 2.7;

function StationSculpture({
  station,
  isNearby,
  isActive,
}: {
  station: Station;
  isNearby: boolean;
  isActive: boolean;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const highlighted = isNearby || isActive;

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (highlighted ? 1.15 : 0.35);
      const targetY = highlighted ? 1.75 : 1.35;
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        targetY + Math.sin(t * 2 + station.position[0]) * 0.1,
        delta * 4
      );
    }
    if (ringRef.current) {
      const targetScale = highlighted ? 1.18 : 1.0;
      ringRef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringRef.current.scale.x, targetScale, delta * 5)
      );
    }
  });

  const renderCoreShape = () => {
    switch (station.id) {
      case 'hq':
        return (
          <group>
            <mesh>
              <octahedronGeometry args={[0.72, 0]} />
              <meshStandardMaterial
                color="#141821"
                metalness={0.9}
                roughness={0.18}
                flatShading
              />
            </mesh>
            <mesh scale={1.32}>
              <octahedronGeometry args={[0.72, 0]} />
              <meshBasicMaterial
                color={station.accent}
                wireframe
                transparent
                opacity={highlighted ? 0.55 : 0.22}
              />
            </mesh>
          </group>
        );
      case 'fovea':
        return (
          <group>
            {/* Anti-halation warm charcoal optical core */}
            <mesh>
              <icosahedronGeometry args={[0.42, 0]} />
              <meshStandardMaterial
                color="#211f1c"
                emissive={station.accent}
                emissiveIntensity={highlighted ? 0.65 : 0.22}
                metalness={0.82}
                roughness={0.22}
                flatShading
              />
            </mesh>
            {/* Calibrated Fovea Dusk chromatic rings: amber, sage, teal */}
            <mesh rotation={[Math.PI / 3, 0.2, 0]}>
              <torusGeometry args={[0.68, 0.035, 14, 48]} />
              <meshStandardMaterial
                color="#d8a05e"
                emissive="#d8a05e"
                emissiveIntensity={highlighted ? 0.55 : 0.2}
                metalness={0.7}
                roughness={0.25}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 3, 0.5, Math.PI / 4]}>
              <torusGeometry args={[0.84, 0.028, 14, 48]} />
              <meshStandardMaterial
                color="#8eb08e"
                emissive="#8eb08e"
                emissiveIntensity={highlighted ? 0.48 : 0.16}
                metalness={0.65}
                roughness={0.28}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, -0.35, 0]}>
              <torusGeometry args={[0.98, 0.022, 12, 48]} />
              <meshBasicMaterial
                color="#85aba5"
                transparent
                opacity={highlighted ? 0.8 : 0.38}
              />
            </mesh>
          </group>
        );
      case 'rossi-hotel':
        return (
          <group>
            <mesh position={[0, -0.25, 0]}>
              <boxGeometry args={[0.95, 0.26, 0.95]} />
              <meshStandardMaterial color="#141923" metalness={0.85} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.08, 0]} rotation={[0, Math.PI / 6, 0]}>
              <boxGeometry args={[0.72, 0.26, 0.72]} />
              <meshStandardMaterial
                color="#1a2433"
                emissive={station.accent}
                emissiveIntensity={highlighted ? 0.5 : 0.15}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[0, 0.42, 0]} rotation={[0, Math.PI / 3, 0]}>
              <boxGeometry args={[0.45, 0.26, 0.45]} />
              <meshStandardMaterial color={station.accent} metalness={0.6} roughness={0.25} />
            </mesh>
          </group>
        );
      case 'todo-mark':
        return (
          <group>
            {[-0.32, 0, 0.32].map((y, idx) => (
              <mesh key={idx} position={[0, y, idx * 0.06 - 0.06]} rotation={[0.15, 0, 0]}>
                <boxGeometry args={[0.88 - idx * 0.1, 0.12, 0.58]} />
                <meshStandardMaterial
                  color="#121c19"
                  emissive={station.accent}
                  emissiveIntensity={highlighted ? 0.55 - idx * 0.1 : 0.18}
                  metalness={0.75}
                  roughness={0.22}
                />
              </mesh>
            ))}
          </group>
        );
      case 'sticky-page-draw':
        return (
          <group>
            <mesh rotation={[Math.PI / 4, 0, Math.PI / 4]}>
              <torusKnotGeometry args={[0.42, 0.11, 72, 12]} />
              <meshStandardMaterial
                color="#191624"
                emissive={station.accent}
                emissiveIntensity={highlighted ? 0.6 : 0.2}
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </group>
        );
      case 'fight-and-survive':
        return (
          <group>
            <mesh position={[0, 0.2, 0]}>
              <tetrahedronGeometry args={[0.62, 0]} />
              <meshStandardMaterial
                color="#201a11"
                emissive={station.accent}
                emissiveIntensity={highlighted ? 0.55 : 0.18}
                metalness={0.85}
                roughness={0.22}
                flatShading
              />
            </mesh>
            <mesh position={[0, -0.2, 0]} rotation={[Math.PI, 0, 0]}>
              <tetrahedronGeometry args={[0.62, 0]} />
              <meshBasicMaterial
                color={station.accent}
                wireframe
                transparent
                opacity={highlighted ? 0.7 : 0.3}
              />
            </mesh>
          </group>
        );
      case 'experience':
        return (
          <group>
            {[
              [-0.32, 0.35, -0.2, 0.55],
              [0.0, 0.5, 0.25, 0.85],
              [0.34, 0.65, -0.15, 1.15],
            ].map(([x, y, z, h], idx) => (
              <mesh key={idx} position={[x, y - 0.5, z]}>
                <boxGeometry args={[0.24, h, 0.24]} />
                <meshStandardMaterial
                  color="#161826"
                  emissive={station.accent}
                  emissiveIntensity={highlighted ? 0.55 : 0.18}
                  metalness={0.82}
                  roughness={0.22}
                />
              </mesh>
            ))}
          </group>
        );
      case 'contact':
      default:
        return (
          <group>
            <mesh>
              <dodecahedronGeometry args={[0.52, 0]} />
              <meshStandardMaterial
                color="#101e1e"
                emissive={station.accent}
                emissiveIntensity={highlighted ? 0.65 : 0.22}
                metalness={0.82}
                roughness={0.2}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.85, 0.02, 12, 64]} />
              <meshBasicMaterial color={station.accent} transparent opacity={0.55} />
            </mesh>
          </group>
        );
    }
  };

  return (
    <group position={station.position}>
      {/* Floor pedestal */}
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[1.25, 1.45, 0.06, 32]} />
        <meshStandardMaterial color="#0e1117" metalness={0.7} roughness={0.35} />
      </mesh>

      {/* Proximity ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.07, 0]}>
        <ringGeometry args={[1.65, 1.74, 48]} />
        <meshBasicMaterial
          color={station.accent}
          transparent
          opacity={highlighted ? 0.88 : 0.26}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Outer subtle zone ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[2.55, 2.58, 64]} />
        <meshBasicMaterial
          color={station.accent}
          transparent
          opacity={highlighted ? 0.35 : 0.08}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Local light when nearby */}
      <pointLight
        position={[0, 1.8, 0]}
        color={station.accent}
        intensity={highlighted ? 8 : 1.5}
        distance={7}
      />

      {/* Floating 3D sculpture */}
      <group ref={meshRef} position={[0, 1.35, 0]}>
        {renderCoreShape()}
      </group>
    </group>
  );
}

function PlayableScene({
  activeStationId,
  nearbyStationId,
  discoveredIds,
  collectedShards,
  warpTarget,
  onNearbyChange,
  onSelectStation,
  onCollectShard,
  dronePosRef,
}: GameWorldProps) {
  const { camera } = useThree();
  const droneRef = useRef<THREE.Group>(null);
  const droneRingRef = useRef<THREE.Mesh>(null);
  const pos = useRef(new THREE.Vector3(0, 0.65, 2.6));
  const vel = useRef(new THREE.Vector3());
  const keys = useRef<Record<string, boolean>>({});
  const clickTarget = useRef<THREE.Vector3 | null>(null);
  const [markerPos, setMarkerPos] = useState<[number, number, number] | null>(null);
  const lastNearby = useRef<string | null>(null);
  const camDrawerShift = useRef(0);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      keys.current[k] = true;
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        clickTarget.current = null;
        setMarkerPos(null);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Warp / Fast Travel from HUD
  useEffect(() => {
    if (!warpTarget) return;
    const [wx, , wz] = warpTarget.position;
    // Land slightly in front of station center
    const offsetZ = wz > 8 ? -1.9 : 1.9;
    clickTarget.current = new THREE.Vector3(wx, 0.65, wz + offsetZ);
    setMarkerPos([wx, 0.05, wz + offsetZ]);
  }, [warpTarget]);

  const handleFloorClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const x = THREE.MathUtils.clamp(e.point.x, -ARENA_LIMIT, ARENA_LIMIT);
    const z = THREE.MathUtils.clamp(e.point.z, -ARENA_LIMIT, ARENA_LIMIT);
    clickTarget.current = new THREE.Vector3(x, 0.65, z);
    setMarkerPos([x, 0.05, z]);
  };

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    const input = new THREE.Vector3();
    if (keys.current['w'] || keys.current['arrowup']) input.z -= 1;
    if (keys.current['s'] || keys.current['arrowdown']) input.z += 1;
    if (keys.current['a'] || keys.current['arrowleft']) input.x -= 1;
    if (keys.current['d'] || keys.current['arrowright']) input.x += 1;

    const boost = keys.current['shift'] ? 1.55 : 1.0;
    const maxSpeed = 7.8 * boost;

    if (input.lengthSq() > 0) {
      input.normalize();
      vel.current.lerp(input.multiplyScalar(maxSpeed), delta * 7.5);
    } else if (clickTarget.current) {
      const toTarget = new THREE.Vector3().subVectors(clickTarget.current, pos.current);
      toTarget.y = 0;
      const dist = toTarget.length();
      if (dist < 0.25) {
        clickTarget.current = null;
        setMarkerPos(null);
        vel.current.lerp(new THREE.Vector3(0, 0, 0), delta * 8);
      } else {
        toTarget.normalize();
        const speed = Math.min(maxSpeed, Math.max(2.6, dist * 2.8));
        vel.current.lerp(toTarget.multiplyScalar(speed), delta * 6.5);
      }
    } else {
      vel.current.lerp(new THREE.Vector3(0, 0, 0), delta * 7);
    }

    pos.current.addScaledVector(vel.current, delta);
    pos.current.x = THREE.MathUtils.clamp(pos.current.x, -ARENA_LIMIT, ARENA_LIMIT);
    pos.current.z = THREE.MathUtils.clamp(pos.current.z, -ARENA_LIMIT, ARENA_LIMIT);
    dronePosRef.current.x = pos.current.x;
    dronePosRef.current.z = pos.current.z;

    // Update drone transform & tilt physics
    if (droneRef.current) {
      droneRef.current.position.set(
        pos.current.x,
        0.65 + Math.sin(t * 3.2) * 0.08,
        pos.current.z
      );

      // Pitch & roll into movement
      droneRef.current.rotation.x = THREE.MathUtils.lerp(
        droneRef.current.rotation.x,
        vel.current.z * 0.055,
        delta * 8
      );
      droneRef.current.rotation.z = THREE.MathUtils.lerp(
        droneRef.current.rotation.z,
        -vel.current.x * 0.055,
        delta * 8
      );

      if (vel.current.lengthSq() > 0.2) {
        const targetYaw = Math.atan2(vel.current.x, vel.current.z);
        const diff = ((targetYaw - droneRef.current.rotation.y + Math.PI) % (Math.PI * 2)) - Math.PI;
        droneRef.current.rotation.y += diff * Math.min(1, delta * 8);
      }
    }

    if (droneRingRef.current) {
      droneRingRef.current.rotation.z = t * 1.4;
    }

    // Smooth isometric follow camera (offset slightly right when drawer is open so sculpture stays framed left)
    const targetShift = activeStationId ? 2.1 : 0;
    camDrawerShift.current = THREE.MathUtils.lerp(camDrawerShift.current, targetShift, delta * 4.5);
    const camTargetPos = new THREE.Vector3(
      pos.current.x * 0.92 + camDrawerShift.current,
      8.8,
      pos.current.z * 0.92 + 10.6
    );
    camera.position.lerp(camTargetPos, delta * 3.6);
    camera.lookAt(
      pos.current.x * 0.96 + camDrawerShift.current,
      0.6,
      pos.current.z * 0.96 - 0.4
    );

    // Detect nearest station within proximity radius
    let nearest: string | null = null;
    let bestDist = PROXIMITY_RADIUS;
    for (const s of STATIONS) {
      const dx = pos.current.x - s.position[0];
      const dz = pos.current.z - s.position[2];
      const d = Math.hypot(dx, dz);
      if (d < bestDist) {
        bestDist = d;
        nearest = s.id;
      }
    }
    if (nearest !== lastNearby.current) {
      lastNearby.current = nearest;
      onNearbyChange(nearest);
    }

    // Collect nearby data shards
    for (const shard of DATA_SHARDS) {
      if (collectedShards.has(shard.id)) continue;
      const d = Math.hypot(
        pos.current.x - shard.position[0],
        pos.current.z - shard.position[2]
      );
      if (d < 1.15) {
        onCollectShard(shard.id);
      }
    }
  });

  // Subtle architectural connection lines from Origin to every station
  const routeLines = useMemo(
    () =>
      STATIONS.filter((s) => s.id !== 'hq').map((s) => ({
        id: s.id,
        accent: s.accent,
        points: [
          [0, 0.02, 0] as [number, number, number],
          [s.position[0], 0.02, s.position[2]] as [number, number, number],
        ],
      })),
    []
  );

  return (
    <>
      <color attach="background" args={['#06080c']} />
      <fog attach="fog" args={['#06080c', 16, 36]} />

      <ambientLight intensity={0.42} />
      <directionalLight position={[10, 16, 10]} intensity={1.15} color="#f8fafc" />
      <directionalLight position={[-10, 8, -8]} intensity={0.35} color="#93c5fd" />

      {/* Interactive Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        onClick={handleFloorClick}
      >
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#07090e" roughness={0.92} metalness={0.15} />
      </mesh>

      <Grid
        position={[0, 0.01, 0]}
        args={[40, 40]}
        cellSize={1.2}
        cellThickness={0.5}
        cellColor="#151b26"
        sectionSize={6}
        sectionThickness={0.9}
        sectionColor="#222b3d"
        fadeDistance={28}
        fadeStrength={1.5}
      />

      {/* Route lines connecting Origin to stations */}
      {routeLines.map((line) => {
        const isLit = nearbyStationId === line.id || activeStationId === line.id;
        return (
          <Line
            key={line.id}
            points={line.points}
            color={isLit ? line.accent : '#2a3346'}
            transparent
            opacity={isLit ? 0.65 : 0.28}
            lineWidth={isLit ? 1.6 : 1}
          />
        );
      })}

      {/* Click-to-move destination marker */}
      {markerPos && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={markerPos}>
          <ringGeometry args={[0.25, 0.34, 32]} />
          <meshBasicMaterial color="#e2e8f0" transparent opacity={0.75} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Playable Stations */}
      {STATIONS.map((station) => {
        const isNearby = nearbyStationId === station.id;
        const isActive = activeStationId === station.id;
        const isDiscovered = discoveredIds.has(station.id);

        return (
          <group
            key={station.id}
            onClick={(e) => {
              e.stopPropagation();
              onSelectStation(station);
            }}
          >
            <StationSculpture
              station={station}
              isNearby={isNearby}
              isActive={isActive}
            />
            <Html
              position={[station.position[0], 2.75, station.position[2]]}
              center
              distanceFactor={14}
              zIndexRange={[10, 0]}
            >
              <button
                type="button"
                onClick={() => onSelectStation(station)}
                className={`group flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] tracking-wide backdrop-blur-md transition-all ${
                  isNearby || isActive
                    ? 'scale-105 border-white/40 bg-[#0d111a]/90 text-white shadow-[0_0_20px_rgba(255,255,255,0.12)]'
                    : 'border-white/12 bg-[#090c12]/75 text-white/65 hover:border-white/30 hover:text-white'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: station.accent,
                    opacity: isDiscovered || isNearby ? 1 : 0.45,
                  }}
                />
                <span className="text-white/40">{station.code}</span>
                <span>{station.label}</span>
              </button>
            </Html>
          </group>
        );
      })}

      {/* Collectible Data Shards */}
      {DATA_SHARDS.map((shard) => {
        if (collectedShards.has(shard.id)) return null;
        return (
          <Float
            key={shard.id}
            speed={2.8}
            rotationIntensity={1.6}
            floatIntensity={0.45}
            position={shard.position}
          >
            <mesh>
              <octahedronGeometry args={[0.17, 0]} />
              <meshStandardMaterial
                color="#e0f2fe"
                emissive="#38bdf8"
                emissiveIntensity={1.3}
                roughness={0.15}
                metalness={0.8}
              />
            </mesh>
          </Float>
        );
      })}

      {/* Playable Hover-Probe Drone */}
      <group ref={droneRef} position={[0, 0.65, 2.6]}>
        {/* Main faceted chassis */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.32, 0.82, 4]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.85}
            roughness={0.18}
            flatShading
          />
        </mesh>

        {/* Core energy crystal */}
        <mesh position={[0, 0.08, -0.05]}>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            emissive="#38bdf8"
            emissiveIntensity={1.6}
          />
        </mesh>

        {/* Orbital stabilizer ring */}
        <mesh ref={droneRingRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.52, 0.015, 12, 48]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.65} />
        </mesh>

        {/* Thruster ground glow */}
        <pointLight position={[0, -0.25, 0]} color="#7dd3fc" intensity={5} distance={5} />
      </group>

      {/* Subtle ambient atmosphere particles */}
      <Sparkles
        count={70}
        scale={[28, 6, 28]}
        position={[0, 2.5, 0]}
        size={1.6}
        speed={0.25}
        opacity={0.28}
        color="#cbd5e1"
      />
    </>
  );
}

export function GameWorld(props: GameWorldProps) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 8.8, 13.2], fov: 42 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <PlayableScene {...props} />
      </Canvas>
    </div>
  );
}
