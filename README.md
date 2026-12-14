# nusantara-kit

[![npm](https://img.shields.io/npm/v/nusantara-kit)](https://www.npmjs.com/package/nusantara-kit) [![CI](https://github.com/Cathelynnn/nusantara-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/Cathelynnn/nusantara-kit/actions/workflows/ci.yml) ![license](https://img.shields.io/npm/l/nusantara-kit)

🌐 **Website Zero-dependency TypeScript toolkit live playground: [cathelyneth.tech](https://cathelyneth.tech)**

Zero-dependency TypeScript toolkit for common Indonesian data: Rupiah, *terbilang*, NIK (KTP), mobile numbers, NPWP, dates, working days, vehicle plates, and more.

> 🇮🇩 Toolkit tanpa dependensi untuk data Indonesia: format Rupiah, terbilang, parser NIK, nomor HP, NPWP, tanggal, hari kerja, plat nomor, dan lainnya.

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

### Tanggal

```ts
formatTanggal(new Date(2026, 11, 14), { hari: true }); // "Senin, 14 Desember 2026"
formatTanggal(date, { singkat: true, jam: true });     // "14 Des 2026 09.05"
parseTanggal("17 Agustus 1945");                       // Date
waktuRelatif(threeDaysAgo);                            // "3 hari yang lalu"
```

### Hari kerja

```ts
isHariKerja(new Date(2026, 11, 25));            // false (Natal)
tambahHariKerja(new Date(2026, 11, 11), 1);     // Senin, 14 Des 2026
hitungHariKerja(start, end, { libur: ["2026-12-24"] });
```

Fixed-date national holidays are built in (`LIBUR_TETAP`). Moving holidays (Idulfitri, Nyepi, Imlek, etc.) and *cuti bersama* change every year: pass them with `libur`.

### Angka

```ts
formatAngka(1234567.891, 2); // "1.234.567,89"
singkatAngka(1250000);       // "1,3 jt"
singkatAngka(2500000000);    // "2,5 M"
terbilang(12.5);             // "dua belas koma lima"
```

### Plat nomor

```ts
parsePlat("b1234xyz");
// { plat: "B 1234 XYZ", kodeWilayah: "B", wilayah: "DKI Jakarta, Depok, Bekasi, Tangerang", nomor: "1234", seri: "XYZ" }
isValidPlat("AB 1234 CD"); // true
```

### Teks & kode pos

```ts
judul("jalan raya di bawah jembatan"); // "Jalan Raya di Bawah Jembatan"
slugify("Promo Akhir Tahun 2026!");    // "promo-akhir-tahun-2026"
isValidKodePos("40115");               // true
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
| `formatTanggal(date, { hari?, singkat?, jam? })` | `string` |
| `parseTanggal(input)` | `Date \| null` |
| `waktuRelatif(date, now?)` | `string` |
| `isHariKerja(date, { libur?, sabtuMasuk? })` | `boolean` |
| `tambahHariKerja(date, n, options?)` | `Date` |
| `hitungHariKerja(start, end, options?)` | `number` |
| `formatAngka(value, decimals?)` | `string` |
| `singkatAngka(value, decimals?)` | `string` |
| `parsePlat(input)` | `PlatInfo \| null` |
| `isValidPlat(input)` | `boolean` |
| `isValidKodePos(input)` | `boolean` |
| `judul(input)` / `slugify(input)` | `string` |
| `PROVINSI`, `KODE_PLAT`, `LIBUR_TETAP` | lookup tables |

## Roadmap

- [x] Working-day calculator
- [x] Vehicle plate (plat nomor) parser
- [ ] Full regional data (kabupaten/kota, kecamatan) as an optional sub-package
- [ ] Postal code lookup by region
- [ ] Yearly holiday & cuti bersama data (from official SKB)

Contributions welcome. Open an issue first for bigger changes.

## Development

```bash
npm install
npm test
npm run build
```

## License

MIT
