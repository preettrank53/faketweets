"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import {
  DEFAULT_SETTINGS,
  OuterSpacing,
  TweetSettings,
} from "@/types/tweet";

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
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-200 accent-slate-900"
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

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Size &amp; Spacing
        </h2>
        <button
          type="button"
          onClick={() => onChange(DEFAULT_SETTINGS)}
          className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3.5">
        <SliderRow
          id="ctrl-card-width"
          label="Tweet card width"
          value={settings.cardWidth}
          min={320}
          max={720}
          step={4}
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
          onChange={(v) => updateField("scale", v)}
        />
        <SliderRow
          id="ctrl-font-size"
          label="Tweet font size"
          value={settings.fontSize}
          min={13}
          max={28}
          step={1}
          onChange={(v) => updateField("fontSize", v)}
        />
        <SliderRow
          id="ctrl-avatar-size"
          label="Profile picture size"
          value={settings.avatarSize}
          min={32}
          max={72}
          step={2}
          onChange={(v) => updateField("avatarSize", v)}
        />
        <SliderRow
          id="ctrl-padding"
          label="Internal padding"
          value={settings.padding}
          min={12}
          max={48}
          step={2}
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
            onClick={() =>
              updateField("linkOuterSpacing", !settings.linkOuterSpacing)
            }
            className="text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
          >
            {settings.linkOuterSpacing ? "Customize each side" : "Link all sides"}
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
              onChange={(v) => updateOuterSide("top", v)}
            />
            <SliderRow
              id="ctrl-outer-bottom"
              label="Bottom"
              value={settings.outerSpacing.bottom}
              min={0}
              max={120}
              step={2}
              onChange={(v) => updateOuterSide("bottom", v)}
            />
            <SliderRow
              id="ctrl-outer-left"
              label="Left"
              value={settings.outerSpacing.left}
              min={0}
              max={120}
              step={2}
              onChange={(v) => updateOuterSide("left", v)}
            />
            <SliderRow
              id="ctrl-outer-right"
              label="Right"
              value={settings.outerSpacing.right}
              min={0}
              max={120}
              step={2}
              onChange={(v) => updateOuterSide("right", v)}
            />
          </div>
        )}
      </div>
    </section>
  );
}
