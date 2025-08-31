"use client";

import { useState, useEffect } from "react";
import { Waves, RefreshCw } from "lucide-react";

import { TemperatureCard } from "@/app/_components/temperature-card";
import { TemperatureChart } from "@/app/_components/temperature-chart";
import { CitySelector } from "@/app/_components/city-selector";
import { StatsGrid, createStatsFromData } from "@/app/_components/stats-grid";
import { Button } from "@/components/ui/button";
import { api } from "@/trpc/react";

export default function Home() {
  const [selectedCity, setSelectedCity] = useState("bern");
  const [chartDays, setChartDays] = useState(7);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      window.location.reload();
    }, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const { data: currentData, isLoading: currentLoading, refetch: refetchCurrent } = 
    api.aare.getCurrentTemperature.useQuery({ city: selectedCity });
  
  const { data: historicalData, refetch: refetchHistory } = 
    api.aare.getHistoricalData.useQuery({ city: selectedCity, days: chartDays });

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        refetchCurrent(),
        refetchHistory()
      ]);
    } finally {
      // Keep the animation for at least 500ms for better UX
      setTimeout(() => setIsRefreshing(false), 500);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgo8cGF0aCBkPSJNIDEwIDAgTCAwIDAgMCAxMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9wYXR0ZXJuPgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz4KPC9zdmc+')] opacity-20" />
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500">
              <Waves className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Aare Dashboard</h1>
              <p className="text-blue-200">Real-time water temperature monitoring</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <CitySelector 
                selectedCity={selectedCity}
                onCityChange={setSelectedCity}
              />
            </div>
            <Button
              onClick={handleRefresh}
              disabled={isRefreshing}
              variant="outline"
              size="icon"
              className="bg-slate-800/50 backdrop-blur-lg border-white/10 text-white hover:bg-slate-700/50 disabled:opacity-50"
              title="Refresh data"
            >
              <RefreshCw className={`h-5 w-5 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Current Temperature Hero Card */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              {currentLoading ? (
                <div className="rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-8 backdrop-blur-lg border border-white/10 animate-pulse">
                  <div className="h-48 bg-white/5 rounded-lg" />
                </div>
              ) : currentData ? (
                <TemperatureCard
                  temperature={currentData.aare.temperature}
                  temperatureText={currentData.aare.temperature_text}
                  flow={currentData.aare.flow}
                  flowText={currentData.aare.flow_text}
                  location={currentData.aare.location}
                  time={currentData.aare.timestring}
                />
              ) : (
                <div className="rounded-2xl bg-gradient-to-br from-red-500/20 to-pink-500/20 p-8 backdrop-blur-lg border border-white/10">
                  <p className="text-white text-center">Failed to load current temperature data</p>
                </div>
              )}
            </div>
            
            <div className="lg:col-span-2">
              <StatsGrid stats={createStatsFromData(currentData)} />
            </div>
          </div>

          {/* Charts Section */}
          <div className="space-y-6">
            {/* Chart Controls */}
            <div className="flex items-center gap-4">
              <span className="text-white font-medium">Time Range:</span>
              {[1, 7, 14, 30].map((days) => (
                <Button
                  key={days}
                  onClick={() => setChartDays(days)}
                  variant={chartDays === days ? "default" : "outline"}
                  size="sm"
                  className={
                    chartDays === days
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 border-slate-600"
                  }
                >
                  {days === 1 ? "24h" : `${days}d`}
                </Button>
              ))}
            </div>

            {/* Temperature Chart */}
            <TemperatureChart
              data={historicalData || []}
              title={`Water Temperature - Last ${chartDays === 1 ? "24 hours" : `${chartDays} days`}`}
              height={400}
            />
          </div>

          {/* Footer */}
          <div className="text-center pt-8 border-t border-white/10">
            <p className="text-slate-400 text-sm">
              Data provided by{" "}
              <a
                href="https://aare.guru"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Aare.guru
              </a>
              {" "}• Updates every 5 minutes
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
