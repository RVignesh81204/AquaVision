'use client';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { particleData, plasticTypes } from '@/lib/particle-data';

const plasticTypeCounts = particleData.reduce((acc, curr) => {
    acc[curr.type] = (acc[curr.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

const totalParticles = particleData.length;

const chartData = Object.entries(plasticTypeCounts).map(([key, value]) => ({
    polymer: plasticTypes[key as keyof typeof plasticTypes].name,
    value: (value / totalParticles) * 100,
    fill: plasticTypes[key as keyof typeof plasticTypes].color,
}));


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
          stroke="#888888" 
          fontSize={12} 
        />
        <XAxis dataKey="value" type="number" stroke="#888888" fontSize={12} domain={[0, 100]} />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent 
            indicator="dot" 
            formatter={(value) => (`${(value as number).toFixed(1)}%`)}
            />}
        />
        <Bar dataKey="value" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
