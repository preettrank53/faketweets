"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_NAME } from "@/lib/site";

const NAV_ITEMS = [
  { href: "/", label: "Studio" },
  { href: "/templates", label: "Templates" },
  { href: "/profiles", label: "Profiles" },
  { href: "/guide", label: "Guide" },
  { href: "/about", label: "About" },
] as const;

export function TopNavbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-slate-900 hover:opacity-90 transition-opacity shrink-0"
        >
          {/* Neutral geometric placeholder mark — ready for custom logo */}
          <svg
            width="26"
            height="26"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1.5"
              y="1.5"
              width="25"
              height="25"
              rx="7"
              fill="#0F172A"
            />
            <circle cx="8.5" cy="9.5" r="2.5" fill="#1D9BF0" />
            <rect x="13" y="8" width="9" height="2.4" rx="1.2" fill="#FFFFFF" />
            <rect x="6" y="15" width="16" height="2.2" rx="1.1" fill="#E2E8F0" />
            <rect x="6" y="19.5" width="11" height="2.2" rx="1.1" fill="#94A3B8" />
          </svg>
          <span className="text-sm font-semibold tracking-tight">
            {SITE_NAME}
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-1 overflow-x-auto no-scrollbar"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
