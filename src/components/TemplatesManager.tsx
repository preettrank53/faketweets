"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, BookmarkPlus, Trash2 } from "lucide-react";
import { BUILT_IN_PRESETS, LayoutPreset } from "@/types/tweet";
import {
  loadCustomPresets,
  loadSettings,
  saveCustomPresets,
  saveSettings,
} from "@/lib/storage";

export function TemplatesManager() {
  const router = useRouter();
  const [customPresets, setCustomPresets] = useState<LayoutPreset[]>([]);
  const [presetName, setPresetName] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    Promise.resolve().then(() => {
      setCustomPresets(loadCustomPresets());
    });
  }, []);

  const handleApplyPreset = (preset: LayoutPreset) => {
    saveSettings({ ...preset.settings, isLocked: false });
    router.push("/");
  };

  const handleSaveCurrentAsPreset = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = presetName.trim();
    if (!trimmed) return;

    const currentSettings = loadSettings();
    const nextPreset: LayoutPreset = {
      id: `custom-${Date.now()}`,
      name: trimmed,
      description: `${currentSettings.aspectRatio === "auto" ? "Auto" : currentSettings.aspectRatio} · ${currentSettings.theme === "dark" ? "Black" : "White"} card · ${currentSettings.canvasBackground} canvas`,
      builtIn: false,
      settings: currentSettings,
    };

    const nextList = [nextPreset, ...customPresets];
    setCustomPresets(nextList);
    saveCustomPresets(nextList);
    setPresetName("");
    setStatusMessage(`Saved "${trimmed}" from your current Studio settings.`);
  };

  const handleDeleteCustom = (id: string) => {
    const nextList = customPresets.filter((p) => p.id !== id);
    setCustomPresets(nextList);
    saveCustomPresets(nextList);
  };

  return (
    <div className="space-y-10">
      {/* Save current Studio layout */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-slate-900">
          Save Current Studio Layout as a Preset
        </h2>
        <p className="mt-1 text-xs text-slate-600">
          Capture your active card width, theme, outer background, and aspect
          ratio so you can switch between setups in one click.
        </p>

        <form
          onSubmit={handleSaveCurrentAsPreset}
          className="mt-4 flex flex-col sm:flex-row gap-2.5"
        >
          <input
            type="text"
            value={presetName}
            onChange={(e) => setPresetName(e.target.value)}
            placeholder="e.g. Vertical Dark Overlay or Square Light"
            className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!presetName.trim()}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50 transition-colors cursor-pointer shrink-0"
          >
            <BookmarkPlus className="h-4 w-4" />
            Save Preset
          </button>
        </form>
        {statusMessage && (
          <p className="mt-2.5 text-xs text-emerald-700">{statusMessage}</p>
        )}
      </section>

      {/* Custom Saved Presets */}
      {customPresets.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-base font-semibold text-slate-900">
            Your Saved Presets
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {customPresets.map((preset) => (
              <div
                key={preset.id}
                className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {preset.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleDeleteCustom(preset.id)}
                      aria-label={`Delete ${preset.name}`}
                      className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {preset.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Use in Studio
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Built-in Professional Presets */}
      <section className="space-y-4">
        <h2 className="text-base font-semibold text-slate-900">
          Standard Format Presets
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BUILT_IN_PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {preset.name}
                  </h3>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                    {preset.settings.aspectRatio === "auto"
                      ? "Auto"
                      : preset.settings.aspectRatio}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {preset.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-500">
                  <span className="rounded border border-slate-200 px-1.5 py-0.5">
                    {preset.settings.theme === "dark"
                      ? "Black Card"
                      : "White Card"}
                  </span>
                  <span className="rounded border border-slate-200 px-1.5 py-0.5">
                    {preset.settings.canvasBackground === "transparent"
                      ? "Transparent Bg"
                      : "Solid Bg"}
                  </span>
                  <span className="rounded border border-slate-200 px-1.5 py-0.5">
                    {preset.settings.cardWidth}px
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors cursor-pointer"
              >
                Use in Studio
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
