# Tweet Mockup Generator

A clean, minimal, responsive web app for creating realistic text-based tweet mockups for content creation.

## Features

- **Save Profile Once**: Configure your profile picture (stored in IndexedDB), display name, username, and blue verification checkmark (stored in `localStorage`) and reuse them automatically across sessions.
- **Focused Composer**: Clean text-only tweet composer without clutter.
- **Full Size & Spacing Control**: Adjust card width, overall scale, tweet font size, profile picture size, internal padding, line spacing, and outer canvas margins on all four sides.
- **Crisp PNG Export**: Export the exact previewed composition—including outer margins—at 2x resolution via `html-to-image`.
- **Zero Backend**: Runs 100% client-side with no database, auth, or required environment variables.

## 1. Installing Dependencies

```bash
npm install
```

## 2. Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 3. Building for Production

```bash
npm run build
npm start
```

## 4. Deploying to Vercel

### Option A: Vercel Dashboard (Git)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the default Next.js framework settings (no environment variables required) and click **Deploy**.

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```
