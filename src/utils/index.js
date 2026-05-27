export const CAT_COLORS = [
  '#e17055','#e67e22','#fdcb6e','#00b894',
  '#00cec9','#74b9ff','#a29bfe','#fd79a8',
];

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
