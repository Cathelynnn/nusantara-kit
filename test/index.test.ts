import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatRupiah, parseRupiah, terbilang, parseNik, isValidNik,
  normalizePhone, isValidPhone, formatPhone, detectOperator, formatNpwp, isValidNpwp,
} from "../src/index.js";

test("formatRupiah", () => {
  assert.equal(formatRupiah(0), "Rp0");
  assert.equal(formatRupiah(1500000), "Rp1.500.000");
  assert.equal(formatRupiah(-2500), "-Rp2.500");
  assert.equal(formatRupiah(1234.5, { decimals: 2, space: true }), "Rp 1.234,50");
  assert.equal(formatRupiah(999), "Rp999");
  assert.throws(() => formatRupiah(NaN));
});

test("parseRupiah", () => {
  assert.equal(parseRupiah("Rp1.500.000"), 1500000);
  assert.equal(parseRupiah("Rp 1.234,50"), 1234.5);
  assert.equal(parseRupiah("-Rp2.500"), -2500);
  assert.ok(Number.isNaN(parseRupiah("abc")));
});

test("terbilang", () => {
  const cases: [number, string][] = [
    [0, "nol"], [1, "satu"], [10, "sepuluh"], [11, "sebelas"], [12, "dua belas"],
    [19, "sembilan belas"], [20, "dua puluh"], [21, "dua puluh satu"], [100, "seratus"],
    [101, "seratus satu"], [111, "seratus sebelas"], [200, "dua ratus"], [1000, "seribu"],
    [1001, "seribu satu"], [1100, "seribu seratus"], [2000, "dua ribu"],
    [11000, "sebelas ribu"], [100000, "seratus ribu"], [101000, "seratus satu ribu"],
    [1000000, "satu juta"], [1250000, "satu juta dua ratus lima puluh ribu"],
    [1000000000, "satu miliar"], [1000000000000, "satu triliun"],
    [-15, "minus lima belas"],
  ];
  for (const [n, w] of cases) assert.equal(terbilang(n), w, `terbilang(${n})`);
  assert.equal(terbilang(5000, { rupiah: true, capitalize: true }), "Lima ribu rupiah");
  assert.equal(terbilang(10n ** 15n), "satu kuadriliun");
  assert.throws(() => terbilang(Number.MAX_SAFE_INTEGER + 2));
});

test("parseNik", () => {
  const male = parseNik("3201011505900001", { referenceYear: 2026 });
  assert.ok(male);
  assert.equal(male.provinsi, "Jawa Barat");
  assert.equal(male.kodeKabupaten, "3201");
  assert.equal(male.jenisKelamin, "L");
  assert.equal(male.tanggalLahir, "1990-05-15");

  const female = parseNik("3171055505050002", { referenceYear: 2026 });
  assert.ok(female);
  assert.equal(female.provinsi, "DKI Jakarta");
  assert.equal(female.jenisKelamin, "P");
  assert.equal(female.tanggalLahir, "2005-05-15");

  assert.equal(isValidNik("320101150590000"), false); // 15 digits
  assert.equal(isValidNik("9901011505900001"), false); // unknown province
  assert.equal(isValidNik("3201013102900001"), false); // 31 Feb
  assert.equal(isValidNik("3201011505900000"), false); // serial 0000
  assert.equal(isValidNik("3201-0115-0590-0001"), true); // separators OK
});

test("phone", () => {
  assert.equal(normalizePhone("0812-3456-7890"), "+6281234567890");
  assert.equal(normalizePhone("+62 812 3456 7890"), "+6281234567890");
  assert.equal(normalizePhone("6281234567890"), "+6281234567890");
  assert.equal(normalizePhone("81234567890"), "+6281234567890");
  assert.equal(normalizePhone("021-1234567"), null); // landline
  assert.equal(normalizePhone("0812"), null);
  assert.equal(isValidPhone("08abc"), false);
  assert.equal(formatPhone("+6281234567890"), "0812-3456-7890");
  assert.equal(detectOperator("081234567890"), "Telkomsel");
  assert.equal(detectOperator("085712345678"), "Indosat");
  assert.equal(detectOperator("087812345678"), "XL");
  assert.equal(detectOperator("083812345678"), "Axis");
  assert.equal(detectOperator("089612345678"), "Tri");
  assert.equal(detectOperator("088112345678"), "Smartfren");
});

test("npwp", () => {
  assert.equal(formatNpwp("012345678901000"), "01.234.567.8-901.000");
  assert.equal(formatNpwp("01.234.567.8-901.000"), "01.234.567.8-901.000");
  assert.equal(formatNpwp("3201011505900001"), "3201011505900001");
  assert.equal(formatNpwp("123"), null);
  assert.equal(isValidNpwp("01.234.567.8-901.000"), true);
  assert.equal(isValidNpwp("12345"), false);
  assert.equal(isValidNpwp("01a234567890100"), false);
});
