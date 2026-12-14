export interface FormatRupiahOptions {
  /** Prefix symbol. Default: "Rp" */
  symbol?: string;
  /** Put a space between symbol and number. Default: false ("Rp1.000") */
  space?: boolean;
  /** Number of decimal digits (separated by comma). Default: 0 */
  decimals?: number;
}

/**
 * Format a number as Indonesian Rupiah.
 * @example formatRupiah(1500000) // "Rp1.500.000"
 */
export function formatRupiah(value: number, options: FormatRupiahOptions = {}): string {
  if (!Number.isFinite(value)) throw new TypeError("formatRupiah: value must be a finite number");
  const { symbol = "Rp", space = false, decimals = 0 } = options;
  const negative = value < 0;
  const fixed = Math.abs(value).toFixed(decimals);
  const [intPart, decPart] = fixed.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const number = decPart ? `${grouped},${decPart}` : grouped;
  return `${negative ? "-" : ""}${symbol}${space ? " " : ""}${number}`;
}

/**
 * Parse a Rupiah string back to a number.
 * @example parseRupiah("Rp 1.500.000,50") // 1500000.5
 */
export function parseRupiah(input: string): number {
  const negative = /^\s*-/.test(input);
  const cleaned = input.replace(/[^\d,]/g, "").replace(",", ".");
  if (cleaned === "" || cleaned === ".") return NaN;
  const n = Number(cleaned);
  return negative ? -n : n;
}
