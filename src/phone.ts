export type Operator = "Telkomsel" | "Indosat" | "XL" | "Axis" | "Tri" | "Smartfren";

const PREFIX: Record<string, Operator> = {};
const add = (op: Operator, prefixes: string[]) => prefixes.forEach((p) => (PREFIX[p] = op));
add("Telkomsel", ["811", "812", "813", "821", "822", "823", "851", "852", "853"]);
add("Indosat", ["814", "815", "816", "855", "856", "857", "858"]);
add("XL", ["817", "818", "819", "859", "877", "878"]);
add("Axis", ["831", "832", "833", "838"]);
add("Tri", ["895", "896", "897", "898", "899"]);
add("Smartfren", ["881", "882", "883", "884", "885", "886", "887", "888", "889"]);

/**
 * Normalize an Indonesian mobile number to E.164 (`+628...`).
 * Accepts `08..`, `628..`, `+628..`, `8..`, with spaces/dashes/dots.
 * Returns `null` if it is not a valid Indonesian mobile number.
 */
export function normalizePhone(input: string): string | null {
  let digits = String(input).replace(/[\s\-().]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  if (!/^\d+$/.test(digits)) return null;

  if (digits.startsWith("62")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = digits.slice(1);

  // Mobile numbers: 8xx + 6..9 more digits (total 9..12 digits after country code)
  if (!/^8\d{8,11}$/.test(digits)) return null;
  return `+62${digits}`;
}

/** Check whether the input is a valid Indonesian mobile number. */
export function isValidPhone(input: string): boolean {
  return normalizePhone(input) !== null;
}

/** Format to local style, e.g. `0812-3456-7890`. */
export function formatPhone(input: string): string | null {
  const e164 = normalizePhone(input);
  if (!e164) return null;
  const local = "0" + e164.slice(3);
  return [local.slice(0, 4), local.slice(4, 8), local.slice(8)].filter(Boolean).join("-");
}

/**
 * Guess the original operator from the prefix.
 * Note: numbers can be ported between operators, so treat this as a hint.
 */
export function detectOperator(input: string): Operator | null {
  const e164 = normalizePhone(input);
  if (!e164) return null;
  return PREFIX[e164.slice(3, 6)] ?? null;
}
