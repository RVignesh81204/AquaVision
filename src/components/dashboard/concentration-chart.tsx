'use client';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import type { SensorReading } from '@/lib/data';

const chartConfig = {
  concentration: {
    label: 'Concentration (P/m³)',
  },
  low: {
    label: 'Low',
    color: 'hsl(var(--chart-2))',
  },
  medium: {
    label: 'Medium',
    color: 'hsl(var(--chart-3))',
  },
  high: {
    label: 'High',
    color: 'hsl(var(--chart-4))',
  },
} satisfies ChartConfig;

export function ConcentrationChart({ data }: { data: SensorReading[] }) {
  const latestData = Object.values(
    data.reduce((acc, reading) => {
      if (!acc[reading.location] || new Date(reading.date) > new Date(acc[reading.location].date)) {
        acc[reading.location] = reading;
      }
      return acc;
    }, {} as Record<string, SensorReading>)
  ).map(d => ({
    ...d,
    fill: d.riskLevel === 'Low' ? 'var(--color-low)' : d.riskLevel === 'Medium' ? 'var(--color-medium)' : 'var(--color-high)'
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Microplastic Concentration</CardTitle>
        <CardDescription>Latest readings from each location</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={latestData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="location"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis stroke="#888888" fontSize={12} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="concentration" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
