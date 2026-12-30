# Kontrakan Izzara

Landing page Cluster Izzara Serpong, Pamulang, versi Angular 21 dari prototipe HTML yang lolos audit 2026-12-30.

## Menjalankan

```bash
npm ci
npm start
```

## Audit sebelum publish

```bash
npx ng build --base-href /kontrakan-izzara/
npm test
```

Foto ruangan ada di `public/assets/` sebagai SVG berisi JPEG teroptimasi tertanam base64, supaya bisa di-push lewat jalur teks dan tampil di GitHub Pages tanpa upload biner manual. Deploy GitHub Pages memakai workflow `.github/workflows/deploy-pages.yml` dengan base href `/kontrakan-izzara/`.
