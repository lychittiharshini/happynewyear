# Little Wishes 🎀 — New Year 2027

A pastel, mobile-first digital New Year 2027 greeting website featuring an animated 3D envelope, pastel & gold fireworks, heartfelt **For My Family** and **For My Friends** greeting letters, and a **Spread the Happiness** personalized WhatsApp sharing creator.

No login, no app installation, and no database required.

## Run Locally

```bash
npm install
npm run dev
```

## Build Static Site

```bash
npm run build
```

The production-ready static files are generated inside `dist/`.

## Deploy

### Vercel
1. Push this repository to GitHub (or import it directly into Vercel).
2. Vercel automatically detects `vercel.json` (`npm run build`, output directory `dist`).
3. Share the single public URL in your family and friends WhatsApp groups!

### GitHub Pages
1. Run `npm run build`.
2. Deploy the contents of `dist/` using GitHub Pages (with Actions or `gh-pages`).

## Personalized Links
Add `?to=Name` (and optionally `&type=family` or `&type=friends`) to your public URL—for example:
`https://your-site.vercel.app/?to=Priya&type=friends`
