export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "https://faketweets.vercel.app";
}

export const SITE_NAME = "Tweet Mockup Generator";
export const SITE_TITLE =
  "Free Tweet Mockup Generator — No Sign-Up, Instant PNG";
export const SITE_DESCRIPTION =
  "Create realistic X/Twitter post mockups in your browser with no sign-up. Save your profile locally, customize size, theme, and format, and export crisp 2x PNGs.";
