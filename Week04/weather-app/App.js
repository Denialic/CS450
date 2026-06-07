import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { ErrorBanner } from './components/ErrorBanner';
import { WeatherCard } from './components/WeatherCard';
import { fetchAndCacheWeather, resolveCacheOrPrepareFetch } from './services/weatherSearch';
import { getErrorMessage, getErrorMessageFromError } from './utils/errorMessages';

export default function App() {
  const [cityInput, setCityInput] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSearch() {
    setError('');

    const step = await resolveCacheOrPrepareFetch(cityInput);
    if (step.empty) {
      setError(getErrorMessage('EMPTY'));
      setWeather(null);
      return;
    }
    if (step.cached) {
      setWeather(step.weather);
      return;
    }

    setLoading(true);
    setWeather(null);
    try {
      const fresh = await fetchAndCacheWeather(step.trimmed);
      setWeather(fresh);
    } catch (e) {
      setWeather(null);
      setError(getErrorMessageFromError(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Weather</Text>
        <Text style={styles.subtitle}>Search a city to see current conditions</Text>

        <TextInput
          style={styles.input}
          placeholder="City name (e.g. London)"
          placeholderTextColor="#889"
          value={cityInput}
          onChangeText={setCityInput}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
          autoCapitalize="words"
          autoCorrect={false}
        />

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={handleSearch}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Search</Text>
          )}
        </Pressable>

        <ErrorBanner message={error} />

        {weather && !loading ? <WeatherCard weather={weather} /> : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#e8f4fc',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 48 : 56,
    paddingBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a2b3c',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#5a6b7c',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: '#c5d8e8',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 17,
    backgroundColor: '#fff',
    color: '#1a2b3c',
  },
  button: {
    marginTop: 12,
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#2b7fc7',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});
