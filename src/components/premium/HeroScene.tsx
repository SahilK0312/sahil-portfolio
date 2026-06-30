import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Node = ({ position, color }: { position: [number, number, number]; color: string }) => (
  <mesh position={position}>
    <sphereGeometry args={[0.055, 18, 18]} />
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} roughness={0.3} />
  </mesh>
);

const PhoneScreen = () => {
  const bars = useMemo(() => [0.92, 0.56, 1.18, 0.74, 1.42], []);

  return (
    <group position={[0, 0, 0.075]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.56, 3.05, 0.02]} />
        <meshStandardMaterial color="#07121f" roughness={0.62} metalness={0.1} />
      </mesh>
      <mesh position={[0, 1.15, 0.025]}>
        <boxGeometry args={[1.1, 0.2, 0.025]} />
        <meshStandardMaterial color="#5eead4" emissive="#5eead4" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[-0.42, 0.76, 0.025]}>
        <boxGeometry args={[0.48, 0.48, 0.025]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0.34, 0.76, 0.025]}>
        <boxGeometry args={[0.64, 0.48, 0.025]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.38} />
      </mesh>
      {bars.map((height, index) => (
        <mesh key={height} position={[-0.58 + index * 0.29, -0.35 + height * 0.18, 0.025]}>
          <boxGeometry args={[0.12, height, 0.025]} />
          <meshStandardMaterial color={index % 2 ? '#14b8a6' : '#22d3ee'} emissive="#22d3ee" emissiveIntensity={0.35} />
        </mesh>
      ))}
      <mesh position={[0, -1.14, 0.03]}>
        <boxGeometry args={[1.08, 0.22, 0.025]} />
        <meshStandardMaterial color="#f472b6" emissive="#f472b6" emissiveIntensity={0.32} />
      </mesh>
    </group>
  );
};

const EngineeringObject = () => {
  const rig = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    const elapsed = clock.getElapsedTime();
    if (rig.current) {
      rig.current.rotation.y = Math.sin(elapsed * 0.45) * 0.18 + pointer.x * 0.16;
      rig.current.rotation.x = -0.15 + pointer.y * 0.08;
      rig.current.position.y = Math.sin(elapsed * 0.8) * 0.08;
    }
    if (orbit.current) {
      orbit.current.rotation.z = elapsed * 0.22;
      orbit.current.rotation.y = elapsed * 0.08;
    }
  });

  return (
    <group ref={rig}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.78, 3.45, 0.18]} />
        <meshStandardMaterial color="#08111f" metalness={0.72} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, 0.095]}>
        <boxGeometry args={[1.66, 3.26, 0.035]} />
        <meshStandardMaterial color="#0a0e17" roughness={0.4} />
      </mesh>
      <PhoneScreen />

      <group ref={orbit}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.05, 0.006, 12, 128]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.1} transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[0.9, 0.35, 0.7]}>
          <torusGeometry args={[2.42, 0.005, 12, 128]} />
          <meshStandardMaterial color="#a78bfa" emissive="#a78bfa" emissiveIntensity={0.8} transparent opacity={0.38} />
        </mesh>
        <Node position={[2.05, 0, 0]} color="#5eead4" />
        <Node position={[-1.12, 1.72, 0.12]} color="#22d3ee" />
        <Node position={[0.5, -1.98, -0.08]} color="#f472b6" />
      </group>

      <mesh position={[-1.62, -0.78, -0.18]} rotation={[0.15, 0.1, -0.35]}>
        <boxGeometry args={[0.92, 0.42, 0.04]} />
        <meshStandardMaterial color="#0f172a" emissive="#14b8a6" emissiveIntensity={0.24} />
      </mesh>
      <mesh position={[1.48, 0.95, -0.16]} rotation={[0.1, -0.22, 0.35]}>
        <boxGeometry args={[0.88, 0.52, 0.04]} />
        <meshStandardMaterial color="#111827" emissive="#22d3ee" emissiveIntensity={0.24} />
      </mesh>
    </group>
  );
};

const HeroScene = () => (
  <div className="hero-canvas-wrap" aria-hidden="true">
    <Canvas
      camera={{ position: [0, 0, 5.9], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.72} />
      <directionalLight position={[3, 5, 4]} intensity={1.4} color="#e0f2fe" />
      <pointLight position={[-2, -2, 3]} intensity={16} color="#22d3ee" />
      <pointLight position={[2, 1, 2]} intensity={9} color="#f472b6" />
      <Suspense fallback={null}>
        <EngineeringObject />
      </Suspense>
    </Canvas>
  </div>
);

export default HeroScene;
