import type { Metadata } from "next";
import Link from "next/link";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Creator Guide & Aspect Ratio Specifications",
  description:
    "Step-by-step guide to creating realistic tweet mockups, choosing 1:1, 9:16, 4:5, or 16:9 formats, and exporting transparent overlays.",
  alternates: {
    canonical: "/guide",
  },
};

const HOW_TO_STEPS = [
  {
    name: "Configure your profile once",
    text: "Open Edit on the Studio profile card or visit the Profiles page to upload an avatar, set your display name and @username, and toggle the blue verification badge.",
  },
  {
    name: "Write your post text",
    text: "Enter or paste your text in the Tweet Text composer. Enable Highlight @/# if you want mentions, hashtags, and URLs styled in accent blue automatically.",
  },
  {
    name: "Select theme, outer background, and format",
    text: "Choose White or Black card theme, pick Match Card or Transparent outer background, select an aspect ratio (Auto, 1:1, 9:16, 4:5, or 16:9), and lock your sliders when finalized.",
  },
  {
    name: "Copy or download at 2x resolution",
    text: "Click Copy PNG to paste directly into your design or video editor, or click Download PNG to save a high-resolution file with zero watermarks.",
  },
] as const;

const FORMAT_ROWS = [
  {
    format: "Auto",
    ratio: "Dynamic",
    bestFor: "Articles, newsletters, documentation, and slide embeds",
    behavior: "Hugs the tweet card width plus your 4-side outer margins",
  },
  {
    format: "1:1 Square",
    ratio: "1:1",
    bestFor: "Square social feeds, carousels, and community posts",
    behavior: "Centers the tweet inside an equal-width square canvas",
  },
  {
    format: "9:16 Vertical",
    ratio: "9:16",
    bestFor: "Vertical short-form video, Reels, Shorts, and Stories",
    behavior: "Centers the tweet inside a tall vertical 9:16 frame",
  },
  {
    format: "4:5 Portrait",
    ratio: "4:5",
    bestFor: "High-visibility portrait feed posts and editorial cards",
    behavior: "Centers the tweet inside a vertical 4:5 canvas",
  },
  {
    format: "16:9 Widescreen",
    ratio: "16:9",
    bestFor: "Presentations, desktop headers, and widescreen video",
    behavior: "Centers the tweet inside a widescreen 16:9 frame",
  },
] as const;

export default function GuidePage() {
  const siteUrl = getSiteUrl();

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Create a Tweet Mockup Without Sign-Up",
    url: `${siteUrl}/guide`,
    description:
      "Create clean, high-resolution tweet mockup PNGs in four steps directly in your browser.",
    step: HOW_TO_STEPS.map((item, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: item.name,
      text: item.text,
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />

      <header className="border-b border-slate-200/80 pb-4">
        <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Creator Guide &amp; Format Specifications
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600">
          Learn how to set up your reusable profile, export transparent video
          overlays, and pick the right aspect ratio for every publishing
          channel.
        </p>
      </header>

      <main className="space-y-10">
        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            How to Create a Tweet Mockup in 4 Steps
          </h2>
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

        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Supported Aspect Ratios &amp; Canvas Behavior
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 max-w-3xl">
            Every format preset computes exact canvas dimensions from your card
            width and outer margins, exporting at 2x pixel density for sharp
            typography on high-DPI displays.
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
                    <td className="px-4 py-3 whitespace-nowrap">{row.ratio}</td>
                    <td className="px-4 py-3">{row.bestFor}</td>
                    <td className="px-4 py-3">{row.behavior}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Ready to create your next post graphic?
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Start directly in the Studio or pick a preset from Templates.
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/templates"
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Browse Templates
            </Link>
            <Link
              href="/"
              className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors"
            >
              Open Studio
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
