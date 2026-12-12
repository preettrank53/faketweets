# Project Understanding

## 1. Product Purpose & Problem Solved
This project is a **browser-based Tweet Mockup Generator** built for content creators (TikTok, Instagram Reels/Carousels, YouTube Shorts, LinkedIn, newsletters, and blogs) who need clean, realistic text-based X/Twitter-style post graphics without watermarks, sign-up friction, or bloated social-media dashboards.

Unlike generic screenshot or fake-tweet tools that force sign-ups, show ads, or clutter the canvas with fake like/retweet counters, this product focuses on:
- **Zero-friction creation**: Works immediately in any desktop or mobile browser with no account, login, or backend.
- **Save-once profile reuse**: Profile picture (IndexedDB) and display name, `@username`, and blue verification badge (`localStorage`) persist locally on the user's device.
- **Precision layout control**: Real-time proportional scaling, card width, font size, avatar size, internal padding, line spacing, 4-side outer margins, White/Black themes, card border toggle, and social aspect ratios (`Auto`, `1:1`, `9:16 TikTok`, `4:5`, `16:9`).
- **Crisp 2x PNG export**: Watermark-free high-DPI export via `html-to-image`.

## 2. Target Users
- **Short-form video creators** (TikTok, Reels, Shorts) overlaying tweet cards onto videos.
- **Carousel & newsletter writers** (Instagram, LinkedIn, Substack) turning text hooks into clean visual cards.
- **Solo founders & marketers** creating consistent branded text-post graphics quickly.

## 3. Existing Technology Stack
- **Framework**: Next.js `16.5.1` (App Router, Turbopack, Cache Components enabled)
- **Language**: TypeScript (`^5`)
- **UI & Styling**: React `19.3.1`, Tailwind CSS `4.3.3`, `lucide-react`
- **Typography**: `Geist`, `Geist_Mono`, and `Inter` (`next/font/google`)
- **Export Engine**: `html-to-image` (`toPng` at `pixelRatio: 2`)
- **Client Persistence**:
  - `IndexedDB` (`tweet-mockup-db` / `assets` store) for profile avatar data URLs
  - `localStorage` (`tweet-mockup:profile`, `tweet-mockup:settings`, `tweet-mockup:text`) for profile metadata, layout settings, and draft text
- **Deployment**: Vercel-ready static/SSR Next.js app with zero required environment variables

## 4. Existing Architecture & Files
- `src/app/layout.tsx` — Root HTML shell, Google fonts (`Geist`, `Geist_Mono`, `Inter`), SEO/OG/Twitter metadata.
- `src/app/page.tsx` — Server-rendered homepage containing the header, `TweetGenerator`, How-To guide, format table, FAQ, and JSON-LD `@graph`.
- `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx` — Technical SEO metadata routes.
- `src/components/TweetGenerator.tsx` — Client orchestrator managing state, local storage hydration, layout grid, and PNG export.
- `src/components/ProfileSection.tsx` — Collapsible inline profile editor (avatar upload/replace/remove, display name, username, verified toggle).
- `src/components/TweetComposer.tsx` — Text-only tweet input with Clear action.
- `src/components/CustomizationControls.tsx` — Theme, border, format, lock toggle, reset, and 7+ sliders.
- `src/components/TweetPreview.tsx` — Responsive scaled preview wrapper + un-transformed `exportRef` node.
- `src/components/VerifiedBadge.tsx` — Original SVG verified checkmark badge.
- `src/lib/storage.ts`, `src/lib/site.ts`, `src/types/tweet.ts` — Storage helpers, site URL resolution, and TypeScript interfaces.

## 5. Skills Researched & Selected
- **`seo-geo`** (`resciencelab/opc-skills`): Applied for AI search visibility, `robots.txt` AI bot rules, `FAQPage`/`SoftwareApplication`/`HowTo` JSON-LD, answer-first summaries, and comparison tables.
- **`seo-audit`** (`coreyhaines31/marketingskills`): Applied for crawlability, canonicalization, server-rendered HTML content, heading hierarchy (`H1 > H2 > H3`), and Core Web Vitals (zero-CLS hydration).
- **Design & UX Gap**: No separate UI/brand-system skill is installed locally, so standard accessible design-system principles (WCAG AA contrast, 44px touch targets, progressive disclosure, multi-page information architecture) are applied directly.
