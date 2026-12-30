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

Foto ruangan ada di `public/assets/`. Deploy GitHub Pages memakai workflow `.github/workflows/deploy-pages.yml` dengan base href `/kontrakan-izzara/`.
