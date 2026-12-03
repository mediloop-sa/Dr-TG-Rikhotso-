# Dr T.G. Rikhotso Counselling

One-page website for Dr. Tsakani Glory Rikhotso, an HPCSA registered counsellor (PhD) in Hoedspruit, Limpopo. Built with [Astro](https://astro.build) and plain CSS, with no other dependencies.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # preview the production build
```

## Editing content

All text content lives in **`src/data/site.ts`**: contact details, practice number, services, focus areas, practice details and FAQs. Change it there and every section updates.

Each section of the page is its own component in `src/components/`. Shared colours, type and buttons are in `src/styles/global.css`.

## Images

Images are in `public/images/`:

| File | Used in |
| --- | --- |
| `hero-1600.webp`, `hero-900.webp` | Hero (Pexels stock photo) |
| `dr-rikhotso.webp` | About section |
| `consulting-room.webp` | Practice section |
| `og-image.jpg` | Link preview on social media / WhatsApp |

To replace one, keep the same file name, or update the path in the component.

## Deploying on Vercel

1. Import this repository in Vercel. It detects Astro automatically (build command `astro build`, output `dist`).
2. Add the custom domain under **Project → Settings → Domains** and add the DNS records Vercel shows at the domain registrar. Vercel issues the SSL certificate automatically.
3. The live domain is set as `site` in `astro.config.mjs` (https://www.drtgrikhotso.co.za). It is used for the canonical URL and link-preview image.
