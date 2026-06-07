import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@weather_app_city_cache';

/**
 * In-memory shape: { [normalizedCityKey: string]: weatherObject }
 * We persist one JSON object so we can add/update cities without a schema migration.
 */

export async function loadAllCached() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export async function getCachedWeather(normalizedCityKey) {
  const all = await loadAllCached();
  return all[normalizedCityKey] ?? null;
}

export async function saveWeatherCache(normalizedCityKey, weather) {
  const all = await loadAllCached();
  all[normalizedCityKey] = weather;
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}
