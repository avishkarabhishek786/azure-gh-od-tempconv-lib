export type Unit = 'C' | 'F';

export function celsiusToFahrenheit(c: number): number {
  return (c * 9) / 5 + 32;
}

export function fahrenheitToCelsius(f: number): number {
  return ((f - 32) * 5) / 9;
}

export function formatTemp(value: number, unit: Unit): string {
  return `${value.toFixed(1)} °${unit}`;
}