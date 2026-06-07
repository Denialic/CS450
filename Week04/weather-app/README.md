# Weather App (Week 04)

Expo / React Native app that shows **current weather** for a city using the [OpenWeatherMap](https://openweathermap.org/api) API. Previous lookups are **cached on the device** (AsyncStorage) so repeat searches do not use extra API calls.

## Setup

1. **API key** — Copy `.env.example` to `.env` and set `EXPO_PUBLIC_OPENWEATHER_API_KEY` to your key from [OpenWeatherMap](https://home.openweathermap.org/api_keys). Restart Expo after editing `.env`.

2. **Install** (if needed):

   ```bash
   npm install
   ```

## Run

From this folder:

```bash
npm start
```

Then press `a` (Android), `i` (iOS), or scan the QR code with **Expo Go** on your phone.

- Android emulator: `npm run android`
- iOS simulator (macOS): `npm run ios`

## Project layout

| File | Role |
|------|------|
| `App.js` | Single main screen: input, search, wires state to components |
| `components/ErrorBanner.js` | Error message UI |
| `components/WeatherCard.js` | Weather result UI |
| `services/weatherSearch.js` | Cache-first lookup, then fetch + save |
| `utils/errorMessages.js` | Maps error codes to user-facing strings |
| `config.js` | Reads `EXPO_PUBLIC_OPENWEATHER_API_KEY` from `.env` |
| `.env` | Your real API key (not committed; use `.env.example` as a template) |
| `weatherApi.js` | HTTP fetch, map JSON → display model, icon URL |
| `storage.js` | Load/save cached cities in AsyncStorage |

## Behavior

- Search checks **local cache** first (key = city name, lowercased).
- If missing, calls the API, then **saves** the result.
- Handles empty input, city not found (HTTP 404), and network/API errors with on-screen messages.
