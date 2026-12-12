# Product & UX Audit

## Executive Summary
The current application has a solid technical core (clean PNG export, IndexedDB/localStorage persistence, proportional scaling, sticky preview, and SEO/GEO foundations), but **everything currently lives on a single page (`/`)** and lacks a cohesive brand identity, multi-page navigation, and creator workflow accelerators (clipboard copy, transparent video-overlay export, saved presets, multi-profile switching, and carousel batching).

---

## Prioritized Findings

### P0 — Critical Product & Architecture Issues

1. **Everything Forced Into One Page (`/`)**
   - **What is wrong**: Studio workspace, profile management, presets/settings, format guides, and FAQs all sit on `/`.
   - **Why it is a problem**: As we add saved presets, multiple profiles, transparent backgrounds, and carousel mode, a single page becomes crowded and hard to navigate. Users looking for format specs or guides have to scroll past the editor, and the editor has to compete with long-form SEO content.
   - **Recommended solution**: Split into a clean multi-page architecture: `/` (focused Studio), `/templates` (Presets & Format Gallery), `/profiles` (Saved Profiles Manager), `/guide` (Creator Guide & Format Specs), and `/about` (Privacy, Local Storage & FAQ).

2. **No Brand Identity, Name, or Logo**
   - **What is wrong**: The app is titled generically ("Tweet Mockup Generator") with no custom logo mark, favicon identity, or cohesive brand system.
   - **Why it is a problem**: Returning users and searchers cannot easily remember, bookmark, or recommend a generic name.
   - **Recommended solution**: Adopt a memorable, purpose-driven brand name and minimal geometric SVG logo mark that works in light/dark themes and favicons.

### P1 — High-Impact UX & Workflow Gaps

3. **Download-Only Export Slows Down Creator Workflows**
   - **What is wrong**: Only `Download PNG` exists; there is no `Copy PNG` to clipboard.
   - **Why it is a problem**: Creators pasting into CapCut, Canva, Figma, or Notion must manually locate downloaded files every time.
   - **Recommended solution**: Add one-click **Copy Image** (`navigator.clipboard.write` with `ClipboardItem`) alongside **Download PNG**, with clear inline confirmation feedback.

4. **No Transparent Outer Background for Video Overlays**
   - **What is wrong**: Outer canvas background is locked to `#FFFFFF` (White theme) or `#000000` (Black theme).
   - **Why it is a problem**: TikTok/Reels/Shorts creators overlaying a tweet on top of talking-head video cannot get a transparent PNG cutout.
   - **Recommended solution**: Decouple **Card Theme** (`White` / `Black`) from **Canvas Background** (`Match Card`, `Transparent`, `White`, `Black`).

5. **No Saved Layout Presets or Multi-Profile Switching**
   - **What is wrong**: Only one profile and one set of sliders can be saved at a time.
   - **Why it is a problem**: Creators posting to multiple platforms (e.g., TikTok 9:16 Dark + IG 4:5 Light) or managing multiple pages must reconfigure settings repeatedly.
   - **Recommended solution**: Store named layout presets and multiple profiles in `localStorage` + `IndexedDB`, managed via `/templates` and `/profiles` and selectable from the Studio.

6. **Controls Panel Density on Mobile & Desktop**
   - **What is wrong**: `CustomizationControls` renders Theme, Border, Format, Lock, and 7+ sliders all open at once.
   - **Why it is a problem**: Increases scroll depth on mobile and visual noise when a user only wants to change format or copy an image.
   - **Recommended solution**: Group controls into clean, scannable sub-groups (Appearance, Format, Fine-Tune Size & Spacing) with collapsible advanced sliders when locked.

### P2 — Polish, Accessibility & State Feedback

7. **Missing Toast / Feedback States for Clipboard, Save, and Reset**
   - **What is wrong**: Actions like `Reset`, `Lock`, and profile auto-save happen silently; `Copy PNG` will need clear feedback.
   - **Recommended solution**: Add a minimal, non-intrusive status/toast feedback pattern (`Copied to clipboard`, `Preset applied`, `Settings reset`).

8. **Mention / Hashtag Highlighting**
   - **What is wrong**: `@mentions` and `#hashtags` render in plain body color instead of `#1D9BF0` blue.
   - **Recommended solution**: Add an optional **Highlight @mentions & #hashtags** toggle in Appearance.
