"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

interface SpeedChartProps {
  data: { time: number; speed: number }[];
  dataKey: string;
  strokeColor: string;
}

export function SpeedChart({ data, dataKey, strokeColor }: SpeedChartProps) {
  const chartConfig = {
    [dataKey]: {
      label: dataKey.charAt(0).toUpperCase() + dataKey.slice(1),
      color: strokeColor,
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <AreaChart
        accessibilityLayer
        data={data}
        margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0,
        }}
      >
        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
        <XAxis
          dataKey="time"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `${value}s`}
          stroke="hsl(var(--foreground) / 0.5)"
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => `${value}`}
          stroke="hsl(var(--foreground) / 0.5)"
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent 
            indicator="dot"
            labelFormatter={(label, payload) => `${payload?.[0]?.payload.time.toFixed(1)}s`}
            formatter={(value) => `${(value as number).toFixed(2)} Mbps`}
            />}
        />
        <Area
          dataKey="speed"
          type="monotone"
          fill={chartConfig[dataKey].color}
          fillOpacity={0.2}
          stroke={chartConfig[dataKey].color}
          strokeWidth={2}
          dot={false}
        />
      </AreaChart>
    </ChartContainer>
  );
}
