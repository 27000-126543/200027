import { X, Thermometer, Droplets, Waves, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';

export default function StationPanel() {
  const { selectedStationId, monitorStations, setSelectedStation } = useStore();
  const station = monitorStations.find((s) => s.id === selectedStationId);

  if (!station) return null;

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      className="absolute right-4 top-4 w-80 bg-slate-900/90 backdrop-blur-md rounded-xl border border-slate-700/50 shadow-2xl overflow-hidden z-10"
    >
      <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            {station.name}
            {station.redTideAlert && (
              <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full animate-pulse">
                赤潮预警
              </span>
            )}
          </h3>
        </div>
        <button
          onClick={() => setSelectedStation(null)}
          className="p-1 hover:bg-slate-700 rounded transition-colors"
        >
          <X size={18} className="text-slate-400" />
        </button>
      </div>

      <div className="p-4 space-y-4">
        {station.redTideAlert && (
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertTriangle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-red-400 font-medium">赤潮生物密度超标</p>
                <p className="text-xs text-red-300/70 mt-1">
                  系统已自动生成隔离方案，请通知邻近养殖区提前收网
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-slate-300">传感器数据</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-slate-800/50 rounded-lg">
              <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
                <Thermometer size={12} />
                水温
              </p>
              <p className="text-xl font-bold text-orange-400">
                {station.sensors.waterTemp.toFixed(1)}
                <span className="text-sm font-normal">°C</span>
              </p>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg">
              <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
                <Droplets size={12} />
                pH值
              </p>
              <p className="text-xl font-bold text-cyan-400">
                {station.sensors.pH.toFixed(1)}
              </p>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg">
              <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
                <Waves size={12} />
                浊度
              </p>
              <p className="text-xl font-bold text-amber-400">
                {station.sensors.turbidity.toFixed(1)}
                <span className="text-sm font-normal">NTU</span>
              </p>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg">
              <p className="text-xs text-slate-400 flex items-center gap-1 mb-1">
                <AlertTriangle size={12} />
                赤潮密度
              </p>
              <p
                className={`text-xl font-bold ${
                  station.sensors.redTideDensity > 500 ? 'text-red-400' : 'text-green-400'
                }`}
              >
                {Math.round(station.sensors.redTideDensity)}
                <span className="text-sm font-normal">cells/L</span>
              </p>
            </div>
          </div>
        </div>

        <div className="p-3 bg-slate-800/50 rounded-lg">
          <p className="text-xs text-slate-400 mb-2">位置坐标</p>
          <p className="text-sm text-slate-300 font-mono">
            X: {station.position.x}, Z: {station.position.z}
          </p>
        </div>

        {station.redTideAlert && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <p className="text-xs text-amber-400 font-medium mb-2">隔离方案建议</p>
            <ul className="text-xs text-amber-300/70 space-y-1">
              <li>• 通知附近30公里内养殖区启动应急响应</li>
              <li>• 建议捕捞船只转移至安全海域作业</li>
              <li>• 增加该区域监测频率至每30分钟一次</li>
              <li>• 启动应急收网预案，优先收获成熟海产品</li>
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}
