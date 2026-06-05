import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { FishingBoat as FishingBoatType } from '../../types';

interface FishingBoatProps {
  boat: FishingBoatType;
  isSelected: boolean;
  showRoute: boolean;
  onClick: () => void;
}

export default function FishingBoat({ boat, isSelected, showRoute, onClick }: FishingBoatProps) {
  const groupRef = useRef<THREE.Group>(null);

  const routePoints = useMemo(
    () => boat.recommendedRoute.map((p) => [p.x, 0.5, p.z] as [number, number, number]),
    [boat.recommendedRoute]
  );

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = (boat.heading * Math.PI) / 180;
    }
  });

  return (
    <group>
      {showRoute && routePoints.length > 1 && (
        <Line
          points={routePoints}
          color={boat.routeConfirmed ? '#3b82f6' : '#60a5fa'}
          lineWidth={boat.routeConfirmed ? 3 : 2}
          dashed={!boat.routeConfirmed}
          dashSize={boat.routeConfirmed ? undefined : 2}
          gapSize={boat.routeConfirmed ? undefined : 1}
        />
      )}

      <group
        ref={groupRef}
        position={[boat.position.x, 1, boat.position.z]}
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
        <Float speed={1} floatIntensity={0.3}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.5, 2, 8, 6]} />
            <meshStandardMaterial color={isSelected ? '#44aaff' : '#666666'} />
          </mesh>

          <mesh position={[0, 1.5, 1]}>
            <boxGeometry args={[2, 1.5, 2.5]} />
            <meshStandardMaterial color="#555555" />
          </mesh>

          <mesh position={[0, 3, 1]}>
            <boxGeometry args={[1.2, 1, 1.5]} />
            <meshStandardMaterial color="#444444" />
          </mesh>

          <mesh position={[0, 4.5, 1]}>
            <cylinderGeometry args={[0.1, 0.1, 2, 8]} />
            <meshStandardMaterial color="#888888" />
          </mesh>

          <mesh position={[0, 5.5, 1]}>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial
              color={boat.routeConfirmed ? '#44ff44' : '#ffaa44'}
              emissive={boat.routeConfirmed ? '#44ff44' : '#ffaa44'}
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>

        <Text
          position={[0, 7, 0]}
          fontSize={0.8}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {boat.name}
        </Text>

        <Text
          position={[0, 6, 0]}
          fontSize={0.45}
          color={boat.routeConfirmed ? '#44ff44' : '#ffaa44'}
          anchorX="center"
          anchorY="middle"
        >
          {boat.routeConfirmed ? '已确认' : '待确认'}
        </Text>
      </group>
    </group>
  );
}
