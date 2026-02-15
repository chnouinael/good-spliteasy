const SEED_COLORS = [
  '#2D6A4F', '#40916C', '#52B788', '#74C69D', '#95D5B2',
  '#1B4965', '#5FA8D3', '#62B6CB', '#BEE9E8', '#CAE9FF',
  '#9B5DE5', '#F15BB5', '#00BBF9', '#00F5D4', '#FEE440',
  '#E63946', '#F4A261', '#E9C46A', '#2A9D8F', '#264653',
];

/**
 * Génère une couleur hex déterministe à partir d'un nom (pour les avatars).
 */
export function getColorForName(name: string): string {
  let hash = 0;
  const str = name.trim() || '?';
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  const index = Math.abs(hash) % SEED_COLORS.length;
  return SEED_COLORS[index];
}
