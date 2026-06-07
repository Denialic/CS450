/**
 * OpenWeatherMap configuration
 * -------------------------------------------
 * Set your key in `.env` as EXPO_PUBLIC_OPENWEATHER_API_KEY (see `.env.example`).
 * Expo inlines EXPO_PUBLIC_* vars at bundle time — restart `npx expo start` after changing .env.
 */
export const OPENWEATHER_API_KEY =
  process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY?.trim() ?? '';

export const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/** Icon base URL — append icon code + ".png" (e.g. "01d.png") */
export const WEATHER_ICON_BASE = 'https://openweathermap.org/img/w';
