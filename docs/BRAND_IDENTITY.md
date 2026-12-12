# Brand Identity, Naming & Logo Direction

> **Note**: This document presents proposed naming and branding directions for approval before replacing any existing branding.

---

## 1. Product Naming Candidates

| Candidate | Meaning & Positioning | Pros | Cons | Recommendation |
|---|---|---|---|---|
| **PostFrame** | Framing clean text posts for every social format (`1:1`, `9:16`, `4:5`, `16:9`) | Clear, professional, platform-agnostic, easy to spell & remember | Slightly descriptive | **Top Pick (#1)** |
| **QuillCard** | Writing crisp text cards ("quill" + "card") | Memorable, editorial feel, avoids trademarked "Tweet/X" terms | Slightly less literal for video creators | Strong Runner-up (#2) |
| **HookFrame** | Built for viral hooks & text overlays | Appeals directly to TikTok/Reels creators | Narrower if used for newsletters/blogs | Alternative (#3) |

**Why `PostFrame` is the strongest recommendation:**
- Avoids trademarked brand words ("Twitter", "Tweet", "X") in the brand name while remaining crystal clear about what it does.
- Directly reflects the core differentiator: **framing** text posts into exact export formats (`Auto`, `1:1`, `9:16 TikTok`, `4:5`, `16:9`).
- Scales naturally if you later add Threads, LinkedIn, or carousel slide templates.

---

## 2. Brand Personality & Voice
- **Personality**: Minimal, precise, fast, creator-first, distraction-free.
- **Voice**: Direct, practical, zero-hype. Every label explains what it does in 1–3 words.

---

## 3. Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--bg-canvas` | `#F8FAFC` | App background (clean light neutral) |
| `--bg-surface` | `#FFFFFF` | Cards, panels, inputs, navigation bar |
| `--bg-subtle` | `#F1F5F9` | Preview stage, secondary pills, hover states |
| `--border-subtle` | `#E2E8F0` | Card borders, dividers, input outlines |
| `--text-primary` | `#0F172A` | Headings, primary buttons, active states |
| `--text-secondary` | `#475569` | Body copy, descriptions |
| `--text-muted` | `#64748B` | Helper labels, dimensions, captions |
| `--accent-blue` | `#1D9BF0` | Verified badge, `@mention`/`#hashtag` highlight |
| `--danger` | `#E11D48` | Remove avatar / delete preset actions |

---

## 4. Typography
- **App UI**: `Geist` (`--font-geist-sans`) for crisp, modern controls and headings.
- **Mockup Canvas**: `Inter` (`--font-inter`) with system fallbacks (`-apple-system`, `BlinkMacSystemFont`, `"Segoe UI"`, `Roboto`, `"Helvetica Neue"`, `Arial`) for authentic social-post typography without proprietary font files.
- **Numeric Readouts**: `tabular-nums` on all pixel/scale values so sliders never jitter.

---

## 5. Logo Concept

**Concept: "The Framed Post Mark"**
- A minimal rounded-square frame (`28×28` / `32×32` SVG) containing two clean horizontal text lines and a small circular avatar dot in the top-left corner—evoking a framed post card at a glance.
- **Works in Light & Dark**: Uses `currentColor` (`#0F172A` on light navbar, `#FFFFFF` on dark surfaces/favicon) with a single `#1D9BF0` accent dot or monochrome option.
- **Usage**: Top navigation bar (`28px`), favicon (`svg` + `ico`), and `1200×630` Open Graph card.
