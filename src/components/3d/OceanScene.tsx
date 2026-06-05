import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sky, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';
import Cage from './Cage';
import FishingBoat from './FishingBoat';
import MonitorStation from './MonitorStation';
import SupplyShip from './SupplyShip';
import ControlCenter from './ControlCenter';
import Heatmap from './Heatmap';
import RedTideEffect from './RedTideEffect';

function OceanFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -20, 0]}>
      <planeGeometry args={[500, 500, 50, 50]} />
      <meshStandardMaterial color="#1a3a2a" />
    </mesh>
  );
}

function OceanWater() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const geometry = meshRef.current.geometry as THREE.PlaneGeometry;
      const positions = geometry.attributes.position;

      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const z = positions.getZ(i);
        const y =
          Math.sin(x * 0.05 + state.clock.elapsedTime * 0.5) * 0.3 +
          Math.cos(z * 0.05 + state.clock.elapsedTime * 0.3) * 0.3;
        positions.setY(i, y);
      }
      positions.needsUpdate = true;
      geometry.computeVertexNormals();
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[500, 500, 100, 100]} />
      <meshStandardMaterial
        color="#0a2a4a"
        transparent
        opacity={0.7}
        side={THREE.DoubleSide}
        metalness={0.3}
        roughness={0.2}
      />
    </mesh>
  );
}

function SceneContent() {
  const {
    cages,
    fishingBoats,
    monitorStations,
    supplyShips,
    heatmapData,
    selectedCageId,
    selectedBoatId,
    selectedStationId,
    showHeatmap,
    showRoutes,
    setSelectedCage,
    setSelectedBoat,
    setSelectedStation
  } = useStore();

  const redTideStations = monitorStations.filter((s) => s.redTideAlert);

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[50, 50, 50]} intensity={1} castShadow />
      <pointLight position={[0, 20, 0]} intensity={0.5} color="#88ccff" />

      <Sky sunPosition={[100, 50, 100]} turbidity={8} rayleigh={2} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

      <OceanFloor />
      <OceanWater />

      {showHeatmap && <Heatmap data={heatmapData} />}

      {redTideStations.map((station) => (
        <RedTideEffect
          key={`redtide-${station.id}`}
          position={[station.position.x, 0.2, station.position.z]}
          radius={30}
        />
      ))}

      <ControlCenter />

      {cages.map((cage) => (
        <Cage
          key={cage.id}
          cage={cage}
          isSelected={selectedCageId === cage.id}
          onClick={() => setSelectedCage(cage.id)}
        />
      ))}

      {fishingBoats.map((boat) => (
        <FishingBoat
          key={boat.id}
          boat={boat}
          isSelected={selectedBoatId === boat.id}
          showRoute={showRoutes}
          onClick={() => setSelectedBoat(boat.id)}
        />
      ))}

      {monitorStations.map((station) => (
        <MonitorStation
          key={station.id}
          station={station}
          isSelected={selectedStationId === station.id}
          onClick={() => setSelectedStation(station.id)}
        />
      ))}

      {supplyShips.map((ship) => (
        <SupplyShip key={ship.id} ship={ship} showRoute={showRoutes} />
      ))}

      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={20}
        maxDistance={200}
        maxPolarAngle={Math.PI / 2 - 0.1}
      />

      <fog attach="fog" args={['#0a1a2a', 80, 200]} />
    </>
  );
}

export default function OceanScene() {
  return (
    <Canvas
      camera={{ position: [0, 60, 80], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: '#0a1a2a' }}
    >
      <SceneContent />
    </Canvas>
  );
}
