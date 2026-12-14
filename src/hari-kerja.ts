/**
 * National holidays that fall on the same date every year (MM-DD).
 * Moving holidays (Idulfitri, Iduladha, Nyepi, Waisak, Imlek, etc.) and
 * cuti bersama change every year, so pass them via `libur`.
 */
export const LIBUR_TETAP: Readonly<Record<string, string>> = Object.freeze({
  "01-01": "Tahun Baru Masehi",
  "05-01": "Hari Buruh Internasional",
  "06-01": "Hari Lahir Pancasila",
  "08-17": "Hari Kemerdekaan RI",
  "12-25": "Hari Raya Natal",
});

export interface HariKerjaOptions {
  /** Extra holidays as `YYYY-MM-DD` strings (moving holidays, cuti bersama). */
  libur?: string[];
  /** Treat Saturday as a working day. Default: false */
  sabtuMasuk?: boolean;
}

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** Name of the fixed national holiday on this date, or `null`. */
export function namaLiburTetap(date: Date): string | null {
  return LIBUR_TETAP[`${pad(date.getMonth() + 1)}-${pad(date.getDate())}`] ?? null;
}

/** Check whether a date is a working day (not weekend, not a holiday). */
export function isHariKerja(date: Date, options: HariKerjaOptions = {}): boolean {
  const day = date.getDay();
  if (day === 0) return false;
  if (day === 6 && !options.sabtuMasuk) return false;
  if (namaLiburTetap(date)) return false;
  if (options.libur?.includes(ymd(date))) return false;
  return true;
}

/** Add (or subtract, with a negative number) working days to a date. */
export function tambahHariKerja(date: Date, jumlah: number, options: HariKerjaOptions = {}): Date {
  if (!Number.isInteger(jumlah)) throw new TypeError("tambahHariKerja: jumlah must be an integer");
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const step = jumlah < 0 ? -1 : 1;
  let left = Math.abs(jumlah);
  while (left > 0) {
    d.setDate(d.getDate() + step);
    if (isHariKerja(d, options)) left--;
  }
  return d;
}

/** Count working days between two dates (inclusive of both ends). */
export function hitungHariKerja(mulai: Date, selesai: Date, options: HariKerjaOptions = {}): number {
  let a = new Date(mulai.getFullYear(), mulai.getMonth(), mulai.getDate());
  let b = new Date(selesai.getFullYear(), selesai.getMonth(), selesai.getDate());
  if (a > b) [a, b] = [b, a];
  let count = 0;
  for (const d = a; d <= b; d.setDate(d.getDate() + 1)) {
    if (isHariKerja(d, options)) count++;
  }
  return count;
}
