import {
  DEFAULT_PROFILE,
  DEFAULT_SETTINGS,
  ProfileData,
  TweetSettings,
} from "@/types/tweet";

const DB_NAME = "tweet-mockup-db";
const DB_VERSION = 1;
const STORE_NAME = "assets";
const AVATAR_KEY = "profile-avatar";

const PROFILE_STORAGE_KEY = "tweet-mockup:profile";
const SETTINGS_STORAGE_KEY = "tweet-mockup:settings";
const TWEET_TEXT_STORAGE_KEY = "tweet-mockup:text";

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

export async function saveAvatarToDB(dataUrl: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put(dataUrl, AVATAR_KEY);

    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error("Failed to save avatar."));
    };
  });
}

export async function loadAvatarFromDB(): Promise<string | null> {
  try {
    const db = await openDatabase();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(AVATAR_KEY);

      request.onsuccess = () => {
        const result = request.result;
        resolve(typeof result === "string" ? result : null);
      };
      request.onerror = () =>
        reject(request.error ?? new Error("Failed to load avatar."));

      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
    });
  } catch {
    return null;
  }
}

export async function removeAvatarFromDB(): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.delete(AVATAR_KEY);

      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error ?? new Error("Failed to remove avatar."));
      };
    });
  } catch {
    // Ignore cleanup errors if IndexedDB is unavailable
  }
}

export function loadProfile(): ProfileData {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    return {
      displayName:
        typeof parsed.displayName === "string"
          ? parsed.displayName
          : DEFAULT_PROFILE.displayName,
      username:
        typeof parsed.username === "string"
          ? parsed.username
          : DEFAULT_PROFILE.username,
      verified:
        typeof parsed.verified === "boolean"
          ? parsed.verified
          : DEFAULT_PROFILE.verified,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: ProfileData): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function hasSavedProfile(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(PROFILE_STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

export function loadSettings(): TweetSettings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<TweetSettings>;
    return {
      cardWidth:
        typeof parsed.cardWidth === "number"
          ? parsed.cardWidth
          : DEFAULT_SETTINGS.cardWidth,
      scale:
        typeof parsed.scale === "number"
          ? parsed.scale
          : DEFAULT_SETTINGS.scale,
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
      isLocked:
        typeof parsed.isLocked === "boolean"
          ? parsed.isLocked
          : DEFAULT_SETTINGS.isLocked,
    };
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
