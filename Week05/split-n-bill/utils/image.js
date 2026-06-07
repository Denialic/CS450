import { Alert } from 'react-native';

export function resolveImageUrl(trimmedUrl, id) {
  const t = trimmedUrl.trim();
  if (!t) return `https://i.pravatar.cc/48?u=${id}`;
  const lower = t.toLowerCase();
  if (lower.startsWith('http://') || lower.startsWith('https://')) return t;
  Alert.alert('Invalid URL', 'Using the default avatar instead.');
  return `https://i.pravatar.cc/48?u=${id}`;
}
