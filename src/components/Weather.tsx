/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Cloud, CloudRain, CloudLightning, Sun, CloudFog, CloudSnow } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WeatherData } from '../types';

const WEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export default function Weather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    async function fetchWeather(lat: number, lon: number) {
      if (!WEATHER_API_KEY || WEATHER_API_KEY === 'MY_OPENWEATHER_API_KEY') return;

      try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${WEATHER_API_KEY}`);
        const data = await response.json();
        setWeather({
          temp: Math.round(data.main.temp),
          condition: data.weather[0].main,
          icon: data.weather[0].main.toLowerCase(),
          city: data.name
        });
      } catch (error) {
        console.error('Error fetching weather:', error);
      }
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeather(position.coords.latitude, position.coords.longitude);
      },
      () => {
        // Default to a major city if geolocation fails
        fetchWeather(51.5074, -0.1278); // London
      }
    );
  }, []);

  if (!weather && (!WEATHER_API_KEY || WEATHER_API_KEY === 'MY_OPENWEATHER_API_KEY')) {
    return null;
  }

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'clear': return <Sun className="w-5 h-5" />;
      case 'clouds': return <Cloud className="w-5 h-5" />;
      case 'rain': case 'drizzle': return <CloudRain className="w-5 h-5" />;
      case 'thunderstorm': return <CloudLightning className="w-5 h-5" />;
      case 'snow': return <CloudSnow className="w-5 h-5" />;
      case 'mist': case 'smoke': case 'haze': case 'fog': return <CloudFog className="w-5 h-5" />;
      default: return <Cloud className="w-5 h-5" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed top-8 right-8 flex items-center gap-3 glass px-4 py-2 rounded-full text-white/90 shadow-lg"
    >
      {weather ? (
        <>
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium leading-none">{weather.city}</span>
            <span className="text-[10px] uppercase tracking-widest opacity-60">{weather.condition}</span>
          </div>
          <div className="h-6 w-[1px] bg-white/20" />
          <div className="flex items-center gap-2">
            <span className="text-lg font-light">{weather.temp}°</span>
            {getWeatherIcon(weather.icon)}
          </div>
        </>
      ) : (
        <span className="text-xs opacity-50 uppercase tracking-widest">Weather Loading</span>
      )}
    </motion.div>
  );
}
