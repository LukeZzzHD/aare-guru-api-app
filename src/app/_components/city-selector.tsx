"use client";

import { MapPin } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CitySelectorProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
  cities?: Array<{ value: string; label: string }>;
}

const DEFAULT_CITIES = [
  { value: "brienz", label: "Brienz" },
  { value: "interlaken", label: "Interlaken" },
  { value: "thun", label: "Thun" },
  { value: "bern", label: "Bärn" },
  { value: "hagneck", label: "Hagneck" },
  { value: "biel", label: "Biel" },
  { value: "olten", label: "Olten" },
  { value: "brugg", label: "Brugg" },
];

export function CitySelector({ 
  selectedCity, 
  onCityChange, 
  cities = DEFAULT_CITIES 
}: CitySelectorProps) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-lg border border-white/10">
      <MapPin className="h-5 w-5 text-blue-400" />
      
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-blue-200">
          Location:
        </label>
        
        <Select value={selectedCity} onValueChange={onCityChange}>
          <SelectTrigger className="w-32 bg-slate-800/50 border-white/20 text-white hover:bg-slate-700/50 focus:ring-blue-500 focus:border-blue-500">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800/95 backdrop-blur-lg border-white/20 text-white">
            {cities.map((city) => (
              <SelectItem 
                key={city.value} 
                value={city.value}
                className="focus:bg-slate-700/50 focus:text-white"
              >
                {city.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}