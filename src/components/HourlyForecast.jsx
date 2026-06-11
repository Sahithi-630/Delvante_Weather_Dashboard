import React from 'react';
import { Clock } from 'lucide-react';
import SVGIcon from './SVGIcon';

export default function HourlyForecast({ hourlyData = [], isCelsius = true }) {
  if (!hourlyData || hourlyData.length === 0) return null;

  // Convert temperature helper
  const convertTemp = (tempC) => {
    return isCelsius ? tempC : (tempC * 9) / 5 + 32;
  };

  const convertedHourly = hourlyData.map(item => ({
    ...item,
    displayTemp: Math.round(convertTemp(item.temp))
  }));

  // SVG Chart Calculations
  const width = 800;
  const height = 120;
  const paddingX = 40;
  const paddingY = 25;
  const chartWidth = width - paddingX * 2;
  const chartHeight = height - paddingY * 2;

  const temps = convertedHourly.map(h => h.displayTemp);
  const maxTemp = Math.max(...temps);
  const minTemp = Math.min(...temps);
  const tempRange = maxTemp - minTemp || 1;

  const getX = (index) => paddingX + (index / (convertedHourly.length - 1)) * chartWidth;
  const getY = (temp) => {
    const norm = (temp - minTemp) / tempRange;
    // Invert Y because SVG coordinates start from top
    return height - paddingY - (norm * chartHeight);
  };

  let linePath = '';
  let areaPath = '';
  const points = [];

  if (convertedHourly.length > 0) {
    convertedHourly.forEach((item, idx) => {
      points.push({
        x: getX(idx),
        y: getY(item.displayTemp),
        temp: item.displayTemp,
        time: item.time,
        icon: item.icon
      });
    });

    linePath = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ');
    areaPath = `${linePath} L ${points[points.length - 1].x} ${height - paddingY + 5} L ${points[0].x} ${height - paddingY + 5} Z`;
  }

  // Choose labels to display (every 3 hours)
  const labelInterval = 3;

  return (
    <div className="glass-card hourly-card">
      <div className="section-title">
        <Clock size={18} style={{ color: 'var(--accent-color)' }} />
        <span>Hourly Forecast</span>
      </div>

      {/* Hourly Scrolling Cards */}
      <div className="hourly-scroll">
        {convertedHourly.map((item, idx) => (
          <div key={idx} className="hourly-item">
            <span className="hourly-time">{item.time}</span>
            <div className="hourly-icon">
              <SVGIcon type={item.icon} />
            </div>
            <span className="hourly-temp number-font">{item.displayTemp}°</span>
            {item.precipProb > 0 && (
              <span className="hourly-precip">{item.precipProb}%</span>
            )}
          </div>
        ))}
      </div>

      {/* Custom SVG Temperature Trend Chart */}
      <div className="chart-container">
        <svg className="chart-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-color)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--accent-color)" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Area under the line */}
          {areaPath && <path className="chart-area" d={areaPath} />}

          {/* Grid lines (dashed lines for min and max temperature boundaries) */}
          <line
            x1={paddingX}
            y1={getY(maxTemp)}
            x2={width - paddingX}
            y2={getY(maxTemp)}
            stroke="rgba(255,255,255,0.05)"
            strokeDasharray="4 4"
          />
          <line
            x1={paddingX}
            y1={getY(minTemp)}
            x2={width - paddingX}
            y2={getY(minTemp)}
            stroke="rgba(255,255,255,0.05)"
            strokeDasharray="4 4"
          />

          {/* Trend Line */}
          {linePath && <path className="chart-line" d={linePath} />}

          {/* Points and Labels */}
          {points.map((p, idx) => {
            const isLabel = idx % labelInterval === 0 || idx === points.length - 1;
            return (
              <g key={idx}>
                {/* Temperature label */}
                {isLabel && (
                  <text
                    x={p.x}
                    y={p.y - 10}
                    className="chart-label number-font"
                  >
                    {p.temp}°
                  </text>
                )}
                
                {/* Dot */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  className="chart-point"
                  title={`${p.time}: ${p.temp}°`}
                />
                
                {/* Time labels along the bottom */}
                {isLabel && (
                  <text
                    x={p.x}
                    y={height - 5}
                    className="chart-label"
                    style={{ fontSize: '9px', opacity: 0.8 }}
                  >
                    {p.time}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
