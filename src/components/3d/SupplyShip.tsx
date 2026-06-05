import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { SupplyShip as SupplyShipType } from '../../types';

interface SupplyShipProps {
  ship: SupplyShipType;
  showRoute: boolean;
}

export default function SupplyShip({ ship, showRoute }: SupplyShipProps) {
  const groupRef = useRef<THREE.Group>(null);

  const routePoints = useMemo(
    () => ship.route.map((p) => [p.x, 0.3, p.z] as [number, number, number]),
    [ship.route]
  );

  useFrame(() => {
    if (groupRef.current && ship.route.length > 1) {
      const currentIdx = ship.route.findIndex(
        (p) => Math.abs(p.x - ship.position.x) < 2 && Math.abs(p.z - ship.position.z) < 2
      );
      const nextIdx = currentIdx < ship.route.length - 1 ? currentIdx + 1 : 0;
      const target = ship.route[nextIdx];
      if (target) {
        const dx = target.x - ship.position.x;
        const dz = target.z - ship.position.z;
        groupRef.current.rotation.y = Math.atan2(dx, dz);
      }
    }
  });

  return (
    <group>
      {showRoute && ship.status === 'transit' && routePoints.length > 1 && (
        <Line
          points={routePoints}
          color="#22c55e"
          lineWidth={2}
          dashed
          dashSize={2}
          gapSize={1}
        />
      )}

      <group ref={groupRef} position={[ship.position.x, 0.5, ship.position.z]}>
        <Float speed={0.8} floatIntensity={0.2}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[2, 2.5, 10, 6]} />
            <meshStandardMaterial color="#3d6b4f" />
          </mesh>

          <mesh position={[0, 1, 2]}>
            <boxGeometry args={[3, 2, 4]} />
            <meshStandardMaterial color="#4a7a5c" />
          </mesh>

          <mesh position={[0, 2.5, 2]}>
            <boxGeometry args={[2, 1, 2]} />
            <meshStandardMaterial color="#2d5a3f" />
          </mesh>
        </Float>

        <Text
          position={[0, 5, 0]}
          fontSize={0.7}
          color="#bbffbb"
          anchorX="center"
          anchorY="middle"
        >
          {ship.name}
        </Text>

        <Text
          position={[0, 4, 0]}
          fontSize={0.4}
          color="#88cc88"
          anchorX="center"
          anchorY="middle"
        >
          {ship.status === 'transit' ? '补给中' : '待命'} {Math.round((ship.cargo / ship.capacity) * 100)}%
        </Text>
      </group>
    </group>
  );
}
