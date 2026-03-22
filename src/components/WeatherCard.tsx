import type { WeatherData } from '../types/weather';
import { MapPin, Star } from 'lucide-react';

interface Props {
    data: WeatherData;
    isSaved: boolean;
    onToggleSave: () => void;
}

export const WeatherCard = ({ data, isSaved, onToggleSave }: Props) => {
    return (
        <div className="text-center mb-8 animate-in fade-in zoom-in duration-500 relative">
            <div className="flex items-center justify-center gap-2 mb-1 opacity-80 hover:opacity-100 hover:scale-105 transition-all cursor-default">
                <MapPin size={18} className="text-blue-500 dark:text-white" />
                <span className="text-lg font-medium tracking-wide">{data.name}</span>
                <button 
                    onClick={onToggleSave} 
                    className="ml-1 p-1 hover:scale-110 transition-transform focus:outline-none"
                    aria-label={isSaved ? "Remove from saved" : "Save city"}
                >
                    <Star 
                        size={18} 
                        fill={isSaved ? "currentColor" : "none"} 
                        className={isSaved ? "text-yellow-400 dark:text-yellow-300" : "text-slate-500 dark:text-white/50 hover:text-yellow-400 dark:hover:text-yellow-300"}
                    />
                </button>
            </div>

            <h1 className="text-8xl font-bold tracking-tighter mb-2">
                {Math.round(data.main.temp)}°
            </h1>
            <p className="text-xl capitalize tracking-wide opacity-90">
                {data.weather[0].description}
            </p>
        </div>
    );
};