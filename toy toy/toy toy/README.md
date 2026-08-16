# Toy Haven

A responsive e-commerce prototype with local storage interactions and UI enhancements.

## Files included

- `index.html`, `products.html`, `cart.html`, `checkout.html`, `wishlist.html`, `support.html`
- `css/styles.css`
- `js/common.js`, `js/products.js`, `js/cart.js`, `js/checkout.js`, `js/wishlist.js`, `js/support.js`, `js/index.js`
- `manifest.json`, `favicon.svg`, `service-worker.js`
- `assets/` image folder

## Notes

- All pages use relative paths for CSS, JS, and asset links.
- The QR code is generated at runtime on the page using the current page URL and should work in Safari and Chrome when deployed over HTTPS.
- The WhatsApp widget and auth modal are included in the shared `js/common.js` script.

## Deploy to GitHub Pages

1. Create a GitHub repository and add this project folder.
2. Commit all files and push to GitHub.
3. In repository settings, enable GitHub Pages from the `main` branch (or `gh-pages` branch).
4. Open the published URL and scan the QR code from a phone camera.

## Recommended structure

Keep the repo root exactly as:

- `index.html`
- `products.html`
- `cart.html`
- `checkout.html`
- `wishlist.html`
- `support.html`
- `css/styles.css`
- `js/common.js`
- `js/products.js`
- `js/cart.js`
- `js/checkout.js`
- `js/wishlist.js`
- `js/support.js`
- `js/index.js`
- `assets/*`
- `manifest.json`
- `favicon.svg`
- `service-worker.js`
