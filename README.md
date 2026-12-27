<h1 align="center">SIP THEORY.</h1>
<p align="center"><strong>Good Mood. Great Flavours.</strong></p>
<p align="center">An interactive beverage and café menu experience built around product storytelling.</p>

<p align="center">
  <img src="src/assets/images/mocha.png" alt="Chocolate Mocha" width="29%">
  <img src="src/assets/images/Sip%20Theory%20Mango%20Smoothie-2.png" alt="Mango Magic" width="29%">
  <img src="src/assets/images/Blueberry%20Swirl%20Whipped%20Cream%20Smoothie-3.png" alt="Blueberry Bliss" width="29%">
</p>

<p align="center"><a href="https://sip-theory.manglamtechnicalagency.workers.dev/">Explore the experience</a> · Next.js · React · GSAP · Lenis · Tailwind CSS</p>

---

## Project overview

Sip Theory is an interactive café and beverage-brand concept by [Manglam Technical Agency](https://manglamtechnicalagency.com/). The experience turns a conventional menu into a visual product journey, pairing locally stored drink imagery, ingredient graphics, responsive type and flavour-specific colour themes with carefully choreographed transitions.

Visitors can discover ten signature creations, explore the animated product selector, browse a visual menu, read the brand story and move through a scroll-linked showcase.

> **Project scope:** This is a portfolio concept and front-end product showcase. Product descriptions and menu prices are illustrative, not confirmed restaurant offers. The application does not implement a shopping cart, online ordering, delivery integration, payment processing or a customer backend.

## Experience highlights

| Feature | Implementation |
| --- | --- |
| Interactive product hero | Ten selectable creations, dynamic colour themes, floating ingredient artwork and directional product transitions. |
| Flavour navigation | Product selection controls and pointer-swipe navigation, with animated entrance and exit states. |
| Visual menu | Responsive product cards with local imagery, serving information, prices and hover effects. |
| Brand storytelling | Editorial typography, image-driven presentation and scroll-triggered GSAP motion. |
| Horizontal showcase | Pinned desktop product track powered by ScrollTrigger with responsive layouts. |
| Smooth scrolling | Lenis integrated with the GSAP ticker and ScrollTrigger. |
| Motion preferences | Reduced-motion checks in the hero, scrolling and section animation logic. |
| Mobile navigation | Responsive navigation overlay and section anchors. |

## Signature collection

| Creation | Category | Illustrative price |
| --- | --- | ---: |
| Chocolate Mocha | Beverage | ₹249 |
| Strawberry Crush | Beverage | ₹229 |
| Mango Magic | Beverage | ₹239 |
| Blueberry Bliss | Beverage | ₹269 |
| Caramel Cloud | Beverage | ₹259 |
| Vanilla Dream | Beverage | ₹219 |
| Glazed Donut | Treat | ₹129 |
| Choco Chip Cookie | Treat | ₹149 |
| Truffle Pastry | Treat | ₹189 |
| Belgian Waffle | Treat | ₹199 |

The catalogue, prices, ingredient imagery and individual themes are defined in [`src/data/flavors.tsx`](src/data/flavors.tsx). Beverage cards show a default 350 ml serving; food cards use their specific serving labels.

<p align="center">
  <img src="src/assets/images/donut.png" alt="Glazed Donut" width="22%">
  <img src="src/assets/images/cookie.png" alt="Choco Chip Cookie" width="22%">
  <img src="src/assets/images/pastry.png" alt="Truffle Pastry" width="22%">
  <img src="src/assets/images/waffle.png" alt="Belgian Waffle" width="22%">
</p>

## Technology stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.4, App Router |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, PostCSS, custom CSS |
| Animation | GSAP, @gsap/react and ScrollTrigger |
| Scrolling | Lenis |
| Icons | Lucide React |
| Code checks | Oxlint and TypeScript |
| Artwork | Local PNG product and ingredient assets |

The visual presentation uses layered artwork, CSS transforms and GSAP rather than WebGL models. One central product data module drives the hero, menu cards and horizontal showcase.

## Getting started

Use Node.js 22 LTS or another supported Node.js release and npm.

```bash
git clone https://github.com/manglamtechnicalagency-crypto/sip-theory.git
cd sip-theory
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run lint` | Run Oxlint. |
| `npx tsc --noEmit` | Check TypeScript. |
| `npm run build` | Build the production Next.js application. |
| `npm start` | Serve the production build. |

## Project structure

```text
sip-theory/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout and metadata
│   │   └── page.tsx                # Application entry
│   ├── App.tsx                    # Experience composition
│   ├── assets/images/             # Product and ingredient artwork
│   ├── components/
│   │   ├── Navbar.tsx              # Responsive section navigation
│   │   ├── Hero.tsx                # Animated product presentation
│   │   ├── FlavourSelector.tsx      # Product navigation
│   │   ├── ProductMenu.tsx         # Menu grid
│   │   ├── ProductCard.tsx         # Individual product cards
│   │   ├── BrandStory.tsx          # Editorial brand section
│   │   ├── HorizontalShowcase.tsx  # Scroll-linked gallery
│   │   └── Footer.tsx              # Closing section
│   ├── data/flavors.tsx           # Catalogue, themes and asset references
│   ├── hooks/                     # Smooth scrolling and mouse parallax
│   ├── types/                     # Product interfaces
│   └── index.css                  # Design system and base styling
├── public/                        # Favicon and icons
├── next.config.ts
└── package.json
```

## Quality assurance

The repository does not currently include a dedicated automated browser-test suite. Before deployment:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Then run the production build and verify:

- All ten product selections, direction changes, swipe controls and theme transitions.
- Local product artwork, ingredient images, names and menu prices.
- Menu navigation, mobile overlay and section links.
- Horizontal showcase on desktop and responsive/mobile layouts.
- Reduced-motion behavior and continued access to every item.
- Runtime errors, layout stability, cold-load performance and actual-device touch interaction.

The present reduced-motion logic should be tested across tablet and desktop viewports; avoid claiming universal accessibility or frame rates without verification.

## Deployment

The existing showcase is available at [sip-theory.manglamtechnicalagency.workers.dev](https://sip-theory.manglamtechnicalagency.workers.dev/).

The checked-in configuration currently builds a standard Next.js application. There is no dedicated Cloudflare adapter configuration or static-export setting in this repository snapshot. Use the existing hosting workflow or explicitly configure and test a compatible static export/Next.js adapter before publishing a new release. Do not deploy generated development artifacts as production output.

Run lint, type checks, production build and a preview review first. Treat `.next/` as generated build output, not authored application source.

## Developed by

**Manglam Technical Agency**

[Agency website](https://manglamtechnicalagency.com/)

Review artwork, font and dependency rights before redistribution. Existing repository visibility and ownership terms remain unchanged.
