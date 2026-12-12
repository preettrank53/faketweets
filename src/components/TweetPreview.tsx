"use client";

import React, { useEffect, useRef, useState } from "react";
import { User } from "lucide-react";
import { AspectRatioPreset, ProfileData, TweetSettings } from "@/types/tweet";
import { VerifiedBadge } from "./VerifiedBadge";

interface TweetPreviewProps {
  profile: ProfileData;
  avatarUrl: string | null;
  tweetText: string;
  settings: TweetSettings;
  exportRef: React.RefObject<HTMLDivElement | null>;
}

const ASPECT_RATIOS: Record<Exclude<AspectRatioPreset, "auto">, number> = {
  "1:1": 1,
  "9:16": 9 / 16,
  "4:5": 4 / 5,
  "16:9": 16 / 9,
};

const DESKTOP_MAX_PREVIEW_HEIGHT = 540;
const MOBILE_MAX_PREVIEW_HEIGHT = 220;

const ENTITY_REGEX = /(https?:\/\/[^\s]+|@[a-zA-Z0-9_]+|#[a-zA-Z0-9_]+)/g;

function renderHighlightedText(text: string, highlight: boolean) {
  if (!highlight) return text;

  const parts = text.split(ENTITY_REGEX);
  return parts.map((part, idx) => {
    if (
      part.startsWith("@") ||
      part.startsWith("#") ||
      part.startsWith("http://") ||
      part.startsWith("https://")
    ) {
      return (
        <span key={idx} style={{ color: "#1D9BF0" }}>
          {part}
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function resolveCanvasBackground(settings: TweetSettings): string {
  switch (settings.canvasBackground) {
    case "transparent":
      return "transparent";
    case "light":
      return "#FFFFFF";
    case "dark":
      return "#000000";
    case "match":
    default:
      return settings.theme === "dark" ? "#000000" : "#FFFFFF";
  }
}

export function TweetPreview({
  profile,
  avatarUrl,
  tweetText,
  settings,
  exportRef,
}: TweetPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const [availableWidth, setAvailableWidth] = useState<number>(0);
  const [maxPreviewHeight, setMaxPreviewHeight] = useState<number>(
    DESKTOP_MAX_PREVIEW_HEIGHT
  );
  const [cardHeight, setCardHeight] = useState<number>(0);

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

  const minCanvasWidth =
    scaledCardWidth + settings.outerSpacing.left + settings.outerSpacing.right;
  const minCanvasHeight =
    cardHeight + settings.outerSpacing.top + settings.outerSpacing.bottom;

  let canvasWidth = minCanvasWidth;
  let canvasHeight = minCanvasHeight;

  if (settings.aspectRatio !== "auto" && cardHeight > 0) {
    const targetRatio = ASPECT_RATIOS[settings.aspectRatio];
    if (minCanvasWidth / minCanvasHeight >= targetRatio) {
      canvasWidth = minCanvasWidth;
      canvasHeight = Math.round(minCanvasWidth / targetRatio);
    } else {
      canvasHeight = minCanvasHeight;
      canvasWidth = Math.round(minCanvasHeight * targetRatio);
    }
  }

  let fitRatio = 1;
  if (availableWidth > 0 && canvasWidth > 0 && canvasHeight > 0) {
    const widthRatio = availableWidth / canvasWidth;
    const heightRatio = maxPreviewHeight / canvasHeight;
    fitRatio = Math.min(1, widthRatio, heightRatio);
  }

  useEffect(() => {
    const container = containerRef.current;
    const cardEl = cardRef.current;
    if (!container || !cardEl) return;

    const updateMeasurements = () => {
      setAvailableWidth(container.clientWidth);
      setCardHeight(cardEl.offsetHeight);
      setMaxPreviewHeight(
        window.innerWidth < 1024
          ? MOBILE_MAX_PREVIEW_HEIGHT
          : DESKTOP_MAX_PREVIEW_HEIGHT
      );
    };

    updateMeasurements();

    const observer = new ResizeObserver(updateMeasurements);
    observer.observe(container);
    observer.observe(cardEl);

    return () => observer.disconnect();
  }, [settings, tweetText, profile, avatarUrl]);

  const cleanUsername = profile.username.replace(/^@+/, "").trim() || "username";
  const displayName = profile.displayName.trim() || "Your Name";

  const isDark = settings.theme === "dark";
  const isTransparent = settings.canvasBackground === "transparent";
  const canvasBg = resolveCanvasBackground(settings);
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
              canvasWidth > 0
                ? Math.round(canvasWidth * fitRatio)
                : undefined,
            height:
              canvasHeight > 0
                ? Math.round(canvasHeight * fitRatio)
                : undefined,
            backgroundImage: isTransparent
              ? "linear-gradient(45deg, #e2e8f0 25%, transparent 25%), linear-gradient(-45deg, #e2e8f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e2e8f0 75%), linear-gradient(-45deg, transparent 75%, #e2e8f0 75%)"
              : undefined,
            backgroundSize: isTransparent ? "16px 16px" : undefined,
            backgroundPosition: isTransparent
              ? "0 0, 0 8px, 8px -8px, -8px 0px"
              : undefined,
            backgroundColor: isTransparent ? "#ffffff" : undefined,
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
                width: canvasWidth,
                height: settings.aspectRatio === "auto" ? undefined : canvasHeight,
                paddingTop: settings.outerSpacing.top,
                paddingRight: settings.outerSpacing.right,
                paddingBottom: settings.outerSpacing.bottom,
                paddingLeft: settings.outerSpacing.left,
                backgroundColor: canvasBg,
                fontFamily:
                  'var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
              }}
              className={`box-border select-none ${
                settings.aspectRatio !== "auto"
                  ? "flex items-center justify-center"
                  : ""
              }`}
            >
              {/* Tweet Card */}
              <article
                ref={cardRef}
                style={{
                  width: scaledCardWidth,
                  padding: scaledPadding,
                  borderRadius: scaledBorderRadius,
                  backgroundColor: cardBg,
                  border: settings.showBorder
                    ? `1px solid ${borderColor}`
                    : "none",
                }}
                className="box-border shrink-0"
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
                    ? renderHighlightedText(tweetText, settings.highlightEntities)
                    : "Your tweet text will appear here..."}
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle dimension indicator */}
      {canvasWidth > 0 && canvasHeight > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
          <span>
            Export: {canvasWidth * 2} × {canvasHeight * 2} px
          </span>
          {isTransparent && (
            <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11px] text-slate-600">
              Transparent PNG
            </span>
          )}
          {fitRatio < 1 && (
            <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-500">
              Preview {Math.round(fitRatio * 100)}%
            </span>
          )}
        </div>
      )}
    </div>
  );
}
