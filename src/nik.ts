import { PROVINSI } from "./provinsi.js";

export interface NikInfo {
  nik: string;
  kodeProvinsi: string;
  provinsi: string | null;
  kodeKabupaten: string;
  kodeKecamatan: string;
  jenisKelamin: "L" | "P";
  /** Birth date as YYYY-MM-DD. Century is guessed relative to `referenceYear`. */
  tanggalLahir: string;
  nomorUrut: string;
}

export interface ParseNikOptions {
  /** Year used to guess the birth century. Default: current year. */
  referenceYear?: number;
}

function isValidDate(y: number, m: number, d: number): boolean {
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/**
 * Parse an Indonesian NIK (Nomor Induk Kependudukan).
 * Returns `null` if the structure is invalid. This checks the format only;
 * it cannot tell whether a NIK is actually registered.
 */
export function parseNik(input: string, options: ParseNikOptions = {}): NikInfo | null {
  const nik = String(input).replace(/\D/g, "");
  if (nik.length !== 16) return null;

  const kodeProvinsi = nik.slice(0, 2);
  if (!(kodeProvinsi in PROVINSI)) return null;

  let day = Number(nik.slice(6, 8));
  const month = Number(nik.slice(8, 10));
  const yy = Number(nik.slice(10, 12));
  const jenisKelamin: "L" | "P" = day > 40 ? "P" : "L";
  if (day > 40) day -= 40;

  const refYear = options.referenceYear ?? new Date().getFullYear();
  const refYY = refYear % 100;
  const century = Math.floor(refYear / 100) * 100;
  const year = yy > refYY ? century - 100 + yy : century + yy;
  if (!isValidDate(year, month, day)) return null;

  const nomorUrut = nik.slice(12, 16);
  if (nomorUrut === "0000") return null;

  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    nik,
    kodeProvinsi,
    provinsi: PROVINSI[kodeProvinsi] ?? null,
    kodeKabupaten: nik.slice(0, 4),
    kodeKecamatan: nik.slice(0, 6),
    jenisKelamin,
    tanggalLahir: `${year}-${pad(month)}-${pad(day)}`,
    nomorUrut,
  };
}

/** Check whether a NIK has a valid structure. */
export function isValidNik(input: string): boolean {
  return parseNik(input) !== null;
}
