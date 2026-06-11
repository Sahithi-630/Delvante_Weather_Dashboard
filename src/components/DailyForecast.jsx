import React from 'react';
import { Calendar } from 'lucide-react';
import SVGIcon from './SVGIcon';

export default function DailyForecast({ dailyData = [], isCelsius = true }) {
  if (!dailyData || dailyData.length === 0) return null;

  // Convert temperature helper
  const convertTemp = (tempC) => {
    return isCelsius ? tempC : (tempC * 9) / 5 + 32;
  };

  const convertedDaily = dailyData.map(day => ({
    ...day,
    displayMin: Math.round(convertTemp(day.tempMin)),
    displayMax: Math.round(convertTemp(day.tempMax))
  }));

  // Find absolute extremes for the week to base our bars on
  const allMins = convertedDaily.map(d => d.displayMin);
  const allMaxs = convertedDaily.map(d => d.displayMax);
  const weekMin = Math.min(...allMins);
  const weekMax = Math.max(...allMaxs);
  const weekRange = weekMax - weekMin || 1;

  return (
    <div className="glass-card daily-card">
      <div className="section-title">
        <Calendar size={18} style={{ color: 'var(--accent-color)' }} />
        <span>7-Day Forecast</span>
      </div>

      <div className="daily-list" style={{ display: 'flex', flexDirection: 'column' }}>
        {convertedDaily.map((day, idx) => {
          // Calculate slider offsets
          const leftPercent = ((day.displayMin - weekMin) / weekRange) * 100;
          const widthPercent = ((day.displayMax - day.displayMin) / weekRange) * 100;

          // If the day is today, label it "Today"
          const displayName = idx === 0 ? 'Today' : day.dayName;

          return (
            <div key={idx} className="daily-item">
              <div className="daily-day">
                <span className="daily-day-name">{displayName}</span>
                <span className="daily-day-date">{day.fullDate}</span>
              </div>

              <div className="daily-condition">
                <div className="daily-icon">
                  <SVGIcon type={day.icon} />
                </div>
                <span className="daily-desc">{day.label}</span>
                {day.precipProbMax > 20 && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)', fontWeight: '500' }}>
                    {day.precipProbMax}%
                  </span>
                )}
              </div>

              <div className="daily-temp-bar-container">
                <span className="daily-temp-min number-font">{day.displayMin}°</span>
                
                <div className="daily-temp-bar">
                  <div
                    className="daily-temp-bar-progress"
                    style={{
                      left: `${leftPercent}%`,
                      width: `${widthPercent}%`
                    }}
                  />
                </div>
                
                <span className="daily-temp-max number-font">{day.displayMax}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
