import React, { useState, useEffect } from 'react';
import { Menu, Settings, Sun, AlertTriangle, Loader2 } from 'lucide-react';
import { fetchWeatherData, fetchOpenWeatherMapData } from './api/weather';
import SearchBar from './components/SearchBar';
import Sidebar from './components/Sidebar';
import WeatherHero from './components/WeatherHero';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import WeatherDetails from './components/WeatherDetails';
import SettingsModal from './components/SettingsModal';

// Prepopulated cities to fill the sidebar with weather previews out-of-the-box
const DEFAULT_FAVORITES = [
  { name: 'New York', admin1: 'New York', country: 'United States', lat: 40.7128, lon: -74.0060 },
  { name: 'London', admin1: 'England', country: 'United Kingdom', lat: 51.5074, lon: -0.1278 },
  { name: 'Tokyo', admin1: 'Tokyo', country: 'Japan', lat: 35.6895, lon: 139.6917 },
  { name: 'Paris', admin1: 'Île-de-France', country: 'France', lat: 48.8566, lon: 2.3522 }
];

export default function App() {
  // --- State Variables ---
  const [activeCity, setActiveCity] = useState(() => {
    const saved = localStorage.getItem('weather_dashboard_active_city');
    return saved ? JSON.parse(saved) : DEFAULT_FAVORITES[0];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('weather_dashboard_favorites');
    return saved ? JSON.parse(saved) : DEFAULT_FAVORITES;
  });

  const [isCelsius, setIsCelsius] = useState(() => {
    const saved = localStorage.getItem('weather_dashboard_is_celsius');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [provider, setProvider] = useState(() => {
    return localStorage.getItem('weather_dashboard_provider') || 'openmeteo';
  });

  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem('weather_dashboard_api_key') || '';
  });

  const [weatherData, setWeatherData] = useState(null);
  const [favoritesWeather, setFavoritesWeather] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Mobile navigation and Settings Modal state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // --- Persist Config to LocalStorage ---
  useEffect(() => {
    localStorage.setItem('weather_dashboard_active_city', JSON.stringify(activeCity));
  }, [activeCity]);

  useEffect(() => {
    localStorage.setItem('weather_dashboard_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('weather_dashboard_is_celsius', JSON.stringify(isCelsius));
  }, [isCelsius]);

  useEffect(() => {
    localStorage.setItem('weather_dashboard_provider', provider);
  }, [provider]);

  useEffect(() => {
    localStorage.setItem('weather_dashboard_api_key', apiKey);
  }, [apiKey]);

  // --- Fetch Weather for Active City ---
  useEffect(() => {
    let active = true;
    const fetchWeather = async () => {
      setLoading(true);
      setError('');
      try {
        let data;
        if (provider === 'openweathermap' && apiKey) {
          data = await fetchOpenWeatherMapData(activeCity.lat, activeCity.lon, apiKey);
        } else {
          // Open-Meteo default
          data = await fetchWeatherData(activeCity.lat, activeCity.lon);
        }
        if (active) {
          setWeatherData(data);
        }
      } catch (err) {
        console.error('Fetch error:', err);
        if (active) {
          setError(
            provider === 'openweathermap'
              ? 'Failed to fetch weather. Please check your OpenWeather API key and connection.'
              : 'Failed to fetch weather data from Open-Meteo. Please check your network.'
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchWeather();
    return () => { active = false; };
  }, [activeCity, provider, apiKey]);

  // --- Fetch Sidebar Favorites Previews ---
  useEffect(() => {
    let active = true;
    const fetchFavsPreviews = async () => {
      if (favorites.length === 0) return;
      
      const newCache = {};
      const promises = favorites.map(async (fav) => {
        const key = `${fav.lat.toFixed(4)}_${fav.lon.toFixed(4)}`;
        try {
          let data;
          if (provider === 'openweathermap' && apiKey) {
            data = await fetchOpenWeatherMapData(fav.lat, fav.lon, apiKey);
          } else {
            data = await fetchWeatherData(fav.lat, fav.lon);
          }
          newCache[key] = {
            temp: data.current.temp,
            icon: data.current.icon
          };
        } catch (err) {
          console.warn(`Failed to fetch preview for ${fav.name}:`, err);
        }
      });

      await Promise.all(promises);
      if (active) {
        setFavoritesWeather(prev => ({ ...prev, ...newCache }));
      }
    };

    fetchFavsPreviews();
    return () => { active = false; };
  }, [favorites, provider, apiKey]);

  // --- Favorite Operations ---
  const isFavorite = favorites.some(
    fav => fav.lat === activeCity.lat && fav.lon === activeCity.lon
  );

  const handleToggleFavorite = () => {
    if (isFavorite) {
      setFavorites(favorites.filter(
        fav => !(fav.lat === activeCity.lat && fav.lon === activeCity.lon)
      ));
    } else {
      setFavorites([...favorites, activeCity]);
    }
  };

  const handleRemoveFavorite = (cityToRemove) => {
    setFavorites(favorites.filter(
      fav => !(fav.lat === cityToRemove.lat && fav.lon === cityToRemove.lon)
    ));
    // clean up weather cache
    const key = `${cityToRemove.lat.toFixed(4)}_${cityToRemove.lon.toFixed(4)}`;
    setFavoritesWeather(prev => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  // --- App Theme Class ---
  const activeThemeClass = weatherData?.current?.theme || 'theme-sunny';

  return (
    <div className={`app-container ${activeThemeClass}`}>
      {/* Visual background ambient glow blobs */}
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      {/* Sidebar (Favorites panel) */}
      <Sidebar
        favorites={favorites}
        activeCity={activeCity}
        onCitySelect={setActiveCity}
        onRemoveFavorite={handleRemoveFavorite}
        favoritesWeather={favoritesWeather}
        isCelsius={isCelsius}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content Area */}
      <main className="main-content">
        {/* Header Section */}
        <header className="dashboard-header">
          {/* Hamburger button for mobile */}
          <button
            type="button"
            className="btn-icon menu-toggle-btn"
            onClick={() => setIsSidebarOpen(true)}
            title="Open saved locations"
          >
            <Menu size={20} />
          </button>

          {/* Location search bar */}
          <SearchBar
            onCitySelect={setActiveCity}
            onCurrentLocationSelect={setActiveCity}
          />

          <div className="header-controls">
            {/* Settings trigger */}
            <button
              type="button"
              className="btn-icon"
              onClick={() => setIsSettingsOpen(true)}
              title="Open settings"
            >
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Dashboard Panels */}
        {loading ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
            <Loader2 size={44} className="anim-spin" style={{ color: 'var(--accent-color)' }} />
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Fetching weather intelligence...</p>
          </div>
        ) : error ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
            <div className="glass-card" style={{ maxWidth: '440px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
              <AlertTriangle size={48} style={{ color: '#ef4444' }} />
              <h3>Dashboard Error</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{error}</p>
              <button
                type="button"
                className="btn-save"
                onClick={() => setIsSettingsOpen(true)}
                style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-primary)', border: '1px solid var(--glass-border)' }}
              >
                Configure Settings
              </button>
            </div>
          </div>
        ) : (
          <div className="dashboard-grid">
            {/* Left Column: Current Weather Hero and Hourly charts */}
            <div className="grid-col-left">
              <WeatherHero
                city={activeCity}
                currentWeather={weatherData.current}
                dailyForecast={weatherData.daily}
                isCelsius={isCelsius}
                isFavorite={isFavorite}
                onToggleFavorite={handleToggleFavorite}
              />

              <HourlyForecast
                hourlyData={weatherData.hourly}
                isCelsius={isCelsius}
              />
            </div>

            {/* Right Column: 7-Day Forecast and Detailed widgets grid */}
            <div className="grid-col-right">
              <DailyForecast
                dailyData={weatherData.daily}
                isCelsius={isCelsius}
              />

              <WeatherDetails
                currentWeather={weatherData.current}
                dailyForecast={weatherData.daily}
                isCelsius={isCelsius}
              />
            </div>
          </div>
        )}
      </main>

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        isCelsius={isCelsius}
        setIsCelsius={setIsCelsius}
        provider={provider}
        setProvider={setProvider}
        apiKey={apiKey}
        setApiKey={setApiKey}
      />
    </div>
  );
}
