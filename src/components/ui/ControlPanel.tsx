import { useState } from 'react';
import {
  Layers,
  MapPin,
  Download,
  BarChart3,
  Settings,
  ChevronRight,
  Ship,
  Fish,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { exportToExcel } from '../../utils/excelExport';

export default function ControlPanel() {
  const [isExpanded, setIsExpanded] = useState(true);
  const { showHeatmap, showRoutes, toggleHeatmap, toggleRoutes, cages } = useStore();

  const totalCages = cages.length;
  const activeAeration = cages.filter((c) => c.aerationActive).length;
  const avgStock = Math.round(
    cages.reduce((sum, c) => sum + c.stock / c.capacity, 0) / cages.length * 100
  );

  return (
    <motion.div
      className="absolute left-4 top-4 z-10"
      initial={false}
      animate={{ width: isExpanded ? 240 : 56 }}
    >
      <div className="bg-slate-900/90 backdrop-blur-md rounded-xl border border-slate-700/50 shadow-2xl overflow-hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full p-4 flex items-center gap-3 hover:bg-slate-800/50 transition-colors"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Settings size={20} className="text-white" />
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex-1 text-left"
              >
                <p className="text-white font-semibold">控制面板</p>
                <p className="text-xs text-slate-400">智慧海洋牧场</p>
              </motion.div>
            )}
          </AnimatePresence>
          <ChevronRight
            size={20}
            className={`text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 border-t border-slate-700/50">
                <p className="text-xs text-slate-400 mb-3">概览统计</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 bg-slate-800/50 rounded-lg text-center">
                    <Fish size={16} className="mx-auto text-cyan-400 mb-1" />
                    <p className="text-lg font-bold text-white">{totalCages}</p>
                    <p className="text-xs text-slate-500">网箱</p>
                  </div>
                  <div className="p-2 bg-slate-800/50 rounded-lg text-center">
                    <Activity size={16} className="mx-auto text-red-400 mb-1" />
                    <p className="text-lg font-bold text-white">{activeAeration}</p>
                    <p className="text-xs text-slate-500">曝气</p>
                  </div>
                  <div className="p-2 bg-slate-800/50 rounded-lg text-center">
                    <Ship size={16} className="mx-auto text-green-400 mb-1" />
                    <p className="text-lg font-bold text-white">{avgStock}%</p>
                    <p className="text-xs text-slate-500">均存</p>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-slate-700/50 space-y-2">
                <p className="text-xs text-slate-400 mb-2">显示选项</p>
                <button
                  onClick={toggleHeatmap}
                  className={`w-full p-3 rounded-lg flex items-center gap-3 transition-colors ${
                    showHeatmap
                      ? 'bg-blue-500/20 border border-blue-500/30'
                      : 'bg-slate-800/50 hover:bg-slate-700/50'
                  }`}
                >
                  <HeatmapIcon active={showHeatmap} />
                  <span
                    className={`text-sm ${showHeatmap ? 'text-blue-400' : 'text-slate-300'}`}
                  >
                    鱼群热力图
                  </span>
                </button>
                <button
                  onClick={toggleRoutes}
                  className={`w-full p-3 rounded-lg flex items-center gap-3 transition-colors ${
                    showRoutes
                      ? 'bg-green-500/20 border border-green-500/30'
                      : 'bg-slate-800/50 hover:bg-slate-700/50'
                  }`}
                >
                  <MapPin
                    size={18}
                    className={showRoutes ? 'text-green-400' : 'text-slate-400'}
                  />
                  <span
                    className={`text-sm ${showRoutes ? 'text-green-400' : 'text-slate-300'}`}
                  >
                    航线显示
                  </span>
                </button>
              </div>

              <div className="p-4 border-t border-slate-700/50 space-y-2">
                <p className="text-xs text-slate-400 mb-2">数据导出</p>
                <button
                  onClick={() => exportToExcel('batch')}
                  className="w-full p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg flex items-center gap-3 transition-colors"
                >
                  <Download size={18} className="text-cyan-400" />
                  <span className="text-sm text-slate-300">按批次导出</span>
                </button>
                <button
                  onClick={() => exportToExcel('month')}
                  className="w-full p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg flex items-center gap-3 transition-colors"
                >
                  <BarChart3 size={18} className="text-cyan-400" />
                  <span className="text-sm text-slate-300">按月导出</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function HeatmapIcon({ active }: { active: boolean }) {
  return (
    <Layers size={18} className={active ? 'text-blue-400' : 'text-slate-400'} />
  );
}
