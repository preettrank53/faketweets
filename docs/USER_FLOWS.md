# User Flows

All workflows operate **with zero sign-up, zero login, and immediate browser persistence**.

---

## 1. First-Time Visitor Flow

```mermaid
flowchart LR
    A["Land on / (Studio)"] --> B["See live preview + composer immediately"]
    B --> C{"Want custom profile?"}
    C -- "Yes" --> D["Quick Edit Profile inline OR go to /profiles"]
    D --> E["Upload avatar + name + @handle (auto-saved locally)"]
    C -- "No (try right away)" --> F["Type tweet text"]
    E --> F
    F --> G["Adjust format / theme / size or pick preset"]
    G --> H["Click Copy PNG or Download PNG"]
```

---

## 2. Returning Creator Flow (Daily Workflow)

```mermaid
flowchart LR
    A["Open / (Studio)"] --> B["Active profile + locked layout auto-loaded"]
    B --> C["Type new tweet text (or paste --- separated slides)"]
    C --> D["Verify live sticky preview"]
    D --> E["Click Copy PNG (paste to CapCut/Canva) or Download PNG"]
```

---

## 3. Multi-Page Template Selection Flow (`/templates` → `/`)
1. **Start**: User navigates to `/templates` from top nav.
2. **Action**: Browses platform presets (*TikTok 9:16 Dark*, *Transparent Video Overlay*, *Instagram 4:5*, *Square 1:1*, *Newsletter Auto*) or their own saved presets.
3. **Selection**: Clicks **Use Preset**.
4. **Result**: Preset settings are written to `localStorage` (`tweet-mockup:settings`) and user is navigated to `/` (`Studio`) with that exact layout active.
5. **Failure/Fallback**: If `localStorage` is disabled/full, an inline notice appears and defaults remain usable in memory.

---

## 4. Multi-Profile Management Flow (`/profiles` → `/`)
1. **Start**: User opens `/profiles`.
2. **Action**: Creates a new profile (or edits/deletes an existing one), uploads/replaces/removes avatar, toggles blue verification badge.
3. **Persistence**: Avatar data URL is saved to IndexedDB (`profile-avatar:<id>`); metadata is saved to `localStorage` (`tweet-mockup:profiles`).
4. **Activation**: Clicking **Set Active & Open Studio** updates `activeProfileId` and navigates to `/`.
5. **Recovery**: If an invalid/corrupted image file is uploaded, an inline error message is shown without clearing the existing avatar.

---

## 5. Error & Recovery Workflows
- **Clipboard API unavailable** (e.g., unsupported browser or non-HTTPS context): **Copy PNG** falls back gracefully with a clear message recommending **Download PNG**.
- **Export failure**: `toPng` error displays inline below the export buttons without losing any typed text or settings.
- **Accidental slider drag on mobile**: User taps **Lock** in Size & Spacing to freeze all sliders/buttons until unlocked.
