import * as XLSX from 'xlsx';
import { useStore } from '../store/useStore';

export function exportToExcel(type: 'batch' | 'month') {
  const { cages, fishingBoats, feedLogs } = useStore.getState();

  const cageData = cages.map((cage) => ({
    '网箱编号': cage.name,
    '养殖品种': cage.species,
    '批次编号': cage.batchId,
    '当前存养量': cage.stock,
    '设计容量': cage.capacity,
    '存活率(%)': Math.round((1 - cage.mortality7d.reduce((a, b) => a + b, 0) / 7) * 100),
    '溶解氧(mg/L)': cage.waterQuality.dissolvedOxygen.toFixed(1),
    '水温(°C)': cage.waterQuality.temperature.toFixed(1),
    '盐度(‰)': cage.waterQuality.salinity.toFixed(1),
    '7天平均投喂量(kg)': Math.round(cage.feedConsumption7d.reduce((a, b) => a + b, 0) / 7),
    '预计成熟日期': cage.expectedMatureDate.toLocaleDateString('zh-CN')
  }));

  const ws1 = XLSX.utils.json_to_sheet(cageData);
  ws1['!cols'] = [
    { wch: 12 }, { wch: 10 }, { wch: 15 }, { wch: 12 },
    { wch: 12 }, { wch: 10 }, { wch: 14 }, { wch: 10 },
    { wch: 10 }, { wch: 16 }, { wch: 14 }
  ];

  const boatData = fishingBoats.map((boat) => ({
    '船只编号': boat.name,
    '航向(°)': Math.round(boat.heading),
    '航速(节)': boat.speed,
    '舱容量(kg)': boat.holdCapacity,
    '当前装载率(%)': Math.round(boat.holdFillRate * 100),
    '航线确认': boat.routeConfirmed ? '已确认' : '待确认',
    '预计返港时间': boat.estimatedReturn.toLocaleString('zh-CN')
  }));

  const ws2 = XLSX.utils.json_to_sheet(boatData);
  ws2['!cols'] = [
    { wch: 12 }, { wch: 10 }, { wch: 10 }, { wch: 12 },
    { wch: 14 }, { wch: 10 }, { wch: 20 }
  ];

  const feedData = feedLogs.map((log) => ({
    '记录编号': log.id,
    '网箱编号': log.cageName,
    '投喂时间': log.timestamp.toLocaleString('zh-CN'),
    '投喂量(kg)': log.amount
  }));

  const ws3 = XLSX.utils.json_to_sheet(feedData);
  ws3['!cols'] = [{ wch: 20 }, { wch: 12 }, { wch: 20 }, { wch: 12 }];

  const summaryData = [
    { '统计项': '网箱总数', '数值': cages.length },
    { '统计项': '总存养量', '数值': cages.reduce((sum, c) => sum + c.stock, 0).toLocaleString() },
    { '统计项': '曝气中网箱数', '数值': cages.filter((c) => c.aerationActive).length },
    { '统计项': '作业渔船数', '数值': fishingBoats.filter((b) => b.routeConfirmed).length },
    { '统计项': '7天总投喂量(kg)', '数值': cages.reduce((sum, c) => sum + c.feedConsumption7d.reduce((a, b) => a + b, 0), 0) },
    { '统计项': '平均存活率(%)', '数值': Math.round((1 - cages.reduce((sum, c) => sum + c.mortality7d.reduce((a, b) => a + b, 0) / 7, 0) / cages.length) * 100) }
  ];

  const ws4 = XLSX.utils.json_to_sheet(summaryData);
  ws4['!cols'] = [{ wch: 20 }, { wch: 15 }];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws1, '网箱监测数据');
  XLSX.utils.book_append_sheet(wb, ws2, '捕捞船队数据');
  XLSX.utils.book_append_sheet(wb, ws3, '投喂记录');
  XLSX.utils.book_append_sheet(wb, ws4, '运营汇总');

  const timestamp = new Date().toISOString().slice(0, 10);
  const fileName = type === 'batch'
    ? `海洋牧场运营日报_批次_${timestamp}.xlsx`
    : `海洋牧场运营日报_月度_${timestamp}.xlsx`;

  XLSX.writeFile(wb, fileName);
}

export function calculateFeedGap(cageId: string): number {
  const { cages } = useStore.getState();
  const cage = cages.find((c) => c.id === cageId);
  if (!cage) return 0;

  const avgDailyFeed = cage.feedConsumption7d.reduce((a, b) => a + b, 0) / 7;
  const daysSinceLastFeed = (Date.now() - cage.lastFeedTime.getTime()) / (24 * 3600000);

  return Math.max(0, Math.round(avgDailyFeed * (daysSinceLastFeed + 3)));
}
