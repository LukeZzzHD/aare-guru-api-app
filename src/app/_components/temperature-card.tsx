"use client";

import { Thermometer, Droplets, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TemperatureCardProps {
  temperature: number;
  temperatureText: string;
  flow?: number;
  flowText?: string;
  location: string;
  time: string;
  trend?: "up" | "down" | "stable";
}

export function TemperatureCard({
  temperature,
  temperatureText,
  flow,
  flowText,
  location,
  time,
  trend = "stable",
}: TemperatureCardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-6 w-6 text-green-400" />;
      case "down":
        return <TrendingDown className="h-6 w-6 text-red-400" />;
      default:
        return null;
    }
  };

  const formatTime = (timeString: string) => {
    try {
      return new Date(timeString).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return timeString;
    }
  };

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-lg border-white/10 p-8">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
      
      <div className="relative z-10">
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-6 px-0">
          <div className="flex items-center gap-3">
            <Thermometer className="h-8 w-8 text-blue-400" />
            <div>
              <CardTitle className="text-xl text-white">{location}</CardTitle>
              <p className="text-sm text-blue-200">Last updated: {formatTime(time)}</p>
            </div>
          </div>
          {getTrendIcon()}
        </CardHeader>

        <CardContent className="px-0 pb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-bold text-white">{temperature}°</span>
            <span className="text-lg text-blue-200">{temperatureText}</span>
          </div>
        </CardContent>

        {flow !== undefined && (
          <div className="flex items-center gap-3 pt-6 border-t border-white/10">
            <Droplets className="h-5 w-5 text-cyan-400" />
            <div>
              <p className="text-sm text-cyan-200">Water Flow</p>
              <p className="text-lg font-semibold text-white">
                {flow} m³/s {flowText && `• ${flowText}`}
              </p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}