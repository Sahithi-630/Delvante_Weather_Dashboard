import React, { useState } from 'react';
import { X, Settings2, ShieldCheck, HelpCircle } from 'lucide-react';

export default function SettingsModal({
  isOpen,
  onClose,
  isCelsius,
  setIsCelsius,
  provider,
  setProvider,
  apiKey,
  setApiKey
}) {
  const [localIsCelsius, setLocalIsCelsius] = useState(isCelsius);
  const [localProvider, setLocalProvider] = useState(provider);
  const [localApiKey, setLocalApiKey] = useState(apiKey);
  const [keyError, setKeyError] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (localProvider === 'openweathermap' && !localApiKey.trim()) {
      setKeyError('An API Key is required to use OpenWeatherMap.');
      return;
    }
    setKeyError('');
    setIsCelsius(localIsCelsius);
    setProvider(localProvider);
    setApiKey(localApiKey.trim());
    
    // Save settings to LocalStorage (done in parent, but we signal close)
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Settings2 size={20} style={{ color: 'var(--accent-color)' }} />
            <h3>Settings</h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Unit Toggle */}
          <div className="setting-group">
            <span className="setting-label">Temperature Unit</span>
            <div className="unit-selector">
              <div
                className={`unit-option ${localIsCelsius ? 'active' : ''}`}
                onClick={() => setLocalIsCelsius(true)}
              >
                Celsius (°C)
              </div>
              <div
                className={`unit-option ${!localIsCelsius ? 'active' : ''}`}
                onClick={() => setLocalIsCelsius(false)}
              >
                Fahrenheit (°F)
              </div>
            </div>
          </div>

          {/* Provider Selection */}
          <div className="setting-group">
            <span className="setting-label">Weather Provider</span>
            <div className="unit-selector" style={{ gap: '4px' }}>
              <div
                className={`unit-option ${localProvider === 'openmeteo' ? 'active' : ''}`}
                onClick={() => {
                  setLocalProvider('openmeteo');
                  setKeyError('');
                }}
              >
                Open-Meteo
              </div>
              <div
                className={`unit-option ${localProvider === 'openweathermap' ? 'active' : ''}`}
                onClick={() => setLocalProvider('openweathermap')}
              >
                OpenWeatherMap
              </div>
            </div>
            <p className="setting-note">
              {localProvider === 'openmeteo' ? (
                <span>
                  <ShieldCheck size={12} style={{ verticalAlign: 'middle', marginRight: '4px', color: '#10b981' }} />
                  <strong>Recommended:</strong> Open-Meteo is completely free, secure, and works out-of-the-box without requiring an API key.
                </span>
              ) : (
                <span>
                  <HelpCircle size={12} style={{ verticalAlign: 'middle', marginRight: '4px', color: 'var(--accent-color)' }} />
                  Requires a standard OpenWeatherMap <strong>One Call API 3.0</strong> key.
                </span>
              )}
            </p>
          </div>

          {/* API Key (Only if OpenWeatherMap is selected) */}
          {localProvider === 'openweathermap' && (
            <div className="setting-group">
              <span className="setting-label">OpenWeather API Key</span>
              <input
                type="password"
                className="input-text"
                placeholder="Enter API Key..."
                value={localApiKey}
                onChange={(e) => {
                  setLocalApiKey(e.target.value);
                  if (e.target.value.trim()) setKeyError('');
                }}
              />
              {keyError && <span style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '2px' }}>{keyError}</span>}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button type="button" className="btn-save" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
