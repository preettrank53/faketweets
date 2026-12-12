import Link from "next/link";
import { TweetGenerator } from "@/components/TweetGenerator";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function Home() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: SITE_NAME,
        url: `${siteUrl}/`,
        description: SITE_DESCRIPTION,
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: `${siteUrl}/`,
        name: "Free Tweet Mockup Generator — No Sign-Up, Instant PNG",
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${siteUrl}/#website` },
        inLanguage: "en-US",
        datePublished: "2026-12-11",
        dateModified: "2026-12-12",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".answer-summary"],
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl}/#app`,
        name: SITE_NAME,
        url: `${siteUrl}/`,
        description: SITE_DESCRIPTION,
        applicationCategory: "DesignApplication",
        operatingSystem: "Any (Web Browser)",
        browserRequirements:
          "Requires JavaScript, IndexedDB, and localStorage",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        featureList: [
          "No sign-up or account required",
          "Multi-profile local persistence via IndexedDB and localStorage",
          "White and Black card themes with optional card border",
          "Transparent, White, Black, or matching outer canvas backgrounds",
          "Aspect ratio presets: Auto, 1:1 Square, 9:16 Vertical, 4:5 Portrait, and 16:9 Widescreen",
          "Automatic @mention and #hashtag highlighting",
          "Lock toggle to prevent accidental slider changes",
          "Watermark-free 2x PNG clipboard copy and download",
        ],
      },
    ],
  };

  return (
    <div className="bg-[#F8FAFC] text-slate-900 overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-slate-200/80 pb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
              Free Tweet Mockup Generator
            </h1>
            <p className="answer-summary mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">
              Create clean, realistic X/Twitter-style post mockups in your
              browser with no sign-up and no watermarks. Copy or download crisp
              2x PNGs with locally saved profiles and custom aspect ratios.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-medium text-slate-600 shrink-0">
            <Link
              href="/templates"
              className="hover:text-slate-900 underline underline-offset-4 decoration-slate-300"
            >
              Browse Templates
            </Link>
            <Link
              href="/guide"
              className="hover:text-slate-900 underline underline-offset-4 decoration-slate-300"
            >
              Format Guide
            </Link>
          </div>
        </div>

        <main>
          <TweetGenerator />
        </main>
      </div>
    </div>
  );
}
