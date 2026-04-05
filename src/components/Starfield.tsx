import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Starfield() {
  const group = useRef<THREE.Group>(null!);
  
  const layers = useMemo(() => {
    const data = [];
    // Layer 1: Distant small stars
    data.push(generateStars(8000, 0.05, 100, '#ffffff'));
    // Layer 2: Mid-range blue stars
    data.push(generateStars(2000, 0.1, 80, '#2E5BFF'));
    // Layer 3: Close bright stars
    data.push(generateStars(500, 0.15, 60, '#ffffff'));
    return data;
  }, []);

  useFrame((state) => {
    const { mouse, clock } = state;
    const t = clock.getElapsedTime();
    group.current.rotation.y = t * 0.02;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mouse.y * 0.1, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, mouse.x * 0.1, 0.05);
  });

  return (
    <group ref={group}>
      {layers.map((layer, i) => (
        <points key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={layer.positions.length / 3}
              array={layer.positions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={layer.size}
            color={layer.color}
            sizeAttenuation={true}
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
          />
        </points>
      ))}
    </group>
  );
}

function generateStars(count: number, size: number, range: number, color: string) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * range;
    positions[i * 3 + 1] = (Math.random() - 0.5) * range;
    positions[i * 3 + 2] = (Math.random() - 0.5) * range;
  }
  return { positions, size, color };
}

export function Nebula() {
  const count = 20;
  const clouds = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50
      ] as [number, number, number],
      scale: Math.random() * 10 + 5,
      color: Math.random() > 0.5 ? '#001F3F' : '#2E5BFF',
      opacity: Math.random() * 0.1 + 0.05
    }));
  }, []);

  return (
    <group>
      {clouds.map((cloud, i) => (
        <mesh key={i} position={cloud.position}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial 
            color={cloud.color} 
            transparent 
            opacity={cloud.opacity} 
            side={THREE.BackSide}
          />
        </mesh>
      ))}
    </group>
  );
}
