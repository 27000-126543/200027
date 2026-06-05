import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

interface MortalityChartProps {
  data: number[];
}

export default function MortalityChart({ data }: MortalityChartProps) {
  const days = ['第1天', '第2天', '第3天', '第4天', '第5天', '第6天', '第7天'];

  const option = {
    grid: { top: 15, right: 10, bottom: 25, left: 45 },
    tooltip: {
      trigger: 'axis' as const,
      backgroundColor: 'rgba(15,23,42,0.9)',
      borderColor: '#334155',
      textStyle: { color: '#e2e8f0', fontSize: 12 }
    },
    xAxis: {
      type: 'category' as const,
      data: days,
      axisLine: { lineStyle: { color: '#4a5a6a' } },
      axisLabel: { color: '#8899aa', fontSize: 10 }
    },
    yAxis: {
      type: 'value' as const,
      name: '死亡率(%)',
      nameTextStyle: { color: '#8899aa', fontSize: 10 },
      axisLine: { lineStyle: { color: '#4a5a6a' } },
      axisLabel: { color: '#8899aa', fontSize: 10 },
      splitLine: { lineStyle: { color: '#2a3a4a' } }
    },
    series: [
      {
        data: data.map((v) => parseFloat((v * 100).toFixed(2))),
        type: 'line' as const,
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        itemStyle: { color: '#ff6b6b' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(255,107,107,0.4)' },
            { offset: 1, color: 'rgba(255,107,107,0.05)' }
          ])
        },
        lineStyle: { width: 2, color: '#ff6b6b' }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '160px', width: '100%' }} />;
}
