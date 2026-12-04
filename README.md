# The Baisa

Production-ready Next.js 16 storefront for **The Baisa**, an ethnic wear brand from Sanganer, Jaipur.

- Brand site: `baisajaipur.in`
- WhatsApp: `+91 9251022710`
- Instagram: [@the_baisa](https://instagram.com/the_baisa)

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build         # Node target (Vercel or a VPS)
npm run build:static  # Static export → ./out (Hostinger shared hosting)
```

## Deploy

GitHub Actions builds and checks this staging storefront on pushes to `main` and on pull requests. The live storefront at `thebaisa.co.in` deploys to Vercel from [`thebaisa`](https://github.com/rudraconsultantstax-design/thebaisa). See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for optional Hostinger staging instructions.

## Project layout

```
app/            # App Router pages, robots.ts, sitemap.ts
components/     # Header, Footer, ProductCard, ProductFilters, FloatingWhatsApp
lib/            # business.ts (brand metadata), products.ts (catalog)
public/         # logo and static assets
```
