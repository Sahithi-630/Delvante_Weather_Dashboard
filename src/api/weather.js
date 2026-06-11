// Weather API Service using Open-Meteo and OpenWeatherMap (optional)

// Maps WMO weather codes to display names, icons, and theme classes
// WMO weather codes: https://open-meteo.com/en/docs
export const weatherCodeMap = {
  0: { label: 'Clear Sky', icon: 'clear', theme: 'theme-sunny' },
  1: { label: 'Mainly Clear', icon: 'mostly-clear', theme: 'theme-sunny' },
  2: { label: 'Partly Cloudy', icon: 'cloudy', theme: 'theme-cloudy' },
  3: { label: 'Overcast', icon: 'cloudy', theme: 'theme-cloudy' },
  45: { label: 'Foggy', icon: 'foggy', theme: 'theme-foggy' },
  48: { label: 'Depositing Rime Fog', icon: 'foggy', theme: 'theme-foggy' },
  51: { label: 'Light Drizzle', icon: 'drizzle', theme: 'theme-rainy' },
  53: { label: 'Moderate Drizzle', icon: 'drizzle', theme: 'theme-rainy' },
  55: { label: 'Dense Drizzle', icon: 'drizzle', theme: 'theme-rainy' },
  56: { label: 'Light Freezing Drizzle', icon: 'snowy-rain', theme: 'theme-snowy' },
  57: { label: 'Dense Freezing Drizzle', icon: 'snowy-rain', theme: 'theme-snowy' },
  61: { label: 'Slight Rain', icon: 'rainy', theme: 'theme-rainy' },
  63: { label: 'Moderate Rain', icon: 'rainy', theme: 'theme-rainy' },
  65: { label: 'Heavy Rain', icon: 'rainy', theme: 'theme-rainy' },
  66: { label: 'Light Freezing Rain', icon: 'snowy-rain', theme: 'theme-snowy' },
  67: { label: 'Heavy Freezing Rain', icon: 'snowy-rain', theme: 'theme-snowy' },
  71: { label: 'Slight Snowfall', icon: 'snowy', theme: 'theme-snowy' },
  73: { label: 'Moderate Snowfall', icon: 'snowy', theme: 'theme-snowy' },
  75: { label: 'Heavy Snowfall', icon: 'snowy', theme: 'theme-snowy' },
  77: { label: 'Snow Grains', icon: 'snowy', theme: 'theme-snowy' },
  80: { label: 'Slight Rain Showers', icon: 'rain-showers', theme: 'theme-rainy' },
  81: { label: 'Moderate Rain Showers', icon: 'rain-showers', theme: 'theme-rainy' },
  82: { label: 'Violent Rain Showers', icon: 'rain-showers', theme: 'theme-rainy' },
  85: { label: 'Slight Snow Showers', icon: 'snowy', theme: 'theme-snowy' },
  86: { label: 'Heavy Snow Showers', icon: 'snowy', theme: 'theme-snowy' },
  95: { label: 'Thunderstorm', icon: 'stormy', theme: 'theme-stormy' },
  96: { label: 'Thunderstorm with Slight Hail', icon: 'stormy', theme: 'theme-stormy' },
  99: { label: 'Thunderstorm with Heavy Hail', icon: 'stormy', theme: 'theme-stormy' }
};

export function getWeatherDetails(code, isDay = 1) {
  const mapping = weatherCodeMap[code] || { label: 'Unknown', icon: 'clear', theme: 'theme-sunny' };
  
  // If it's night and the theme is sunny, we want to transition to a night theme
  let theme = mapping.theme;
  let icon = mapping.icon;
  if (!isDay) {
    if (theme === 'theme-sunny') {
      theme = 'theme-night';
    }
    if (icon === 'clear') {
      icon = 'clear-night';
    } else if (icon === 'mostly-clear') {
      icon = 'mostly-clear-night';
    }
  }
  
  return { ...mapping, theme, icon };
}

// Open-Meteo Geocoding API: search city by name
export async function searchLocations(query) {
  if (!query || query.trim().length < 2) return [];
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=8&language=en&format=json`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Geocoding search failed');
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error('Error in searchLocations:', error);
    return [];
  }
}

// Fetch weather coordinates from browser geolocation IP
export async function getCityNameFromCoords(lat, lon) {
  // Free reverse geocoding from Open-Meteo is not direct, but we can use OSM Nominatim or a basic fallback.
  // Nominatim requires user-agent header. Let's use a simple fetch or default name.
  try {
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=10`, {
      headers: {
        'Accept-Language': 'en'
      }
    });
    if (response.ok) {
      const data = await response.json();
      return {
        name: data.address.city || data.address.town || data.address.village || data.address.suburb || 'My Location',
        admin1: data.address.state || data.address.county || '',
        country: data.address.country || ''
      };
    }
  } catch (e) {
    console.error('Nominatim reverse geocoding failed, using fallback', e);
  }
  return { name: 'Current Location', admin1: '', country: '' };
}

// Fetch complete weather data from Open-Meteo
export async function fetchWeatherData(lat, lon) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=auto`;
  
  const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi,us_aqi,pm2_5,pm10,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&timezone=auto`;

  try {
    const [weatherRes, aqiRes] = await Promise.all([
      fetch(weatherUrl),
      fetch(aqiUrl).catch(err => {
        console.warn('AQI fetch failed, continuing without AQI data', err);
        return null;
      })
    ]);

    if (!weatherRes.ok) throw new Error('Failed to fetch weather data');
    
    const weatherData = await weatherRes.json();
    let aqiData = null;
    if (aqiRes && aqiRes.ok) {
      aqiData = await aqiRes.json();
    }

    // Clean and normalize the response
    const current = weatherData.current;
    const hourly = weatherData.hourly;
    const daily = weatherData.daily;

    // Build normalized data
    const formattedData = {
      lat,
      lon,
      current: {
        temp: current.temperature_2m,
        humidity: current.relative_humidity_2m,
        feelsLike: current.apparent_temperature,
        isDay: current.is_day,
        windSpeed: current.wind_speed_10m,
        windDir: current.wind_direction_10m,
        pressure: current.pressure_msl,
        cloudCover: current.cloud_cover,
        weatherCode: current.weather_code,
        precipitation: current.precipitation,
        ...getWeatherDetails(current.weather_code, current.is_day)
      },
      hourly: hourly.time.map((time, idx) => ({
        time: new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
        rawTime: time,
        temp: hourly.temperature_2m[idx],
        humidity: hourly.relative_humidity_2m[idx],
        weatherCode: hourly.weather_code[idx],
        windSpeed: hourly.wind_speed_10m[idx],
        precipProb: hourly.precipitation_probability[idx],
        ...getWeatherDetails(hourly.weather_code[idx], 1) // default to day for icons in forecast or compute based on sunrise/sunset
      })).slice(0, 24), // Keep next 24 hours
      daily: daily.time.map((date, idx) => {
        const parsedDate = new Date(date + 'T00:00');
        const dayName = parsedDate.toLocaleDateString('en-US', { weekday: 'short' });
        const fullDate = parsedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        return {
          dayName,
          fullDate,
          rawDate: date,
          tempMax: daily.temperature_2m_max[idx],
          tempMin: daily.temperature_2m_min[idx],
          feelsLikeMax: daily.apparent_temperature_max[idx],
          feelsLikeMin: daily.apparent_temperature_min[idx],
          weatherCode: daily.weather_code[idx],
          sunrise: daily.sunrise[idx] ? new Date(daily.sunrise[idx]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
          rawSunrise: daily.sunrise[idx],
          sunset: daily.sunset[idx] ? new Date(daily.sunset[idx]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
          rawSunset: daily.sunset[idx],
          uvIndex: daily.uv_index_max[idx],
          precipSum: daily.precipitation_sum[idx],
          precipProbMax: daily.precipitation_probability_max[idx],
          windSpeedMax: daily.wind_speed_10m_max[idx],
          ...getWeatherDetails(daily.weather_code[idx], 1)
        };
      }),
      aqi: aqiData ? {
        usAqi: aqiData.current.us_aqi,
        euAqi: aqiData.current.european_aqi,
        pm2_5: aqiData.current.pm2_5,
        pm10: aqiData.current.pm10,
        co: aqiData.current.carbon_monoxide,
        no2: aqiData.current.nitrogen_dioxide,
        so2: aqiData.current.sulphur_dioxide,
        o3: aqiData.current.ozone
      } : null
    };

    return formattedData;
  } catch (error) {
    console.error('Error fetching weather:', error);
    throw error;
  }
}

// Fetch weather from OpenWeatherMap (alternative implementation if user sets custom API Key)
export async function fetchOpenWeatherMapData(lat, lon, apiKey) {
  const url = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely&appid=${apiKey}&units=metric`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('OpenWeatherMap API request failed');
  const data = await response.json();
  
  // Normalize OWM data to the same schema
  // (We'll implement a translation here so the application works seamlessly with OWM as well!)
  return {
    lat,
    lon,
    current: {
      temp: data.current.temp,
      humidity: data.current.humidity,
      feelsLike: data.current.feels_like,
      isDay: data.current.dt > data.current.sunrise && data.current.dt < data.current.sunset ? 1 : 0,
      windSpeed: data.current.wind_speed * 3.6, // convert m/s to km/h
      windDir: data.current.wind_deg,
      pressure: data.current.pressure,
      cloudCover: data.current.clouds,
      weatherCode: data.current.weather[0].id,
      precipitation: data.current.rain ? (data.current.rain['1h'] || 0) : 0,
      label: data.current.weather[0].main,
      icon: owmWeatherCodeToIcon(data.current.weather[0].id, data.current.dt > data.current.sunrise && data.current.dt < data.current.sunset),
      theme: owmWeatherCodeToTheme(data.current.weather[0].id, data.current.dt > data.current.sunrise && data.current.dt < data.current.sunset)
    },
    hourly: data.hourly.slice(0, 24).map(h => ({
      time: new Date(h.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
      rawTime: new Date(h.dt * 1000).toISOString(),
      temp: h.temp,
      humidity: h.humidity,
      weatherCode: h.weather[0].id,
      windSpeed: h.wind_speed * 3.6,
      precipProb: Math.round(h.pop * 100),
      label: h.weather[0].main,
      icon: owmWeatherCodeToIcon(h.weather[0].id, true),
      theme: owmWeatherCodeToTheme(h.weather[0].id, true)
    })),
    daily: data.daily.map(d => {
      const parsedDate = new Date(d.dt * 1000);
      return {
        dayName: parsedDate.toLocaleDateString('en-US', { weekday: 'short' }),
        fullDate: parsedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        rawDate: parsedDate.toISOString().split('T')[0],
        tempMax: d.temp.max,
        tempMin: d.temp.min,
        feelsLikeMax: d.feels_like.day,
        feelsLikeMin: d.feels_like.night,
        weatherCode: d.weather[0].id,
        sunrise: new Date(d.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        rawSunrise: new Date(d.sunrise * 1000).toISOString(),
        sunset: new Date(d.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        rawSunset: new Date(d.sunset * 1000).toISOString(),
        uvIndex: d.uvi,
        precipSum: d.rain || 0,
        precipProbMax: Math.round(d.pop * 100),
        windSpeedMax: d.wind_speed * 3.6,
        label: d.weather[0].main,
        icon: owmWeatherCodeToIcon(d.weather[0].id, true),
        theme: owmWeatherCodeToTheme(d.weather[0].id, true)
      };
    }),
    aqi: null // OpenWeatherMap air quality requires separate endpoint, we will fallback gracefully
  };
}

// Convert OpenWeatherMap condition code to our icon names
function owmWeatherCodeToIcon(id, isDay) {
  if (id >= 200 && id < 300) return 'stormy';
  if (id >= 300 && id < 400) return 'drizzle';
  if (id >= 500 && id < 600) return id === 500 ? 'drizzle' : 'rainy';
  if (id >= 600 && id < 700) return 'snowy';
  if (id >= 700 && id < 800) return 'foggy';
  if (id === 800) return isDay ? 'clear' : 'clear-night';
  if (id === 801) return isDay ? 'mostly-clear' : 'mostly-clear-night';
  return 'cloudy'; // 802, 803, 804
}

// Convert OpenWeatherMap condition code to our theme classes
function owmWeatherCodeToTheme(id, isDay) {
  if (!isDay) return 'theme-night';
  if (id >= 200 && id < 300) return 'theme-stormy';
  if (id >= 300 && id < 600) return 'theme-rainy';
  if (id >= 600 && id < 700) return 'theme-snowy';
  if (id >= 700 && id < 800) return 'theme-foggy';
  if (id === 800 || id === 801) return 'theme-sunny';
  return 'theme-cloudy';
}
