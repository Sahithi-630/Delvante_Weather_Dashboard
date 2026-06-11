import React from 'react';

export default function SVGIcon({ type, className = '' }) {
  const iconStyle = {
    width: '100%',
    height: '100%',
    display: 'block',
  };

  // Switch between icon types
  switch (type) {
    case 'clear':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes sun-rotate {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes sun-pulse {
              0%, 100% { transform: scale(1); filter: drop-shadow(0 0 2px rgba(251, 191, 36, 0.6)); }
              50% { transform: scale(1.05); filter: drop-shadow(0 0 8px rgba(251, 191, 36, 0.9)); }
            }
            .sun-core {
              animation: sun-pulse 4s ease-in-out infinite;
              transform-origin: 32px 32px;
            }
            .sun-rays {
              animation: sun-rotate 30s linear infinite;
              transform-origin: 32px 32px;
            }
          `}</style>
          <circle className="sun-core" cx="32" cy="32" r="13" fill="#fbbf24" />
          <g className="sun-rays" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round">
            <line x1="32" y1="8" x2="32" y2="14" />
            <line x1="32" y1="50" x2="32" y2="56" />
            <line x1="8" y1="32" x2="14" y2="32" />
            <line x1="50" y1="32" x2="56" y2="32" />
            <line x1="15" y1="15" x2="19.24" y2="19.24" />
            <line x1="44.76" y1="44.76" x2="49" y2="49" />
            <line x1="15" y1="49" x2="19.24" y2="44.76" />
            <line x1="44.76" y1="19.24" x2="49" y2="15" />
          </g>
        </svg>
      );

    case 'clear-night':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes moon-float {
              0%, 100% { transform: translateY(0px) rotate(-5deg); }
              50% { transform: translateY(-4px) rotate(5deg); }
            }
            .moon {
              animation: moon-float 5s ease-in-out infinite;
              transform-origin: 32px 32px;
            }
          `}</style>
          <path
            className="moon"
            d="M36 44 A14 14 0 1 1 42 20 A11 11 0 1 0 36 44 Z"
            fill="#c084fc"
            filter="drop-shadow(0 0 6px rgba(167, 139, 250, 0.5))"
          />
        </svg>
      );

    case 'mostly-clear':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes sun-spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            @keyframes cloud-drift {
              0%, 100% { transform: translateY(0px) translateX(0px); }
              50% { transform: translateY(-2px) translateX(2px); }
            }
            .partly-sun {
              animation: sun-spin 40s linear infinite;
              transform-origin: 24px 24px;
            }
            .partly-cloud {
              animation: cloud-drift 4s ease-in-out infinite;
            }
          `}</style>
          <g className="partly-sun">
            <circle cx="24" cy="24" r="9" fill="#fbbf24" />
            <g stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round">
              <line x1="24" y1="6" x2="24" y2="10" />
              <line x1="24" y1="38" x2="24" y2="42" />
              <line x1="6" y1="24" x2="10" y2="24" />
              <line x1="38" y1="24" x2="42" y2="24" />
              <line x1="11.3" y1="11.3" x2="14.1" y2="14.1" />
              <line x1="33.9" y1="33.9" x2="36.7" y2="36.7" />
              <line x1="11.3" y1="36.7" x2="14.1" y2="33.9" />
              <line x1="33.9" y1="14.1" x2="36.7" y2="11.3" />
            </g>
          </g>
          <path
            className="partly-cloud"
            d="M46 42 a9 9 0 0 0 -9 -9 a9 9 0 0 0 -17 3.5 a6 6 0 0 0 1.5 11.5 h24.5 a9 9 0 0 0 0 -6 Z"
            fill="#e2e8f0"
            opacity="0.95"
            filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))"
          />
        </svg>
      );

    case 'mostly-clear-night':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes moon-drift {
              0%, 100% { transform: translateY(0px) rotate(-5deg); }
              50% { transform: translateY(-3px) rotate(5deg); }
            }
            @keyframes cloud-drift-night {
              0%, 100% { transform: translateY(0px) translateX(0px); }
              50% { transform: translateY(-2px) translateX(1px); }
            }
            .night-moon {
              animation: moon-drift 6s ease-in-out infinite;
              transform-origin: 24px 24px;
            }
            .night-cloud {
              animation: cloud-drift-night 4s ease-in-out infinite;
            }
          `}</style>
          <path
            className="night-moon"
            d="M26 34 A10 10 0 1 1 31 17 A8 8 0 1 0 26 34 Z"
            fill="#c084fc"
            filter="drop-shadow(0 0 4px rgba(167, 139, 250, 0.4))"
          />
          <path
            className="night-cloud"
            d="M46 42 a9 9 0 0 0 -9 -9 a9 9 0 0 0 -17 3.5 a6 6 0 0 0 1.5 11.5 h24.5 a9 9 0 0 0 0 -6 Z"
            fill="#94a3b8"
            opacity="0.9"
            filter="drop-shadow(0 4px 6px rgba(0,0,0,0.2))"
          />
        </svg>
      );

    case 'cloudy':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes cloud-float-1 {
              0%, 100% { transform: translateY(0px) scale(1); }
              50% { transform: translateY(-3px) scale(1.02); }
            }
            @keyframes cloud-float-2 {
              0%, 100% { transform: translateY(0px) translateX(0px); }
              50% { transform: translateY(2px) translateX(-2px); }
            }
            .cloud-bg {
              animation: cloud-float-2 6s ease-in-out infinite;
            }
            .cloud-fg {
              animation: cloud-float-1 4.5s ease-in-out infinite;
            }
          `}</style>
          <path
            className="cloud-bg"
            d="M32 26 a8 8 0 0 0 -8 8 a8 8 0 0 0 -14 3 a6 6 0 0 0 1 11 h21 a8 8 0 0 0 0 -5 Z"
            fill="#475569"
            opacity="0.75"
          />
          <path
            className="cloud-fg"
            d="M48 38 a9 9 0 0 0 -9 -9 a9 9 0 0 0 -17 3.5 a6 6 0 0 0 1.5 11.5 h24.5 a9 9 0 0 0 0 -6 Z"
            fill="#cbd5e1"
            filter="drop-shadow(0 6px 10px rgba(0,0,0,0.25))"
          />
        </svg>
      );

    case 'foggy':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes fog-slide {
              0%, 100% { transform: translateX(-4px); opacity: 0.6; }
              50% { transform: translateX(4px); opacity: 0.9; }
            }
            @keyframes cloud-fog {
              0%, 100% { transform: translateY(-1px); }
              50% { transform: translateY(2px); }
            }
            .fog-cloud {
              animation: cloud-fog 5s ease-in-out infinite;
            }
            .fog-line-1 { animation: fog-slide 4s ease-in-out infinite; }
            .fog-line-2 { animation: fog-slide 4s ease-in-out infinite 1.3s; }
            .fog-line-3 { animation: fog-slide 4s ease-in-out infinite 2.6s; }
          `}</style>
          <path
            className="fog-cloud"
            d="M44 32 a8 8 0 0 0 -8 -8 a8 8 0 0 0 -15 3.5 a5.5 5.5 0 0 0 1 10.5 h22 a8 8 0 0 0 0 -6 Z"
            fill="#64748b"
            opacity="0.85"
          />
          <line className="fog-line-1" x1="12" y1="42" x2="52" y2="42" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
          <line className="fog-line-2" x1="18" y1="48" x2="46" y2="48" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
          <line className="fog-line-3" x1="14" y1="54" x2="50" y2="54" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'drizzle':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes rain-drizzle {
              0% { transform: translateY(-8px); opacity: 0; }
              40% { opacity: 0.9; }
              100% { transform: translateY(12px); opacity: 0; }
            }
            .drizzle-drop-1 { animation: rain-drizzle 1.8s infinite linear; }
            .drizzle-drop-2 { animation: rain-drizzle 1.8s infinite linear 0.6s; }
            .drizzle-drop-3 { animation: rain-drizzle 1.8s infinite linear 1.2s; }
          `}</style>
          <path
            d="M46 32 a9 9 0 0 0 -9 -9 a9 9 0 0 0 -17 3.5 a6 6 0 0 0 1.5 11.5 h24.5 a9 9 0 0 0 0 -6 Z"
            fill="#475569"
          />
          <line className="drizzle-drop-1" x1="22" y1="40" x2="19" y2="48" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
          <line className="drizzle-drop-2" x1="30" y1="41" x2="27" y2="49" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
          <line className="drizzle-drop-3" x1="38" y1="40" x2="35" y2="48" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'rainy':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes rain-fall {
              0% { transform: translateY(-10px); opacity: 0; }
              50% { opacity: 1; }
              100% { transform: translateY(14px); opacity: 0; }
            }
            .rain-drop-1 { animation: rain-fall 1.3s infinite linear; }
            .rain-drop-2 { animation: rain-fall 1.3s infinite linear 0.4s; }
            .rain-drop-3 { animation: rain-fall 1.3s infinite linear 0.8s; }
          `}</style>
          <path
            d="M46 30 a9 9 0 0 0 -9 -9 a9 9 0 0 0 -17 3.5 a6 6 0 0 0 1.5 11.5 h24.5 a9 9 0 0 0 0 -6 Z"
            fill="#334155"
          />
          <line className="rain-drop-1" x1="22" y1="38" x2="18" y2="50" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
          <line className="rain-drop-2" x1="31" y1="40" x2="27" y2="52" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
          <line className="rain-drop-3" x1="40" y1="38" x2="36" y2="50" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'rain-showers':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes rain-fall-heavy {
              0% { transform: translateY(-12px); opacity: 0; }
              50% { opacity: 1; }
              100% { transform: translateY(16px); opacity: 0; }
            }
            .heavy-rain-1 { animation: rain-fall-heavy 1s infinite linear; }
            .heavy-rain-2 { animation: rain-fall-heavy 1s infinite linear 0.3s; }
            .heavy-rain-3 { animation: rain-fall-heavy 1s infinite linear 0.6s; }
            .heavy-rain-4 { animation: rain-fall-heavy 1s infinite linear 0.8s; }
          `}</style>
          <path
            d="M46 28 a9 9 0 0 0 -9 -9 a9 9 0 0 0 -17 3.5 a6 6 0 0 0 1.5 11.5 h24.5 a9 9 0 0 0 0 -6 Z"
            fill="#1e293b"
          />
          <line className="heavy-rain-1" x1="20" y1="36" x2="16" y2="52" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
          <line className="heavy-rain-2" x1="28" y1="38" x2="24" y2="54" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
          <line className="heavy-rain-3" x1="36" y1="36" x2="32" y2="52" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
          <line className="heavy-rain-4" x1="44" y1="37" x2="40" y2="53" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'snowy':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes snow-fall {
              0% { transform: translateY(-8px) rotate(0deg); opacity: 0; }
              50% { opacity: 0.9; }
              100% { transform: translateY(14px) rotate(180deg); opacity: 0; }
            }
            .flake-1 { animation: snow-fall 2.5s infinite linear; }
            .flake-2 { animation: snow-fall 2.5s infinite linear 0.8s; }
            .flake-3 { animation: snow-fall 2.5s infinite linear 1.6s; }
          `}</style>
          <path
            d="M46 30 a9 9 0 0 0 -9 -9 a9 9 0 0 0 -17 3.5 a6 6 0 0 0 1.5 11.5 h24.5 a9 9 0 0 0 0 -6 Z"
            fill="#475569"
            opacity="0.95"
          />
          <g fill="#93c5fd">
            {/* Flake 1 */}
            <g className="flake-1" transform="translate(20, 38)">
              <circle cx="0" cy="0" r="2.5" />
            </g>
            {/* Flake 2 */}
            <g className="flake-2" transform="translate(30, 41)">
              <circle cx="0" cy="0" r="2.5" />
            </g>
            {/* Flake 3 */}
            <g className="flake-3" transform="translate(40, 39)">
              <circle cx="0" cy="0" r="2.5" />
            </g>
          </g>
        </svg>
      );

    case 'snowy-rain':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes mix-rain {
              0% { transform: translateY(-8px); opacity: 0; }
              50% { opacity: 0.8; }
              100% { transform: translateY(12px); opacity: 0; }
            }
            @keyframes mix-snow {
              0% { transform: translateY(-8px); opacity: 0; }
              50% { opacity: 0.8; }
              100% { transform: translateY(12px); opacity: 0; }
            }
            .mix-drop { animation: mix-rain 1.6s infinite linear; }
            .mix-flake { animation: mix-snow 2.2s infinite linear 0.7s; }
          `}</style>
          <path
            d="M46 30 a9 9 0 0 0 -9 -9 a9 9 0 0 0 -17 3.5 a6 6 0 0 0 1.5 11.5 h24.5 a9 9 0 0 0 0 -6 Z"
            fill="#475569"
          />
          <line className="mix-drop" x1="22" y1="40" x2="19" y2="48" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <circle className="mix-flake" cx="30" cy="42" r="2" fill="#e2e8f0" />
          <line className="mix-drop" x1="38" y1="40" x2="35" y2="48" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'stormy':
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <style>{`
            @keyframes bolt-flash {
              0%, 90%, 94%, 98%, 100% { opacity: 0; }
              92%, 96% { opacity: 1; }
            }
            @keyframes thunder-cloud {
              0%, 100% { fill: #1e293b; }
              92%, 96% { fill: #334155; }
            }
            @keyframes rain-storm {
              0% { transform: translateY(-8px); opacity: 0; }
              50% { opacity: 0.8; }
              100% { transform: translateY(12px); opacity: 0; }
            }
            .storm-cloud {
              animation: thunder-cloud 4s ease-in-out infinite;
            }
            .lightning-bolt {
              animation: bolt-flash 4s infinite;
              transform-origin: 32px 32px;
            }
            .storm-drop-1 { animation: rain-storm 1.2s infinite linear; }
            .storm-drop-2 { animation: rain-storm 1.2s infinite linear 0.4s; }
            .storm-drop-3 { animation: rain-storm 1.2s infinite linear 0.8s; }
          `}</style>
          <path
            className="storm-cloud"
            d="M46 26 a9 9 0 0 0 -9 -9 a9 9 0 0 0 -17 3.5 a6 6 0 0 0 1.5 11.5 h24.5 a9 9 0 0 0 0 -6 Z"
            fill="#1e293b"
          />
          <line className="storm-drop-1" x1="22" y1="36" x2="19" y2="48" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <line className="storm-drop-2" x1="30" y1="38" x2="27" y2="50" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <line className="storm-drop-3" x1="38" y1="36" x2="35" y2="48" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <polygon
            className="lightning-bolt"
            points="30,32 36,32 32,44 38,44 28,56 32,46 28,46"
            fill="#f59e0b"
            filter="drop-shadow(0 0 6px #f59e0b)"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" style={iconStyle} className={className}>
          <circle cx="32" cy="32" r="12" fill="#fbbf24" />
        </svg>
      );
  }
}
