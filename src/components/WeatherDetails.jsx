import React from 'react';
import { Wind, Sun, Sunrise, Sunset, Activity, Droplets, Eye } from 'lucide-react';

export default function WeatherDetails({ currentWeather, dailyForecast, isCelsius = true }) {
  if (!currentWeather) return null;

  // 1. Wind Calculations
  const windSpeed = currentWeather.windSpeed; // in km/h
  const displayWindSpeed = isCelsius ? windSpeed : windSpeed * 0.621371; // convert to mph
  const windUnit = isCelsius ? 'km/h' : 'mph';
  const windDir = currentWeather.windDir;

  const getWindDirectionName = (deg) => {
    const sectors = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const idx = Math.round(deg / 22.5) % 16;
    return sectors[idx];
  };
  const windDirName = getWindDirectionName(windDir);

  // 2. UV Index Calculations (from today's daily forecast)
  let uvIndex = 0;
  if (dailyForecast && dailyForecast.length > 0) {
    uvIndex = dailyForecast[0].uvIndex || 0;
  }
  const getUvLevel = (uv) => {
    if (uv <= 2) return { label: 'Low', color: '#10b981' };
    if (uv <= 5) return { label: 'Moderate', color: '#fbbf24' };
    if (uv <= 7) return { label: 'High', color: '#f97316' };
    if (uv <= 10) return { label: 'Very High', color: '#ef4444' };
    return { label: 'Extreme', color: '#a855f7' };
  };
  const uvLevel = getUvLevel(uvIndex);
  // UV slider percentage (max UV capped at 12 for UI slider)
  const uvPercent = Math.min((uvIndex / 12) * 100, 100);

  // 3. Solar Arc Calculations
  let sunriseStr = '--:--';
  let sunsetStr = '--:--';
  let sunCx = 50; // default centered at bottom
  let sunCy = 45;
  let showSun = false;
  let dayProgress = 0;

  if (dailyForecast && dailyForecast.length > 0) {
    const today = dailyForecast[0];
    sunriseStr = today.sunrise || '';
    sunsetStr = today.sunset || '';

    if (today.rawSunrise && today.rawSunset) {
      const now = new Date();
      const sunrise = new Date(today.rawSunrise);
      const sunset = new Date(today.rawSunset);

      if (now >= sunrise && now <= sunset) {
        showSun = true;
        const totalDuration = sunset - sunrise;
        const currentElapsed = now - sunrise;
        dayProgress = currentElapsed / totalDuration;
        dayProgress = Math.max(0, Math.min(dayProgress, 1)); // clamp 0-1

        // circular coordinates: angle from PI (180deg - sunrise) to 0 (0deg - sunset)
        const angle = Math.PI * (1 - dayProgress);
        // Center x=50, y=45, Radius=35 in SVG viewbox 0 0 100 50
        sunCx = 50 + 35 * Math.cos(angle);
        sunCy = 45 - 35 * Math.sin(angle);
      }
    }
  }

  // 4. AQI Calculations
  let aqiVal = 0;
  let aqiLabel = 'Good';
  let aqiColor = '#10b981';
  let pm25 = 0;
  let pm10 = 0;
  let o3 = 0;

  if (currentWeather.aqi) {
    aqiVal = currentWeather.aqi.usAqi || 0;
    pm25 = currentWeather.aqi.pm2_5 || 0;
    pm10 = currentWeather.aqi.pm10 || 0;
    o3 = currentWeather.aqi.o3 || 0;

    if (aqiVal <= 50) {
      aqiLabel = 'Good';
      aqiColor = '#10b981';
    } else if (aqiVal <= 100) {
      aqiLabel = 'Moderate';
      aqiColor = '#fbbf24';
    } else if (aqiVal <= 150) {
      aqiLabel = 'Sensitive';
      aqiColor = '#f97316';
    } else if (aqiVal <= 200) {
      aqiLabel = 'Unhealthy';
      aqiColor = '#ef4444';
    } else {
      aqiLabel = 'Hazardous';
      aqiColor = '#7f1d1d';
    }
  }
  const aqiPercent = Math.min((aqiVal / 300) * 100, 100); // capped at 300 for slider

  // 5. Humidity level descriptor
  const getHumidityDesc = (hum) => {
    if (hum < 30) return 'Very Dry air';
    if (hum < 50) return 'Comfortably Dry';
    if (hum < 70) return 'Sticky & Humid';
    return 'Very Muggy';
  };

  return (
    <div className="details-grid">
      {/* Wind Card */}
      <div className="glass-card detail-widget">
        <div className="detail-widget-header">
          <Wind size={16} />
          <span>Wind</span>
        </div>
        <div className="detail-widget-body">
          <div className="wind-body">
            <div className="wind-compass-container">
              <div
                className="wind-compass-arrow"
                style={{ transform: `rotate(${windDir}deg)` }}
              />
              <span className="wind-compass-n">N</span>
            </div>
            <div className="wind-info">
              <span className="wind-speed number-font">{Math.round(displayWindSpeed)}</span>
              <span className="wind-unit">{windUnit}</span>
              <span className="wind-direction-text">{windDirName} ({windDir}°)</span>
            </div>
          </div>
        </div>
      </div>

      {/* UV Index Card */}
      <div className="glass-card detail-widget">
        <div className="detail-widget-header">
          <Sun size={16} />
          <span>UV Index</span>
        </div>
        <div className="detail-widget-body" style={{ alignItems: 'flex-start' }}>
          <div className="uv-body">
            <div className="uv-value-container">
              <span className="uv-number number-font">{uvIndex}</span>
              <span className="uv-level" style={{ color: uvLevel.color }}>{uvLevel.label}</span>
            </div>
            
            <div className="uv-slider-container">
              <div className="uv-slider">
                <div className="uv-slider-dot" style={{ left: `${uvPercent}%` }} />
              </div>
            </div>
            
            <span className="uv-desc">
              {uvIndex <= 2 ? 'No protection needed.' : uvIndex <= 7 ? 'Wear sunscreen!' : 'Avoid midday sun.'}
            </span>
          </div>
        </div>
      </div>

      {/* Sunrise & Sunset Card */}
      <div className="glass-card detail-widget">
        <div className="detail-widget-header">
          <Sunrise size={16} />
          <span>Sunrise & Sunset</span>
        </div>
        <div className="detail-widget-body">
          <div className="sun-body">
            <div className="sun-arc-container">
              <svg className="sun-arc-svg" viewBox="0 0 100 50">
                {/* Background solar path */}
                <path
                  className="sun-arc-path"
                  d="M 15 45 A 35 35 0 0 1 85 45"
                />
                
                {/* Active progress path */}
                {showSun && (
                  <path
                    className="sun-arc-fill"
                    d="M 15 45 A 35 35 0 0 1 85 45"
                    strokeDasharray="220"
                    // draw up to dayProgress
                    strokeDashoffset={220 - (220 * dayProgress)}
                  />
                )}

                {/* Sun element */}
                {showSun && (
                  <circle
                    className="sun-element"
                    cx={sunCx}
                    cy={sunCy}
                  />
                )}
              </svg>
            </div>

            <div className="sun-times">
              <div className="sun-time-block">
                <Sunrise size={12} style={{ opacity: 0.6 }} />
                <span className="number-font">{sunriseStr}</span>
              </div>
              <div className="sun-time-block">
                <Sunset size={12} style={{ opacity: 0.6 }} />
                <span className="number-font">{sunsetStr}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Air Quality Index Card */}
      {currentWeather.aqi ? (
        <div className="glass-card detail-widget" style={{ minHeight: '200px' }}>
          <div className="detail-widget-header">
            <Activity size={16} />
            <span>Air Quality</span>
          </div>
          <div className="detail-widget-body" style={{ alignItems: 'flex-start' }}>
            <div className="aqi-body">
              <div className="aqi-value-row">
                <div className="aqi-number-group">
                  <span className="aqi-number number-font">{aqiVal}</span>
                  <span className="aqi-label" style={{ color: aqiColor }}>{aqiLabel}</span>
                </div>
              </div>

              <div className="aqi-slider-bar">
                <div className="aqi-slider-dot" style={{ left: `${aqiPercent}%` }} />
              </div>

              <div className="aqi-metrics-grid">
                <div className="aqi-metric-item">
                  <span className="aqi-metric-name">PM2.5</span>
                  <span className="aqi-metric-value number-font">{Math.round(pm25)} µg/m³</span>
                </div>
                <div className="aqi-metric-item">
                  <span className="aqi-metric-name">PM10</span>
                  <span className="aqi-metric-value number-font">{Math.round(pm10)} µg/m³</span>
                </div>
                <div className="aqi-metric-item">
                  <span className="aqi-metric-name">Ozone (O3)</span>
                  <span className="aqi-metric-value number-font">{Math.round(o3)} µg/m³</span>
                </div>
                <div className="aqi-metric-item">
                  <span className="aqi-metric-name">Standard</span>
                  <span className="aqi-metric-value">US AQI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Fallback: Pressure & Visibility if AQI failed */
        <div className="glass-card detail-widget">
          <div className="detail-widget-header">
            <Eye size={16} />
            <span>Visibility & Pressure</span>
          </div>
          <div className="detail-widget-body">
            <div style={{ display: 'flex', width: '100%', justifyContent: 'space-around', textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: 700 }} className="number-font">
                  {currentWeather.pressure || '--'}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Pressure (hPa)</div>
              </div>
              <div>
                <div style={{ fontSize: '1.75rem', fontWeight: 700 }} className="number-font">
                  10
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Visibility (km)</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Humidity Card */}
      <div className="glass-card detail-widget">
        <div className="detail-widget-header">
          <Droplets size={16} />
          <span>Humidity & Details</span>
        </div>
        <div className="detail-widget-body" style={{ alignItems: 'flex-start' }}>
          <div className="uv-body">
            <div className="uv-value-container">
              <span className="uv-number number-font">{currentWeather.humidity}%</span>
              <span className="uv-level" style={{ color: 'var(--accent-color)' }}>
                {getHumidityDesc(currentWeather.humidity)}
              </span>
            </div>
            
            <div className="uv-slider-container">
              <div className="uv-slider" style={{ background: 'rgba(255, 255, 255, 0.1)' }}>
                <div
                  className="uv-slider-progress"
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: 0,
                    width: `${currentWeather.humidity}%`,
                    background: 'var(--accent-color)',
                    borderRadius: '99px'
                  }}
                />
              </div>
            </div>
            
            <span className="uv-desc">
              Precipitation: {currentWeather.precipitation || 0} mm water equivalent today.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
