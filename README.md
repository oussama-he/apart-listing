# Apartment listings

A static Vue site built with Vite. Listing data comes from `apartments.csv`; update that file and rebuild to publish changes.

## Local development

```sh
npm install
npm run dev
```

## Build and verify

```sh
npm test
npm run build
```

The production site is generated in `dist/`.

## Cloudflare Pages

Create a Pages project connected to this repository and set:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/` (the repository root)

No server-side runtime, functions, or Cloudflare adapter are needed.
