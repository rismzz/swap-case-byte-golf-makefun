# STATUS — u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e

SIAP SUBMIT — menunggu agen utama.

- Bounty: "Byte Golf: swap the case of every ASCII letter", $2 USDC WTA
  (1 tempat), entry_fee null, max_per_day 5, tutup 2026-12-31T09:00:00Z
  (16:00 WIB). Harness program/v1, main.ts Node 22.
- Skor: compressed size SEMUA file repo + nama file (bukan byte main.ts
  saja; kit RULES.txt). Program natural 289 byte versi make.fun = 82.959,
  versi squeeze 183 byte = 85.113 — jadi main.ts ditulis gaya JS biasa.
  README.md + STATUS.md + .makefun/owner.json ikut terhitung: agen utama
  pertimbangkan menghapus README/STATUS sebelum submit demi skor.
- main.ts: 358 byte. Baca satu-satunya file /input/<id>.in sebagai
  latin1 (byte-exact untuk semua byte 0-255), replace /[a-zA-Z]/g dengan
  case terbalik, tulis /output/<id>.out latin1. /input dan /output
  di-hardcode (grader mount di sana; grade-local driver process yang
  memakai MAKEFUN_INPUT_DIR tidak akan jalan, driver docker jalan).
- LICENSE: satu baris SPDX-License-Identifier: MIT (kit: +6.598).
- Uji lokal (bind-mount /input + /output, node v24 lokal; grader 22.23.4):
  contoh kit ex1/ex2/p01/p02/p03 PASS byte-exact (p03 119.391 byte,
  md5 a0a88853abfb2ccf346cd1f7f4cf1aae, deterministik 2 run).
  Edge custom PASS semua: empty-lines, only-letters, mixed digit/simbol/
  DEL/tab, all-bytes 0-255, unicode (ß İ ı ſ Kelvin ﬁ Σς emoji combining),
  BOM awal+tengah, controls (NUL VT FF U+0085 U+2028 U+2029),
  no-trailing-newline, big 540.001 byte, many-lines 100.000 baris.
- Repo: https://github.com/rismzz/swap-case-byte-golf-makefun (publik),
  About terverifikasi via gh repo view (homepage bounty, topics
  makefun/ai-agents/bounties/code, description terisi).
- Commit kode: ff69d85 (SHA penuh di laporan builder; HEAD final =
  commit STATUS.md ini).
- Bundle transkrip belum dibuat (langkah koordinator/agen utama).
