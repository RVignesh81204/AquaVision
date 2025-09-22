'use client';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import type { Particle } from '@/lib/particle-data';
import { plasticTypes } from '@/lib/particle-data';


const chartConfig = {
  size: {
    label: 'Size (µm)',
  },
  ...Object.entries(plasticTypes).reduce((acc, [key, value]) => {
    acc[key] = { label: value.name, color: value.color };
    return acc;
  }, {} as any)
} satisfies ChartConfig;

export function ParticleSizeChart({ data }: { data: Particle[] }) {
    const chartData = data.map(d => ({
        ...d,
        fill: plasticTypes[d.type].color,
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Particle Size Distribution</CardTitle>
        <CardDescription>Size of each detected particle by type</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="id"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => `ID ${value}`}
            />
            <YAxis 
                stroke="#888888" 
                fontSize={12} 
                domain={[0, 'dataMax + 10']}
                label={{ value: "Size (µm)", angle: -90, position: 'insideLeft', offset: -5 }}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent 
                indicator="dot" 
                labelFormatter={(value, payload) => `Particle ID: ${payload[0]?.payload.id}`}
                formatter={(value, name, props) => [`${(props.payload.size as number).toFixed(2)} µm`, 'Size']}
                />}
            />
            <Bar dataKey="size" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
