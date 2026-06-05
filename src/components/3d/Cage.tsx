import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import type { Cage as CageType } from '../../types';
import Bubbles from './Bubbles';

interface CageProps {
  cage: CageType;
  isSelected: boolean;
  onClick: () => void;
}

export default function Cage({ cage, isSelected, onClick }: CageProps) {
  const groupRef = useRef<THREE.Group>(null);
  const borderRef = useRef<THREE.Mesh>(null);

  const isLowOxygen = cage.waterQuality.dissolvedOxygen < 3 || cage.aerationActive;

  useFrame((state) => {
    if (borderRef.current) {
      const material = borderRef.current.material as THREE.MeshStandardMaterial;
      if (isLowOxygen) {
        material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
      } else {
        material.emissiveIntensity = 0.1;
      }
    }
  });

  const borderColor = isLowOxygen ? '#ff4444' : isSelected ? '#44aaff' : '#669966';

  return (
    <group
      ref={groupRef}
      position={[cage.position.x, 0, cage.position.z]}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <Float speed={0.5} floatIntensity={0.2}>
        <mesh position={[0, -1, 0]}>
          <cylinderGeometry args={[6, 6, 4, 8]} />
          <meshStandardMaterial
            color="#3a6b8a"
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>

        <mesh ref={borderRef} position={[0, 1, 0]}>
          <torusGeometry args={[6, 0.3, 8, 32]} />
          <meshStandardMaterial
            color={borderColor}
            emissive={borderColor}
            emissiveIntensity={isLowOxygen ? 0.8 : 0.1}
          />
        </mesh>

        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <mesh key={i} position={[Math.cos((i * Math.PI) / 4) * 6, -1, Math.sin((i * Math.PI) / 4) * 6]}>
            <cylinderGeometry args={[0.15, 0.15, 4, 8]} />
            <meshStandardMaterial color="#555" />
          </mesh>
        ))}

        <mesh position={[0, -3, 0]}>
          <cylinderGeometry args={[6, 6, 0.2, 8]} />
          <meshStandardMaterial color="#4a7b9a" transparent opacity={0.4} />
        </mesh>

        <Text
          position={[0, 3.5, 0]}
          fontSize={1.2}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {cage.name}
        </Text>

        <Text
          position={[0, 2.3, 0]}
          fontSize={0.6}
          color="#88ddff"
          anchorX="center"
          anchorY="middle"
        >
          {cage.species}
        </Text>

        <Text
          position={[0, -4.5, 0]}
          fontSize={0.5}
          color="#aaffaa"
          anchorX="center"
          anchorY="middle"
        >
          {Math.round((cage.stock / cage.capacity) * 100)}%
        </Text>

        {isLowOxygen && (
          <Text
            position={[0, 4.5, 0]}
            fontSize={0.5}
            color="#ff4444"
            anchorX="center"
            anchorY="middle"
          >
            LOW O2: {cage.waterQuality.dissolvedOxygen.toFixed(1)}
          </Text>
        )}
      </Float>

      {isLowOxygen && <Bubbles count={80} />}
    </group>
  );
}
