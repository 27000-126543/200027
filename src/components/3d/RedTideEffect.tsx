import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RedTideEffectProps {
  position: [number, number, number];
  radius: number;
}

export default function RedTideEffect({ position, radius }: RedTideEffectProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.scale.setScalar(scale);
      material.opacity = 0.3 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[radius, 32]} />
      <meshStandardMaterial
        color="#8B0000"
        transparent
        opacity={0.4}
        side={THREE.DoubleSide}
        emissive="#ff0000"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}
