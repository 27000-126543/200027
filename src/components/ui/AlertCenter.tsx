import { Check, AlertCircle, Waves, Package, Thermometer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';

export default function AlertCenter() {
  const { alerts, resolveAlert } = useStore();
  const unresolvedAlerts = alerts.filter((a) => !a.resolved).slice(0, 5);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'dissolved_oxygen':
      case 'red_tide':
        return <Waves size={16} />;
      case 'maturity':
        return <Thermometer size={16} />;
      case 'feed_shortage':
        return <Package size={16} />;
      default:
        return <AlertCircle size={16} />;
    }
  };

  const getAlertColor = (level: string) => {
    return level === 'danger' ? 'text-red-400' : 'text-amber-400';
  };

  const getAlertBg = (level: string) => {
    return level === 'danger' ? 'bg-red-500/10 border-red-500/30' : 'bg-amber-500/10 border-amber-500/30';
  };

  const formatTime = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes < 60) return `${Math.floor(minutes)}分钟前`;
    const hours = Math.floor(minutes / 60);
    return `${hours}小时前`;
  };

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="absolute top-4 left-1/2 -translate-x-1/2 z-20"
    >
      <div className="flex items-center gap-2">
        <AnimatePresence>
          {unresolvedAlerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className={`p-3 rounded-lg border backdrop-blur-md flex items-center gap-3 min-w-[280px] max-w-[320px] ${getAlertBg(alert.level)}`}
            >
              <div className={`${getAlertColor(alert.level)} ${alert.level === 'danger' ? 'animate-pulse' : ''}`}>
                {getAlertIcon(alert.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {alert.message}
                </p>
                <p className="text-xs text-slate-400">
                  {formatTime(alert.timestamp)}
                </p>
              </div>
              <button
                onClick={() => resolveAlert(alert.id)}
                className="p-1 hover:bg-white/10 rounded transition-colors"
              >
                <Check size={14} className="text-slate-400 hover:text-green-400" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
