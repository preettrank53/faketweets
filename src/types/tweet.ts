export interface ProfileData {
  displayName: string;
  username: string;
  verified: boolean;
}

export interface OuterSpacing {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export type TweetTheme = "light" | "dark";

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
  showBorder: boolean;
  aspectRatio: AspectRatioPreset;
  isLocked: boolean;
}

export const DEFAULT_PROFILE: ProfileData = {
  displayName: "Your Name",
  username: "username",
  verified: true,
};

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
  showBorder: true,
  aspectRatio: "auto",
  isLocked: false,
};

export const DEFAULT_TWEET_TEXT =
  "Write something clear, memorable, and worth sharing.\n\nAdjust the size, spacing, and margins to match your exact layout.";
