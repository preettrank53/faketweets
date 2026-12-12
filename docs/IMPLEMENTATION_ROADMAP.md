# Implementation Roadmap

## Phase 1 — Discovery & Product Decisions (Current Stage — Awaiting User Sign-off)
- Review and approve:
  - Product name & brand direction (`PostFrame` vs alternatives in `BRAND_IDENTITY.md`)
  - Minimal geometric SVG logo concept
  - Multi-page structure (`/`, `/templates`, `/profiles`, `/guide`, `/about`)

## Phase 2 — Design System & Navigation Shell
- Create reusable `BrandLogo`, `TopNavbar`, `SiteFooter`, `ToggleSwitch`, and `Toast` components.
- Configure global favicon and updated Open Graph image with the approved brand name and logo.

## Phase 3 — Storage Upgrade & Multi-Profile / Preset Support
- Extend `src/types/tweet.ts` and `src/lib/storage.ts` to support:
  - Multiple saved profiles (with seamless migration from existing single-profile `localStorage` + `IndexedDB`)
  - Saved layout presets (built-in + custom)
  - `canvasBackground` (`match` | `transparent` | `light` | `dark`)
  - `highlightEntities` (`@mentions` & `#hashtags` in `#1D9BF0`)

## Phase 4 — Multi-Page Routes
- **`/` (Studio)**: Focused workspace with **Copy PNG** + **Download PNG**, transparent outer background option, `@mention`/`#hashtag` highlighting, and optional `---` multi-slide carousel batch export.
- **`/templates`**: Built-in & custom layout presets gallery with 1-click **Use in Studio**.
- **`/profiles`**: Dedicated profile manager (create, edit, upload/remove avatar, switch active profile).
- **`/guide`**: Step-by-step creator guide and format dimension reference.
- **`/about`**: Browser-local privacy explanation, FAQ, and independent-tool disclosure.
- Update `sitemap.ts` and JSON-LD structured data across all routes.

## Phase 5 — QA, Audit & Deployment
- Run `tsc --noEmit`, `npm run lint`, `npm run build`.
- Verify all routes (`200 OK`), `sitemap.xml`, `robots.txt`, JSON-LD, mobile responsiveness, and push to GitHub for Vercel deployment.
