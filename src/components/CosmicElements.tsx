import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Float, MeshDistortMaterial, Torus } from '@react-three/drei';
import * as THREE from 'three';

export function BlackHole() {
  const diskRef = useRef<THREE.Mesh>(null!);
  const outerDiskRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (diskRef.current) {
      diskRef.current.rotation.z = t * 0.5;
      diskRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.2) * 0.1;
    }
    if (outerDiskRef.current) {
      outerDiskRef.current.rotation.z = -t * 0.3;
      outerDiskRef.current.rotation.x = Math.PI / 2 + Math.cos(t * 0.2) * 0.1;
    }
  });

  return (
    <group position={[15, 5, -20]}>
      {/* Event Horizon */}
      <Sphere args={[3, 64, 64]}>
        <meshBasicMaterial color="#000000" />
      </Sphere>

      {/* Glow Effect */}
      <Sphere args={[3.2, 64, 64]}>
        <meshBasicMaterial 
          color="#2E5BFF" 
          transparent 
          opacity={0.2} 
          side={THREE.BackSide} 
        />
      </Sphere>

      {/* Accretion Disk */}
      <Torus ref={diskRef} args={[6, 0.5, 2, 100]}>
        <MeshDistortMaterial
          color="#2E5BFF"
          speed={5}
          distort={0.6}
          radius={1}
          emissive="#001F3F"
          emissiveIntensity={5}
          transparent
          opacity={0.8}
        />
      </Torus>

      {/* Outer Faint Disk */}
      <Torus ref={outerDiskRef} args={[9, 0.2, 2, 100]}>
        <meshStandardMaterial
          color="#ffffff"
          emissive="#2E5BFF"
          emissiveIntensity={2}
          transparent
          opacity={0.3}
        />
      </Torus>

      {/* Light Rays / Gravitational Lensing simulation */}
      <group rotation={[0.2, 0, 0.5]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.1, 12, 64]} />
          <meshBasicMaterial 
            color="#2E5BFF" 
            transparent 
            opacity={0.05} 
            side={THREE.DoubleSide} 
          />
        </mesh>
      </group>
    </group>
  );
}

export function CosmicDebris() {
  const count = 50;
  const debris = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100,
        (Math.random() - 0.5) * 100
      ] as [number, number, number],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI] as [number, number, number],
      scale: Math.random() * 0.2 + 0.05,
      speed: Math.random() * 0.01
    }));
  }, []);

  return (
    <group>
      {debris.map((item, i) => (
        <DebrisItem key={i} {...item} />
      ))}
    </group>
  );
}

function DebrisItem({ position, rotation, scale, speed }: any) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    ref.current.rotation.x += speed;
    ref.current.rotation.y += speed;
  });

  return (
    <mesh ref={ref} position={position} rotation={rotation} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#444" metalness={0.8} roughness={0.2} />
    </mesh>
  );
}

import { useMemo } from 'react';
