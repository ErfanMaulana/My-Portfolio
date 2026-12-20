# Web Portfolio Erfan

Portofolio ini menggunakan Next.js App Router, TypeScript, Tailwind CSS, dan SQLite lokal.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Database SQLite akan dibuat otomatis di `data/portfolio.db` dan diisi dengan data proyek awal saat aplikasi pertama kali dijalankan.

## Database lokal

Skema tabel proyek ada di [`database/schema.sql`](./database/schema.sql). Database disimpan lokal dan tidak ikut masuk Git. Untuk mengatur lokasi file database, set environment variable `PORTFOLIO_DB_PATH`. Data awal hanya dimasukkan ketika database belum berisi proyek; hapus `data/portfolio.db` jika ingin membuat ulang database dari data seed.

SQLite lokal ini ditujukan untuk pengembangan di komputer sendiri. Sebelum deploy ke Vercel, pindahkan data ke penyimpanan persisten yang sesuai karena filesystem deployment serverless tidak cocok untuk menyimpan perubahan SQLite.

## Pemeriksaan

```bash
npm run lint
npm run build
```
