import { TweetGenerator } from "@/components/TweetGenerator";
import { getSiteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

const FAQS = [
  {
    question:
      "Do I need to sign up or create an account to use this tweet mockup generator?",
    answer:
      "No sign-up, login, or account is required. Every feature—including profile setup, theme switching, format presets, and 2x PNG export—works immediately in any desktop or mobile browser.",
  },
  {
    question: "How are my profile picture and settings saved without a login?",
    answer:
      "Your uploaded profile picture is stored locally in your browser via IndexedDB, while your display name, username, verification badge, and layout settings are saved in localStorage. Your data stays on your own device and is reused automatically whenever you return.",
  },
  {
    question: "What aspect ratios and image formats can I export?",
    answer:
      "You can export crisp, 2x-resolution PNG images in five canvas formats: Auto (fits tightly around the tweet card and outer margins), 1:1 Square, 9:16 TikTok and Reels, 4:5 Portrait, and 16:9 Landscape.",
  },
  {
    question: "Does this tweet mockup tool work on any PC, Mac, or phone?",
    answer:
      "Yes. Because it runs 100% client-side using standard web APIs, it works identically on Windows, macOS, Linux, iOS, and Android browsers without installing any software or extensions.",
  },
  {
    question: "Are exported tweet mockup PNGs watermarked?",
    answer:
      "No. Downloaded PNG images contain only your tweet card and your chosen outer canvas margins, with zero watermarks, engagement counters, or extra branding.",
  },
  {
    question: "Is this website affiliated with X or Twitter?",
    answer:
      "No. This is an independent mockup generator built with original SVG assets and open-source Inter typography for content creation and visual previews. Generated images are not platform-issued posts.",
  },
] as const;

const HOW_TO_STEPS = [
  {
    name: "Set up your profile once",
    text: "Click Edit Profile to upload a profile picture, enter your display name and @username, and toggle the blue verification badge. Your browser saves these details automatically.",
  },
  {
    name: "Write your tweet text",
    text: "Type or paste your post into the Tweet Text composer. The live preview updates instantly with natural line wrapping and zero clutter.",
  },
  {
    name: "Choose format, theme, and spacing",
    text: "Pick White or Black theme, toggle the card border, select a format (Auto, 1:1, 9:16 TikTok, 4:5, or 16:9), and fine-tune width, scale, font size, padding, and outer margins. Tap Lock when finalized.",
  },
  {
    name: "Download your 2x PNG",
    text: "Click Download PNG to save a sharp, watermark-free image with your exact dimensions and outer margins.",
  },
] as const;

const FORMAT_ROWS = [
  {
    format: "Auto",
    ratio: "Dynamic",
    bestFor: "Blog embeds, newsletters, presentations, and clean cards",
    behavior: "Hugs the tweet card width plus your 4-side outer margins",
  },
  {
    format: "1:1 Square",
    ratio: "1:1",
    bestFor: "Instagram feed posts, LinkedIn carousels, and X images",
    behavior: "Centers the tweet inside an equal-width square canvas",
  },
  {
    format: "9:16 TikTok",
    ratio: "9:16",
    bestFor: "TikTok, Instagram Reels, and YouTube Shorts overlays",
    behavior: "Centers the tweet inside a tall vertical 9:16 frame",
  },
  {
    format: "4:5 Portrait",
    ratio: "4:5",
    bestFor: "High-visibility Instagram and Threads portrait posts",
    behavior: "Centers the tweet inside a vertical 4:5 canvas",
  },
  {
    format: "16:9 Landscape",
    ratio: "16:9",
    bestFor: "YouTube videos, slide decks, and wide social headers",
    behavior: "Centers the tweet inside a widescreen 16:9 frame",
  },
] as const;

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
          cssSelector: ["h1", ".answer-summary", ".faq-answer"],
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
          "Browser-local profile persistence via IndexedDB and localStorage",
          "White and Black themes with optional card border",
          "Format presets: Auto, 1:1, 9:16 TikTok, 4:5, and 16:9",
          "Custom card width, scale, font size, avatar size, padding, line spacing, and 4-side outer margins",
          "Lock toggle to prevent accidental slider changes",
          "Watermark-free 2x PNG export",
        ],
      },
      {
        "@type": "HowTo",
        name: "How to Create a Tweet Mockup Without Sign-Up",
        description:
          "Generate a clean, high-resolution tweet mockup PNG in four steps directly in your browser.",
        step: HOW_TO_STEPS.map((item, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: item.name,
          text: item.text,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <header className="mb-6 border-b border-slate-200/80 pb-4">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
            Free Tweet Mockup Generator
          </h1>
          <p className="answer-summary mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
            Create realistic X/Twitter-style tweet mockups directly in your
            browser with no sign-up, no login, and no watermarks. Your profile
            picture, display name, and layout settings are saved locally on your
            device so you can export crisp 2x PNG images in seconds.
          </p>
        </header>

        <main className="space-y-12">
          <TweetGenerator />

          <article
            aria-labelledby="guide-heading"
            className="border-t border-slate-200/80 pt-10 space-y-10"
          >
            {/* How-To Section */}
            <section className="space-y-4">
              <h2
                id="guide-heading"
                className="text-lg font-semibold tracking-tight text-slate-900"
              >
                How to Create a Tweet Mockup Without Sign-Up
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 max-w-3xl">
                Anyone can generate clean text-based tweet graphics on any PC,
                Mac, or mobile browser in under a minute. Because all rendering
                and storage happen locally in your browser, you never have to
                create an account or re-enter your profile details.
              </p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {HOW_TO_STEPS.map((step, index) => (
                  <li
                    key={step.name}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Step {index + 1}
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-slate-900">
                      {step.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Format Comparison Table */}
            <section className="space-y-4">
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Supported Canvas Formats for Social Media
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 max-w-3xl">
                Every format preset automatically calculates exact canvas
                dimensions from your tweet card width and outer margins, then
                exports at 2x pixel density so text stays sharp on high-DPI
                displays.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Format
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Aspect Ratio
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Best For
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Layout Behavior
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {FORMAT_ROWS.map((row) => (
                      <tr key={row.format}>
                        <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">
                          {row.format}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {row.ratio}
                        </td>
                        <td className="px-4 py-3">{row.bestFor}</td>
                        <td className="px-4 py-3">{row.behavior}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* FAQ Section */}
            <section aria-labelledby="faq-heading" className="space-y-4">
              <h2
                id="faq-heading"
                className="text-lg font-semibold tracking-tight text-slate-900"
              >
                Frequently Asked Questions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {FAQS.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <h3 className="text-sm font-semibold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="faq-answer mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </article>
        </main>

        <footer className="mt-12 border-t border-slate-200/80 pt-6 pb-4 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p>
            Free Tweet Mockup Generator — 100% browser-based, no sign-up
            required.
          </p>
          <p>
            Independent mockup tool using open-source Inter typography. Not
            affiliated with X Corp.
          </p>
        </footer>
      </div>
    </div>
  );
}
