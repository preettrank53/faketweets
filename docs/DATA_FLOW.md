# Data Flow & Client-Side Architecture

## 1. Architectural Model
This product is a **100% client-side creator application** with **zero backend database, zero authentication, and zero server-side user tracking**. Every route is statically/server-rendered by Next.js for instant load & SEO, while all user state lives locally in the visitor's browser.

---

## 2. Storage Schema

### `localStorage` Keys
| Key | Type | Purpose |
|---|---|---|
| `tweet-mockup:profiles` | `SavedProfile[]` | Array of saved profiles (`id`, `displayName`, `username`, `verified`, `hasAvatar`) |
| `tweet-mockup:active-profile-id` | `string` | Currently selected profile ID |
| `tweet-mockup:settings` | `TweetSettings` | Active studio settings (`cardWidth`, `scale`, `fontSize`, `avatarSize`, `padding`, `lineHeight`, `outerSpacing`, `theme`, `canvasBackground`, `showBorder`, `aspectRatio`, `highlightEntities`, `isLocked`) |
| `tweet-mockup:presets` | `LayoutPreset[]` | User-saved custom layout presets |
| `tweet-mockup:text` | `string` | Current composer text (including `---` slide separators) |

*(Backward compatibility: Existing `tweet-mockup:profile` key is automatically migrated into `tweet-mockup:profiles` on first load so returning users lose nothing.)*

### `IndexedDB` (`tweet-mockup-db`, version `1`, store `assets`)
| Key | Value | Purpose |
|---|---|---|
| `profile-avatar` | `string` (Data URL) | Legacy single-profile avatar (migrated seamlessly) |
| `profile-avatar:<id>` | `string` (Data URL, max 512×512) | Avatar image for each saved profile |

---

## 3. Data Flow Diagram

```mermaid
flowchart TD
    User["User Action (Type / Upload / Adjust / Pick Preset)"]
    State["React Studio State"]
    LS["localStorage (Profiles, Settings, Presets, Draft Text)"]
    IDB["IndexedDB (Resized Avatar Data URLs)"]
    Preview["TweetPreview (DOM + Responsive Fit Wrapper)"]
    Export["html-to-image toPng(exportRef, pixelRatio: 2)"]
    Clip["Clipboard (navigator.clipboard.write)"]
    File["Browser Download (.png)"]

    User --> State
    State --> LS
    User -- "Image Upload" --> IDB
    IDB --> State
    State --> Preview
    Preview --> Export
    Export --> Clip
    Export --> File
```

---

## 4. Error Handling & Edge Cases
- **Private Browsing / Quota Exceeded**: All `localStorage` and `IndexedDB` calls are wrapped in `try/catch`; the app continues working in memory for the active session.
- **Corrupted JSON**: All `load*` helpers validate every field against `DEFAULT_*` fallbacks.
- **Clipboard Fallback**: If `ClipboardItem` or `navigator.clipboard.write` is blocked/unsupported, UI surfaces a clear inline message to use **Download PNG** instead.
