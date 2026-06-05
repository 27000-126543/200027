import { X, Droplets, Thermometer, Scale, Calendar, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import MortalityChart from '../charts/MortalityChart';
import FeedChart from '../charts/FeedChart';

export default function CagePanel() {
  const { selectedCageId, cages, setSelectedCage } = useStore();
  const cage = cages.find((c) => c.id === selectedCageId);

  if (!cage) return null;

  const formatTime = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / 3600000);
    return hours > 0 ? `${hours}小时前` : '刚刚';
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' });
  };

  const isMaturityWarning = cage.expectedMatureDate.getTime() < Date.now() + 10 * 24 * 3600000;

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
            {cage.name}
            {cage.aerationActive && (
              <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full animate-pulse">
                曝气中
              </span>
            )}
          </h3>
          <p className="text-sm text-slate-400">{cage.species}</p>
        </div>
        <button
          onClick={() => setSelectedCage(null)}
          className="p-1 hover:bg-slate-700 rounded transition-colors"
        >
          <X size={18} className="text-slate-400" />
        </button>
      </div>

      <div className="p-4 space-y-4 max-h-[calc(100vh-100px)] overflow-y-auto">
        {isMaturityWarning && (
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-start gap-2">
            <AlertTriangle size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs text-amber-400 font-medium">生长预警</p>
              <p className="text-xs text-amber-300/70 mt-1">
                预计成熟日期可能超出市场旺季，建议调整捕捞计划
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-slate-800/50 rounded-lg">
            <p className="text-xs text-slate-400">存养量</p>
            <p className="text-xl font-bold text-white">
              {cage.stock.toLocaleString()}
              <span className="text-sm text-slate-500 font-normal">
                /{cage.capacity.toLocaleString()}
              </span>
            </p>
          </div>
          <div className="p-3 bg-slate-800/50 rounded-lg">
            <p className="text-xs text-slate-400">养殖密度</p>
            <p className="text-xl font-bold text-cyan-400">
              {Math.round((cage.stock / cage.capacity) * 100)}%
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-slate-300 flex items-center gap-2">
            <Droplets size={14} />
            水质参数
          </h4>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 bg-slate-800/50 rounded-lg text-center">
              <p className="text-xs text-slate-400">溶解氧</p>
              <p
                className={`text-lg font-bold ${
                  cage.waterQuality.dissolvedOxygen < 3 ? 'text-red-400' : 'text-cyan-400'
                }`}
              >
                {cage.waterQuality.dissolvedOxygen.toFixed(1)}
                <span className="text-xs font-normal">mg/L</span>
              </p>
            </div>
            <div className="p-2 bg-slate-800/50 rounded-lg text-center">
              <p className="text-xs text-slate-400">温度</p>
              <p className="text-lg font-bold text-orange-400">
                {cage.waterQuality.temperature.toFixed(1)}
                <span className="text-xs font-normal">°C</span>
              </p>
            </div>
            <div className="p-2 bg-slate-800/50 rounded-lg text-center">
              <p className="text-xs text-slate-400">盐度</p>
              <p className="text-lg font-bold text-green-400">
                {cage.waterQuality.salinity.toFixed(1)}
                <span className="text-xs font-normal">‰</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-slate-400" />
            <span className="text-sm text-slate-300">上次投喂</span>
          </div>
          <span className="text-sm text-slate-400">{formatTime(cage.lastFeedTime)}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
          <div className="flex items-center gap-2">
            <Thermometer size={16} className="text-slate-400" />
            <span className="text-sm text-slate-300">预计成熟</span>
          </div>
          <span
            className={`text-sm font-medium ${
              isMaturityWarning ? 'text-amber-400' : 'text-slate-400'
            }`}
          >
            {formatDate(cage.expectedMatureDate)}
          </span>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-slate-300">近7天死亡率统计</h4>
          <div className="p-2 bg-slate-800/30 rounded-lg">
            <MortalityChart data={cage.mortality7d} />
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-slate-300">饲料消耗曲线</h4>
          <div className="p-2 bg-slate-800/30 rounded-lg">
            <FeedChart data={cage.feedConsumption7d} />
          </div>
        </div>

        <div className="p-3 bg-slate-800/50 rounded-lg">
          <p className="text-xs text-slate-400">批次编号</p>
          <p className="text-sm text-cyan-400 font-mono">{cage.batchId}</p>
        </div>
      </div>
    </motion.div>
  );
}
