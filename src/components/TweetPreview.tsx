"use client";

import React, { useEffect, useRef, useState } from "react";
import { User } from "lucide-react";
import { ProfileData, TweetSettings } from "@/types/tweet";
import { VerifiedBadge } from "./VerifiedBadge";

interface TweetPreviewProps {
  profile: ProfileData;
  avatarUrl: string | null;
  tweetText: string;
  settings: TweetSettings;
  exportRef: React.RefObject<HTMLDivElement | null>;
}

export function TweetPreview({
  profile,
  avatarUrl,
  tweetText,
  settings,
  exportRef,
}: TweetPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fitRatio, setFitRatio] = useState(1);
  const [exportDimensions, setExportDimensions] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });

  const s = settings.scale;
  const scaledCardWidth = Math.round(settings.cardWidth * s);
  const scaledPadding = Math.round(settings.padding * s);
  const scaledAvatarSize = Math.round(settings.avatarSize * s);
  const scaledFontSize = Number((settings.fontSize * s).toFixed(2));
  const scaledNameSize = Number((15 * s).toFixed(2));
  const scaledUsernameSize = Number((14 * s).toFixed(2));
  const scaledBadgeSize = Math.round(18 * s);
  const scaledHeaderGap = Math.round(12 * s);
  const scaledBodyMarginTop = Math.round(14 * s);
  const scaledBorderRadius = Math.round(16 * s);

  const totalNaturalWidth =
    scaledCardWidth + settings.outerSpacing.left + settings.outerSpacing.right;

  useEffect(() => {
    const container = containerRef.current;
    const exportEl = exportRef.current;
    if (!container || !exportEl) return;

    const updateMeasurements = () => {
      const availableWidth = container.clientWidth;
      const naturalW = exportEl.offsetWidth || totalNaturalWidth;
      const naturalH = exportEl.offsetHeight || 0;

      setExportDimensions({ width: naturalW, height: naturalH });

      if (availableWidth > 0 && naturalW > availableWidth) {
        setFitRatio(availableWidth / naturalW);
      } else {
        setFitRatio(1);
      }
    };

    updateMeasurements();

    const observer = new ResizeObserver(updateMeasurements);
    observer.observe(container);
    observer.observe(exportEl);

    return () => observer.disconnect();
  }, [exportRef, totalNaturalWidth, settings, tweetText, profile, avatarUrl]);

  const cleanUsername = profile.username.replace(/^@+/, "").trim() || "username";
  const displayName = profile.displayName.trim() || "Your Name";

  const isDark = settings.theme === "dark";
  const canvasBg = isDark ? "#000000" : "#FFFFFF";
  const cardBg = isDark ? "#000000" : "#FFFFFF";
  const primaryText = isDark ? "#E7E9EA" : "#0F1419";
  const secondaryText = isDark ? "#71767B" : "#536471";
  const placeholderText = isDark ? "#71767B" : "#94A3B8";
  const borderColor = isDark ? "#2F3336" : "#E5E7EB";
  const avatarBg = isDark ? "#16181C" : "#F1F5F9";
  const avatarBorder = isDark ? "#2F3336" : "#E2E8F0";

  return (
    <div className="flex flex-col items-center w-full">
      {/* Viewport container that prevents horizontal overflow on mobile/small screens */}
      <div
        ref={containerRef}
        className="w-full flex justify-center overflow-hidden"
      >
        <div
          style={{
            width:
              exportDimensions.width > 0
                ? Math.round(exportDimensions.width * fitRatio)
                : undefined,
            height:
              exportDimensions.height > 0
                ? Math.round(exportDimensions.height * fitRatio)
                : undefined,
          }}
          className="relative shrink-0 shadow-sm ring-1 ring-slate-300/80"
        >
          {/* Transform wrapper for responsive viewport fit */}
          <div
            style={{
              transform: fitRatio < 1 ? `scale(${fitRatio})` : undefined,
              transformOrigin: "top left",
            }}
          >
            {/* Actual exportable node — always kept at true un-transformed dimensions */}
            <div
              ref={exportRef}
              style={{
                width: totalNaturalWidth,
                paddingTop: settings.outerSpacing.top,
                paddingRight: settings.outerSpacing.right,
                paddingBottom: settings.outerSpacing.bottom,
                paddingLeft: settings.outerSpacing.left,
                backgroundColor: canvasBg,
                fontFamily:
                  'var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              }}
              className="box-border select-none"
            >
            {/* Tweet Card */}
            <article
              style={{
                width: scaledCardWidth,
                padding: scaledPadding,
                borderRadius: scaledBorderRadius,
                backgroundColor: cardBg,
                border: settings.showBorder ? `1px solid ${borderColor}` : "none",
              }}
              className="box-border"
            >
              {/* Header: Avatar + Name + Verified Badge + @username */}
              <div
                className="flex items-center"
                style={{ gap: scaledHeaderGap }}
              >
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt={displayName}
                    style={{
                      width: scaledAvatarSize,
                      height: scaledAvatarSize,
                      backgroundColor: avatarBg,
                    }}
                    className="rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div
                    style={{
                      width: scaledAvatarSize,
                      height: scaledAvatarSize,
                      backgroundColor: avatarBg,
                      border: `1px solid ${avatarBorder}`,
                      color: secondaryText,
                    }}
                    className="rounded-full shrink-0 flex items-center justify-center"
                  >
                    <User
                      style={{
                        width: Math.round(scaledAvatarSize * 0.48),
                        height: Math.round(scaledAvatarSize * 0.48),
                      }}
                      strokeWidth={1.75}
                    />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div
                    className="flex flex-wrap items-center"
                    style={{ gap: Math.max(4, Math.round(4 * s)) }}
                  >
                    <span
                      style={{
                        fontSize: scaledNameSize,
                        lineHeight: 1.25,
                        color: primaryText,
                      }}
                      className="font-bold break-words"
                    >
                      {displayName}
                    </span>
                    {profile.verified && (
                      <VerifiedBadge size={scaledBadgeSize} />
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: scaledUsernameSize,
                      lineHeight: 1.25,
                      color: secondaryText,
                      marginTop: Math.max(1, Math.round(2 * s)),
                    }}
                    className="break-words"
                  >
                    @{cleanUsername}
                  </div>
                </div>
              </div>

              {/* Tweet Body */}
              <div
                style={{
                  marginTop: scaledBodyMarginTop,
                  fontSize: scaledFontSize,
                  lineHeight: settings.lineHeight,
                  color: tweetText.length > 0 ? primaryText : placeholderText,
                  overflowWrap: "anywhere",
                  wordBreak: "break-word",
                }}
                className="whitespace-pre-wrap"
              >
                {tweetText.length > 0
                  ? tweetText
                  : "Your tweet text will appear here..."}
              </div>
            </article>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle dimension indicator */}
      {exportDimensions.width > 0 && (
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-400">
          <span>
            Export size: {exportDimensions.width} × {exportDimensions.height} px
          </span>
          {fitRatio < 1 && (
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-500">
              Preview scaled {Math.round(fitRatio * 100)}% to fit
            </span>
          )}
        </div>
      )}
    </div>
  );
}
