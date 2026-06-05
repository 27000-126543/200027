import { useMemo } from 'react';
import * as THREE from 'three';
import type { HeatmapCell } from '../../types';

interface HeatmapProps {
  data: HeatmapCell[];
}

export default function Heatmap({ data }: HeatmapProps) {
  const geometry = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];
    const size = 9;

    data.forEach((cell) => {
      const x = cell.x;
      const z = cell.z;
      const intensity = cell.density / 100;

      positions.push(
        x - size / 2, 0.15, z - size / 2,
        x + size / 2, 0.15, z - size / 2,
        x + size / 2, 0.15, z + size / 2,
        x - size / 2, 0.15, z - size / 2,
        x + size / 2, 0.15, z + size / 2,
        x - size / 2, 0.15, z + size / 2
      );

      let r: number, g: number, b: number;
      if (intensity < 0.33) {
        r = 0;
        g = intensity * 3;
        b = 1 - intensity * 3;
      } else if (intensity < 0.66) {
        const t = (intensity - 0.33) * 3;
        r = t;
        g = 1;
        b = 0;
      } else {
        const t = (intensity - 0.66) * 3;
        r = 1;
        g = 1 - t;
        b = 0;
      }

      for (let i = 0; i < 6; i++) {
        colors.push(r, g, b);
      }
    });

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(positions, 3)
    );
    geo.setAttribute(
      'color',
      new THREE.Float32BufferAttribute(colors, 3)
    );
    return geo;
  }, [data]);

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial
        vertexColors
        transparent
        opacity={0.45}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}
