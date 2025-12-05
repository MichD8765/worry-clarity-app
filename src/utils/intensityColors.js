export function getIntensityColor(value) {
  if (value >= 7) return "text-red-600";
  if (value >= 4) return "text-yellow-600";
  return "text-green-600";
}
