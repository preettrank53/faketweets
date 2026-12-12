"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Plus, Trash2 } from "lucide-react";
import { DEFAULT_PROFILE, ProfileData, SavedProfile } from "@/types/tweet";
import {
  loadActiveProfileId,
  loadAvatarForProfile,
  loadProfiles,
  removeAvatarForProfile,
  saveActiveProfileId,
  saveAvatarForProfile,
  saveProfiles,
} from "@/lib/storage";
import { ProfileSection } from "./ProfileSection";

export function ProfilesManager() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<SavedProfile[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [avatars, setAvatars] = useState<Record<string, string | null>>({});

  useEffect(() => {
    let active = true;
    const loaded = loadProfiles();
    const currentId = loadActiveProfileId(loaded);

    Promise.all(
      loaded.map(async (p) => ({
        id: p.id,
        url: await loadAvatarForProfile(p.id),
      }))
    ).then((entries) => {
      if (!active) return;
      const map: Record<string, string | null> = {};
      for (const entry of entries) {
        map[entry.id] = entry.url;
      }
      setProfiles(loaded);
      setActiveId(currentId);
      setAvatars(map);
    });

    return () => {
      active = false;
    };
  }, []);

  const handleAddProfile = () => {
    const newId = `profile-${Date.now()}`;
    const newProfile: SavedProfile = {
      id: newId,
      ...DEFAULT_PROFILE,
      displayName: `Profile ${profiles.length + 1}`,
      username: `account${profiles.length + 1}`,
    };
    const next = [...profiles, newProfile];
    setProfiles(next);
    saveProfiles(next);
    setActiveId(newId);
    saveActiveProfileId(newId);
  };

  const handleUpdateProfile = (id: string, nextData: ProfileData) => {
    const next = profiles.map((p) => (p.id === id ? { ...p, ...nextData } : p));
    setProfiles(next);
    saveProfiles(next);
  };

  const handleAvatarChange = async (id: string, dataUrl: string) => {
    setAvatars((prev) => ({ ...prev, [id]: dataUrl }));
    await saveAvatarForProfile(id, dataUrl).catch(() => {});
  };

  const handleAvatarRemove = async (id: string) => {
    setAvatars((prev) => ({ ...prev, [id]: null }));
    await removeAvatarForProfile(id);
  };

  const handleDeleteProfile = async (id: string) => {
    if (profiles.length <= 1) return;
    const next = profiles.filter((p) => p.id !== id);
    setProfiles(next);
    saveProfiles(next);
    await removeAvatarForProfile(id);

    if (activeId === id && next[0]) {
      setActiveId(next[0].id);
      saveActiveProfileId(next[0].id);
    }
  };

  const handleUseInStudio = (id: string) => {
    setActiveId(id);
    saveActiveProfileId(id);
    router.push("/");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Saved Local Profiles ({profiles.length})
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            All profile pictures and details stay on your device via IndexedDB
            and localStorage.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddProfile}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Profile
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {profiles.map((profile) => {
          const isActive = profile.id === activeId;
          return (
            <div key={profile.id} className="space-y-2">
              <ProfileSection
                profile={profile}
                avatarUrl={avatars[profile.id] ?? null}
                onProfileChange={(next) =>
                  handleUpdateProfile(profile.id, next)
                }
                onAvatarChange={(url) => handleAvatarChange(profile.id, url)}
                onAvatarRemove={() => handleAvatarRemove(profile.id)}
              />

              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  {isActive ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Active in Studio
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleUseInStudio(profile.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
                    >
                      Set Active &amp; Open Studio
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  )}
                </div>

                {profiles.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteProfile(profile.id)}
                    className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
