"use client";

import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TemperatureChartProps {
  data: Array<{
    timestamp: string;
    aare_temperature: number;
    weather_temperature?: number;
  }>;
  title: string;
  height?: number;
}

export function TemperatureChart({
  data,
  title,
  height = 300,
}: TemperatureChartProps) {
  const formatXAxis = (tickItem: string) => {
    try {
      return format(new Date(tickItem), "MMM dd");
    } catch {
      return tickItem;
    }
  };

  const formatTooltip = (value: string, name: string) => {
    const displayName = name === "aare_temperature" ? "Water Temp" : "Air Temp";
    return [`${value}°C`, displayName];
  };

  const formatTooltipLabel = (label: string) => {
    try {
      return format(new Date(label), "PPP p");
    } catch {
      return label;
    }
  };

  if (!data || data.length === 0) {
    return (
      <Card className="border-white/10 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg">
        <CardHeader>
          <CardTitle className="text-xl text-white">{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex h-64 items-center justify-center">
          <p className="text-slate-400">No data available</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-white/10 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="text-xl text-white">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="waterTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="airTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />

            <XAxis
              dataKey="timestamp"
              tickFormatter={formatXAxis}
              stroke="#9ca3af"
              fontSize={12}
            />

            <YAxis
              stroke="#9ca3af"
              fontSize={12}
              label={{
                value: "Temperature (°C)",
                angle: -90,
                position: "insideLeft",
                style: { textAnchor: "middle", fill: "#9ca3af" },
              }}
            />

            <Tooltip
              formatter={formatTooltip}
              labelFormatter={formatTooltipLabel}
              contentStyle={{
                backgroundColor: "rgba(17, 24, 39, 0.9)",
                border: "1px solid rgba(75, 85, 99, 0.3)",
                borderRadius: "8px",
                color: "white",
              }}
            />

            <Area
              type="monotone"
              dataKey="aare_temperature"
              stroke="#06b6d4"
              strokeWidth={3}
              fill="url(#waterTemp)"
              dot={{ fill: "#06b6d4", strokeWidth: 2, r: 4 }}
            />

            {data.some((d) => d.weather_temperature !== undefined) && (
              <Area
                type="monotone"
                dataKey="weather_temperature"
                stroke="#f59e0b"
                strokeWidth={2}
                fill="url(#airTemp)"
                dot={{ fill: "#f59e0b", strokeWidth: 2, r: 3 }}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
