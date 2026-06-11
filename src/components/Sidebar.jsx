import React from 'react';
import { Heart, Trash2, X, CloudSun } from 'lucide-react';
import SVGIcon from './SVGIcon';

export default function Sidebar({
  favorites = [],
  activeCity = null,
  onCitySelect,
  onRemoveFavorite,
  favoritesWeather = {},
  isCelsius = true,
  isOpen = false,
  setIsOpen
}) {
  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <CloudSun size={26} style={{ color: 'var(--accent-color)' }} />
          <span>Premium Weather</span>
          {/* Close button for mobile */}
          <button
            type="button"
            className="btn-icon mobile-only"
            onClick={() => setIsOpen(false)}
            style={{ marginLeft: 'auto', display: 'none', border: 'none', background: 'transparent' }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-section-title">
          <span>Saved Locations</span>
          <Heart size={14} style={{ fill: 'currentColor' }} />
        </div>

        <div className="favorites-list">
          {favorites.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', marginTop: '2rem' }}>
              No saved locations. Search for a city and click the heart icon to save it!
            </div>
          ) : (
            favorites.map((fav) => {
              const key = `${fav.lat.toFixed(4)}_${fav.lon.toFixed(4)}`;
              const weather = favoritesWeather[key];
              const isActive = activeCity && activeCity.lat === fav.lat && activeCity.lon === fav.lon;

              // Convert temp if imperial
              let displayTemp = '--';
              if (weather && weather.temp !== undefined) {
                const tempVal = isCelsius ? weather.temp : (weather.temp * 9) / 5 + 32;
                displayTemp = `${Math.round(tempVal)}°`;
              }

              return (
                <div
                  key={key}
                  className={`favorite-item ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    onCitySelect(fav);
                    setIsOpen(false); // Close sidebar on mobile
                  }}
                >
                  <div className="favorite-info">
                    <span className="favorite-name">{fav.name}</span>
                    <span className="favorite-country">
                      {fav.admin1 ? `${fav.admin1}, ` : ''}{fav.country}
                    </span>
                  </div>

                  <div className="favorite-temp-section" onClick={(e) => e.stopPropagation()}>
                    {weather && weather.icon && (
                      <div className="favorite-icon-mini">
                        <SVGIcon type={weather.icon} />
                      </div>
                    )}
                    <span className="favorite-temp">{displayTemp}</span>
                    <button
                      type="button"
                      className="btn-remove-fav"
                      title="Remove from favorites"
                      onClick={() => onRemoveFavorite(fav)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </>
  );
}
