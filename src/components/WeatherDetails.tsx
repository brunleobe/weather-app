import { Wind, Droplets, Thermometer } from 'lucide-react';
import type { WeatherData } from '../types/weather';

interface Props {
    data: WeatherData;
}

export const WeatherDetails = ({ data }: Props) => {
    return (
        <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200/50 dark:border-white/10">
            <div className="flex flex-col items-center bg-white/50 dark:bg-white/5 p-4 rounded-3xl border border-white/60 dark:border-white/5">
                <Thermometer size={20} className="mb-2 text-orange-400 dark:text-orange-300" />
                <span className="text-[10px] uppercase tracking-widest opacity-60">Feels</span>
                <span className="font-bold">{Math.round(data.main.feels_like)}°</span>
            </div>
            <div className="flex flex-col items-center bg-white/50 dark:bg-white/5 p-4 rounded-3xl border border-white/60 dark:border-white/5">
                <Droplets size={20} className="mb-2 text-blue-500 dark:text-blue-300" />
                <span className="text-[10px] uppercase tracking-widest opacity-60">Humid</span>
                <span className="font-bold">{data.main.humidity}%</span>
            </div>
            <div className="flex flex-col items-center bg-white/50 dark:bg-white/5 p-4 rounded-3xl border border-white/60 dark:border-white/5">
                <Wind size={20} className="mb-2 text-teal-500 dark:text-teal-300" />
                <span className="text-[10px] uppercase tracking-widest opacity-60">Wind</span>
                <span className="font-bold">{data.wind.speed}m/s</span>
            </div>
        </div>
    );
};