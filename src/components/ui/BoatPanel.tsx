import { X, Navigation, Package, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';

export default function BoatPanel() {
  const { selectedBoatId, fishingBoats, setSelectedBoat, confirmBoatRoute } = useStore();
  const boat = fishingBoats.find((b) => b.id === selectedBoatId);

  if (!boat) return null;

  const formatTime = (date: Date) => {
    const hours = Math.floor((date.getTime() - Date.now()) / 3600000);
    return `${Math.max(0, Math.floor(hours))}小时后`;
  };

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
            {boat.name}
            <span
              className={`px-2 py-0.5 text-xs rounded-full ${
                boat.routeConfirmed
                  ? 'bg-green-500/20 text-green-400'
                  : 'bg-amber-500/20 text-amber-400'
              }`}
            >
              {boat.routeConfirmed ? '已确认航线' : '待确认'}
            </span>
          </h3>
        </div>
        <button
          onClick={() => setSelectedBoat(null)}
          className="p-1 hover:bg-slate-700 rounded transition-colors"
        >
          <X size={18} className="text-slate-400" />
        </button>
      </div>

      <div className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-slate-800/50 rounded-lg">
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <Navigation size={12} />
              航向
            </p>
            <p className="text-xl font-bold text-white">{Math.round(boat.heading)}°</p>
          </div>
          <div className="p-3 bg-slate-800/50 rounded-lg">
            <p className="text-xs text-slate-400">航速</p>
            <p className="text-xl font-bold text-cyan-400">
              {boat.speed}
              <span className="text-sm font-normal text-slate-500">节</span>
            </p>
          </div>
        </div>

        <div className="p-3 bg-slate-800/50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <Package size={12} />
              捕捞舱满载率
            </p>
            <p className="text-sm font-bold text-white">
              {Math.round(boat.holdFillRate * 100)}%
            </p>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all"
              style={{ width: `${boat.holdFillRate * 100}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {Math.round(boat.holdFillRate * boat.holdCapacity).toLocaleString()} /{' '}
            {boat.holdCapacity.toLocaleString()} kg
          </p>
        </div>

        <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-slate-400" />
            <span className="text-sm text-slate-300">预计返港</span>
          </div>
          <span className="text-sm text-cyan-400 font-medium">
            {formatTime(boat.estimatedReturn)}
          </span>
        </div>

        {!boat.routeConfirmed && (
          <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-xs text-blue-400 font-medium mb-2">推荐航线</p>
            <p className="text-xs text-blue-300/70 mb-3">
              系统根据鱼群密度热力图自动推荐最佳捕捞航线
            </p>
            <button
              onClick={() => confirmBoatRoute(boat.id)}
              className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle size={16} />
              一键确认执行
            </button>
          </div>
        )}

        {boat.routeConfirmed && boat.recommendedRoute.length > 0 && (
          <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
            <p className="text-xs text-green-400 font-medium mb-2">航线信息</p>
            <div className="text-xs text-green-300/70">
              <p>航线点数: {boat.recommendedRoute.length} 个航点</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
