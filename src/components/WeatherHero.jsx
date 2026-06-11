import React from 'react';
import { Heart, Thermometer, Droplets, Cloud } from 'lucide-react';
import SVGIcon from './SVGIcon';

export default function WeatherHero({
  city,
  currentWeather,
  dailyForecast,
  isCelsius,
  isFavorite,
  onToggleFavorite
}) {
  if (!currentWeather) return null;

  // Convert values based on metric/imperial
  const convertTemp = (tempC) => {
    if (tempC === undefined) return '--';
    const val = isCelsius ? tempC : (tempC * 9) / 5 + 32;
    return `${Math.round(val)}`;
  };

  // Find max and min temp for today
  let todayMax = '--';
  let todayMin = '--';
  if (dailyForecast && dailyForecast.length > 0) {
    todayMax = convertTemp(dailyForecast[0].tempMax);
    todayMin = convertTemp(dailyForecast[0].tempMin);
  } else if (currentWeather.tempMax !== undefined && currentWeather.tempMin !== undefined) {
    todayMax = convertTemp(currentWeather.tempMax);
    todayMin = convertTemp(currentWeather.tempMin);
  }

  const tempDisplay = convertTemp(currentWeather.temp);
  const feelsLikeDisplay = convertTemp(currentWeather.feelsLike);

  return (
    <div className="glass-card weather-hero">
      <div className="hero-meta-row">
        <div className="hero-location">
          <h2>{city.name}</h2>
          <p>
            {city.admin1 ? `${city.admin1}, ` : ''}{city.country}
          </p>
        </div>

        <button
          type="button"
          className={`btn-favorite ${isFavorite ? 'active' : ''}`}
          onClick={onToggleFavorite}
          title={isFavorite ? 'Remove from saved locations' : 'Save location'}
        >
          <Heart size={16} />
          <span>{isFavorite ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      <div className="hero-content">
        <div className="hero-temp-section">
          <div className="hero-temp-row">
            <span className="hero-temp number-font">{tempDisplay}</span>
            <span className="hero-unit">{isCelsius ? '°C' : '°F'}</span>
          </div>
          <div className="hero-condition">{currentWeather.label}</div>
          <div className="hero-hi-low">
            <span>H: {todayMax}°</span>
            <span>L: {todayMin}°</span>
          </div>
        </div>

        <div className="hero-icon-container">
          <SVGIcon type={currentWeather.icon} className="anim-float" />
        </div>
      </div>

      <div className="hero-footer-grid">
        <div className="hero-footer-item">
          <span className="hero-footer-label">
            <Thermometer size={12} style={{ verticalAlign: 'middle', marginRight: '4px', opacity: 0.7 }} />
            Feels Like
          </span>
          <span className="hero-footer-value number-font">{feelsLikeDisplay}°</span>
        </div>
        <div className="hero-footer-item">
          <span className="hero-footer-label">
            <Droplets size={12} style={{ verticalAlign: 'middle', marginRight: '4px', opacity: 0.7 }} />
            Humidity
          </span>
          <span className="hero-footer-value number-font">{currentWeather.humidity}%</span>
        </div>
        <div className="hero-footer-item">
          <span className="hero-footer-label">
            <Cloud size={12} style={{ verticalAlign: 'middle', marginRight: '4px', opacity: 0.7 }} />
            Cloud Cover
          </span>
          <span className="hero-footer-value number-font">{currentWeather.cloudCover}%</span>
        </div>
      </div>
    </div>
  );
}
