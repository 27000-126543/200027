export interface Cage {
  id: string;
  name: string;
  species: string;
  stock: number;
  capacity: number;
  lastFeedTime: Date;
  waterQuality: {
    dissolvedOxygen: number;
    temperature: number;
    salinity: number;
  };
  position: { x: number; z: number };
  aerationActive: boolean;
  mortality7d: number[];
  feedConsumption7d: number[];
  expectedMatureDate: Date;
  batchId: string;
}

export interface FishingBoat {
  id: string;
  name: string;
  heading: number;
  speed: number;
  holdCapacity: number;
  holdFillRate: number;
  estimatedReturn: Date;
  position: { x: number; z: number };
  recommendedRoute: { x: number; z: number }[];
  routeConfirmed: boolean;
}

export interface MonitorStation {
  id: string;
  name: string;
  position: { x: number; z: number };
  sensors: {
    waterTemp: number;
    pH: number;
    turbidity: number;
    redTideDensity: number;
  };
  redTideAlert: boolean;
}

export interface HeatmapCell {
  x: number;
  z: number;
  density: number;
}

export interface SupplyShip {
  id: string;
  name: string;
  position: { x: number; z: number };
  cargo: number;
  capacity: number;
  route: { x: number; z: number }[];
  status: 'idle' | 'transit' | 'unloading';
}

export interface Alert {
  id: string;
  type: 'dissolved_oxygen' | 'red_tide' | 'maturity' | 'feed_shortage';
  level: 'warning' | 'danger';
  message: string;
  timestamp: Date;
  targetId: string;
  resolved: boolean;
}

export interface FeedLog {
  id: string;
  cageId: string;
  cageName: string;
  timestamp: Date;
  amount: number;
}
