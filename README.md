# SSM Wiki

Wiki komunitas untuk **SuperStar SMTOWN** (SSM) — rhythm game resmi SM Entertainment. Berisi panduan gameplay, kartu, daftar artis & lagu, liga, misi, mata uang, tips, dan glosarium.

Dibuat dengan **React + Vite + Tailwind CSS v4** + `react-router-dom` dan `lucide-react`.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`. Untuk build produksi: `npm run build` lalu `npm run preview`.

## Fitur

- 12 halaman wiki dengan navigasi sidebar (hash router)
- Pencarian global (Ctrl/Cmd + K) yang mencari halaman, artis, lagu, glosarium, dan tips
- Filter & pencarian pada daftar artis dan lagu
- Detail artis dalam modal
- Score Lab interaktif untuk memahami bobot penilaian not
- FAQ accordion dan roadmap progression
- Tampilan responsif dengan tema gelap ala SMTOWN

## Sumber data

Data disusun dari Wikipedia, Google Play, App Store, Reddit (r/superstarsmtown), Fandom, dan NamuWiki. Proyek ini **non-resmi** dan tidak berafiliasi dengan SM Entertainment atau Dalcomsoft. Angka seperti jumlah lagu/kartu dan level lagu dapat berubah mengikuti update game.
