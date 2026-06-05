import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import OceanScene from '../components/3d/OceanScene';
import CagePanel from '../components/ui/CagePanel';
import BoatPanel from '../components/ui/BoatPanel';
import StationPanel from '../components/ui/StationPanel';
import AlertCenter from '../components/ui/AlertCenter';
import ControlPanel from '../components/ui/ControlPanel';

export default function Home() {
  const { selectedCageId, selectedBoatId, selectedStationId, startSimulation, setSelectedCage, setSelectedBoat, setSelectedStation, cages, fishingBoats, monitorStations } = useStore();

  useEffect(() => {
    const stopSimulation = startSimulation();
    return () => stopSimulation();
  }, [startSimulation]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-950">
      <OceanScene />

      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <h1 className="text-2xl font-bold text-white drop-shadow-lg flex items-center gap-3 justify-center">
          <span className="text-3xl">🌊</span>
          3D智慧海洋牧场生态监测与养殖调度可视化平台
        </h1>
        <p className="text-center text-sm text-slate-400 mt-1">
          点击3D场景中的网箱、船只或监测站查看详情 | 使用下方快捷按钮直接选择
        </p>
      </div>

      <ControlPanel />
      <AlertCenter />

      <AnimatePresence>
        {selectedCageId && <CagePanel key={selectedCageId} />}
        {selectedBoatId && <BoatPanel key={selectedBoatId} />}
        {selectedStationId && <StationPanel key={selectedStationId} />}
      </AnimatePresence>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
        <div className="flex items-center gap-3 px-4 py-2 bg-slate-900/80 backdrop-blur-md rounded-full border border-slate-700/50">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="text-xs text-cyan-400 font-medium">网箱:</span>
            {cages.map((cage) => (
              <button
                key={cage.id}
                onClick={() => setSelectedCage(selectedCageId === cage.id ? null : cage.id)}
                className={`px-2 py-0.5 text-xs rounded transition-colors ${
                  selectedCageId === cage.id
                    ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-500/50'
                    : cage.waterQuality.dissolvedOxygen < 3
                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {cage.name}
              </button>
            ))}
          </div>

          <div className="w-px h-4 bg-slate-600" />

          <div className="flex items-center gap-1.5 mr-2">
            <span className="text-xs text-blue-400 font-medium">船只:</span>
            {fishingBoats.map((boat) => (
              <button
                key={boat.id}
                onClick={() => setSelectedBoat(selectedBoatId === boat.id ? null : boat.id)}
                className={`px-2 py-0.5 text-xs rounded transition-colors ${
                  selectedBoatId === boat.id
                    ? 'bg-blue-500/30 text-blue-300 border border-blue-500/50'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {boat.name}
              </button>
            ))}
          </div>

          <div className="w-px h-4 bg-slate-600" />

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-amber-400 font-medium">监测站:</span>
            {monitorStations.map((station) => (
              <button
                key={station.id}
                onClick={() => setSelectedStation(selectedStationId === station.id ? null : station.id)}
                className={`px-2 py-0.5 text-xs rounded transition-colors ${
                  selectedStationId === station.id
                    ? 'bg-amber-500/30 text-amber-300 border border-amber-500/50'
                    : station.redTideAlert
                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {station.name.replace('海底监测站-', '')}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
