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

export const SITE_NAME = "Tweet Mockup Studio";
export const SITE_TITLE =
  "Free Tweet Mockup Generator — No Sign-Up, Instant PNG";
export const SITE_DESCRIPTION =
  "Create clean, realistic X/Twitter post mockups in your browser with no sign-up. Save profiles locally, pick aspect ratios, and copy or download crisp 2x PNGs.";
