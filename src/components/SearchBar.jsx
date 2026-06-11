import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { searchLocations, getCityNameFromCoords } from '../api/weather';

export default function SearchBar({ onCitySelect, onCurrentLocationSelect }) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const dropdownRef = useRef(null);

  // Debounced search logic
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const results = await searchLocations(query);
        setSuggestions(results);
      } catch (err) {
        console.error('Error fetching search results', err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSuggestions([]);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectResult = (item) => {
    onCitySelect({
      name: item.name,
      admin1: item.admin1 || '',
      country: item.country || '',
      lat: item.latitude,
      lon: item.longitude,
      country_code: item.country_code
    });
    setQuery('');
    setSuggestions([]);
  };

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const locDetails = await getCityNameFromCoords(latitude, longitude);
          onCurrentLocationSelect({
            name: locDetails.name,
            admin1: locDetails.admin1,
            country: locDetails.country,
            lat: latitude,
            lon: longitude
          });
        } catch (err) {
          console.error(err);
          // Fallback to name-less location
          onCurrentLocationSelect({
            name: 'Current Location',
            admin1: '',
            country: '',
            lat: latitude,
            lon: longitude
          });
        } finally {
          setLocating(false);
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        alert('Unable to retrieve your location. Please type in a city.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
  };

  return (
    <div className="search-container" ref={dropdownRef}>
      <div className="search-wrapper">
        <Search size={18} className="text-muted" style={{ marginRight: '8px' }} />
        <input
          type="text"
          className="search-input"
          placeholder="Search for a city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        
        {loading && <Loader2 size={16} className="anim-spin text-muted" style={{ marginRight: '8px' }} />}
        
        <button
          type="button"
          className="btn-icon"
          title="Use current location"
          onClick={handleGeolocate}
          disabled={locating}
          style={{ width: '36px', height: '36px', border: 'none', background: 'transparent' }}
        >
          {locating ? (
            <Loader2 size={18} className="anim-spin var(--accent-color)" />
          ) : (
            <MapPin size={18} />
          )}
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="search-results-dropdown">
          {suggestions.map((item) => (
            <div
              key={item.id}
              className="search-result-item"
              onClick={() => handleSelectResult(item)}
            >
              <div>
                <span className="city-name">{item.name}</span>
                {item.admin1 && <span className="city-region">, {item.admin1}</span>}
              </div>
              <span className="country-badge">{item.country_code || item.country}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
