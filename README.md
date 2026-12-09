# Computer Core

A multilingual (English, فارسی, 日本語, 中文) online-store front end built with
React, Vite and React Router. Browse products, filter and sort, and manage a
shopping cart. The site uses a dark theme and supports right-to-left layout for
Persian, where prices are shown in Rial.

> **Demo project.** Products are static data, the cart is stored in the
> browser's `localStorage`, and sign-in / register is for demonstration only:
> accounts are saved unencrypted in the browser. Do not use real passwords and
> do not treat this as production authentication.

## Features

- Product catalogue with categories, brands, search, price filter and sorting
- Product details page and shopping cart (quantity control, shipping threshold)
- Four languages with RTL support; Persian prices in Rial with Persian digits
- Responsive layout with separate hero image for mobile
- Static pages: About and Contact

## Getting started

```bash
npm install
npm run dev
```

Then open the address printed in the terminal (usually http://localhost:5173).

```bash
npm run build     # production build in /dist
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Images and video

- Hero image (desktop): `public/images/the-first.jpg`
- Hero image (mobile): `public/images/the-first-mobile.jpg`
- Welcome video (optional): `public/videos/welcome.mp4`

## Changing the Rial exchange rate

Prices in the data are in GBP. The Persian display rate is set in
`src/utils/formatPrice.js` (`GBP_TO_RIAL`).

## Deploying

**GitHub Pages:** push to the `main` branch, then in the repository go to
*Settings → Pages → Source* and choose **GitHub Actions**. The included
workflow (`.github/workflows/deploy.yml`) builds and publishes the site.

**Vercel / Netlify:** import the repository; build command `npm run build`,
output directory `dist`. No extra settings are needed.

## License

MIT
