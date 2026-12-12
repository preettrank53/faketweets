import React from "react";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
        <div className="space-y-1">
          <p className="font-medium text-slate-700">
            {SITE_NAME} — 100% browser-based, zero sign-up required.
          </p>
          <p>
            Profiles and presets stay locally in your browser. Not affiliated
            with X Corp.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/" className="hover:text-slate-900 transition-colors">
            Studio
          </Link>
          <Link
            href="/templates"
            className="hover:text-slate-900 transition-colors"
          >
            Templates
          </Link>
          <Link
            href="/profiles"
            className="hover:text-slate-900 transition-colors"
          >
            Profiles
          </Link>
          <Link
            href="/guide"
            className="hover:text-slate-900 transition-colors"
          >
            Guide
          </Link>
          <Link
            href="/about"
            className="hover:text-slate-900 transition-colors"
          >
            About &amp; FAQ
          </Link>
        </div>
      </div>
    </footer>
  );
}
