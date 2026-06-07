import { cacheKeyForCity, fetchWeatherFromApi } from '../weatherApi';
import { getCachedWeather, saveWeatherCache } from '../storage';

/**
 * First step: trim input and return cached weather if we already have it.
 * @returns {{ empty: true } | { cached: true, weather: object } | { needFetch: true, trimmed: string }}
 */
export async function resolveCacheOrPrepareFetch(rawInput) {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { empty: true };
  }
  const key = cacheKeyForCity(trimmed);
  const cached = await getCachedWeather(key);
  if (cached) {
    return { cached: true, weather: cached };
  }
  return { needFetch: true, trimmed };
}

/** Call only after cache miss: fetch from API and persist. */
export async function fetchAndCacheWeather(trimmed) {
  const key = cacheKeyForCity(trimmed);
  const fresh = await fetchWeatherFromApi(trimmed);
  await saveWeatherCache(key, fresh);
  return fresh;
}
