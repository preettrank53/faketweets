import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About, Local Privacy & Frequently Asked Questions",
  description:
    "Learn how browser-local storage keeps your profile private without sign-up, and read answers to common questions about PNG export and formats.",
  alternates: {
    canonical: "/about",
  },
};

const FAQS = [
  {
    question:
      "Do I need to sign up or create an account to use this tweet mockup generator?",
    answer:
      "No sign-up, login, or account is required. Every feature—including saved profiles, theme switching, transparent backgrounds, format presets, and 2x PNG export—works immediately in any desktop or mobile browser.",
  },
  {
    question: "How are my profile picture and settings saved without a login?",
    answer:
      "Your uploaded profile pictures are stored locally in your browser via IndexedDB, while your display names, usernames, verification toggles, presets, and layout settings are saved in localStorage. Nothing is uploaded to an external server.",
  },
  {
    question: "Can I export a transparent background for video overlays?",
    answer:
      "Yes. Under Outer Background in Size & Spacing, select Transparent. The tweet card stays crisp White or Black while the outer margins export as transparent PNG.",
  },
  {
    question: "What aspect ratios can I export?",
    answer:
      "You can export 2x-resolution PNGs in Auto, 1:1 Square, 9:16 Vertical, 4:5 Portrait, and 16:9 Widescreen formats.",
  },
  {
    question: "Does this tool work the same on any PC, Mac, or phone?",
    answer:
      "Yes. Because it runs 100% client-side using standard web APIs, it works identically across Windows, macOS, Linux, iOS, and Android browsers.",
  },
  {
    question: "Is this website affiliated with X or Twitter?",
    answer:
      "No. This is an independent mockup tool built with original SVG assets and open-source Inter typography for content creation and visual previews. Generated images are not platform-issued posts.",
  },
] as const;

export default function AboutPage() {
  const siteUrl = getSiteUrl();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${siteUrl}/about`,
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="border-b border-slate-200/80 pb-4">
        <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          About &amp; Frequently Asked Questions
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
          Designed for creators who want clean, watermark-free post mockups
          without accounts, trackers, or server-side storage.
        </p>
      </header>

      <main className="space-y-10">
        <section className="rounded-xl border border-slate-200 bg-white p-5 space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            Privacy-First Local Architecture
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Every profile picture, display name, preset, and draft post stays
            inside your own browser using IndexedDB and localStorage. Images are
            rendered directly in the browser DOM and exported locally at 2x
            resolution—your text and avatars never touch an external database.
          </p>
        </section>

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
      </main>
    </div>
  );
}
