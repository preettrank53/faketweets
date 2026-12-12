"use client";

import React from "react";
import { Lock, RotateCcw, Unlock } from "lucide-react";
import {
  AspectRatioPreset,
  CanvasBackground,
  DEFAULT_SETTINGS,
  OuterSpacing,
  TweetSettings,
} from "@/types/tweet";

const FORMAT_OPTIONS: { value: AspectRatioPreset; label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "1:1", label: "1:1 Square" },
  { value: "9:16", label: "9:16 Vertical" },
  { value: "4:5", label: "4:5 Portrait" },
  { value: "16:9", label: "16:9 Widescreen" },
];

const CANVAS_BG_OPTIONS: { value: CanvasBackground; label: string }[] = [
  { value: "match", label: "Match Card" },
  { value: "transparent", label: "Transparent" },
  { value: "light", label: "White" },
  { value: "dark", label: "Black" },
];

interface CustomizationControlsProps {
  settings: TweetSettings;
  onChange: (next: TweetSettings) => void;
}

interface SliderRowProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  onChange: (val: number) => void;
}

function SliderRow({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit = "px",
  disabled = false,
  onChange,
}: SliderRowProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <label htmlFor={id} className="font-medium text-slate-700">
          {label}
        </label>
        <span className="tabular-nums text-slate-500">
          {value}
          {unit}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-lg appearance-none cursor-pointer disabled:cursor-not-allowed bg-slate-200 accent-slate-900"
      />
    </div>
  );
}

export function CustomizationControls({
  settings,
  onChange,
}: CustomizationControlsProps) {
  const updateField = <K extends keyof TweetSettings>(
    key: K,
    value: TweetSettings[K]
  ) => {
    onChange({ ...settings, [key]: value });
  };

  const updateAllOuter = (val: number) => {
    onChange({
      ...settings,
      outerSpacing: { top: val, right: val, bottom: val, left: val },
    });
  };

  const updateOuterSide = (side: keyof OuterSpacing, val: number) => {
    onChange({
      ...settings,
      outerSpacing: {
        ...settings.outerSpacing,
        [side]: val,
      },
    });
  };

  const locked = settings.isLocked;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Size &amp; Spacing
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => updateField("isLocked", !locked)}
            aria-pressed={locked}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
              locked
                ? "border-slate-900 bg-slate-900 text-white hover:bg-slate-800"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            {locked ? (
              <>
                <Lock className="h-3 w-3" />
                Locked
              </>
            ) : (
              <>
                <Unlock className="h-3 w-3" />
                Lock
              </>
            )}
          </button>
          <button
            type="button"
            disabled={locked}
            onClick={() => onChange(DEFAULT_SETTINGS)}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>

      <div
        className={`space-y-4 transition-opacity ${
          locked ? "opacity-55 pointer-events-none select-none" : ""
        }`}
        aria-disabled={locked}
      >
        {/* Appearance: Theme, Card Border, Highlight Mentions/Hashtags, Canvas Background, Format */}
        <div className="space-y-3 pb-3 border-b border-slate-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <span className="block text-xs font-medium text-slate-700 mb-1.5">
                Card Theme
              </span>
              <div className="grid grid-cols-2 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => updateField("theme", "light")}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    settings.theme === "light"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  White
                </button>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => updateField("theme", "dark")}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    settings.theme === "dark"
                      ? "bg-slate-900 text-white shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Black
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col justify-between">
                <span className="text-xs font-medium text-slate-700 mb-1.5">
                  Card border
                </span>
                <button
                  type="button"
                  role="switch"
                  disabled={locked}
                  aria-checked={settings.showBorder}
                  aria-label="Toggle card border"
                  onClick={() =>
                    updateField("showBorder", !settings.showBorder)
                  }
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    settings.showBorder ? "bg-slate-900" : "bg-slate-200"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                      settings.showBorder ? "translate-x-4" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div className="flex flex-col justify-between">
                <span className="text-xs font-medium text-slate-700 mb-1.5">
                  Highlight @/#
                </span>
                <button
                  type="button"
                  role="switch"
                  disabled={locked}
                  aria-checked={settings.highlightEntities}
                  aria-label="Toggle mention and hashtag highlighting"
                  onClick={() =>
                    updateField(
                      "highlightEntities",
                      !settings.highlightEntities
                    )
                  }
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    settings.highlightEntities ? "bg-[#1D9BF0]" : "bg-slate-200"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                      settings.highlightEntities
                        ? "translate-x-4"
                        : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-700 mb-1.5">
              Outer Background
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {CANVAS_BG_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  disabled={locked}
                  onClick={() => updateField("canvasBackground", opt.value)}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    settings.canvasBackground === opt.value
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-700 mb-1.5">
              Aspect Ratio
            </span>
            <div className="flex flex-wrap gap-1.5">
              {FORMAT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  disabled={locked}
                  onClick={() => updateField("aspectRatio", opt.value)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    settings.aspectRatio === opt.value
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3.5">
          <SliderRow
            id="ctrl-card-width"
            label="Tweet card width"
            value={settings.cardWidth}
            min={320}
            max={720}
            step={4}
            disabled={locked}
            onChange={(v) => updateField("cardWidth", v)}
          />
          <SliderRow
            id="ctrl-scale"
            label="Overall tweet scale"
            value={settings.scale}
            min={0.6}
            max={1.6}
            step={0.05}
            unit="x"
            disabled={locked}
            onChange={(v) => updateField("scale", v)}
          />
          <SliderRow
            id="ctrl-font-size"
            label="Tweet font size"
            value={settings.fontSize}
            min={13}
            max={28}
            step={1}
            disabled={locked}
            onChange={(v) => updateField("fontSize", v)}
          />
          <SliderRow
            id="ctrl-avatar-size"
            label="Profile picture size"
            value={settings.avatarSize}
            min={32}
            max={72}
            step={2}
            disabled={locked}
            onChange={(v) => updateField("avatarSize", v)}
          />
          <SliderRow
            id="ctrl-padding"
            label="Internal padding"
            value={settings.padding}
            min={12}
            max={48}
            step={2}
            disabled={locked}
            onChange={(v) => updateField("padding", v)}
          />
          <SliderRow
            id="ctrl-line-height"
            label="Line spacing"
            value={settings.lineHeight}
            min={1.2}
            max={2.0}
            step={0.05}
            unit=""
            disabled={locked}
            onChange={(v) => updateField("lineHeight", v)}
          />
        </div>

        {/* Outer Canvas Margin Controls */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-700">
              Outer canvas spacing
            </span>
            <button
              type="button"
              disabled={locked}
              onClick={() => {
                const nextLinked = !settings.linkOuterSpacing;
                if (nextLinked) {
                  const v = settings.outerSpacing.top;
                  onChange({
                    ...settings,
                    linkOuterSpacing: true,
                    outerSpacing: { top: v, right: v, bottom: v, left: v },
                  });
                } else {
                  updateField("linkOuterSpacing", false);
                }
              }}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
            >
              {settings.linkOuterSpacing
                ? "Customize each side"
                : "Link all sides"}
            </button>
          </div>

          {settings.linkOuterSpacing ? (
            <SliderRow
              id="ctrl-outer-all"
              label="All four sides"
              value={settings.outerSpacing.top}
              min={0}
              max={120}
              step={2}
              disabled={locked}
              onChange={updateAllOuter}
            />
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-3">
              <SliderRow
                id="ctrl-outer-top"
                label="Top"
                value={settings.outerSpacing.top}
                min={0}
                max={120}
                step={2}
                disabled={locked}
                onChange={(v) => updateOuterSide("top", v)}
              />
              <SliderRow
                id="ctrl-outer-bottom"
                label="Bottom"
                value={settings.outerSpacing.bottom}
                min={0}
                max={120}
                step={2}
                disabled={locked}
                onChange={(v) => updateOuterSide("bottom", v)}
              />
              <SliderRow
                id="ctrl-outer-left"
                label="Left"
                value={settings.outerSpacing.left}
                min={0}
                max={120}
                step={2}
                disabled={locked}
                onChange={(v) => updateOuterSide("left", v)}
              />
              <SliderRow
                id="ctrl-outer-right"
                label="Right"
                value={settings.outerSpacing.right}
                min={0}
                max={120}
                step={2}
                disabled={locked}
                onChange={(v) => updateOuterSide("right", v)}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
