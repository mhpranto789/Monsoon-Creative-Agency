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
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  FOOD_WORK_ITEMS,
  TOP_PICK_ITEMS,
  FOOD_CATEGORIES,
  FoodCategory,
  FoodWorkItem,
} from "../data/foodWorkData";
import { SITE_ROUTES, isModifiedClick } from "../routes";

interface FoodWorkPageProps {
  onBackToHome: () => void;
  onNavigateToContact?: () => void;
}

type CollectionTab = "All" | "Top Picks" | "More";

const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1mIUGlHTDSlhroYU0op3ZO0k4EnzauEDt?usp=sharing";
const INITIAL_BATCH = 24;

export default function FoodWorkPage({
  onBackToHome,
  onNavigateToContact,
}: FoodWorkPageProps) {
  const [collectionTab, setCollectionTab] = useState<CollectionTab>("All");
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState<FoodWorkItem | null>(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalCount = FOOD_WORK_ITEMS.length;
  const topPicksCount = TOP_PICK_ITEMS.length;
  const moreCount = totalCount - topPicksCount;

  // Scroll to top on page mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const collectionItems = useMemo(() => {
    if (collectionTab === "Top Picks") return TOP_PICK_ITEMS;
    if (collectionTab === "More") {
      return FOOD_WORK_ITEMS.filter((item) => !item.isTopPick);
    }
    return FOOD_WORK_ITEMS;
  }, [collectionTab]);

  const filteredItems = useMemo(() => {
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

  const displayedItems = filteredItems.slice(0, visibleCount);
  const remainingToLoad = Math.max(0, filteredItems.length - visibleCount);

  // Lightbox keyboard controls & body scroll lock
  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveItem(null);
      } else if (e.key === "ArrowRight") {
        const currentIndex = filteredItems.findIndex(
          (i) => i.id === activeItem.id
        );
        if (currentIndex !== -1) {
          setActiveItem(filteredItems[(currentIndex + 1) % filteredItems.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const currentIndex = filteredItems.findIndex(
          (i) => i.id === activeItem.id
        );
        if (currentIndex !== -1) {
          setActiveItem(
            filteredItems[
              (currentIndex - 1 + filteredItems.length) % filteredItems.length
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
  }, [activeItem, filteredItems]);

  const activeIndex = activeItem
    ? filteredItems.findIndex((i) => i.id === activeItem.id)
    : -1;

  const handleNext = () => {
    if (activeIndex !== -1) {
      setActiveItem(filteredItems[(activeIndex + 1) % filteredItems.length]);
    }
  };

  const handlePrev = () => {
    if (activeIndex !== -1) {
      setActiveItem(
        filteredItems[
          (activeIndex - 1 + filteredItems.length) % filteredItems.length
        ]
      );
    }
  };

  const handleResetFilters = () => {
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

  const handleImageError = (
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
      setFailedImages((prev) => (prev[itemId] ? prev : { ...prev, [itemId]: true }));
    }
  };

  const isFiltered =
    collectionTab !== "All" ||
    selectedCategory !== "All" ||
    searchQuery.trim() !== "";

  return (
    <div
      id="food-work-page"
      className="min-h-screen bg-[#050505] text-white selection:bg-[#e83e27] selection:text-white flex flex-col"
    >
      {/* Minimalist 3-Zone Header */}
      <header className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-xl border-b border-white/10 py-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <a
            href={SITE_ROUTES.home.path}
            onClick={(e) => {
              if (isModifiedClick(e)) return;
              e.preventDefault();
              onBackToHome();
            }}
            className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-gray-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Back to home"
          >
            <ArrowLeft size={14} className="text-[#e83e27]" aria-hidden="true" />
            <span>Back</span>
          </a>

          <span className="font-display font-black text-sm tracking-tight text-white whitespace-nowrap shrink-0">
            Alt <span className="text-[#e83e27]">DOT</span> Creative
          </span>

          <a
            href="https://wa.me/8801310577702?text=Hello%20Alt%20DOT%20Creative%2C%20I%20would%20like%20to%20discuss%20a%20shoot."
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0"
          >
            Book a Shoot
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-12 pt-12 pb-20">
        {/* Minimalist Title Row */}
        <div className="flex items-end justify-between gap-4 pb-8 border-b border-white/10">
          <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white leading-none">
            Design Showcase<span className="text-[#e83e27]">.</span>
          </h1>
          <span className="font-mono text-xs text-gray-400 tabular-nums whitespace-nowrap shrink-0">
            {filteredItems.length} works
          </span>
        </div>

        {/* Clean Controls Bar */}
        <div className="py-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Collection Tabs */}
            <div
              role="tablist"
              aria-label="Collection view"
              className="inline-flex items-center gap-1 p-1 bg-[#0E0F12] border border-white/10 rounded-lg self-start"
            >
              {(
                [
                  { id: "All", label: "All", count: totalCount },
                  { id: "Top Picks", label: "Top Picks", count: topPicksCount },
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
                placeholder="Search..."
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

            {isFiltered && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-mono text-[#e83e27] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Media-First Editorial Masonry Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-24 space-y-4">
            <p className="text-sm text-gray-400">No designs found.</p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
            >
              Show All
            </button>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4 pt-2">
            {displayedItems.map((item, idx) => (
              <motion.figure
                key={item.id}
                id={`food-page-card-${item.id}`}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${item.title}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min((idx % 12) * 0.02, 0.18),
                }}
                onClick={() => setActiveItem(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveItem(item);
                  }
                }}
                className="group relative break-inside-avoid rounded-lg overflow-hidden bg-[#0E0F12] border border-white/[0.07] hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e83e27] transition-colors duration-300 cursor-zoom-in"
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
                        handleImageError(e, item.id, item.driveId, "w800")
                      }
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  )}

                  {/* Subtle video play badge only for video asset */}
                  {item.type === "video" && (
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/75 border border-white/20 text-white flex items-center justify-center">
                      <Play
                        size={12}
                        className="fill-white ml-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  )}

                  {/* Whisper-quiet hover caption only — unobstructed photography at rest */}
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <p className="font-display text-sm font-semibold text-white leading-snug truncate">
                      {item.title}
                    </p>
                  </figcaption>
                </div>
              </motion.figure>
            ))}
          </div>
        )}

        {/* Minimal Load More Controls */}
        {remainingToLoad > 0 && (
          <div className="flex items-center justify-center gap-3 pt-12">
            <button
              type="button"
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.min(prev + INITIAL_BATCH, filteredItems.length)
                )
              }
              className="px-7 py-3 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer"
            >
              Load More ({remainingToLoad})
            </button>

            <button
              type="button"
              onClick={() => setVisibleCount(filteredItems.length)}
              className="px-6 py-3 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
            >
              View All
            </button>
          </div>
        )}

        {/* Quiet Minimalist Inquiry Strip */}
        <section
          id="book-shoot"
          className="mt-20 pt-12 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Ready for your next shoot<span className="text-[#e83e27]">?</span>
          </h2>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://wa.me/8801310577702?text=Hello%20Alt%20DOT%20Creative%2C%20I%20want%20to%20discuss%20a%20shoot."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap"
            >
              <span>WhatsApp</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            {onNavigateToContact && (
              <a
                href={SITE_ROUTES.contact.path}
                onClick={(e) => {
                  if (isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigateToContact();
                }}
                className="inline-flex items-center space-x-2 px-5 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/15 text-xs font-mono uppercase tracking-wider transition-colors whitespace-nowrap"
              >
                <span>Contact Us</span>
              </a>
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
              href={SITE_ROUTES.home.path}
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

      {/* Cinema Minimalist Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              className="fixed top-5 right-5 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-[#e83e27] text-white transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Close"
            >
              <X size={18} aria-hidden="true" />
            </button>

            {/* Prev / Next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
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
                handleNext();
              }}
              className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/10 hover:bg-[#e83e27] text-white transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>

            {/* Image + Quiet Caption Bar */}
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl flex flex-col items-center gap-5"
            >
              {failedImages[activeItem.id] ? (
                <div className="w-full max-w-xl aspect-[4/3] rounded-md bg-[#121318] border border-white/10 flex flex-col items-center justify-center p-8 text-center">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#e83e27] mb-2">
                    {activeItem.category}
                  </span>
                  <span className="font-display font-bold text-lg text-white">
                    {activeItem.title}
                  </span>
                </div>
              ) : (
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  onError={(e) =>
                    handleImageError(e, activeItem.id, activeItem.driveId, "w1200")
                  }
                  className="max-h-[78vh] w-auto max-w-full object-contain rounded-md"
                />
              )}

              <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-display font-bold text-sm text-white truncate">
                    {activeItem.title}
                  </span>
                  <span className="text-gray-600" aria-hidden="true">
                    &middot;
                  </span>
                  <span className="font-mono text-gray-400 truncate">
                    {activeItem.category}
                  </span>
                </div>

                <div className="flex items-center gap-4 font-mono text-gray-400 shrink-0">
                  <span className="tabular-nums">
                    {activeIndex + 1} / {filteredItems.length}
                  </span>
                  <a
                    href={`https://drive.google.com/file/d/${activeItem.driveId}/view?usp=sharing`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>Drive</span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                  <a
                    href={`https://wa.me/8801310577702?text=${encodeURIComponent(
                      `Hello Alt DOT Creative! I loved "${activeItem.title}" and would like to book a similar shoot.`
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
