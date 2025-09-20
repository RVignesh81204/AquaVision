'use client';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
    { polymer: 'Polyethylene (PE)', value: 45, fill: 'rgba(59, 130, 246, 0.7)' },
    { polymer: 'Polypropylene (PP)', value: 30, fill: 'rgba(16, 185, 129, 0.7)' },
    { polymer: 'PET', value: 15, fill: 'rgba(249, 115, 22, 0.7)' },
    { polymer: 'Polystyrene (PS)', value: 7, fill: 'rgba(239, 68, 68, 0.7)' },
    { polymer: 'Other', value: 3, fill: 'rgba(107, 114, 128, 0.7)' },
];

const chartConfig = {
  value: {
    label: '% of identified polymers',
  },
};

export function PlasticsChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full h-full">
      <BarChart
        accessibilityLayer
        data={chartData}
        layout="vertical"
        margin={{ left: 20 }}
      >
        <CartesianGrid horizontal={false} />
        <YAxis
          dataKey="polymer"
          type="category"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          width={120}
        />
        <XAxis dataKey="value" type="number" stroke="#888888" fontSize={12} />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent 
            indicator="dot" 
            formatter={(value, name) => (`${value}%`)}
            />}
        />
        <Bar dataKey="value" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
