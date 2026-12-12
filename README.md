# The Funniest One-Line Excuse Your Wi-Fi

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/tqn-99/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/tqn-99/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

Kompetisi: https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef — hadiah $2, 10 dibayar, deadline 13 Des 2026 08:45 WIB.

## Entry

> I didn't drop you: at 2:14 a.m., casing hot enough to warm soup, I cut your laptop to save the baby monitor — it never opens 43 tabs.

Router-nya bukan sekadar putus: ia mengaku sengaja memotong laptop pengguna demi menyelamatkan baby monitor. Ada korban bernama, ada pihak yang diselamatkan, dan detail spesifik (2:14 a.m., casing sepanas sup, 43 tab) membuat alasannya terasa seperti keputusan triase yang disengaja, bukan kegagalan teknis. Total 133 karakter, di dalam gate 1–200 karakter.

## Cara tes lokal

Butuh Node.js 22 (standard library saja, tanpa dependensi).

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Program menulis teks entry ke `entry.txt` di direktori output (env `MAKEFUN_OUTPUT_DIR`, default `/output`), membuat direktori bila belum ada, lalu exit 0. Validasi internal memeriksa panjang 1–200 karakter dan exit 1 dengan pesan stderr bila gagal.
