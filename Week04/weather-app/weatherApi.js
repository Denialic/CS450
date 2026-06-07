import { OPENWEATHER_API_KEY, WEATHER_BASE_URL, WEATHER_ICON_BASE } from './config';

/**
 * Normalize a trimmed city string for cache keys (case-insensitive lookup).
 */
export function cacheKeyForCity(trimmedCity) {
  return trimmedCity.toLowerCase();
}

/**
 * Build icon URL from OpenWeather icon code (e.g. "01d").
 */
export function iconUrlFromCode(iconCode) {
  return `${WEATHER_ICON_BASE}/${iconCode}.png`;
}

/**
 * Map raw API JSON to a small object we store and display.
 * weather[] — we only use the first element as required.
 */
export function mapApiResponseToWeather(data) {
  const w0 = data.weather && data.weather[0];
  if (!w0) {
    throw new Error('INVALID_RESPONSE');
  }
  return {
    cityName: data.name,
    countryCode: data.sys?.country ?? '',
    conditionLabel: w0.main || w0.description || '',
    temperatureC: data.main?.temp,
    iconCode: w0.icon,
    iconUrl: iconUrlFromCode(w0.icon),
    // When this record was saved (API fetch time); useful if you extend the app later
    cachedAt: Date.now(),
  };
}

/**
 * Fetch current weather for a city. Uses metric units (Celsius).
 * Throws on network failure, 404 (city not found), or other HTTP errors.
 */
export async function fetchWeatherFromApi(trimmedCity) {
  if (!OPENWEATHER_API_KEY) {
    throw new Error('MISSING_API_KEY');
  }

  const params = new URLSearchParams({
    q: trimmedCity,
    appid: OPENWEATHER_API_KEY,
    units: 'metric',
  });
  const url = `${WEATHER_BASE_URL}?${params.toString()}`;

  let response;
  try {
    response = await fetch(url);
  } catch {
    throw new Error('NETWORK');
  }

  // OpenWeather returns 404 when the city cannot be found
  if (response.status === 404) {
    throw new Error('NOT_FOUND');
  }

  if (!response.ok) {
    throw new Error('API_ERROR');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('INVALID_RESPONSE');
  }

  return mapApiResponseToWeather(data);
}
