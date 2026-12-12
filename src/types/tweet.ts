export interface ProfileData {
  displayName: string;
  username: string;
  verified: boolean;
}

export interface SavedProfile extends ProfileData {
  id: string;
}

export interface OuterSpacing {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export type TweetTheme = "light" | "dark";

export type CanvasBackground = "match" | "transparent" | "light" | "dark";

export type AspectRatioPreset = "auto" | "1:1" | "9:16" | "4:5" | "16:9";

export interface TweetSettings {
  cardWidth: number;
  scale: number;
  fontSize: number;
  avatarSize: number;
  padding: number;
  lineHeight: number;
  outerSpacing: OuterSpacing;
  linkOuterSpacing: boolean;
  theme: TweetTheme;
  canvasBackground: CanvasBackground;
  showBorder: boolean;
  aspectRatio: AspectRatioPreset;
  highlightEntities: boolean;
  isLocked: boolean;
}

export interface LayoutPreset {
  id: string;
  name: string;
  description: string;
  builtIn?: boolean;
  settings: TweetSettings;
}

export const DEFAULT_PROFILE: ProfileData = {
  displayName: "Your Name",
  username: "username",
  verified: true,
};

export const DEFAULT_PROFILE_ID = "default-profile";

export const DEFAULT_SETTINGS: TweetSettings = {
  cardWidth: 520,
  scale: 1,
  fontSize: 17,
  avatarSize: 44,
  padding: 24,
  lineHeight: 1.45,
  outerSpacing: {
    top: 32,
    right: 32,
    bottom: 32,
    left: 32,
  },
  linkOuterSpacing: true,
  theme: "light",
  canvasBackground: "match",
  showBorder: true,
  aspectRatio: "auto",
  highlightEntities: true,
  isLocked: false,
};

export const DEFAULT_TWEET_TEXT =
  "Write something clear, memorable, and worth sharing.\n\nAdjust the size, spacing, and format to match your exact layout.";

export const BUILT_IN_PRESETS: LayoutPreset[] = [
  {
    id: "preset-clean-card",
    name: "Clean Card",
    description: "Minimal light card hugging your text and outer margins.",
    builtIn: true,
    settings: { ...DEFAULT_SETTINGS },
  },
  {
    id: "preset-square-post",
    name: "Square Post (1:1)",
    description: "Balanced 1:1 square frame for feeds and carousels.",
    builtIn: true,
    settings: {
      ...DEFAULT_SETTINGS,
      aspectRatio: "1:1",
      cardWidth: 520,
      outerSpacing: { top: 40, right: 40, bottom: 40, left: 40 },
    },
  },
  {
    id: "preset-vertical-dark",
    name: "Vertical Story (9:16)",
    description: "High-contrast dark 9:16 vertical frame for short-form video.",
    builtIn: true,
    settings: {
      ...DEFAULT_SETTINGS,
      theme: "dark",
      canvasBackground: "match",
      aspectRatio: "9:16",
      cardWidth: 480,
      fontSize: 18,
      outerSpacing: { top: 48, right: 32, bottom: 48, left: 32 },
    },
  },
  {
    id: "preset-portrait-editorial",
    name: "Editorial Portrait (4:5)",
    description: "Vertical 4:5 portrait layout ideal for high-visibility posts.",
    builtIn: true,
    settings: {
      ...DEFAULT_SETTINGS,
      aspectRatio: "4:5",
      cardWidth: 520,
      outerSpacing: { top: 40, right: 36, bottom: 40, left: 36 },
    },
  },
  {
    id: "preset-transparent-overlay",
    name: "Transparent Overlay",
    description: "Floating card with transparent outer margins for video editors.",
    builtIn: true,
    settings: {
      ...DEFAULT_SETTINGS,
      canvasBackground: "transparent",
      aspectRatio: "auto",
      outerSpacing: { top: 24, right: 24, bottom: 24, left: 24 },
    },
  },
  {
    id: "preset-widescreen-slide",
    name: "Widescreen Slide (16:9)",
    description: "Clean 16:9 landscape frame for presentations and video.",
    builtIn: true,
    settings: {
      ...DEFAULT_SETTINGS,
      aspectRatio: "16:9",
      cardWidth: 600,
      outerSpacing: { top: 40, right: 48, bottom: 40, left: 48 },
    },
  },
];
