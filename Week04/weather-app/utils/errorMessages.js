/**
 * Maps internal error codes (from API throws or validation) to user-visible strings.
 */
export function getErrorMessage(code) {
  switch (code) {
    case 'EMPTY':
      return 'Please enter a city name.';
    case 'NOT_FOUND':
      return 'City not found. Try another spelling or name.';
    case 'NETWORK':
      return 'Network error. Check your connection and try again.';
    case 'MISSING_API_KEY':
      return 'Add your OpenWeatherMap API key in `.env` (see `.env.example`).';
    case 'API_ERROR':
      return 'Could not load weather. Try again later.';
    case 'INVALID_RESPONSE':
      return 'Received an unexpected response from the server.';
    default:
      return 'Something went wrong. Please try again.';
  }
}

/** Use when catching `fetchWeatherFromApi` errors (Error.message holds the code). */
export function getErrorMessageFromError(error) {
  const code = typeof error?.message === 'string' ? error.message : 'UNKNOWN';
  return getErrorMessage(code);
}
