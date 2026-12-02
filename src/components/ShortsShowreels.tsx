import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import {
  SHORTS_SHOWREELS_DATA,
  SHORTS_DRIVE_FOLDER_URL,
} from "../data/portfolioData";

interface ShortsShowreelsProps {
  variant?: "surface" | "dark";
  headingId?: string;
}

export default function ShortsShowreels({
  variant = "surface",
  headingId = "shorts-showreels-heading",
}: ShortsShowreelsProps) {
  const [activeReelIds, setActiveReelIds] = useState<Record<string, boolean>>(
    {}
  );
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const isDarkOnly = variant === "dark";

  const activateReel = (reelId: string) => {
    setActiveReelIds((prev) => ({ ...prev, [reelId]: true }));
  };

  return (
    <section
      id={isDarkOnly ? "portfolio-shorts-showreels" : "shorts-showreels"}
      aria-labelledby={headingId}
      className={
        isDarkOnly
          ? "pt-14 border-t border-white/10"
          : "mt-16 pt-14 border-t border-gray-200 dark:border-white/10"
      }
    >
      {/* Section Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h3
            id={headingId}
            className={
              isDarkOnly
                ? "font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
                : "font-display text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight"
            }
          >
            Shorts Showreels
            {isDarkOnly && <span className="text-[#e83e27]">.</span>}
          </h3>
          <p
            className={
              isDarkOnly
                ? "text-xs text-gray-400"
                : "text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-light"
            }
          >
            Vertical 9:16 reels crafted for high-retention mobile feeds.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span
            className={
              isDarkOnly
                ? "font-mono text-xs text-gray-400 tabular-nums whitespace-nowrap"
                : "text-xs text-gray-500 dark:text-gray-400 tabular-nums whitespace-nowrap"
            }
          >
            {SHORTS_SHOWREELS_DATA.length} reels
          </span>
          <span
            className={
              isDarkOnly
                ? "text-white/20"
                : "text-gray-300 dark:text-white/20"
            }
            aria-hidden="true"
          >
            &middot;
          </span>
          <a
            href={SHORTS_DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={
              isDarkOnly
                ? "inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-[#e83e27] transition-colors whitespace-nowrap"
                : "inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:text-[#e83e27] transition-colors whitespace-nowrap"
            }
          >
            <span>Open Drive Folder</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Balanced Vertical 9:16 Showcase Grid */}
      <div
        className={
          SHORTS_SHOWREELS_DATA.length >= 3
            ? "max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
            : "max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8"
        }
      >
        {SHORTS_SHOWREELS_DATA.map((reel) => {
          const isActive = Boolean(activeReelIds[reel.id]);
          const isLocalVideo = Boolean(reel.videoSrc);

          return (
            <article
              key={reel.id}
              id={`${isDarkOnly ? "portfolio" : "home"}-${reel.id}`}
              className={
                isDarkOnly
                  ? "group relative bg-[#0E0F12] border border-white/10 hover:border-[#e83e27]/60 rounded-xl overflow-hidden transition-colors duration-300 flex flex-col"
                  : "group relative bg-white dark:bg-[#0E0F12] border border-gray-200/80 dark:border-white/10 hover:border-[#e83e27]/60 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
              }
            >
              {/* 9:16 Vertical Reel Stage */}
              <div className="relative aspect-[9/16] w-full bg-[#07080A] overflow-hidden">
                {isActive ? (
                  <div className="absolute inset-0 w-full h-full bg-black">
                    {isLocalVideo && reel.videoSrc ? (
                      <video
                        src={reel.videoSrc}
                        poster={reel.thumbnailUrl}
                        controls
                        autoPlay
                        playsInline
                        preload="auto"
                        aria-label={reel.title}
                        className="w-full h-full object-cover bg-black"
                      />
                    ) : reel.embedUrl ? (
                      <iframe
                        src={reel.embedUrl}
                        title={reel.title}
                        allow="autoplay; fullscreen; picture-in-picture"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="w-full h-full border-0 absolute inset-0"
                      />
                    ) : null}
                  </div>
                ) : (
                  <div className="relative w-full h-full">
                    {failedThumbs[reel.id] || !reel.thumbnailUrl ? (
                      <div className="w-full h-full bg-gradient-to-br from-[#16181F] via-[#0B0C10] to-[#1D1010] flex flex-col items-center justify-center p-8 text-center">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#e83e27] mb-2">
                          {reel.format}
                        </span>
                        <span className="font-display font-bold text-base text-white/80 leading-snug">
                          {reel.title}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={reel.thumbnailUrl}
                        alt={`${reel.title} vertical reel preview`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedThumbs((prev) =>
                            prev[reel.id] ? prev : { ...prev, [reel.id]: true }
                          )
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    )}

                    {/* Subtle Vignette Scrim preserving bright editorial clarity */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 group-hover:from-black/40 group-hover:via-black/10 transition-colors duration-200"
                      aria-hidden="true"
                    />

                    {/* Click-to-Play Inline Trigger */}
                    <button
                      type="button"
                      onClick={() => activateReel(reel.id)}
                      aria-label={`Play ${reel.title}`}
                      className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e83e27]"
                    >
                      <span className="w-15 h-15 rounded-full bg-[#e83e27] hover:bg-[#c92f1b] text-white ring-4 ring-black/20 flex items-center justify-center shadow-[0_12px_32px_rgba(232,62,39,0.55)] transition-transform duration-200 group-hover:scale-110 active:scale-95">
                        <Play
                          size={22}
                          className="fill-white ml-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Clean Unboxed Card Footer */}
              <div
                className={
                  isDarkOnly
                    ? "p-4 sm:p-5 flex items-center justify-between gap-3 border-t border-white/10"
                    : "p-4 sm:p-5 flex items-center justify-between gap-3 border-t border-gray-100 dark:border-white/10"
                }
              >
                <div className="space-y-1 min-w-0">
                  <p
                    className={
                      isDarkOnly
                        ? "text-[11px] text-gray-400 truncate"
                        : "text-[11px] text-gray-500 dark:text-gray-400 truncate"
                    }
                  >
                    <span className="text-[#e83e27] font-semibold">
                      {reel.subtitle}
                    </span>
                    <span
                      className={
                        isDarkOnly
                          ? "mx-1.5 text-white/25"
                          : "mx-1.5 text-gray-300 dark:text-white/25"
                      }
                      aria-hidden="true"
                    >
                      &middot;
                    </span>
                    <span>{reel.format}</span>
                  </p>
                  <h4
                    className={
                      isDarkOnly
                        ? "font-display font-bold text-sm sm:text-base text-white leading-snug truncate"
                        : "font-display font-bold text-sm sm:text-base text-black dark:text-white leading-snug truncate"
                    }
                  >
                    {reel.title}
                  </h4>
                </div>

                {reel.driveUrl && (
                  <a
                    href={reel.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isDarkOnly
                        ? "text-xs font-semibold text-gray-400 hover:text-[#e83e27] transition-colors whitespace-nowrap inline-flex items-center gap-1 shrink-0"
                        : "text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-[#e83e27] transition-colors whitespace-nowrap inline-flex items-center gap-1 shrink-0"
                    }
                  >
                    <span>Drive</span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
