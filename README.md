# Academic Personal Website

A clean, minimalist academic website built with [Astro](https://astro.build) and ready to deploy to GitHub Pages.

## Quick Start

```powershell
# Install dependencies (use npm.cmd on Windows if PowerShell script execution is restricted)
npm.cmd install

# Start the local dev server at http://localhost:4321
npm.cmd run dev

# Build the production static site into ./dist
npm.cmd run build
```

## Customizing Your Site

1. **Personal details, bio, CV, and publications**: Edit `src/data/profile.ts`.
2. **CV PDF**: Drop your compiled PDF at `public/cv.pdf` (the "Download PDF" button on `/cv` links to it automatically).
3. **Projects**: Add or edit Markdown files in `src/content/projects/`.
4. **Blog / Notes**: Add or edit Markdown files in `src/content/notes/`.
5. **Favicon**: Update `public/favicon.svg` with your initial or monogram.

## Deploying to GitHub Pages

1. Create a public repository on GitHub named `<your-username>.github.io`.
2. Update `site` in `astro.config.mjs` to `https://<your-username>.github.io`.
3. Push this repository to GitHub:
   ```powershell
   git init -b main
   git add .
   git commit -m "Initial academic website"
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
4. In your GitHub repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
5. Every push to `main` will automatically build and deploy your site via `.github/workflows/deploy.yml`.
