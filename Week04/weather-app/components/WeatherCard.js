import { Image, StyleSheet, Text, View } from 'react-native';

/** Presentational card for one cached/fetched weather snapshot. */
export function WeatherCard({ weather }) {
  if (!weather) return null;
  return (
    <View style={styles.card}>
      <Text style={styles.city}>
        {weather.cityName}
        {weather.countryCode ? (
          <Text style={styles.country}> · {weather.countryCode}</Text>
        ) : null}
      </Text>
      <Text style={styles.condition}>{weather.conditionLabel}</Text>
      <Text style={styles.temp}>
        {typeof weather.temperatureC === 'number'
          ? `${Math.round(weather.temperatureC)}°C`
          : '—'}
      </Text>
      {weather.iconUrl ? (
        <Image
          accessibilityLabel="Weather condition icon"
          style={styles.icon}
          source={{ uri: weather.iconUrl }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 28,
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#d8e8f5',
  },
  city: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a2b3c',
    textAlign: 'center',
  },
  country: {
    fontWeight: '500',
    color: '#5a6b7c',
    fontSize: 18,
  },
  condition: {
    marginTop: 8,
    fontSize: 17,
    color: '#3d5a73',
  },
  temp: {
    marginTop: 12,
    fontSize: 40,
    fontWeight: '700',
    color: '#2b7fc7',
  },
  icon: {
    width: 96,
    height: 96,
    marginTop: 8,
    resizeMode: 'contain',
  },
});
