# BLOOM & ROOT

**Bring Nature Closer** is an interactive botanical storefront for India. Browse plants, flowers and home decor, build a custom bouquet and try a simulated checkout with prices in INR.

[View BLOOM & ROOT live on Vercel](https://bloom-and-root.vercel.app/)

## Explore the storefront

- Search by tag, filter and sort products, switch views and save favourites.
- Find a plant at `/quiz` or choose a present at `/gift-finder`.
- Combine five-stem packs at `/bouquet-builder`. The bag checks stock across loose flowers and custom arrangements.
- Try `BLOOM10` or `GREEN20`, compare delivery options and review demo purchases at `/orders`.

## Run locally

Use Node.js 22.17 and npm. From the project root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use fictional details when trying login and checkout.

## Build and verification
```sh
npm run lint
npm run typecheck
npm run build
npm start -- -H 127.0.0.1 -p 3030
```

In another terminal with Node on PATH run `node tests/routes.cjs`, `node tests/flows.cjs` and `node tests/checkout.cjs` with Chrome installed. It uses an isolated Playwright browser context. The optional SITE environment variable overrides the test URL.

For deployment, import the repository into a Next.js host with its root here, set NEXT_PUBLIC_SITE_URL to the HTTPS origin before building, run npm ci and npm run build, and serve with npm start. The App Router resolves catalog paths dynamically. No database, account service, secrets or payment provider are required.

## Architecture
Next.js App Router, React, TypeScript, Tailwind CSS, local Cormorant Garamond and DM Sans, Lucide, GSAP ScrollTrigger, Lenis, Motion, Swiper, Zustand, React Hook Form and Zod. The catch-all route validates slugs against the catalog and editorial data. Components are organised by feature. A single persisted Zustand store checks inventory across all line types.

## Demo data and privacy
Inventory, reviews, ratings, delivery and history are mock data. The demo login accepts an email and opens a generic profile. There is no authentication or account separation. Use fictional details only. No mail, contact request, charge or shipment is sent. Browser storage holds display name, bag, coupon, favourites, recent activity, subscription flag and demo orders under bloom-v1. Checkout contact details and gift notes are omitted from storage. Gift notes last only for the current session. Clear the key to reset the demo.

See [portfolio case study](docs/CASE-STUDY.md) and [asset notes](docs/ASSETS.md).