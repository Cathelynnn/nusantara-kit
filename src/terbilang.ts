const SATUAN = ["", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "delapan", "sembilan"];
const SKALA = ["", "ribu", "juta", "miliar", "triliun", "kuadriliun"];

function ratusan(n: number): string {
  const out: string[] = [];
  const r = Math.floor(n / 100);
  const sisa = n % 100;
  if (r === 1) out.push("seratus");
  else if (r > 1) out.push(`${SATUAN[r]} ratus`);

  if (sisa >= 20) {
    out.push(`${SATUAN[Math.floor(sisa / 10)]} puluh`);
    if (sisa % 10) out.push(SATUAN[sisa % 10]);
  } else if (sisa >= 12) {
    out.push(`${SATUAN[sisa - 10]} belas`);
  } else if (sisa === 11) {
    out.push("sebelas");
  } else if (sisa === 10) {
    out.push("sepuluh");
  } else if (sisa > 0) {
    out.push(SATUAN[sisa]);
  }
  return out.join(" ");
}

export interface TerbilangOptions {
  /** Append "rupiah" at the end. Default: false */
  rupiah?: boolean;
  /** Capitalize the first letter. Default: false */
  capitalize?: boolean;
}

/**
 * Convert an integer to Indonesian words.
 * @example terbilang(1250000) // "satu juta dua ratus lima puluh ribu"
 */
export function terbilang(value: number | bigint, options: TerbilangOptions = {}): string {
  let n: bigint;
  if (typeof value === "bigint") n = value;
  else {
    if (Number.isFinite(value) && !Number.isInteger(value)) {
      // Decimals: "dua belas koma lima"
      const [intStr, decStr] = Math.abs(value).toString().split(".");
      if (decStr === undefined || intStr.includes("e")) throw new TypeError("terbilang: unsupported number format");
      const intWords = terbilang(Number(intStr));
      const decWords = decStr.split("").map((d) => (d === "0" ? "nol" : SATUAN[Number(d)])).join(" ");
      let words = `${value < 0 ? "minus " : ""}${intWords} koma ${decWords}`;
      if (options.rupiah) words += " rupiah";
      if (options.capitalize) words = words.charAt(0).toUpperCase() + words.slice(1);
      return words;
    }
    if (!Number.isSafeInteger(value)) throw new TypeError("terbilang: value must be a safe integer (use bigint for larger values)");
    n = BigInt(value);
  }

  const negative = n < 0n;
  if (negative) n = -n;
  if (n >= 10n ** 18n) throw new RangeError("terbilang: value too large (max 999 kuadriliun)");

  let words: string;
  if (n === 0n) {
    words = "nol";
  } else {
    const parts: string[] = [];
    let i = 0;
    while (n > 0n) {
      const chunk = Number(n % 1000n);
      if (chunk > 0) {
        let text: string;
        if (i === 1 && chunk === 1) text = "seribu";
        else text = [ratusan(chunk), SKALA[i]].filter(Boolean).join(" ");
        parts.unshift(text);
      }
      n /= 1000n;
      i++;
    }
    words = parts.join(" ");
  }

  if (negative) words = `minus ${words}`;
  if (options.rupiah) words += " rupiah";
  if (options.capitalize) words = words.charAt(0).toUpperCase() + words.slice(1);
  return words;
}
