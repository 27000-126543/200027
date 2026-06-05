import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import type { MonitorStation as MonitorStationType } from '../../types';

interface MonitorStationProps {
  station: MonitorStationType;
  isSelected: boolean;
  onClick: () => void;
}

export default function MonitorStation({ station, isSelected, onClick }: MonitorStationProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (lightRef.current && station.redTideAlert) {
      const material = lightRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 5) * 0.5;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[station.position.x, -15, station.position.z]}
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
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[3, 4, 2, 8]} />
        <meshStandardMaterial color="#334455" />
      </mesh>

      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[2, 2.5, 3, 8]} />
        <meshStandardMaterial color="#2a3a4a" />
      </mesh>

      <mesh position={[0, 4, 0]}>
        <sphereGeometry args={[1.5, 16, 16]} />
        <meshStandardMaterial
          color={isSelected ? '#44aaff' : '#336699'}
          transparent
          opacity={0.8}
        />
      </mesh>

      <mesh ref={lightRef} position={[0, 5.5, 0]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial
          color={station.redTideAlert ? '#ff4444' : '#44ff44'}
          emissive={station.redTideAlert ? '#ff4444' : '#44ff44'}
          emissiveIntensity={station.redTideAlert ? 0.8 : 0.3}
        />
      </mesh>

      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI) / 2) * 3,
            -1,
            Math.sin((i * Math.PI) / 2) * 3
          ]}
        >
          <cylinderGeometry args={[0.2, 0.3, 3, 8]} />
          <meshStandardMaterial color="#445566" />
        </mesh>
      ))}

      <Text
        position={[0, 8, 0]}
        fontSize={1}
        color="#aaccff"
        anchorX="center"
        anchorY="middle"
      >
        {station.name}
      </Text>
    </group>
  );
}
