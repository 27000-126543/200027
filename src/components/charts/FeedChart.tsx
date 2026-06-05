import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

interface FeedChartProps {
  data: number[];
}

export default function FeedChart({ data }: FeedChartProps) {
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
      name: '饲料(kg)',
      nameTextStyle: { color: '#8899aa', fontSize: 10 },
      axisLine: { lineStyle: { color: '#4a5a6a' } },
      axisLabel: { color: '#8899aa', fontSize: 10 },
      splitLine: { lineStyle: { color: '#2a3a4a' } }
    },
    series: [
      {
        data: data,
        type: 'bar' as const,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#4ade80' },
            { offset: 1, color: '#22c55e' }
          ]),
          borderRadius: [4, 4, 0, 0]
        },
        barWidth: '50%'
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '160px', width: '100%' }} />;
}
