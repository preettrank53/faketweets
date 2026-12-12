import type { Metadata } from "next";
import { TemplatesManager } from "@/components/TemplatesManager";

export const metadata: Metadata = {
  title: "Tweet Mockup Templates & Aspect Ratio Presets",
  description:
    "Browse built-in and custom tweet mockup templates for 1:1 Square, 9:16 Vertical, 4:5 Portrait, 16:9 Widescreen, and Transparent Overlays.",
  alternates: {
    canonical: "/templates",
  },
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <header className="border-b border-slate-200/80 pb-4">
        <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Templates &amp; Layout Presets
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
          Pick a ready-made aspect ratio and theme preset or save your current
          Studio configuration locally for one-click reuse.
        </p>
      </header>

      <main>
        <TemplatesManager />
      </main>
    </div>
  );
}
