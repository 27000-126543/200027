import { create } from 'zustand';
import type { Cage, FishingBoat, MonitorStation, SupplyShip, Alert, FeedLog, HeatmapCell } from '../types';
import { mockCages, mockFishingBoats, mockMonitorStations, mockSupplyShips, mockAlerts, mockFeedLogs, generateHeatmapData } from '../data/mockData';

interface AppState {
  cages: Cage[];
  fishingBoats: FishingBoat[];
  monitorStations: MonitorStation[];
  supplyShips: SupplyShip[];
  alerts: Alert[];
  feedLogs: FeedLog[];
  heatmapData: HeatmapCell[];
  selectedCageId: string | null;
  selectedBoatId: string | null;
  selectedStationId: string | null;
  showHeatmap: boolean;
  showRoutes: boolean;

  setSelectedCage: (id: string | null) => void;
  setSelectedBoat: (id: string | null) => void;
  setSelectedStation: (id: string | null) => void;
  toggleHeatmap: () => void;
  toggleRoutes: () => void;

  resolveAlert: (alertId: string) => void;
  confirmBoatRoute: (boatId: string) => void;
  triggerAeration: (cageId: string, active: boolean) => void;
  addFeedLog: (cageId: string, cageName: string, amount: number) => void;

  startSimulation: () => () => void;
}

export const useStore = create<AppState>((set, get) => ({
  cages: mockCages,
  fishingBoats: mockFishingBoats,
  monitorStations: mockMonitorStations,
  supplyShips: mockSupplyShips,
  alerts: mockAlerts,
  feedLogs: mockFeedLogs,
  heatmapData: generateHeatmapData(),
  selectedCageId: null,
  selectedBoatId: null,
  selectedStationId: null,
  showHeatmap: true,
  showRoutes: true,

  setSelectedCage: (id) => set({ selectedCageId: id }),
  setSelectedBoat: (id) => set({ selectedBoatId: id }),
  setSelectedStation: (id) => set({ selectedStationId: id }),
  toggleHeatmap: () => set((state) => ({ showHeatmap: !state.showHeatmap })),
  toggleRoutes: () => set((state) => ({ showRoutes: !state.showRoutes })),

  resolveAlert: (alertId) =>
    set((state) => ({
      alerts: state.alerts.map((a) => (a.id === alertId ? { ...a, resolved: true } : a))
    })),

  confirmBoatRoute: (boatId) =>
    set((state) => ({
      fishingBoats: state.fishingBoats.map((b) =>
        b.id === boatId ? { ...b, routeConfirmed: true } : b
      )
    })),

  triggerAeration: (cageId, active) =>
    set((state) => ({
      cages: state.cages.map((c) => (c.id === cageId ? { ...c, aerationActive: active } : c))
    })),

  addFeedLog: (cageId, cageName, amount) =>
    set((state) => ({
      feedLogs: [
        ...state.feedLogs,
        {
          id: `log-${Date.now()}`,
          cageId,
          cageName,
          timestamp: new Date(),
          amount
        }
      ]
    })),

  startSimulation: () => {
    let tick = 0;

    const interval = setInterval(() => {
      tick++;
      const state = get();
      const { cages, fishingBoats, monitorStations, supplyShips } = state;

      set({
        cages: cages.map((cage) => {
          let newDO = cage.waterQuality.dissolvedOxygen;
          if (cage.id === 'cage-3') {
            newDO = 2.2 + Math.sin(tick * 0.05) * 0.6 + Math.random() * 0.2;
            newDO = Math.max(1.5, Math.min(4.0, newDO));
          } else {
            newDO = newDO + (Math.random() - 0.48) * 0.15;
            newDO = Math.max(3.5, Math.min(9.0, newDO));
          }

          const aerationActive = newDO < 3;

          if (aerationActive && !cage.aerationActive) {
            const newAlert: Alert = {
              id: `alert-do-${Date.now()}-${cage.id}`,
              type: 'dissolved_oxygen',
              level: 'danger',
              message: `${cage.name} 网箱溶解氧过低(${newDO.toFixed(1)}mg/L)，已自动启动底层曝气装置`,
              timestamp: new Date(),
              targetId: cage.id,
              resolved: false
            };
            setTimeout(() => {
              set((s) => ({ alerts: [newAlert, ...s.alerts] }));
            }, 0);
          }

          if (!aerationActive && cage.aerationActive) {
            const resolveAlert: Alert = {
              id: `alert-do-resolved-${Date.now()}-${cage.id}`,
              type: 'dissolved_oxygen',
              level: 'warning',
              message: `${cage.name} 网箱溶解氧已恢复正常(${newDO.toFixed(1)}mg/L)，曝气装置已停止`,
              timestamp: new Date(),
              targetId: cage.id,
              resolved: false
            };
            setTimeout(() => {
              set((s) => ({ alerts: [resolveAlert, ...s.alerts] }));
            }, 0);
          }

          return {
            ...cage,
            waterQuality: {
              dissolvedOxygen: Math.round(newDO * 10) / 10,
              temperature: Math.round((cage.waterQuality.temperature + (Math.random() - 0.5) * 0.08) * 10) / 10,
              salinity: Math.round((cage.waterQuality.salinity + (Math.random() - 0.5) * 0.05) * 10) / 10
            },
            aerationActive
          };
        })
      });

      set({
        fishingBoats: fishingBoats.map((boat) => {
          if (!boat.routeConfirmed || boat.recommendedRoute.length < 2) return boat;

          const target = boat.recommendedRoute[0];
          const dx = target.x - boat.position.x;
          const dz = target.z - boat.position.z;
          const dist = Math.sqrt(dx * dx + dz * dz);

          if (dist > 60) {
            const speed = boat.speed * 0.04;
            const ratio = Math.min(speed / dist, 1);
            return {
              ...boat,
              position: {
                x: boat.position.x + dx * ratio,
                z: boat.position.z + dz * ratio
              },
              heading: Math.atan2(dx, dz) * (180 / Math.PI),
              holdFillRate: Math.min(1, boat.holdFillRate + 0.0005)
            };
          }

          return {
            ...boat,
            holdFillRate: Math.min(1, boat.holdFillRate + 0.001)
          };
        })
      });

      set({
        monitorStations: monitorStations.map((station) => {
          let newRedTide = station.sensors.redTideDensity;
          if (station.id === 'station-2') {
            newRedTide = 700 + Math.sin(tick * 0.03) * 200 + Math.random() * 100;
            newRedTide = Math.max(400, Math.min(1200, newRedTide));
          } else {
            newRedTide = newRedTide + (Math.random() - 0.5) * 30;
            newRedTide = Math.max(50, Math.min(400, newRedTide));
          }

          const redTideAlert = newRedTide > 500;

          return {
            ...station,
            sensors: {
              redTideDensity: Math.round(newRedTide),
              waterTemp: Math.round((station.sensors.waterTemp + (Math.random() - 0.5) * 0.1) * 10) / 10,
              pH: Math.round((station.sensors.pH + (Math.random() - 0.5) * 0.02) * 10) / 10,
              turbidity: Math.round((station.sensors.turbidity + (Math.random() - 0.5) * 0.5) * 10) / 10
            },
            redTideAlert
          };
        })
      });

      set({
        supplyShips: supplyShips.map((ship) => {
          if (ship.status !== 'transit' || ship.route.length < 2) return ship;

          const target = ship.route.find(
            (p) => {
              const dx = Math.abs(p.x - ship.position.x);
              const dz = Math.abs(p.z - ship.position.z);
              return dx > 1 || dz > 1;
            }
          );

          if (!target) {
            return { ...ship, status: 'idle' as const, route: [] };
          }

          const dx = target.x - ship.position.x;
          const dz = target.z - ship.position.z;
          const dist = Math.sqrt(dx * dx + dz * dz);

          if (dist < 1) {
            const cage = get().cages.find(
              (c) => Math.abs(c.position.x - target.x) < 5 && Math.abs(c.position.z - target.z) < 5
            );
            if (cage) {
              get().addFeedLog(cage.id, cage.name, 500);
            }
            return ship;
          }

          const speed = 8 * 0.03;
          const ratio = Math.min(speed / dist, 1);

          return {
            ...ship,
            position: {
              x: ship.position.x + dx * ratio,
              z: ship.position.z + dz * ratio
            }
          };
        })
      });

      if (tick % 20 === 0) {
        set({
          heatmapData: generateHeatmapData()
        });
      }
    }, 500);

    return () => clearInterval(interval);
  }
}));
