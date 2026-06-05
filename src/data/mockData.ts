import type { Cage, FishingBoat, MonitorStation, SupplyShip, Alert, FeedLog, HeatmapCell } from '../types';

export const mockCages: Cage[] = [
  {
    id: 'cage-1',
    name: 'WX-001',
    species: '三文鱼',
    stock: 8500,
    capacity: 10000,
    lastFeedTime: new Date(Date.now() - 3600000),
    waterQuality: { dissolvedOxygen: 6.2, temperature: 14.5, salinity: 32.1 },
    position: { x: -40, z: -20 },
    aerationActive: false,
    mortality7d: [0.12, 0.15, 0.08, 0.1, 0.07, 0.09, 0.11],
    feedConsumption7d: [450, 480, 460, 490, 470, 500, 485],
    expectedMatureDate: new Date(Date.now() + 30 * 24 * 3600000),
    batchId: 'BATCH-2026-05'
  },
  {
    id: 'cage-2',
    name: 'WX-002',
    species: '三文鱼',
    stock: 9200,
    capacity: 10000,
    lastFeedTime: new Date(Date.now() - 7200000),
    waterQuality: { dissolvedOxygen: 5.8, temperature: 14.2, salinity: 32.3 },
    position: { x: -20, z: -20 },
    aerationActive: false,
    mortality7d: [0.09, 0.11, 0.07, 0.08, 0.06, 0.08, 0.1],
    feedConsumption7d: [480, 500, 490, 520, 500, 530, 510],
    expectedMatureDate: new Date(Date.now() + 25 * 24 * 3600000),
    batchId: 'BATCH-2026-05'
  },
  {
    id: 'cage-3',
    name: 'WX-003',
    species: '海参',
    stock: 15000,
    capacity: 20000,
    lastFeedTime: new Date(Date.now() - 10800000),
    waterQuality: { dissolvedOxygen: 2.8, temperature: 16.8, salinity: 31.8 },
    position: { x: 0, z: -20 },
    aerationActive: true,
    mortality7d: [0.05, 0.06, 0.04, 0.05, 0.03, 0.04, 0.05],
    feedConsumption7d: [300, 320, 310, 330, 315, 340, 325],
    expectedMatureDate: new Date(Date.now() + 60 * 24 * 3600000),
    batchId: 'BATCH-2026-04'
  },
  {
    id: 'cage-4',
    name: 'WX-004',
    species: '大黄鱼',
    stock: 12000,
    capacity: 15000,
    lastFeedTime: new Date(Date.now() - 5400000),
    waterQuality: { dissolvedOxygen: 7.1, temperature: 18.5, salinity: 30.5 },
    position: { x: 20, z: -20 },
    aerationActive: false,
    mortality7d: [0.08, 0.1, 0.06, 0.07, 0.05, 0.06, 0.08],
    feedConsumption7d: [550, 580, 560, 590, 570, 600, 580],
    expectedMatureDate: new Date(Date.now() - 5 * 24 * 3600000),
    batchId: 'BATCH-2026-03'
  },
  {
    id: 'cage-5',
    name: 'WX-005',
    species: '石斑鱼',
    stock: 6500,
    capacity: 8000,
    lastFeedTime: new Date(Date.now() - 9000000),
    waterQuality: { dissolvedOxygen: 6.5, temperature: 22.3, salinity: 33.2 },
    position: { x: 40, z: -20 },
    aerationActive: false,
    mortality7d: [0.06, 0.08, 0.05, 0.06, 0.04, 0.05, 0.07],
    feedConsumption7d: [400, 420, 410, 430, 415, 440, 425],
    expectedMatureDate: new Date(Date.now() + 45 * 24 * 3600000),
    batchId: 'BATCH-2026-05'
  }
];

export const mockFishingBoats: FishingBoat[] = [
  {
    id: 'boat-1',
    name: '渔政-001',
    heading: 45,
    speed: 12.5,
    holdCapacity: 50000,
    holdFillRate: 0.65,
    estimatedReturn: new Date(Date.now() + 8 * 3600000),
    position: { x: 60, z: 40 },
    recommendedRoute: [
      { x: 60, z: 40 },
      { x: 80, z: 60 },
      { x: 100, z: 80 },
      { x: 80, z: 100 },
      { x: 0, z: 80 }
    ],
    routeConfirmed: false
  },
  {
    id: 'boat-2',
    name: '渔政-002',
    heading: 120,
    speed: 10.8,
    holdCapacity: 40000,
    holdFillRate: 0.42,
    estimatedReturn: new Date(Date.now() + 12 * 3600000),
    position: { x: -60, z: 60 },
    recommendedRoute: [
      { x: -60, z: 60 },
      { x: -80, z: 80 },
      { x: -100, z: 100 },
      { x: -60, z: 120 },
      { x: 0, z: 80 }
    ],
    routeConfirmed: true
  },
  {
    id: 'boat-3',
    name: '渔政-003',
    heading: 270,
    speed: 15.2,
    holdCapacity: 60000,
    holdFillRate: 0.88,
    estimatedReturn: new Date(Date.now() + 3 * 3600000),
    position: { x: 40, z: 100 },
    recommendedRoute: [
      { x: 40, z: 100 },
      { x: 20, z: 90 },
      { x: 0, z: 80 }
    ],
    routeConfirmed: true
  }
];

export const mockMonitorStations: MonitorStation[] = [
  {
    id: 'station-1',
    name: '海底监测站-A',
    position: { x: -50, z: 30 },
    sensors: { waterTemp: 12.5, pH: 8.1, turbidity: 15.2, redTideDensity: 120 },
    redTideAlert: false
  },
  {
    id: 'station-2',
    name: '海底监测站-B',
    position: { x: 50, z: 50 },
    sensors: { waterTemp: 14.2, pH: 7.9, turbidity: 22.8, redTideDensity: 850 },
    redTideAlert: true
  },
  {
    id: 'station-3',
    name: '海底监测站-C',
    position: { x: 0, z: 80 },
    sensors: { waterTemp: 13.8, pH: 8.0, turbidity: 18.5, redTideDensity: 180 },
    redTideAlert: false
  }
];

export const mockSupplyShips: SupplyShip[] = [
  {
    id: 'supply-1',
    name: '补给船-01',
    position: { x: 0, z: 0 },
    cargo: 8500,
    capacity: 10000,
    route: [
      { x: 0, z: 0 },
      { x: -40, z: -20 },
      { x: -20, z: -20 },
      { x: 0, z: -20 }
    ],
    status: 'transit'
  },
  {
    id: 'supply-2',
    name: '补给船-02',
    position: { x: 20, z: 10 },
    cargo: 0,
    capacity: 10000,
    route: [],
    status: 'idle'
  }
];

export const mockAlerts: Alert[] = [
  {
    id: 'alert-1',
    type: 'dissolved_oxygen',
    level: 'danger',
    message: 'WX-003 网箱溶解氧过低(2.8mg/L)，已启动曝气装置',
    timestamp: new Date(Date.now() - 1800000),
    targetId: 'cage-3',
    resolved: false
  },
  {
    id: 'alert-2',
    type: 'red_tide',
    level: 'danger',
    message: '监测站-B检测到赤潮生物密度超标，建议邻近养殖区提前收网',
    timestamp: new Date(Date.now() - 3600000),
    targetId: 'station-2',
    resolved: false
  },
  {
    id: 'alert-3',
    type: 'maturity',
    level: 'warning',
    message: 'WX-004 网箱大黄鱼预计成熟日期超出市场旺季，建议调整捕捞计划',
    timestamp: new Date(Date.now() - 7200000),
    targetId: 'cage-4',
    resolved: false
  }
];

export const mockFeedLogs: FeedLog[] = [
  { id: 'log-1', cageId: 'cage-1', cageName: 'WX-001', timestamp: new Date(Date.now() - 3600000), amount: 485 },
  { id: 'log-2', cageId: 'cage-2', cageName: 'WX-002', timestamp: new Date(Date.now() - 7200000), amount: 510 },
  { id: 'log-3', cageId: 'cage-3', cageName: 'WX-003', timestamp: new Date(Date.now() - 10800000), amount: 325 }
];

export const generateHeatmapData = (): HeatmapCell[] => {
  const data: HeatmapCell[] = [];
  for (let x = -100; x <= 100; x += 10) {
    for (let z = 0; z <= 120; z += 10) {
      const centerX = 80;
      const centerZ = 70;
      const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(z - centerZ, 2));
      const density = Math.max(0, 100 - distance * 0.8 + Math.random() * 20);
      data.push({ x, z, density: Math.min(100, density) });
    }
  }
  return data;
};

export const generateRandomDate = (daysFromNow: number): Date => {
  return new Date(Date.now() + daysFromNow * 24 * 3600000);
};
