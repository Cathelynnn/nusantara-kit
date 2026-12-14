# nusantara-kit

[![npm](https://img.shields.io/npm/v/nusantara-kit)](https://www.npmjs.com/package/nusantara-kit) [![CI](https://github.com/Cathelynnn/nusantara-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/Cathelynnn/nusantara-kit/actions/workflows/ci.yml) ![license](https://img.shields.io/npm/l/nusantara-kit)

Zero-dependency TypeScript toolkit for common Indonesian data: Rupiah, *terbilang*, NIK (KTP), mobile numbers, and NPWP.

> 🇮🇩 Toolkit tanpa dependensi untuk data Indonesia: format Rupiah, terbilang, parser NIK, nomor HP, dan NPWP.

```bash
npm install nusantara-kit
```

## Usage

```ts
import {
  formatRupiah, parseRupiah, terbilang,
  parseNik, isValidNik,
  normalizePhone, formatPhone, detectOperator,
  formatNpwp, isValidNpwp,
} from "nusantara-kit";
```

### Rupiah

```ts
formatRupiah(1500000);                           // "Rp1.500.000"
formatRupiah(1234.5, { decimals: 2, space: true }); // "Rp 1.234,50"
parseRupiah("Rp 1.500.000,50");                  // 1500000.5
```

### Terbilang

```ts
terbilang(1250000);                 // "satu juta dua ratus lima puluh ribu"
terbilang(1100);                    // "seribu seratus"
terbilang(5000, { rupiah: true, capitalize: true }); // "Lima ribu rupiah"
terbilang(10n ** 15n);              // "satu kuadriliun" (bigint supported)
```

### NIK (KTP)

```ts
parseNik("3201011505900001");
// {
//   nik: "3201011505900001",
//   kodeProvinsi: "32", provinsi: "Jawa Barat",
//   kodeKabupaten: "3201", kodeKecamatan: "320101",
//   jenisKelamin: "L", tanggalLahir: "1990-05-15", nomorUrut: "0001"
// }

isValidNik("3201013102900001"); // false (31 Februari)
```

Checks structure only: length, province code, birth date (day +40 for women), serial number. It cannot tell whether a NIK is actually registered.

### Nomor HP

```ts
normalizePhone("0812-3456-7890");   // "+6281234567890"
normalizePhone("+62 812 3456 7890"); // "+6281234567890"
formatPhone("6281234567890");       // "0812-3456-7890"
detectOperator("085712345678");     // "Indosat"
```

`detectOperator` uses the original prefix allocation. Numbers can be ported, so treat it as a hint.

### NPWP

```ts
formatNpwp("012345678901000"); // "01.234.567.8-901.000"
isValidNpwp("3201011505900001"); // true (16-digit NIK-based NPWP)
```

## API

| Function | Returns |
| --- | --- |
| `formatRupiah(value, { symbol?, space?, decimals? })` | `string` |
| `parseRupiah(input)` | `number` (`NaN` if invalid) |
| `terbilang(value, { rupiah?, capitalize? })` | `string` |
| `parseNik(nik, { referenceYear? })` | `NikInfo \| null` |
| `isValidNik(nik)` | `boolean` |
| `normalizePhone(input)` | `string \| null` (E.164) |
| `isValidPhone(input)` | `boolean` |
| `formatPhone(input)` | `string \| null` |
| `detectOperator(input)` | `Operator \| null` |
| `formatNpwp(input)` | `string \| null` |
| `isValidNpwp(input)` | `boolean` |
| `PROVINSI` | province code → name map |

## Roadmap

- [ ] Full regional data (kabupaten/kota, kecamatan) as an optional sub-package
- [ ] Postal code lookup
- [ ] National holidays & working-day calculator
- [ ] Vehicle plate (plat nomor) parser

Contributions welcome. Open an issue first for bigger changes.

## Development

```bash
npm install
npm test
npm run build
```

## License

MIT
