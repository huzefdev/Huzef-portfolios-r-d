import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function CelestialSystem() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.1;
  });

  return (
    <group ref={groupRef}>
      {/* Sun/Core */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[1, 64, 64]}>
          <MeshDistortMaterial
            color="#2E5BFF"
            speed={3}
            distort={0.4}
            radius={1}
            emissive="#001F3F"
            emissiveIntensity={2}
          />
        </Sphere>
      </Float>

      {/* Orbits */}
      {[2, 3.5, 5].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[radius, radius + 0.02, 64]} />
          <meshBasicMaterial color="#2E5BFF" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Planets */}
      <Planet radius={2} speed={0.5} size={0.2} color="#FFFFFF" />
      <Planet radius={3.5} speed={0.3} size={0.3} color="#2E5BFF" />
      <Planet radius={5} speed={0.2} size={0.15} color="#001F3F" />
    </group>
  );
}

function Planet({ radius, speed, size, color }: { radius: number; speed: number; size: number; color: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
    </mesh>
  );
}
