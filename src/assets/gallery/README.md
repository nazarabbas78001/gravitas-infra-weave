# Gallery images

Drop your project photos here (`.jpg`, `.jpeg`, `.png`, or `.webp`).

The `/gallery` page (`src/routes/gallery.tsx`) auto-loads every image in this folder
at build time via `import.meta.glob` — no code changes needed when you add or remove files.
Images are shown sorted by filename, so prefix them (e.g. `01-solar-site.jpg`, `02-heis.jpg`)
if you want a specific order.
