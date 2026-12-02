import React, { useState, useMemo, useEffect } from "react";
import {
  Search,
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowUpRight,
  Play,
  Film,
  Image as ImageIcon,
  LayoutGrid,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS_DATA, SHORTS_SHOWREELS_DATA } from "../data/portfolioData";
import {
  FOOD_WORK_ITEMS,
  TOP_PICK_ITEMS,
  FOOD_CATEGORIES,
  FoodCategory,
  FoodWorkItem,
} from "../data/foodWorkData";
import ShortsShowreels from "./ShortsShowreels";
import type { Project } from "../types";

export type PortfolioTab = "all" | "videos" | "designs";

interface PortfolioPageProps {
  initialTab?: PortfolioTab;
  onBackToHome: () => void;
  onNavigateToContact?: () => void;
}

type VideoCategory =
  | "All"
  | "Digital Marketing"
  | "Creative Graphics"
  | "Real Estate";
type CollectionTab = "All" | "Top Picks" | "More";

const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1mIUGlHTDSlhroYU0op3ZO0k4EnzauEDt?usp=sharing";
const INITIAL_BATCH = 24;

function isModifiedClick(e: React.MouseEvent): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}

export default function PortfolioPage({
  initialTab = "all",
  onBackToHome,
  onNavigateToContact,
}: PortfolioPageProps) {
  const [activeTab, setActiveTab] = useState<PortfolioTab>(initialTab);
  const [videoCategory, setVideoCategory] = useState<VideoCategory>("All");
  const [activeVideoIds, setActiveVideoIds] = useState<Record<string, boolean>>(
    {}
  );
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const [collectionTab, setCollectionTab] = useState<CollectionTab>("All");
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDesign, setActiveDesign] = useState<FoodWorkItem | null>(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Scroll to top when entering the Portfolio page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const totalVideos = PROJECTS_DATA.length;
  const totalShorts = SHORTS_SHOWREELS_DATA.length;
  const totalAllVideos = totalVideos + totalShorts;
  const totalDesigns = FOOD_WORK_ITEMS.length;
  const totalWorks = totalAllVideos + totalDesigns;
  const topPicksCount = TOP_PICK_ITEMS.length;
  const moreCount = totalDesigns - topPicksCount;

  const filteredVideos = useMemo(() => {
    if (videoCategory === "All") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === videoCategory);
  }, [videoCategory]);

  const collectionItems = useMemo(() => {
    if (collectionTab === "Top Picks") return TOP_PICK_ITEMS;
    if (collectionTab === "More") {
      return FOOD_WORK_ITEMS.filter((item) => !item.isTopPick);
    }
    return FOOD_WORK_ITEMS;
  }, [collectionTab]);

  const filteredDesigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return collectionItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        q === "" ||
        item.title.toLowerCase().includes(q) ||
        item.dishType.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [collectionItems, selectedCategory, searchQuery]);

  // Active design dataset depending on current tab ("all" shows full archive; "designs" uses active filters)
  const activeDesignPool =
    activeTab === "designs" ? filteredDesigns : FOOD_WORK_ITEMS;
  const displayedDesigns = activeDesignPool.slice(0, visibleCount);
  const remainingDesigns = Math.max(0, activeDesignPool.length - visibleCount);

  const activeDesignIndex = activeDesign
    ? activeDesignPool.findIndex((i) => i.id === activeDesign.id)
    : -1;

  // Lightbox keyboard controls & body scroll lock
  useEffect(() => {
    if (!activeDesign) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDesign(null);
      } else if (e.key === "ArrowRight") {
        const idx = activeDesignPool.findIndex((i) => i.id === activeDesign.id);
        if (idx !== -1) {
          setActiveDesign(activeDesignPool[(idx + 1) % activeDesignPool.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = activeDesignPool.findIndex((i) => i.id === activeDesign.id);
        if (idx !== -1) {
          setActiveDesign(
            activeDesignPool[
              (idx - 1 + activeDesignPool.length) % activeDesignPool.length
            ]
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDesign, activeDesignPool]);

  const handleNextDesign = () => {
    if (activeDesignIndex !== -1) {
      setActiveDesign(
        activeDesignPool[(activeDesignIndex + 1) % activeDesignPool.length]
      );
    }
  };

  const handlePrevDesign = () => {
    if (activeDesignIndex !== -1) {
      setActiveDesign(
        activeDesignPool[
          (activeDesignIndex - 1 + activeDesignPool.length) %
            activeDesignPool.length
        ]
      );
    }
  };

  const handleResetDesignFilters = () => {
    setCollectionTab("All");
    setSelectedCategory("All");
    setSearchQuery("");
    setVisibleCount(INITIAL_BATCH);
  };

  const getMasonryAspectClass = (item: FoodWorkItem, idx: number) => {
    if (item.aspectRatio === "landscape") return "aspect-[4/3]";
    if (item.aspectRatio === "square") return "aspect-square";
    return idx % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/5]";
  };

  const handleDesignImageError = (
    e: React.SyntheticEvent<HTMLImageElement>,
    itemId: string,
    driveId: string,
    size = "w900"
  ) => {
    const img = e.currentTarget;
    const fallbackUrl = `https://drive.google.com/thumbnail?id=${driveId}&sz=${size}`;
    if (img.src !== fallbackUrl) {
      img.src = fallbackUrl;
    } else {
      setFailedImages((prev) =>
        prev[itemId] ? prev : { ...prev, [itemId]: true }
      );
    }
  };

  const isDesignFiltered =
    collectionTab !== "All" ||
    selectedCategory !== "All" ||
    searchQuery.trim() !== "";

  const renderVideoCard = (project: Project) => {
    const isYoutubeActive = Boolean(activeVideoIds[project.id]);
    const watchUrl =
      project.videoUrl ||
      (project.youtubeId
        ? `https://www.youtube.com/watch?v=${project.youtubeId}`
        : undefined);

    return (
      <article
        key={project.id}
        id={`portfolio-video-${project.id}`}
        className="group relative bg-[#0E0F12] border border-white/10 hover:border-[#e83e27]/60 rounded-xl overflow-hidden transition-colors duration-300 flex flex-col"
      >
        <div className="relative aspect-video w-full bg-black overflow-hidden">
          {project.videoType === "facebook" && project.facebookUrl ? (
            <div className="w-full h-full absolute inset-0 z-0 overflow-hidden bg-[#0A0B0E] flex items-center justify-center">
              <div className="text-center px-6 space-y-1 pointer-events-none select-none">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#e83e27] block">
                  Facebook Reel
                </span>
                <p className="font-display text-sm font-bold text-white/75">
                  {project.title}
                </p>
              </div>
              <iframe
                src={`https://www.facebook.com/plugins/video.php?height=476&href=${encodeURIComponent(
                  project.facebookUrl
                )}&show_text=false&t=0`}
                title={project.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
                className="w-full h-full border-0 absolute inset-0 opacity-95 transition-opacity duration-300 hover:opacity-100"
              />
              <a
                href={project.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-full bg-black/80 hover:bg-[#1877F2] text-white text-[11px] font-semibold flex items-center space-x-1.5 backdrop-blur-md border border-white/20 transition-all"
              >
                <span>Watch Reel</span>
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
          ) : project.youtubeId ? (
            isYoutubeActive ? (
              <div className="w-full h-full absolute inset-0 z-0 overflow-hidden bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&modestbranding=1&rel=0&controls=1`}
                  title={project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full border-0 absolute inset-0"
                />
                {watchUrl && (
                  <a
                    href={watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-full bg-black/80 hover:bg-[#e83e27] text-white text-[11px] font-semibold flex items-center space-x-1.5 backdrop-blur-md border border-white/20 transition-colors"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                )}
              </div>
            ) : (
              <div className="w-full h-full relative">
                {failedThumbs[project.id] ? (
                  <div className="w-full h-full bg-gradient-to-br from-[#14161B] via-[#0B0C0F] to-[#1A1010] flex items-center justify-center p-6 text-center">
                    <span className="font-display font-bold text-sm text-white/60">
                      {project.title}
                    </span>
                  </div>
                ) : (
                  <img
                    src={project.thumbnailUrl || project.imageUrl}
                    alt={`${project.title} video preview`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (project.imageUrl && img.src !== project.imageUrl) {
                        img.src = project.imageUrl;
                      } else {
                        setFailedThumbs((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }));
                      }
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() =>
                    setActiveVideoIds((prev) => ({
                      ...prev,
                      [project.id]: true,
                    }))
                  }
                  aria-label={`Play ${project.title} video`}
                  className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e83e27]"
                >
                  <span className="w-14 h-14 rounded-full bg-[#e83e27] hover:bg-[#c92f1b] text-white flex items-center justify-center shadow-[0_8px_30px_rgba(232,62,39,0.5)] transition-transform duration-200 group-hover:scale-110">
                    <Play
                      size={22}
                      className="fill-white ml-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </div>
            )
          ) : null}
        </div>

        <div className="p-5 flex items-center justify-between gap-4 border-t border-white/10">
          <div className="space-y-1 min-w-0">
            <p className="text-[11px] text-gray-400 truncate">
              <span className="text-[#e83e27] font-semibold">
                {project.category}
              </span>
              <span className="mx-1.5 text-white/25" aria-hidden="true">
                &middot;
              </span>
              <span>{project.type}</span>
            </p>
            <h3 className="font-display font-bold text-base text-white leading-snug truncate">
              {project.title}
            </h3>
          </div>

          {watchUrl && (
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-gray-400 hover:text-[#e83e27] transition-colors whitespace-nowrap inline-flex items-center space-x-1 shrink-0"
            >
              <span>
                {project.videoType === "facebook" ? "Facebook" : "YouTube"}
              </span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          )}
        </div>
      </article>
    );
  };

  const renderDesignGrid = () => (
    <>
      {activeDesignPool.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <p className="text-sm text-gray-400">No designs found.</p>
          <button
            type="button"
            onClick={handleResetDesignFilters}
            className="px-5 py-2.5 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
          >
            Show All Designs
          </button>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4 pt-2">
          {displayedDesigns.map((item, idx) => (
            <motion.figure
              key={item.id}
              id={`portfolio-design-${item.id}`}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${item.title}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.25,
                delay: Math.min((idx % 12) * 0.02, 0.16),
              }}
              onClick={() => setActiveDesign(item)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveDesign(item);
                }
              }}
              className="group relative break-inside-avoid rounded-lg overflow-hidden bg-[#0E0F12] border border-white/[0.08] hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e83e27] transition-colors duration-300 cursor-zoom-in"
            >
              <div
                className={`relative w-full ${getMasonryAspectClass(
                  item,
                  idx
                )} bg-[#0B0C0F] overflow-hidden`}
              >
                {failedImages[item.id] ? (
                  <div className="w-full h-full bg-gradient-to-br from-[#16181E] via-[#0D0E12] to-[#1A1010] flex flex-col items-center justify-center p-5 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#e83e27] mb-1.5">
                      {item.category}
                    </span>
                    <span className="font-display text-sm font-bold text-white/80">
                      {item.title}
                    </span>
                  </div>
                ) : (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={(e) =>
                      handleDesignImageError(e, item.id, item.driveId, "w800")
                    }
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                )}

                {item.type === "video" && (
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/75 border border-white/20 text-white flex items-center justify-center">
                    <Play
                      size={12}
                      className="fill-white ml-0.5"
                      aria-hidden="true"
                    />
                  </span>
                )}

                <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <p className="text-[10px] text-[#e83e27] font-semibold uppercase tracking-wider truncate">
                    {item.category}
                  </p>
                  <p className="font-display text-sm font-semibold text-white leading-snug truncate">
                    {item.title}
                  </p>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      )}

      {remainingDesigns > 0 && (
        <div className="flex items-center justify-center gap-3 pt-10">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((prev) =>
                Math.min(prev + INITIAL_BATCH, activeDesignPool.length)
              )
            }
            className="px-7 py-3 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer"
          >
            Load More ({remainingDesigns})
          </button>

          <button
            type="button"
            onClick={() => setVisibleCount(activeDesignPool.length)}
            className="px-6 py-3 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
          >
            View All
          </button>
        </div>
      )}
    </>
  );

  return (
    <div
      id="portfolio-page"
      className="min-h-screen bg-[#050505] text-white selection:bg-[#e83e27] selection:text-white flex flex-col"
    >
      {/* Minimalist 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 py-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <a
            href="/"
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onBackToHome();
            }}
            className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-gray-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Back to home"
          >
            <ArrowLeft
              size={14}
              className="text-[#e83e27]"
              aria-hidden="true"
            />
            <span>Home</span>
          </a>

          <a
            href="/"
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onBackToHome();
            }}
            className="font-display font-black text-sm tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Alt <span className="text-[#e83e27]">DOT</span> Creative
          </a>

          {onNavigateToContact ? (
            <button
              type="button"
              onClick={onNavigateToContact}
              className="px-4 py-2 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start a Project
            </button>
          ) : (
            <a
              href="https://wa.me/8801310577702?text=Hello%20Alt%20DOT%20Creative%2C%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0"
            >
              Start a Project
            </a>
          )}
        </div>
      </header>

      {/* Main Portfolio Showcase */}
      <main
        id="main-content"
        className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-12 pt-12 pb-20"
      >
        {/* Editorial Title & Unboxed Tabular Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-white leading-none">
              Portfolio<span className="text-[#e83e27]">.</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 font-normal tabular-nums flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="text-white font-semibold">
                {totalWorks} works
              </span>
              <span aria-hidden="true">&middot;</span>
              <span>{totalVideos} commercial videos</span>
              <span aria-hidden="true">&middot;</span>
              <span>{totalShorts} shorts</span>
              <span aria-hidden="true">&middot;</span>
              <span>{totalDesigns} visual designs</span>
            </p>
          </div>

          {/* Primary Switchable Mode Tabs: All Work | Videos | Visual Designs */}
          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="inline-flex items-center gap-1 p-1 bg-[#0E0F12] border border-white/10 rounded-lg self-start md:self-auto"
          >
            {(
              [
                {
                  id: "all" as const,
                  label: "All Work",
                  count: totalWorks,
                  Icon: LayoutGrid,
                },
                {
                  id: "videos" as const,
                  label: "Videos",
                  count: totalAllVideos,
                  Icon: Film,
                },
                {
                  id: "designs" as const,
                  label: "Visual Designs",
                  count: totalDesigns,
                  Icon: ImageIcon,
                },
              ]
            ).map(({ id, label, count, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  id={`portfolio-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(id);
                    setVisibleCount(INITIAL_BATCH);
                  }}
                  className={`px-3.5 sm:px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                    active
                      ? "bg-[#e83e27] text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon size={13} aria-hidden="true" />
                  <span>{label}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active ? "text-white/85" : "text-gray-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: ALL WORK (Videos + Visual Designs) */}
        {activeTab === "all" && (
          <div className="pt-10 space-y-16">
            {/* Commercial Video Showreel Block */}
            <section aria-labelledby="portfolio-all-videos-heading">
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <h2
                    id="portfolio-all-videos-heading"
                    className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
                  >
                    Video Showreel<span className="text-[#e83e27]">.</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("videos")}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-[#e83e27] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Filter Videos ({totalVideos})</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PROJECTS_DATA.map(renderVideoCard)}
              </div>
            </section>

            {/* Shorts Showreels Block */}
            <ShortsShowreels
              variant="dark"
              headingId="portfolio-all-shorts-heading"
            />

            {/* Visual Designs Masonry Block */}
            <section
              aria-labelledby="portfolio-all-designs-heading"
              className="pt-14 border-t border-white/10"
            >
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <h2
                    id="portfolio-all-designs-heading"
                    className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
                  >
                    Visual Designs<span className="text-[#e83e27]">.</span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("designs");
                    setVisibleCount(INITIAL_BATCH);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-[#e83e27] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Search &amp; Filter ({totalDesigns})</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </button>
              </div>

              {renderDesignGrid()}
            </section>
          </div>
        )}

        {/* TAB 2: VIDEOS ONLY */}
        {activeTab === "videos" && (
          <div className="pt-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div className="flex items-center gap-5 overflow-x-auto scrollbar-none">
                {(
                  [
                    "All",
                    "Digital Marketing",
                    "Creative Graphics",
                    "Real Estate",
                  ] as const
                ).map((cat) => {
                  const selected = videoCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setVideoCategory(cat)}
                      className={`relative pb-1 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? "text-white font-semibold"
                          : "text-gray-500 hover:text-gray-200 font-normal"
                      }`}
                    >
                      {cat}
                      {selected && (
                        <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#e83e27]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-xs text-gray-400 tabular-nums whitespace-nowrap shrink-0">
                {filteredVideos.length} videos
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredVideos.map(renderVideoCard)}
            </div>

            {/* Shorts Showreels Block */}
            <ShortsShowreels
              variant="dark"
              headingId="portfolio-videos-shorts-heading"
            />
          </div>
        )}

        {/* TAB 3: VISUAL DESIGNS ONLY */}
        {activeTab === "designs" && (
          <div className="pt-6 space-y-6">
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Collection Sub-Tabs */}
                <div
                  role="tablist"
                  aria-label="Design collection view"
                  className="inline-flex items-center gap-1 p-1 bg-[#0E0F12] border border-white/10 rounded-lg self-start"
                >
                  {(
                    [
                      { id: "All", label: "All", count: totalDesigns },
                      {
                        id: "Top Picks",
                        label: "Top Picks",
                        count: topPicksCount,
                      },
                      { id: "More", label: "More", count: moreCount },
                    ] as const
                  ).map((tab) => {
                    const active = collectionTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setCollectionTab(tab.id);
                          setVisibleCount(INITIAL_BATCH);
                        }}
                        className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                          active
                            ? "bg-[#e83e27] text-white"
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            active ? "text-white/85" : "text-gray-500"
                          }`}
                        >
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Minimal Search Input */}
                <div className="relative w-full sm:w-64 shrink-0">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    aria-label="Search designs"
                    placeholder="Search designs..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setVisibleCount(INITIAL_BATCH);
                    }}
                    className="w-full pl-9 pr-8 py-2 rounded-lg bg-[#0E0F12] border border-white/10 text-white placeholder-gray-500 text-xs focus:outline-none focus:border-[#e83e27] transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Quiet Typographic Category Row */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                <div className="flex items-center gap-5 overflow-x-auto scrollbar-none">
                  {FOOD_CATEGORIES.map((category) => {
                    const isSelected = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => {
                          setSelectedCategory(category);
                          setVisibleCount(INITIAL_BATCH);
                        }}
                        className={`relative pb-1 text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? "text-white font-semibold"
                            : "text-gray-500 hover:text-gray-200 font-normal"
                        }`}
                      >
                        {category}
                        {isSelected && (
                          <span className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#e83e27]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isDesignFiltered && (
                  <button
                    type="button"
                    onClick={handleResetDesignFilters}
                    className="text-xs font-mono text-[#e83e27] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {renderDesignGrid()}
          </div>
        )}

        {/* Quiet Minimalist Inquiry Strip */}
        <section
          id="book-project"
          className="mt-20 pt-12 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Ready to create something standout<span className="text-[#e83e27]">?</span>
          </h2>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://wa.me/8801310577702?text=Hello%20Alt%20DOT%20Creative%2C%20I%20just%20viewed%20your%20portfolio%20and%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap"
            >
              <span>WhatsApp</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            {onNavigateToContact && (
              <button
                type="button"
                onClick={onNavigateToContact}
                className="inline-flex items-center space-x-2 px-5 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/15 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Contact Us</span>
              </button>
            )}

            <a
              href="tel:+8801310577702"
              className="inline-flex items-center space-x-2 px-5 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/15 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              <span>Call Studio</span>
            </a>
          </div>
        </section>
      </main>

      {/* Ultra-Minimal Footer */}
      <footer className="py-8 px-6 md:px-12 border-t border-white/10 text-xs font-mono text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href="/"
              onClick={(e) => {
                if (isModifiedClick(e)) return;
                e.preventDefault();
                onBackToHome();
              }}
              className="text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              &larr; Home
            </a>
            <span aria-hidden="true">&middot;</span>
            <a
              href={DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>Google Drive</span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          </div>

          <span>&copy; {new Date().getFullYear()} Alt DOT Creative</span>
        </div>
      </footer>

      {/* Cinema Minimalist Lightbox for Visual Designs */}
      <AnimatePresence>
        {activeDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveDesign(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeDesign.title}
          >
            <button
              type="button"
              onClick={() => setActiveDesign(null)}
              className="fixed top-5 right-5 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-[#e83e27] text-white transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Close"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevDesign();
              }}
              className="fixed left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/10 hover:bg-[#e83e27] text-white transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNextDesign();
              }}
              className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/10 hover:bg-[#e83e27] text-white transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl flex flex-col items-center gap-5"
            >
              {failedImages[activeDesign.id] ? (
                <div className="w-full max-w-xl aspect-[4/3] rounded-md bg-[#121318] border border-white/10 flex flex-col items-center justify-center p-8 text-center">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#e83e27] mb-2">
                    {activeDesign.category}
                  </span>
                  <span className="font-display font-bold text-lg text-white">
                    {activeDesign.title}
                  </span>
                </div>
              ) : (
                <img
                  src={activeDesign.imageUrl}
                  alt={activeDesign.title}
                  referrerPolicy="no-referrer"
                  onError={(e) =>
                    handleDesignImageError(
                      e,
                      activeDesign.id,
                      activeDesign.driveId,
                      "w1200"
                    )
                  }
                  className="max-h-[78vh] w-auto max-w-full object-contain rounded-md"
                />
              )}

              <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-display font-bold text-sm text-white truncate">
                    {activeDesign.title}
                  </span>
                  <span className="text-gray-600" aria-hidden="true">
                    &middot;
                  </span>
                  <span className="font-mono text-gray-400 truncate">
                    {activeDesign.category}
                  </span>
                </div>

                <div className="flex items-center gap-4 font-mono text-gray-400 shrink-0">
                  <span className="tabular-nums">
                    {activeDesignIndex + 1} / {activeDesignPool.length}
                  </span>
                  <a
                    href={`https://drive.google.com/file/d/${activeDesign.driveId}/view?usp=sharing`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>Drive</span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                  <a
                    href={`https://wa.me/8801310577702?text=${encodeURIComponent(
                      `Hello Alt DOT Creative! I loved "${activeDesign.title}" from your portfolio and would like to book a similar shoot.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#e83e27] hover:underline font-semibold inline-flex items-center gap-1"
                  >
                    <span>Book Style</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
