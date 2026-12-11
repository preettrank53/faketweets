"use client";

import React from "react";

interface TweetComposerProps {
  value: string;
  onChange: (next: string) => void;
}

export function TweetComposer({ value, onChange }: TweetComposerProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between mb-2">
        <label
          htmlFor="tweet-composer"
          className="text-xs font-semibold uppercase tracking-wide text-slate-500"
        >
          Tweet Text
        </label>
        {value.length > 0 && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-xs text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>
      <textarea
        id="tweet-composer"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="What's happening?"
        rows={5}
        className="w-full resize-y rounded-lg border border-slate-200 bg-slate-50/50 p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus:outline-none"
      />
    </section>
  );
}
