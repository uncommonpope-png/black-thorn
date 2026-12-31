# Black Thorn — Planet Kia

Piercing booking + earring jewelry shop for Kialie Jones. New York piercing prices, starter jewelry included.

## Jewelry orders / shipping receipts
- Shop + shipping order form on the home page (name, email, phone, full shipping address).
- `POST /api/orders` saves the order to Cloudflare KV namespace `black-thorn-orders` (binding `ORDERS`), returns an order number.
- Printable receipt: `GET /receipt/<orderNumber>` — shows ship-to address, items, subtotal. Print / save as PDF from the browser.
- Owner order list: `GET /api/orders` with header `x-owner-key: <OWNER_KEY>` (Worker secret, not in git).
- No payment is taken online yet. Orders are "received — awaiting payment confirmation"; Kialie confirms payment + shipping before sending.

## Deploy (Cloudflare Workers)
```sh
npm install
npx wrangler login
npx wrangler secret put OWNER_KEY
npm run deploy
```
Live: https://black-thorn.uncommonpope.workers.dev

## Product photos
- 16 shop products with photos (Craig inspo pics, labeled style inspiration until Kialie's own photos).
- Images seeded in KV as `img:<key>`, served `GET /img/<key>`; source data in `src/images.js`.
- Amazon bulk research: `amazon-bulk.md`; wholesale suppliers: `wholesale-suppliers.md` (local).
