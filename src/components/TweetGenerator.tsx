"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { toBlob, toPng } from "html-to-image";
import { Check, Copy, Download, LayoutTemplate } from "lucide-react";
import {
  DEFAULT_PROFILE,
  DEFAULT_PROFILE_ID,
  DEFAULT_SETTINGS,
  DEFAULT_TWEET_TEXT,
  ProfileData,
  SavedProfile,
  TweetSettings,
} from "@/types/tweet";
import {
  loadActiveProfileId,
  loadAvatarForProfile,
  loadProfiles,
  loadSettings,
  loadTweetText,
  removeAvatarForProfile,
  saveActiveProfileId,
  saveAvatarForProfile,
  saveProfiles,
  saveSettings,
  saveTweetText,
} from "@/lib/storage";
import { ProfileSection } from "./ProfileSection";
import { TweetComposer } from "./TweetComposer";
import { CustomizationControls } from "./CustomizationControls";
import { resolveCanvasBackground, TweetPreview } from "./TweetPreview";

export function TweetGenerator() {
  const [profiles, setProfiles] = useState<SavedProfile[]>([
    { id: DEFAULT_PROFILE_ID, ...DEFAULT_PROFILE },
  ]);
  const [activeProfileId, setActiveProfileId] =
    useState<string>(DEFAULT_PROFILE_ID);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [tweetText, setTweetText] = useState<string>(DEFAULT_TWEET_TEXT);
  const [settings, setSettings] = useState<TweetSettings>(DEFAULT_SETTINGS);
  const [isExporting, setIsExporting] = useState(false);
  const [isCopying, setIsCopying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const exportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    const loadedProfiles = loadProfiles();
    const activeId = loadActiveProfileId(loadedProfiles);

    loadAvatarForProfile(activeId).then((url) => {
      if (!active) return;
      setProfiles(loadedProfiles);
      setActiveProfileId(activeId);
      setSettings(loadSettings());
      setTweetText(loadTweetText(DEFAULT_TWEET_TEXT));
      setAvatarUrl(url);
    });

    return () => {
      active = false;
    };
  }, []);

  const currentProfile: SavedProfile =
    profiles.find((p) => p.id === activeProfileId) ??
    profiles[0] ?? { id: DEFAULT_PROFILE_ID, ...DEFAULT_PROFILE };

  const handleProfileChange = (next: ProfileData) => {
    const updated = profiles.map((p) =>
      p.id === currentProfile.id ? { ...p, ...next } : p
    );
    setProfiles(updated);
    saveProfiles(updated);
  };

  const handleSelectProfile = async (id: string) => {
    setActiveProfileId(id);
    saveActiveProfileId(id);
    const url = await loadAvatarForProfile(id);
    setAvatarUrl(url);
  };

  const handleAvatarChange = async (dataUrl: string) => {
    setAvatarUrl(dataUrl);
    try {
      await saveAvatarForProfile(currentProfile.id, dataUrl);
    } catch {
      // Avatar remains in state even if IndexedDB fails
    }
  };

  const handleAvatarRemove = async () => {
    setAvatarUrl(null);
    await removeAvatarForProfile(currentProfile.id);
  };

  const handleTweetTextChange = (next: string) => {
    setTweetText(next);
    saveTweetText(next);
  };

  const handleSettingsChange = (next: TweetSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const handleDownloadPng = async () => {
    const node = exportRef.current;
    if (!node || isExporting) return;

    setIsExporting(true);
    setExportError(null);

    try {
      const width = node.offsetWidth;
      const height = node.offsetHeight;
      const bg = resolveCanvasBackground(settings);

      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: bg === "transparent" ? undefined : bg,
        width,
        height,
      });

      const link = document.createElement("a");
      const timestamp = new Date()
        .toISOString()
        .slice(0, 19)
        .replace(/[:T]/g, "-");
      link.download = `tweet-mockup-${timestamp}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      setExportError("Failed to export PNG. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyPng = async () => {
    const node = exportRef.current;
    if (!node || isCopying) return;

    if (
      typeof navigator === "undefined" ||
      !navigator.clipboard ||
      typeof ClipboardItem === "undefined"
    ) {
      setExportError(
        "Clipboard image copy is not supported in this browser. Use Download PNG instead."
      );
      return;
    }

    setIsCopying(true);
    setExportError(null);

    try {
      const width = node.offsetWidth;
      const height = node.offsetHeight;
      const bg = resolveCanvasBackground(settings);

      const blob = await toBlob(node, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: bg === "transparent" ? undefined : bg,
        width,
        height,
      });

      if (!blob) {
        throw new Error("Empty image blob");
      }

      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setExportError(
        "Could not copy image to clipboard. Use Download PNG instead."
      );
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      aria-label="Tweet mockup studio workspace"
    >
      {/* Top-Left on Desktop: Profile & Composer */}
      <div className="lg:col-span-5 lg:col-start-1 space-y-4">
        <ProfileSection
          profile={currentProfile}
          profiles={profiles}
          activeProfileId={currentProfile.id}
          avatarUrl={avatarUrl}
          onProfileChange={handleProfileChange}
          onSelectProfile={handleSelectProfile}
          onAvatarChange={handleAvatarChange}
          onAvatarRemove={handleAvatarRemove}
        />

        <TweetComposer value={tweetText} onChange={handleTweetTextChange} />
      </div>

      {/* Right Column on Desktop (sticky), Top Sticky on Mobile: Single Live Preview */}
      <div className="order-first lg:order-none sticky top-2 z-20 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-6">
        <div className="rounded-xl border border-slate-200 bg-slate-100/95 backdrop-blur-xs p-3 sm:p-5 lg:min-h-[420px] flex flex-col justify-center shadow-sm lg:shadow-none">
          <div className="mb-2 sm:mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Live Preview
            </span>
            <Link
              href="/templates"
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              <LayoutTemplate className="h-3.5 w-3.5" />
              Templates
            </Link>
          </div>
          <TweetPreview
            profile={currentProfile}
            avatarUrl={avatarUrl}
            tweetText={tweetText}
            settings={settings}
            exportRef={exportRef}
          />
        </div>
      </div>

      {/* Bottom-Left on Desktop: Customization & Export */}
      <div className="lg:col-span-5 lg:col-start-1 space-y-4">
        <CustomizationControls
          settings={settings}
          onChange={handleSettingsChange}
        />

        <div className="pt-1 space-y-2">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopyPng}
              disabled={isCopying}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 active:bg-slate-100 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {isCopying ? "Copying..." : "Copy PNG"}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={isExporting}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-800 active:bg-slate-950 disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              {isExporting ? "Exporting..." : "Download PNG"}
            </button>
          </div>

          {exportError && (
            <p className="text-xs text-rose-600 text-center">{exportError}</p>
          )}
        </div>
      </div>
    </div>
  );
}
