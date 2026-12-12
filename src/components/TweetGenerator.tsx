"use client";

import React, { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download } from "lucide-react";
import {
  DEFAULT_PROFILE,
  DEFAULT_SETTINGS,
  DEFAULT_TWEET_TEXT,
  ProfileData,
  TweetSettings,
} from "@/types/tweet";
import {
  loadAvatarFromDB,
  loadProfile,
  loadSettings,
  loadTweetText,
  removeAvatarFromDB,
  saveAvatarToDB,
  saveProfile,
  saveSettings,
  saveTweetText,
} from "@/lib/storage";
import { ProfileSection } from "./ProfileSection";
import { TweetComposer } from "./TweetComposer";
import { CustomizationControls } from "./CustomizationControls";
import { TweetPreview } from "./TweetPreview";

export function TweetGenerator() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [tweetText, setTweetText] = useState<string>(DEFAULT_TWEET_TEXT);
  const [settings, setSettings] = useState<TweetSettings>(DEFAULT_SETTINGS);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const exportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    loadAvatarFromDB().then((url) => {
      if (!active) return;
      setProfile(loadProfile());
      setSettings(loadSettings());
      setTweetText(loadTweetText(DEFAULT_TWEET_TEXT));
      if (url) setAvatarUrl(url);
    });

    return () => {
      active = false;
    };
  }, []);

  const handleProfileChange = (next: ProfileData) => {
    setProfile(next);
    saveProfile(next);
  };

  const handleAvatarChange = async (dataUrl: string) => {
    setAvatarUrl(dataUrl);
    try {
      await saveAvatarToDB(dataUrl);
    } catch {
      // Avatar remains in state even if IndexedDB fails
    }
  };

  const handleAvatarRemove = async () => {
    setAvatarUrl(null);
    await removeAvatarFromDB();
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

      const dataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: settings.theme === "dark" ? "#000000" : "#FFFFFF",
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

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      aria-label="Tweet mockup generator workspace"
    >
      {/* Top-Left on Desktop, First on Mobile: Profile & Composer */}
      <div className="lg:col-span-5 lg:col-start-1 space-y-4">
        <ProfileSection
          profile={profile}
          avatarUrl={avatarUrl}
          onProfileChange={handleProfileChange}
          onAvatarChange={handleAvatarChange}
          onAvatarRemove={handleAvatarRemove}
        />

        <TweetComposer value={tweetText} onChange={handleTweetTextChange} />
      </div>

      {/* Right Column on Desktop (sticky), Top Sticky on Mobile: Single Live Preview */}
      <div className="order-first lg:order-none sticky top-2 z-20 lg:static lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-6">
        <div className="rounded-xl border border-slate-200 bg-slate-100/95 backdrop-blur-xs p-3 sm:p-5 lg:min-h-[420px] flex flex-col justify-center shadow-sm lg:shadow-none">
          <div className="mb-2 sm:mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Live Preview
          </div>
          <TweetPreview
            profile={profile}
            avatarUrl={avatarUrl}
            tweetText={tweetText}
            settings={settings}
            exportRef={exportRef}
          />
        </div>
      </div>

      {/* Bottom-Left on Desktop, Third on Mobile: Customization & Export */}
      <div className="lg:col-span-5 lg:col-start-1 space-y-4">
        <CustomizationControls
          settings={settings}
          onChange={handleSettingsChange}
        />

        <div className="pt-1">
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={isExporting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-800 active:bg-slate-950 disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Download className="h-4 w-4" />
            {isExporting ? "Exporting PNG..." : "Download PNG"}
          </button>
          {exportError && (
            <p className="mt-2 text-xs text-rose-600 text-center">
              {exportError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
