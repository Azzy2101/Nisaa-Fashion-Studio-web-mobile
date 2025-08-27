# Nisaa Fashion Studio – Monorepo

This repo contains:
- `/web` – Next.js e-commerce site (production-ready starter)
- `/mobile` – Expo React Native app (MVP)

## Quick Start

### Web
```bash
cd web
npm i
npm run dev
```
Deploy to Vercel or your Node host.

### Mobile
```bash
cd mobile
npm i
npm run start
```

## What’s Included (per spec)
- Homepage hero carousel, categories, promo bar with countdown
- Product catalog (filters, search), product pages with sizes, prices, sale badges
- Cart & checkout (MVP form with payment placeholder)
- Promotions page
- Store locator with Google Map embed + WhatsApp quick links
- Instagram link-out + placeholder feed
- FAQ / support pages
- Mobile-first styling with festive palette
- Zustand state on web (cart) and mobile
- Analytics-ready (add GA/Meta pixel as needed)

## CMS & Payments
This MVP uses code-based data (see `web/lib/products.ts`). For CMS, plug in Sanity/Strapi/Payload. For payments in South Africa, consider PayFast, Peach Payments, or Yoco.

## License
MIT
