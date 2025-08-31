"use client";

import { TrendingUp, TrendingDown, Thermometer, Activity } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface Stat {
  label: string;
  value: string;
  icon: React.ReactNode;
  trend?: {
    type: "up" | "down" | "neutral";
    value: string;
  };
}

interface StatsGridProps {
  stats: Stat[];
}

export function StatsGrid({ stats }: StatsGridProps) {
  const getTrendColor = (type: "up" | "down" | "neutral") => {
    switch (type) {
      case "up":
        return "text-green-400";
      case "down":
        return "text-red-400";
      default:
        return "text-gray-400";
    }
  };

  const getTrendIcon = (type: "up" | "down" | "neutral") => {
    switch (type) {
      case "up":
        return <TrendingUp className="h-4 w-4" />;
      case "down":
        return <TrendingDown className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-lg border-white/10 p-4"
        >
          <CardHeader className="flex-row items-center gap-2 space-y-0 pb-2 px-0">
            {stat.icon}
            <span className="text-xs font-medium text-slate-300 leading-tight">{stat.label}</span>
            {stat.trend && (
              <div className={`flex items-center gap-1 ml-auto ${getTrendColor(stat.trend.type)}`}>
                {getTrendIcon(stat.trend.type)}
                <span className="text-xs font-medium">{stat.trend.value}</span>
              </div>
            )}
          </CardHeader>
          <CardContent className="px-0 pt-0">
            <div className="text-lg font-bold text-white leading-none">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

interface WeatherData {
  current?: { tt: number };
  today?: {
    n: { tt: number }; // max
    v: { tt: number }; // min
  };
}

export function createStatsFromData(
  aareData: { 
    aare: { temperature: number; flow?: number }; 
    weather?: WeatherData;
  } | null
): Stat[] {
  if (!aareData) {
    return [
      {
        label: "Current Water",
        value: "--°C",
        icon: <Thermometer className="h-5 w-5 text-blue-400" />,
      },
      {
        label: "Air Temperature",
        value: "--°C",
        icon: <TrendingUp className="h-5 w-5 text-orange-400" />,
      },
      {
        label: "Today's High",
        value: "--°C",
        icon: <TrendingDown className="h-5 w-5 text-cyan-400" />,
      },
      {
        label: "Water Flow",
        value: "--",
        icon: <Activity className="h-5 w-5 text-teal-400" />,
      },
    ];
  }

  return [
    {
      label: "Current Water",
      value: `${aareData.aare.temperature}°C`,
      icon: <Thermometer className="h-5 w-5 text-blue-400" />,
    },
    {
      label: "Air Temperature",
      value: aareData.weather?.current ? `${aareData.weather.current.tt}°C` : "--°C",
      icon: <TrendingUp className="h-5 w-5 text-orange-400" />,
    },
    {
      label: "Today's High",
      value: aareData.weather?.today?.n ? `${aareData.weather.today.n.tt}°C` : "--°C",
      icon: <TrendingDown className="h-5 w-5 text-cyan-400" />,
    },
    {
      label: "Water Flow",
      value: aareData.aare.flow ? `${aareData.aare.flow} m³/s` : "--",
      icon: <Activity className="h-5 w-5 text-teal-400" />,
    },
  ];
}