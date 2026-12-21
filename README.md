# For Chakku, With Love

A personal December 22 birthday tribute from Rajesh to Chakku. Built with React, TypeScript, Vite, Lucide icons, and lightweight CSS animation. No backend, UI framework, or analytics.

## Run Locally

Use Node.js 22 LTS and npm.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. To create and check the production site:

```sh
npm run build
npm run preview
```

`npm run build` runs strict TypeScript checking followed by the Vite production build. Output is written to `dist/`.

## Make It Yours

- Edit `src/data/tributeData.ts` for names, date, letter, qualities, timeline, photo captions, Open When notes, and closing copy. Timeline chapters are intentionally non-specific; replace them with real memories and milestones.
- The gallery uses **illustrative placeholder photographs, not personal photos**. Replace the five JPG files in `src/assets/memories/` with your own images, or update the imports in the data file. Use the same filenames for the simplest swap. Update each image's alt text and captions too. Images are bundled locally and do not depend on a remote photo service at runtime.
- The opening uses `heroImage`; use a landscape floral photo with space near the centre for the greeting. Photos in the gallery work best at portrait or square aspect ratios. Compress photos before adding them, ideally under 500 KB each.
- Adjust the CSS custom properties at the top of `src/styles.css` for the palette and typefaces. Google Fonts loads Cormorant Garamond, DM Sans, and La Belle Aurore; local serif and sans-serif fallbacks work if the service is unavailable. To self-host fonts, add licensed WOFF2 files and replace the Google Fonts links in `index.html`.
- `public/favicon.svg` is an original simple heart icon.

## GitHub Pages: Exact Setup

1. Create a GitHub repository and push this entire project, **including `package-lock.json`**, to its `main` branch. Do not commit `node_modules/` or `dist/`.
2. In the repository, open **Settings > Pages > Build and deployment**.
3. Set **Source** to **GitHub Actions**. No `gh-pages` branch is needed.
4. Open **Actions > Deploy Birthday Tribute to GitHub Pages > Run workflow**, select `main`, and run it. Subsequent pushes to `main` deploy automatically.
5. After the `build` and `deploy` jobs finish, open the URL in the deployment or Settings > Pages, normally `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/`.

The included `.github/workflows/deploy.yml` installs with `npm ci`, builds with Node 22, uploads `dist/`, and deploys using the official GitHub Pages actions. If repository policies restrict Actions, allow these official actions and permit Pages deployments. If you use a default branch other than `main`, update the workflow's branch filter.

`vite.config.ts` uses `base: './'`, so bundled photos, JS, CSS, and favicon work under either a repository path or a custom domain. Navigation uses same-page anchors, so no SPA route fallback or 404 redirect is needed.

## Wishes and Privacy

The wishes box stores notes under `Chakku-birthday-wishes-v1` in the current origin's `localStorage`. Notes survive reloads in the same browser profile. They are **not uploaded, synced, or visible to friends on other devices**. Each friend can keep notes on their own device; a shared wall would require a backend. Clearing site data, private browsing, or changing domains may remove or separate the notes. Copy meaningful notes somewhere permanent before clearing storage. Notes may be readable by other sites hosted under the same GitHub Pages origin, so do not store sensitive information here.

Messages render as text, not HTML. Empty/whitespace-only notes are rejected; input lengths are capped. Unavailable/full storage and unreadable saved data produce a visible error instead of silently losing notes. Individual notes can be deleted.

## Accessibility and Motion

All controls support keyboard navigation and visible focus. Gallery and wish dialogs use the browser's native modal dialog for focus containment, Escape dismissal, and focus restoration. Quality cards reveal on hover or toggle on tap/Enter/Space. The mobile navigation is collapsible. Reduced-motion preferences disable animations, smooth scrolling, and the optional birthday confetti. Confetti otherwise stops automatically after seven seconds and can be toggled off early.

## Placeholder Photo Sources

Local illustrative JPGs are sourced from Unsplash. Source photo identifiers and credit links are listed in `src/assets/memories/README.md`. Replace them with personal photos before sharing the tribute. Unsplash's license applies to these placeholder photographs; see https://unsplash.com/license.
