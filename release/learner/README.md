# LexiLand — learner release

Public GitHub Pages pack. Studio (`dev.html`), tests, and editor modules are not included.

## Local preview

From this folder:

```
npx --yes serve -p 5500
```

Open `http://localhost:5500/`. Use HTTP, not `file://`.

## GitHub Pages

The repo workflow `.github/workflows/deploy-learner.yml` uploads **only this folder**. It does not run until you push and enable Pages.

1. Push the repository (including `release/learner` and `.github/workflows/deploy-learner.yml`).
2. GitHub → Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. Run the **Deploy learner** workflow (push to `main`/`master` that touches this folder, or Actions → Run workflow).
4. The live site is the Pages URL. Relative paths (`css/…`, `js/…`) work at `https://<user>.github.io/<repo>/`.

Do not set Pages to “Deploy from a branch” on the repository root; that would publish Studio.

## Included

Learner `index.html`, `css/`, game and course JS, `js/runtime-asset-resolver.js`, `js/runtime-question-media.js`, `js/dev/package-manager.js` (overlay of installed packages), `js/dev/package-asset-store.js` (SHA-256 media blobs). There is no Package Manager UI.

## Data

Progress stays in the browser: `egl_user_progress`, decks, settings. Package blobs use IndexedDB `egl_pkg_assets_v1`. Settings → Reset progress does not wipe packages.

There is no in-app installer in this pack. Packages already stored on this origin still overlay if present.
