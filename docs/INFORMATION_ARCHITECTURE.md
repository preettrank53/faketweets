# Information Architecture & Sitemap

## 1. Design Principle
Every route has a **single, clear purpose** while preserving **zero sign-up, zero login, and 100% browser-local persistence** across all pages.

---

## 2. Sitemap

```mermaid
flowchart TD
    Home["/ — Studio (Core Mockup Creator)"]
    Templates["/templates — Format & Layout Presets"]
    Profiles["/profiles — Saved Profiles Manager"]
    Guide["/guide — Creator Guide & Format Specs"]
    About["/about — Privacy, Local Storage & FAQ"]

    Home <--> Templates
    Home <--> Profiles
    Home <--> Guide
    Home <--> About
    Templates --> Home
    Profiles --> Home
```

---

## 3. Page Responsibilities & Hierarchy

| Route | Purpose | Primary Actions | SEO / AEO Role |
|---|---|---|---|
| **`/` (Studio)** | Distraction-free workspace for writing, styling, previewing, and exporting tweet mockups | Switch profile, write post (or multi-slide `---`), choose theme/border/transparent bg/format, lock layout, **Copy PNG** / **Download PNG** | Primary tool landing page (`SoftwareApplication` + `WebSite` schema) |
| **`/templates` (Presets & Formats)** | Browse built-in platform presets (*TikTok 9:16 Dark*, *IG 4:5 Light*, *Square 1:1*, *Transparent Overlay*, *Newsletter Auto*) and user-saved presets | 1-click **Use in Studio**, save current layout as preset, delete custom preset | Targets *"tweet template for tiktok"*, *"1:1 tweet mockup"* queries |
| **`/profiles` (Profiles)** | Manage 1 or more saved creator profiles stored locally in IndexedDB + `localStorage` | Create profile, upload/replace/remove avatar, set active profile, jump to Studio | Dedicated profile setup experience without cluttering `/` |
| **`/guide` (Creator Guide)** | Complete how-to workflow, format dimension comparison table, and best practices for video/carousel creators | Read specs, click **Open Studio with Format** | `HowTo` + comparison table for GEO/AEO |
| **`/about` (Privacy & FAQ)** | Explain how browser-local storage works (no server uploads, no account), trademark disclaimer, and full FAQ | Read privacy details & FAQs | `FAQPage` schema + E-E-A-T trustworthiness |

---

## 4. Top Navigation Architecture
A minimal, single-row header (`56px` height, white surface, subtle bottom border):
- **Left**: Brand Logo + Name (`PostFrame` or approved name) linking to `/`.
- **Center / Right**: Clean text links (`Studio`, `Templates`, `Profiles`, `Guide`, `About`) with active route indicator.
- **Mobile**: Compact hamburger or horizontal scrollable pill nav so there is zero horizontal page overflow.
