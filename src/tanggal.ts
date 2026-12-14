export const NAMA_HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"] as const;
export const NAMA_BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
] as const;
const BULAN_SINGKAT = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export interface FormatTanggalOptions {
  /** Include day name, e.g. "Senin, ". Default: false */
  hari?: boolean;
  /** Use short month names ("Des"). Default: false */
  singkat?: boolean;
  /** Include time "HH:mm". Default: false */
  jam?: boolean;
}

/**
 * Format a date in Indonesian.
 * @example formatTanggal(new Date(2026, 11, 14), { hari: true }) // "Senin, 14 Desember 2026"
 */
export function formatTanggal(date: Date, options: FormatTanggalOptions = {}): string {
  if (Number.isNaN(date.getTime())) throw new TypeError("formatTanggal: invalid date");
  const bulan = options.singkat ? BULAN_SINGKAT[date.getMonth()] : NAMA_BULAN[date.getMonth()];
  let out = `${date.getDate()} ${bulan} ${date.getFullYear()}`;
  if (options.hari) out = `${NAMA_HARI[date.getDay()]}, ${out}`;
  if (options.jam) {
    const pad = (n: number) => String(n).padStart(2, "0");
    out += ` ${pad(date.getHours())}.${pad(date.getMinutes())}`;
  }
  return out;
}

/**
 * Parse an Indonesian date string like "14 Desember 2026" or "14 Des 2026".
 * Returns `null` if it cannot be parsed.
 */
export function parseTanggal(input: string): Date | null {
  const m = String(input).trim().match(/^(?:[A-Za-z]+,\s*)?(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!m) return null;
  const name = m[2].toLowerCase();
  let month = NAMA_BULAN.findIndex((b) => b.toLowerCase() === name);
  if (month < 0) month = BULAN_SINGKAT.findIndex((b) => b.toLowerCase() === name);
  if (month < 0 && name === "agt") month = 7;
  if (month < 0) return null;
  const day = Number(m[1]);
  const year = Number(m[3]);
  const d = new Date(year, month, day);
  if (d.getFullYear() !== year || d.getMonth() !== month || d.getDate() !== day) return null;
  return d;
}

/**
 * Relative time in Indonesian.
 * @example waktuRelatif(threeDaysAgo) // "3 hari yang lalu"
 */
export function waktuRelatif(date: Date, now: Date = new Date()): string {
  const diff = Math.round((date.getTime() - now.getTime()) / 1000);
  const abs = Math.abs(diff);
  const units: [number, string][] = [
    [60 * 60 * 24 * 365, "tahun"],
    [60 * 60 * 24 * 30, "bulan"],
    [60 * 60 * 24 * 7, "minggu"],
    [60 * 60 * 24, "hari"],
    [60 * 60, "jam"],
    [60, "menit"],
  ];
  if (abs < 60) return "baru saja";
  for (const [secs, label] of units) {
    if (abs >= secs) {
      const n = Math.floor(abs / secs);
      return diff < 0 ? `${n} ${label} yang lalu` : `${n} ${label} lagi`;
    }
  }
  return "baru saja";
}
