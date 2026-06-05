import { Text } from '@react-three/drei';

export default function ControlCenter() {
  return (
    <group position={[0, 0, 0]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[15, 18, 2, 16]} />
        <meshStandardMaterial color="#2a3a4a" />
      </mesh>

      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[12, 14, 4, 16]} />
        <meshStandardMaterial color="#3a4a5a" />
      </mesh>

      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI) / 4) * 10,
            4,
            Math.sin((i * Math.PI) / 4) * 10
          ]}
        >
          <boxGeometry args={[3, 5, 2]} />
          <meshStandardMaterial
            color="#4488ff"
            emissive="#4488ff"
            emissiveIntensity={0.3}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}

      <mesh position={[0, 5, 0]}>
        <cylinderGeometry args={[8, 10, 2, 16]} />
        <meshStandardMaterial color="#4a5a6a" />
      </mesh>

      <mesh position={[0, 7, 0]}>
        <sphereGeometry args={[5, 32, 32]} />
        <meshStandardMaterial
          color="#0088cc"
          emissive="#0066aa"
          emissiveIntensity={0.4}
          transparent
          opacity={0.6}
        />
      </mesh>

      <mesh position={[0, 12, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 8, 8]} />
        <meshStandardMaterial color="#555555" />
      </mesh>

      <mesh position={[0, 17, 0]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color="#00ff88"
          emissive="#00ff88"
          emissiveIntensity={0.8}
        />
      </mesh>

      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI) / 2 + Math.PI / 4) * 18,
            1,
            Math.sin((i * Math.PI) / 2 + Math.PI / 4) * 18
          ]}
        >
          <cylinderGeometry args={[1, 1.5, 10, 8]} />
          <meshStandardMaterial color="#666666" />
        </mesh>
      ))}

      <Text
        position={[0, 19, 0]}
        fontSize={2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        岸基综合管控中心
      </Text>
    </group>
  );
}
