"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Pencil, Trash2, Upload, User, Check } from "lucide-react";
import { ProfileData, SavedProfile } from "@/types/tweet";
import { VerifiedBadge } from "./VerifiedBadge";

interface ProfileSectionProps {
  profile: ProfileData;
  profiles?: SavedProfile[];
  activeProfileId?: string;
  avatarUrl: string | null;
  defaultOpen?: boolean;
  onProfileChange: (next: ProfileData) => void;
  onSelectProfile?: (id: string) => void;
  onAvatarChange: (dataUrl: string) => void;
  onAvatarRemove: () => void;
}

function resizeImageToDataUrl(file: File, maxSize = 512): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") {
        reject(new Error("Could not read file."));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const { width, height } = img;
        if (width <= maxSize && height <= maxSize) {
          resolve(result);
          return;
        }

        const ratio = Math.min(maxSize / width, maxSize / height);
        const targetW = Math.round(width * ratio);
        const targetH = Math.round(height * ratio);

        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(result);
          return;
        }

        ctx.drawImage(img, 0, 0, targetW, targetH);
        const mimeType =
          file.type === "image/png" || file.type === "image/webp"
            ? file.type
            : "image/jpeg";
        resolve(canvas.toDataURL(mimeType, 0.92));
      };
      img.onerror = () => reject(new Error("Invalid image file."));
      img.src = result;
    };
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

export function ProfileSection({
  profile,
  profiles = [],
  activeProfileId,
  avatarUrl,
  defaultOpen = false,
  onProfileChange,
  onSelectProfile,
  onAvatarChange,
  onAvatarRemove,
}: ProfileSectionProps) {
  const [isEditing, setIsEditing] = useState(defaultOpen);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const cleanUsername =
    profile.username.replace(/^@+/, "").trim() || "username";
  const displayName = profile.displayName.trim() || "Your Name";

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);

    if (!file.type.startsWith("image/")) {
      setUploadError("Please select an image file.");
      return;
    }

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      onAvatarChange(dataUrl);
    } catch {
      setUploadError("Could not load that image. Try another file.");
    } finally {
      e.target.value = "";
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={displayName}
              className="h-10 w-10 rounded-full object-cover shrink-0 border border-slate-200"
            />
          ) : (
            <div className="h-10 w-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 shrink-0">
              <User className="h-5 w-5" strokeWidth={1.75} />
            </div>
          )}

          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-slate-900 truncate">
                {displayName}
              </span>
              {profile.verified && <VerifiedBadge size={15} />}
            </div>
            <p className="text-xs text-slate-500 truncate">@{cleanUsername}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            href="/profiles"
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            All
          </Link>
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 active:bg-slate-100 transition-colors shrink-0 cursor-pointer"
          >
            {isEditing ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Done
              </>
            ) : (
              <>
                <Pencil className="h-3.5 w-3.5 text-slate-500" />
                Edit
              </>
            )}
          </button>
        </div>
      </div>

      {profiles.length > 1 && onSelectProfile && (
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto">
          {profiles.map((p) => {
            const isCurrent = p.id === activeProfileId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProfile(p.id)}
                className={`rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isCurrent
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                }`}
              >
                {p.displayName.trim() || "Profile"}
              </button>
            );
          })}
        </div>
      )}

      {isEditing && (
        <div className="mt-4 pt-4 border-t border-slate-100 space-y-3.5">
          {/* Avatar Upload */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">
              Profile Picture
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Upload profile picture"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                {avatarUrl ? "Replace Image" : "Upload Image"}
              </button>

              {avatarUrl && (
                <button
                  type="button"
                  onClick={onAvatarRemove}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
            </div>
            {uploadError && (
              <p className="mt-1.5 text-xs text-rose-600">{uploadError}</p>
            )}
          </div>

          {/* Display Name & Username */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="profile-display-name"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Display Name
              </label>
              <input
                id="profile-display-name"
                type="text"
                value={profile.displayName}
                onChange={(e) =>
                  onProfileChange({ ...profile, displayName: e.target.value })
                }
                placeholder="Your Name"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="profile-username"
                className="block text-xs font-medium text-slate-600 mb-1"
              >
                Username
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-slate-400">
                  @
                </span>
                <input
                  id="profile-username"
                  type="text"
                  value={profile.username.replace(/^@+/, "")}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      username: e.target.value.replace(/^@+/, ""),
                    })
                  }
                  placeholder="username"
                  className="w-full rounded-lg border border-slate-200 bg-white pl-7 pr-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Verified Checkmark Toggle */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <VerifiedBadge size={16} />
              <span className="text-xs font-medium text-slate-700">
                Blue verification checkmark
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={profile.verified}
              aria-label="Toggle blue verification checkmark"
              onClick={() =>
                onProfileChange({ ...profile, verified: !profile.verified })
              }
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                profile.verified ? "bg-[#1D9BF0]" : "bg-slate-200"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                  profile.verified ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
