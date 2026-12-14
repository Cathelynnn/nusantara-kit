/**
 * Format an NPWP.
 * - 15 digits (old format) → `XX.XXX.XXX.X-XXX.XXX`
 * - 16 digits (new format, NIK-based) → returned as plain 16 digits
 * Returns `null` if the length is neither 15 nor 16.
 */
export function formatNpwp(input: string): string | null {
  const d = String(input).replace(/\D/g, "");
  if (d.length === 16) return d;
  if (d.length !== 15) return null;
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}.${d.slice(8, 9)}-${d.slice(9, 12)}.${d.slice(12, 15)}`;
}

/** Check that an NPWP has 15 or 16 digits (structure only). */
export function isValidNpwp(input: string): boolean {
  const raw = String(input).trim();
  if (!/^[\d.\-\s]+$/.test(raw)) return false;
  const d = raw.replace(/\D/g, "");
  return d.length === 15 || d.length === 16;
}
