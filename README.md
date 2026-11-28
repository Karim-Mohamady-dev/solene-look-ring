# Solène Look Ring — Eight Ways to Wear It

An **original rebuild** from the frames of SmartDuke Technologies Facebook reel 6
“Shopify Lookbook” — Solène Look Ring for Shopify
(studio.smartduke.com/templates/solene-ring-shopify). No source code from the
seller was used or copied — the layout, copy and all code were written from
scratch from what the reel shows. The reel was watched frame-by-frame: a circular
lookbook (“Eight ways to wear it”, “Off duty”) with models arranged in a rotating
ring; tapping a look shows its pieces + prices and “Add the look”.

## What it is

A cream/beige Shopify-style lookbook for “Resort 2027” with eight looks in a
rotating ring:

| # | Set | Total | Pieces |
|---|-----|-------|--------|
| 01 | The Sand set | $630 | Blazer $280 · Trousers $210 · Camisole $140 |
| 02 | The Sky set | $590 | Blazer $250 · Skirt $200 · Shirt $140 |
| 03 | The Butter set | $580 | Cardigan $220 · Trousers $210 · Vest $150 |
| 04 | The Ink set | $690 | Blazer $310 · Trousers $230 · Slip top $150 |
| 05 | The Terracotta set | $610 | Blazer $260 · Trousers $210 · Camisole $140 |
| 06 | Off Duty Denim | $540 | Jacket $230 · Jeans $190 · Camisole $120 |
| 07 | The Garden set | $620 | Dress $290 · Overshirt $190 · Sandals $140 |
| 08 | The Evening set | $660 | Dress $320 · Shawl $180 · Mules $160 |

Each look's three piece prices sum to its total. Prices are invented demo
prices in the spirit of the reel. Plus an “Off duty” section with 3 casual sets
(Weekend Denim $420, Sunday Linen $380, Coffee Run $350), each also 3 pieces.

## Key interaction

The ring: 8 SVG model figures arranged in a circle. The front look (bottom
centre) is featured large with its name, pieces, prices and “Add the look”.
Rotate with the left/right arrows, the dot indicators, or by **dragging the ring
with the pointer** — it rotates freely and snaps to the nearest look on release.
Tapping any look (in the ring or in the grid below) spins it to the front.
“Add the look” adds all 3 pieces as one set item in the bag.

## Features

- React + TypeScript + Vite + Tailwind v4, bilingual EN/AR with full RTL and a
  saved language preference (localStorage). Locale files have exact key parity
  (114 keys each, verified by script).
- Header with brand, nav (Look Ring / Off Duty / Collection), language toggle
  and bag with live count.
- Bag drawer with quantities, remove, subtotal, and a validated demo checkout
  (name + email validation) that returns a demo order number — no payment.
- Bag, selected look and language persist in localStorage.
- Lookbook grid of all 8 looks (clickable), Off Duty section, favourites
  (heart toggle), and a newsletter signup with email validation.
- CSS/SVG visuals only — no external photos. Phosphor icons. No literal
  `{{...}}` placeholders anywhere.

## Run

```bash
npm install
npm run build
npm run preview
```

Local build + verification only. Not pushed to GitHub, not deployed to Vercel.
