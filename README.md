# Maya Lin — Associate Product Manager Portfolio

Static React + TypeScript + Vite portfolio application featuring Maya Lin's flagship product case studies, interactive prototype simulators, printable resume viewer, and chaptered walkthroughs.

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

## Production Build & Type Check

```bash
npm run lint
npm run build
npm run preview
```

## Deploying to Vercel

This repository is pre-configured for zero-config Vercel deployment via `vercel.json`:

1. Push this repository to GitHub.
2. In the [Vercel Dashboard](https://vercel.com/new), click **Add New → Project** and import the GitHub repository.
3. Vercel automatically detects the settings from `vercel.json`:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Node.js Version:** `22.x` (configured in `package.json`)
4. No environment variables are required for deployment. Click **Deploy**.
