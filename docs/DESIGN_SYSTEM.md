# Design System

## 1. Visual Principles
- **Minimal & Distraction-Free**: Clean light neutral canvas (`#F8FAFC`), crisp white surfaces (`#FFFFFF`), subtle `1px` borders (`#E2E8F0`), zero decorative gradients or heavy shadows.
- **Accessible Contrast**: Primary text `#0F172A` on `#FFFFFF` (>15:1 contrast ratio); secondary text `#475569` (>7:1).
- **Consistent Touch Targets**: Minimum `36px–44px` interactive height on buttons and toggles for mobile usability.

---

## 2. Core Tokens

### Colors
- **Page Background**: `#F8FAFC`
- **Card / Surface**: `#FFFFFF`
- **Subtle Surface / Stage**: `#F1F5F9`
- **Border**: `#E2E8F0` (focus: `#94A3B8`)
- **Primary Action**: `#0F172A` (hover: `#1E293B`, text: `#FFFFFF`)
- **Accent**: `#1D9BF0` (verified badge, `@mention`/`#hashtag` highlight)
- **Danger**: `#E11D48` (hover bg: `#FFF1F2`)

### Radii & Elevation
- **Cards / Sections**: `rounded-xl` (`12px`), `border border-slate-200`, flat (no heavy drop shadows except sticky mobile preview bar `shadow-sm`).
- **Buttons / Inputs**: `rounded-lg` (`8px`).
- **Exported Tweet Card**: `16px * scale` radius, optional `1px` border (`#E5E7EB` light / `#2F3336` dark).

---

## 3. Shared Component Primitives
1. **TopNavbar** (`src/components/layout/TopNavbar.tsx`): Brand logo + name, route links (`Studio`, `Templates`, `Profiles`, `Guide`, `About`), active state pill.
2. **SiteFooter** (`src/components/layout/SiteFooter.tsx`): Concise privacy note, local-storage notice, and independent-tool disclaimer.
3. **ToggleSwitch**: Reusable accessible `role="switch"` component for Verified Badge, Card Border, and Highlight Mentions/Hashtags.
4. **SegmentedControl**: Reusable pill group for Theme (`White` / `Black`), Canvas Background (`Match` / `Transparent`), and Format (`Auto`, `1:1`, `9:16`, `4:5`, `16:9`).
5. **SliderRow**: Label + `tabular-nums` value readout + range input with disabled/locked state.
6. **Toast / Inline Feedback**: Subtle confirmation banner (`Copied PNG to clipboard`, `Preset applied`) that auto-dismisses after `2.5s`.
