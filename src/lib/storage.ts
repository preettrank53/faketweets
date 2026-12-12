import {
  DEFAULT_PROFILE,
  DEFAULT_PROFILE_ID,
  DEFAULT_SETTINGS,
  LayoutPreset,
  ProfileData,
  SavedProfile,
  TweetSettings,
} from "@/types/tweet";

const DB_NAME = "tweet-mockup-db";
const DB_VERSION = 1;
const STORE_NAME = "assets";
const LEGACY_AVATAR_KEY = "profile-avatar";

const LEGACY_PROFILE_KEY = "tweet-mockup:profile";
const PROFILES_STORAGE_KEY = "tweet-mockup:profiles";
const ACTIVE_PROFILE_KEY = "tweet-mockup:active-profile";
const SETTINGS_STORAGE_KEY = "tweet-mockup:settings";
const PRESETS_STORAGE_KEY = "tweet-mockup:presets";
const TWEET_TEXT_STORAGE_KEY = "tweet-mockup:text";

function avatarKeyForProfile(profileId: string): string {
  return `profile-avatar:${profileId}`;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB is not available in this environment."));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Failed to open IndexedDB."));
  });
}

async function getFromDB(key: string): Promise<string | null> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(key);

      request.onsuccess = () => {
        const result = request.result;
        resolve(typeof result === "string" ? result : null);
      };
      request.onerror = () =>
        reject(request.error ?? new Error("Failed to read from IndexedDB."));

      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
    });
  } catch {
    return null;
  }
}

async function putInDB(key: string, value: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(value, key);

    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Failed to save to IndexedDB."));
    };
  });
}

async function deleteFromDB(key: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.delete(key);

      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error("Failed to delete from IndexedDB."));
      };
    });
  } catch {
    // Ignore cleanup errors if IndexedDB is unavailable
  }
}

export async function saveAvatarForProfile(
  profileId: string,
  dataUrl: string
): Promise<void> {
  await putInDB(avatarKeyForProfile(profileId), dataUrl);
}

export async function loadAvatarForProfile(
  profileId: string
): Promise<string | null> {
  const scoped = await getFromDB(avatarKeyForProfile(profileId));
  if (scoped) return scoped;

  if (profileId === DEFAULT_PROFILE_ID) {
    const legacy = await getFromDB(LEGACY_AVATAR_KEY);
    if (legacy) {
      await putInDB(avatarKeyForProfile(profileId), legacy).catch(() => {});
      return legacy;
    }
  }
  return null;
}

export async function removeAvatarForProfile(profileId: string): Promise<void> {
  await deleteFromDB(avatarKeyForProfile(profileId));
  if (profileId === DEFAULT_PROFILE_ID) {
    await deleteFromDB(LEGACY_AVATAR_KEY);
  }
}

function sanitizeProfile(
  raw: Partial<SavedProfile>,
  fallbackId = DEFAULT_PROFILE_ID
): SavedProfile {
  return {
    id: typeof raw.id === "string" && raw.id.trim() ? raw.id : fallbackId,
    displayName:
      typeof raw.displayName === "string"
        ? raw.displayName
        : DEFAULT_PROFILE.displayName,
    username:
      typeof raw.username === "string"
        ? raw.username
        : DEFAULT_PROFILE.username,
    verified:
      typeof raw.verified === "boolean"
        ? raw.verified
        : DEFAULT_PROFILE.verified,
  };
}

export function loadProfiles(): SavedProfile[] {
  if (typeof window === "undefined") {
    return [{ id: DEFAULT_PROFILE_ID, ...DEFAULT_PROFILE }];
  }
  try {
    const raw = window.localStorage.getItem(PROFILES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((p, idx) =>
          sanitizeProfile(p as Partial<SavedProfile>, `profile-${idx + 1}`)
        );
      }
    }

    // Migrate legacy single profile if present
    const legacyRaw = window.localStorage.getItem(LEGACY_PROFILE_KEY);
    if (legacyRaw) {
      const parsed = JSON.parse(legacyRaw) as Partial<ProfileData>;
      const migrated = sanitizeProfile(
        { id: DEFAULT_PROFILE_ID, ...parsed },
        DEFAULT_PROFILE_ID
      );
      saveProfiles([migrated]);
      return [migrated];
    }
  } catch {
    // Fallback to default
  }

  return [{ id: DEFAULT_PROFILE_ID, ...DEFAULT_PROFILE }];
}

export function saveProfiles(profiles: SavedProfile[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadActiveProfileId(profiles: SavedProfile[]): string {
  if (typeof window === "undefined") {
    return profiles[0]?.id ?? DEFAULT_PROFILE_ID;
  }
  try {
    const saved = window.localStorage.getItem(ACTIVE_PROFILE_KEY);
    if (saved && profiles.some((p) => p.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore
  }
  return profiles[0]?.id ?? DEFAULT_PROFILE_ID;
}

export function saveActiveProfileId(profileId: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ACTIVE_PROFILE_KEY, profileId);
  } catch {
    // Ignore
  }
}

export function sanitizeSettings(
  parsed: Partial<TweetSettings>
): TweetSettings {
  return {
    cardWidth:
      typeof parsed.cardWidth === "number"
        ? parsed.cardWidth
        : DEFAULT_SETTINGS.cardWidth,
    scale:
      typeof parsed.scale === "number" ? parsed.scale : DEFAULT_SETTINGS.scale,
    fontSize:
      typeof parsed.fontSize === "number"
        ? parsed.fontSize
        : DEFAULT_SETTINGS.fontSize,
    avatarSize:
      typeof parsed.avatarSize === "number"
        ? parsed.avatarSize
        : DEFAULT_SETTINGS.avatarSize,
    padding:
      typeof parsed.padding === "number"
        ? parsed.padding
        : DEFAULT_SETTINGS.padding,
    lineHeight:
      typeof parsed.lineHeight === "number"
        ? parsed.lineHeight
        : DEFAULT_SETTINGS.lineHeight,
    outerSpacing: {
      top:
        typeof parsed.outerSpacing?.top === "number"
          ? parsed.outerSpacing.top
          : DEFAULT_SETTINGS.outerSpacing.top,
      right:
        typeof parsed.outerSpacing?.right === "number"
          ? parsed.outerSpacing.right
          : DEFAULT_SETTINGS.outerSpacing.right,
      bottom:
        typeof parsed.outerSpacing?.bottom === "number"
          ? parsed.outerSpacing.bottom
          : DEFAULT_SETTINGS.outerSpacing.bottom,
      left:
        typeof parsed.outerSpacing?.left === "number"
          ? parsed.outerSpacing.left
          : DEFAULT_SETTINGS.outerSpacing.left,
    },
    linkOuterSpacing:
      typeof parsed.linkOuterSpacing === "boolean"
        ? parsed.linkOuterSpacing
        : DEFAULT_SETTINGS.linkOuterSpacing,
    theme:
      parsed.theme === "light" || parsed.theme === "dark"
        ? parsed.theme
        : DEFAULT_SETTINGS.theme,
    canvasBackground:
      parsed.canvasBackground === "match" ||
      parsed.canvasBackground === "transparent" ||
      parsed.canvasBackground === "light" ||
      parsed.canvasBackground === "dark"
        ? parsed.canvasBackground
        : DEFAULT_SETTINGS.canvasBackground,
    showBorder:
      typeof parsed.showBorder === "boolean"
        ? parsed.showBorder
        : DEFAULT_SETTINGS.showBorder,
    aspectRatio:
      parsed.aspectRatio === "auto" ||
      parsed.aspectRatio === "1:1" ||
      parsed.aspectRatio === "9:16" ||
      parsed.aspectRatio === "4:5" ||
      parsed.aspectRatio === "16:9"
        ? parsed.aspectRatio
        : DEFAULT_SETTINGS.aspectRatio,
    highlightEntities:
      typeof parsed.highlightEntities === "boolean"
        ? parsed.highlightEntities
        : DEFAULT_SETTINGS.highlightEntities,
    isLocked:
      typeof parsed.isLocked === "boolean"
        ? parsed.isLocked
        : DEFAULT_SETTINGS.isLocked,
  };
}

export function loadSettings(): TweetSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return sanitizeSettings(JSON.parse(raw) as Partial<TweetSettings>);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: TweetSettings): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage errors
  }
}

export function loadCustomPresets(): LayoutPreset[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(PRESETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item, idx) => ({
      id:
        typeof item?.id === "string" && item.id
          ? item.id
          : `custom-preset-${idx + 1}`,
      name:
        typeof item?.name === "string" && item.name.trim()
          ? item.name.trim()
          : `Custom Preset ${idx + 1}`,
      description:
        typeof item?.description === "string"
          ? item.description
          : "Saved custom layout preset.",
      builtIn: false,
      settings: sanitizeSettings((item?.settings ?? {}) as Partial<TweetSettings>),
    }));
  } catch {
    return [];
  }
}

export function saveCustomPresets(presets: LayoutPreset[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(presets));
  } catch {
    // Ignore storage errors
  }
}

export function loadTweetText(fallback: string): string {
  if (typeof window === "undefined") return fallback;
  try {
    const saved = window.localStorage.getItem(TWEET_TEXT_STORAGE_KEY);
    return saved !== null ? saved : fallback;
  } catch {
    return fallback;
  }
}

export function saveTweetText(text: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TWEET_TEXT_STORAGE_KEY, text);
  } catch {
    // Ignore storage errors
  }
}
