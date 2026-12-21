# For Chakku, With Love

A personal December 22 birthday tribute from Rajesh to Chakku. Built with React, TypeScript, Vite, Lucide icons, and Framer Motion. No backend or analytics.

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

- Edit `src/data/tributeData.ts` for names, date, letter, qualities, timeline, photo captions, Open When notes, and closing copy. Change both `date` and `birthday` when changing the celebration date; the countdown uses the visitor's local calendar date. Timeline chapters are intentionally non-specific; replace them with real memories and milestones.
- Edit `littleNotes` for the illustrated interludes and `surprise` for the hint and hidden heart's message. The heart opens a note after the journey chapter.
- Music uses `public/song.mp3`, configured via `musicUrl` in `src/data/tributeData.ts`. Use music you have permission to share. The base URL keeps the song working on GitHub Pages. Set `musicUrl` to an empty string to hide the music control. Playback starts only when the visitor presses the music button; a previously enabled preference is remembered, but never starts audio automatically. Playback and storage errors are shown on screen.
- The gallery uses your five personal JPG photos in `src/assets/memories/`. Replace an image with the same filename for the simplest swap, or add a new image and update its import and `memories` entry in the data file. Update each image's alt text and captions too. Images are bundled locally and do not depend on a remote photo service at runtime.
- The opening uses `heroImage`, currently the birthday celebration photo. Gallery photos use portrait frames, and the lightbox shows each complete photo without cropping. Compress photos before adding them, ideally under 500 KB each.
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

Previously saved wishes under `Chakku-birthday-wishes-v1` in the current origin's `localStorage` are displayed and can be deleted. This version does not provide a form for adding wishes. Existing notes survive reloads in the same browser profile; they are **not uploaded, synced, or visible on other devices**. Clearing site data, private browsing, or changing domains may remove or separate the notes. Copy meaningful notes somewhere permanent before clearing storage. Notes may be readable by other sites hosted under the same GitHub Pages origin, so do not store sensitive information here.

Messages render as text, not HTML. Unavailable storage and unreadable saved data produce a visible error instead of silently losing notes.

## Accessibility and Motion

All controls support keyboard navigation and visible focus. Open the envelope to start, then follow the sections or use the navigation. Tap the cake to make a wish; tap it again to relight the candles. Gallery, wish, and secret-note dialogs use the browser's native modal dialog for focus containment, Escape dismissal, and focus restoration. In the gallery, use the arrows or swipe left/right; swipe down on the photo to close it. Quality cards reveal on hover or toggle on tap/Enter/Space. The mobile navigation is collapsible. Reduced-motion preferences remove moving effects, smooth scrolling, and confetti. The optional finale celebration otherwise stops automatically after seven seconds and can be toggled off early. The new celebration effects are silent; the song remains independently controlled.

## Personal Photos

The stock placeholders have been replaced with your personal photos. The filename-to-photo mapping is listed in `src/assets/memories/README.md`. Only upload photos you have permission to publish, and remember that photos on the GitHub Pages site are publicly accessible.
