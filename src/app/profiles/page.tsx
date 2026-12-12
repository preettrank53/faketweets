import type { Metadata } from "next";
import { ProfilesManager } from "@/components/ProfilesManager";

export const metadata: Metadata = {
  title: "Saved Profiles Manager — Local Browser Storage",
  description:
    "Create, edit, and switch between multiple tweet mockup profiles locally in your browser with no sign-up required.",
  alternates: {
    canonical: "/profiles",
  },
};

export default function ProfilesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <header className="border-b border-slate-200/80 pb-4">
        <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
          Saved Profiles
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-600">
          Configure one or more creator profiles once and switch between them
          instantly in the Studio. No account or server upload required.
        </p>
      </header>

      <main>
        <ProfilesManager />
      </main>
    </div>
  );
}
