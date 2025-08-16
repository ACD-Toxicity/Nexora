# Nexora MVP (Static Demo)

A minimal React + Vite project for the Nexora MVP UI. No network calls; the "Buy Sparks" button simulates a purchase and increments your local Sparks balance.

## Local Development

1. Ensure you have **Node.js 18+** installed.
2. Unzip the project, then in the project directory run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the URL shown in your terminal (typically http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview
```
`preview` serves the built files locally for testing.

## Deploy / Host (static)

Because this is a static front-end (no real backend calls), you can deploy the `dist/` folder to any static host:

- **Vercel**: Import the repo, Framework = Vite. It auto-builds `npm ci && npm run build`.
- **Netlify**: Build command `npm run build`, Publish directory `dist`.
- **Cloudflare Pages**: Build command `npm run build`, Output directory `dist`.
- **GitHub Pages**: Use an action to publish `dist` to `gh-pages` branch.

## (Optional) Wiring Stripe later

When you're ready to use real Stripe Checkout:
- Create a server route `/api/checkout` that accepts `{ sparks, amount_cents }`.
- It should create a Stripe Checkout Session with `amount_cents` (in USD) and return `{ url }`.
- In `App.jsx`, replace the demo `handleBuySparks` with an actual fetch to that route and redirect.

## Notes

- Clicking **NEXORA** in the header brings you to the Home view.
- Browse pages: **Categories**, **Creators**, **Videos** (static placeholders).
- The Error Boundary shows a visible error if something goes wrong instead of hanging.
