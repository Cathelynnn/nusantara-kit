/**
 * Validate an Indonesian postal code (5 digits, first digit 1-9).
 * This checks the format only, not whether the code exists.
 */
export function isValidKodePos(input: string): boolean {
  return /^[1-9]\d{4}$/.test(String(input).trim());
}

const KATA_KECIL = new Set(["dan", "di", "ke", "dari", "yang", "atau", "untuk", "pada", "dengan"]);

/**
 * Title-case Indonesian text, keeping short connector words lowercase
 * (except at the start).
 * @example judul("jalan raya di bawah jembatan") // "Jalan Raya di Bawah Jembatan"
 */
export function judul(input: string): string {
  return String(input)
    .toLowerCase()
    .split(/(\s+)/)
    .map((w, i) => (/^\s+$/.test(w) || (i > 0 && KATA_KECIL.has(w)) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join("");
}

/**
 * Turn text into a URL slug.
 * @example slugify("Promo Akhir Tahun 2026!") // "promo-akhir-tahun-2026"
 */
export function slugify(input: string): string {
  return String(input)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
