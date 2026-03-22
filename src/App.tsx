import { useState, useEffect } from 'react';
import type { WeatherData } from './types/weather';
import { fetchWeather } from './services/weatherService';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { WeatherDetails } from './components/WeatherDetails';
import { CloudSun, Sun, Moon } from 'lucide-react';

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [savedCities, setSavedCities] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('savedCities');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('savedCities', JSON.stringify(savedCities));
  }, [savedCities]);

  const toggleSaveCity = (cityName: string) => {
    setSavedCities(prev => 
      prev.includes(cityName) 
        ? prev.filter(c => c !== cityName) 
        : [...prev, cityName]
    );
  };

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return true;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const getWeatherData = async (query: string | { lat: number; lon: number }) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchWeather(query);
      setWeather(data);
    } catch (err) {
      setError('City not found. Try again!');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => getWeatherData({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      () => getWeatherData('Lagos') // Fallback city
    );
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-sky-100 to-white dark:from-indigo-600 dark:via-purple-600 dark:to-pink-500 flex items-center justify-center p-6 text-slate-800 dark:text-white font-sans transition-colors duration-500">
      <div className="w-full max-w-md bg-white/50 dark:bg-white/10 backdrop-blur-2xl rounded-[3rem] p-8 shadow-xl dark:shadow-2xl border border-white/60 dark:border-white/20 transition-all duration-500">

        <div className="flex gap-3 mb-6">
          <div className="flex-1">
            <SearchBar onSearch={getWeatherData} />
          </div>
          <button 
            onClick={toggleTheme}
            className="bg-white/50 dark:bg-white/10 border border-white/60 dark:border-white/30 rounded-2xl w-[50px] h-[50px] flex items-center justify-center shrink-0 hover:bg-white/70 dark:hover:bg-white/20 transition-all focus:ring-2 focus:ring-blue-400/50 dark:focus:ring-white/50 outline-none"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={20} className="text-white/80" /> : <Moon size={20} className="text-slate-600" />}
          </button>
        </div>

        {savedCities.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {savedCities.map(city => (
              <button 
                key={city}
                onClick={() => getWeatherData(city)}
                className="px-4 py-1.5 text-sm bg-white/40 dark:bg-white/5 border border-white/50 dark:border-white/10 rounded-full hover:bg-white/70 dark:hover:bg-white/20 hover:scale-105 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 font-medium active:scale-95"
              >
                {city}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 animate-bounce">
            <CloudSun size={64} className="mb-5 opacity-40 text-slate-400 dark:text-white" />
            <p className="tracking-widest uppercase text-xl opacity-70">Fetching Sky Data...</p>
          </div>
        ) : error ? (
          <div className="text-center py-10 bg-red-100 dark:bg-red-500/20 rounded-2xl border border-red-300 dark:border-red-500/30 text-red-600 dark:text-red-100">
            {error}
          </div>
        ) : weather && (
          <>
            <WeatherCard 
              data={weather} 
              isSaved={savedCities.includes(weather.name)}
              onToggleSave={() => toggleSaveCity(weather.name)}
            />
            <WeatherDetails data={weather} />
          </>
        )}
      </div>
    </div>
  );
}

export default App;