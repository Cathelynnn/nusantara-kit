import { test } from "node:test";
import assert from "node:assert/strict";
import {
  terbilang, formatTanggal, parseTanggal, waktuRelatif,
  isHariKerja, tambahHariKerja, hitungHariKerja, namaLiburTetap,
  formatAngka, singkatAngka, parsePlat, isValidPlat,
  isValidKodePos, judul, slugify,
} from "../src/index.js";

test("terbilang desimal", () => {
  assert.equal(terbilang(12.5), "dua belas koma lima");
  assert.equal(terbilang(0.05), "nol koma nol lima");
  assert.equal(terbilang(-3.14), "minus tiga koma satu empat");
});

test("formatTanggal", () => {
  const d = new Date(2026, 11, 14, 9, 5);
  assert.equal(formatTanggal(d), "14 Desember 2026");
  assert.equal(formatTanggal(d, { hari: true }), "Senin, 14 Desember 2026");
  assert.equal(formatTanggal(d, { singkat: true }), "14 Des 2026");
  assert.equal(formatTanggal(d, { jam: true }), "14 Desember 2026 09.05");
});

test("parseTanggal", () => {
  assert.equal(parseTanggal("17 Agustus 1945")?.getTime(), new Date(1945, 7, 17).getTime());
  assert.equal(parseTanggal("Senin, 14 des 2026")?.getTime(), new Date(2026, 11, 14).getTime());
  assert.equal(parseTanggal("31 Februari 2026"), null);
  assert.equal(parseTanggal("besok"), null);
});

test("waktuRelatif", () => {
  const now = new Date(2026, 11, 14, 12, 0, 0);
  assert.equal(waktuRelatif(new Date(2026, 11, 14, 11, 59, 30), now), "baru saja");
  assert.equal(waktuRelatif(new Date(2026, 11, 14, 11, 55), now), "5 menit yang lalu");
  assert.equal(waktuRelatif(new Date(2026, 11, 11, 12), now), "3 hari yang lalu");
  assert.equal(waktuRelatif(new Date(2026, 11, 16, 12), now), "2 hari lagi");
});

test("hari kerja", () => {
  assert.equal(isHariKerja(new Date(2026, 11, 14)), true); // Senin
  assert.equal(isHariKerja(new Date(2026, 11, 13)), false); // Minggu
  assert.equal(isHariKerja(new Date(2026, 11, 12)), false); // Sabtu
  assert.equal(isHariKerja(new Date(2026, 11, 12), { sabtuMasuk: true }), true);
  assert.equal(isHariKerja(new Date(2026, 11, 25)), false); // Natal
  assert.equal(namaLiburTetap(new Date(2026, 7, 17)), "Hari Kemerdekaan RI");
  assert.equal(isHariKerja(new Date(2026, 11, 24), { libur: ["2026-12-24"] }), false);
  // Jumat 11 Des + 1 hari kerja = Senin 14 Des
  assert.equal(tambahHariKerja(new Date(2026, 11, 11), 1).getDate(), 14);
  assert.equal(tambahHariKerja(new Date(2026, 11, 14), -1).getDate(), 11);
  // 14-18 Des 2026 = 5 hari kerja
  assert.equal(hitungHariKerja(new Date(2026, 11, 14), new Date(2026, 11, 20)), 5);
});

test("angka", () => {
  assert.equal(formatAngka(1234567), "1.234.567");
  assert.equal(formatAngka(1234.567, 2), "1.234,57");
  assert.equal(formatAngka(-1000), "-1.000");
  assert.equal(singkatAngka(950), "950");
  assert.equal(singkatAngka(1500), "1,5 rb");
  assert.equal(singkatAngka(1250000), "1,3 jt");
  assert.equal(singkatAngka(2000000), "2 jt");
  assert.equal(singkatAngka(2500000000), "2,5 M");
  assert.equal(singkatAngka(3e12), "3 T");
});

test("plat nomor", () => {
  const p = parsePlat("b 1234 xyz");
  assert.ok(p);
  assert.equal(p.plat, "B 1234 XYZ");
  assert.equal(p.kodeWilayah, "B");
  assert.match(p.wilayah!, /Jakarta/);
  assert.equal(parsePlat("AB1234CD")?.wilayah, "DI Yogyakarta");
  assert.equal(parsePlat("DK 1 A")?.plat, "DK 1 A");
  assert.equal(parsePlat("RI 1")?.wilayah, null);
  assert.equal(isValidPlat("D 1234 ABC"), true);
  assert.equal(isValidPlat("QQ 1234"), false);
  assert.equal(parsePlat("B 12345 XYZ"), null);
  assert.equal(parsePlat("B 0123 XY"), null);
});

test("teks", () => {
  assert.equal(isValidKodePos("40115"), true);
  assert.equal(isValidKodePos("0123"), false);
  assert.equal(isValidKodePos("01234"), false);
  assert.equal(judul("jalan raya di bawah jembatan"), "Jalan Raya di Bawah Jembatan");
  assert.equal(judul("di mana dia"), "Di Mana Dia");
  assert.equal(slugify("Promo Akhir Tahun 2026!"), "promo-akhir-tahun-2026");
  assert.equal(slugify("  Café & Kopi  "), "cafe-kopi");
});
