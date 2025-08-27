# Nisaa Fashion Studio – Web (Next.js)

Production-ready starter for an e-commerce site referencing @nisaa_dbn aesthetics.

## Features
- Next.js 14 App Router + Tailwind
- Hero carousel, category cards, promotions with countdown
- Product catalog, product pages, cart, checkout (stub), stores with Google Map embed
- Instagram link + placeholder for API integration
- Mobile-first, festive palette (deep red, gold, emerald)
- Zustand cart with persistence
- Ready for deployment on Vercel

## Quick Start
```bash
pnpm i   # or npm i / yarn
pnpm dev
```
Open http://localhost:3000

## Environment
No env vars required for MVP. For payments, add your chosen gateway SDK & keys.

## Customize
- Edit `lib/products.ts` to add real products
- Swap `components/Instagram.tsx` with a real feed integration
- Replace Google Maps iframe with business map once available
- Update policies in `/app/faq/page.tsx`

## Deploy
- Push to GitHub
- Import into Vercel
- Set build command: `npm run build`
- Output: Next.js default
