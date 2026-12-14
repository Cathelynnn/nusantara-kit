/**
 * Vehicle registration area codes (kode wilayah TNKB).
 * Values are the general region; some codes are shared or split by Polda.
 */
export const KODE_PLAT: Readonly<Record<string, string>> = Object.freeze({
  A: "Banten (Serang, Cilegon, Pandeglang, Lebak)",
  B: "DKI Jakarta, Depok, Bekasi, Tangerang",
  D: "Bandung Raya",
  E: "Cirebon, Indramayu, Majalengka, Kuningan",
  F: "Bogor, Sukabumi, Cianjur",
  T: "Purwakarta, Karawang, Subang",
  Z: "Garut, Tasikmalaya, Sumedang, Ciamis, Banjar, Pangandaran",
  G: "Pekalongan, Tegal, Brebes, Batang, Pemalang",
  H: "Semarang, Salatiga, Kendal, Demak",
  K: "Pati, Kudus, Jepara, Rembang, Blora, Grobogan",
  R: "Banyumas, Cilacap, Purbalingga, Banjarnegara",
  AA: "Magelang, Purworejo, Kebumen, Temanggung, Wonosobo",
  AD: "Surakarta (Solo), Sukoharjo, Boyolali, Klaten, Wonogiri, Sragen, Karanganyar",
  AB: "DI Yogyakarta",
  L: "Surabaya",
  M: "Madura",
  N: "Malang, Pasuruan, Probolinggo, Batu, Lumajang",
  P: "Jember, Banyuwangi, Bondowoso, Situbondo",
  S: "Bojonegoro, Tuban, Lamongan, Mojokerto, Jombang",
  W: "Sidoarjo, Gresik",
  AE: "Madiun, Ngawi, Magetan, Ponorogo, Pacitan",
  AG: "Kediri, Blitar, Tulungagung, Nganjuk, Trenggalek",
  BA: "Sumatera Barat",
  BB: "Sumatera Utara (wilayah barat)",
  BK: "Sumatera Utara (wilayah timur, Medan)",
  BD: "Bengkulu",
  BE: "Lampung",
  BG: "Sumatera Selatan",
  BH: "Jambi",
  BL: "Aceh",
  BM: "Riau",
  BN: "Kepulauan Bangka Belitung",
  BP: "Kepulauan Riau",
  DA: "Kalimantan Selatan",
  KB: "Kalimantan Barat",
  KH: "Kalimantan Tengah",
  KT: "Kalimantan Timur",
  KU: "Kalimantan Utara",
  DB: "Sulawesi Utara",
  DL: "Sulawesi Utara (Sangihe, Talaud, Sitaro)",
  DM: "Gorontalo",
  DN: "Sulawesi Tengah",
  DD: "Sulawesi Selatan",
  DC: "Sulawesi Barat",
  DT: "Sulawesi Tenggara",
  DK: "Bali",
  DR: "Nusa Tenggara Barat (Lombok)",
  EA: "Nusa Tenggara Barat (Sumbawa)",
  DH: "Nusa Tenggara Timur (Timor)",
  EB: "Nusa Tenggara Timur (Flores)",
  ED: "Nusa Tenggara Timur (Sumba)",
  DE: "Maluku",
  DG: "Maluku Utara",
  PA: "Papua",
  PB: "Papua Barat",
});

export interface PlatInfo {
  /** Normalized plate, e.g. "B 1234 XYZ" */
  plat: string;
  kodeWilayah: string;
  wilayah: string | null;
  nomor: string;
  seri: string;
}

/**
 * Parse an Indonesian vehicle plate number.
 * @example parsePlat("b1234xyz") // { plat: "B 1234 XYZ", kodeWilayah: "B", wilayah: "DKI Jakarta, ...", ... }
 * Returns `null` if the format is invalid.
 */
export function parsePlat(input: string): PlatInfo | null {
  const s = String(input).toUpperCase().replace(/[\s\-.]/g, "");
  const m = s.match(/^([A-Z]{1,2})(\d{1,4})([A-Z]{0,3})$/);
  if (!m) return null;
  const [, kode, nomor, seri] = m;
  if (nomor.startsWith("0")) return null;
  return {
    plat: [kode, nomor, seri].filter(Boolean).join(" "),
    kodeWilayah: kode,
    wilayah: KODE_PLAT[kode] ?? null,
    nomor,
    seri,
  };
}

/** Check whether a plate has a valid format and a known area code. */
export function isValidPlat(input: string): boolean {
  const p = parsePlat(input);
  return p !== null && p.wilayah !== null;
}
