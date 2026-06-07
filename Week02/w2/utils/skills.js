export function levelToEmoji(level) {
  const normalized = String(level ?? '').trim().toLowerCase();
  if (normalized === 'beginner') return '👶';
  if (normalized === 'intermediate') return '👍';
  if (normalized === 'advanced') return '💪';
  return '⭐';
}

