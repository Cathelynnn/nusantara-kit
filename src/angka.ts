/**
 * Format a number with Indonesian separators (dot for thousands, comma for decimals).
 * @example formatAngka(1234567.891, 2) // "1.234.567,89"
 */
export function formatAngka(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) throw new TypeError("formatAngka: value must be a finite number");
  const negative = value < 0;
  const [intPart, decPart] = Math.abs(value).toFixed(decimals).split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${negative ? "-" : ""}${grouped}${decPart ? "," + decPart : ""}`;
}

/**
 * Short Indonesian number format, common in UIs.
 * @example singkatAngka(1250000) // "1,3 jt"
 * @example singkatAngka(2500000000) // "2,5 M"
 */
export function singkatAngka(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) throw new TypeError("singkatAngka: value must be a finite number");
  const abs = Math.abs(value);
  const units: [number, string][] = [[1e12, "T"], [1e9, "M"], [1e6, "jt"], [1e3, "rb"]];
  for (const [size, label] of units) {
    if (abs >= size) {
      const n = (value / size).toFixed(decimals).replace(/\.?0+$/, "").replace(".", ",");
      return `${n} ${label}`;
    }
  }
  return formatAngka(value);
}
