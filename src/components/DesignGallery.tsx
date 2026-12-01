import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  FOOD_WORK_ITEMS,
  TOP_PICK_ITEMS,
  FoodWorkItem,
} from "../data/foodWorkData";

interface DesignGalleryProps {
  onOpenFoodWork?: () => void;
  onOpenPortfolio?: () => void;
}

const AUTO_SLIDE_MS = 2000;

export default function DesignGallery({
  onOpenFoodWork,
  onOpenPortfolio,
}: DesignGalleryProps) {
  const prefersReducedMotion = useReducedMotion();

  const featuredDesigns: FoodWorkItem[] = TOP_PICK_ITEMS;
  const totalSlides = featuredDesigns.length;
  const totalArchiveCount = FOOD_WORK_ITEMS.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<FoodWorkItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [viewportWidth, setViewportWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  // Pointer swipe tracking
  const swipeStartX = useRef<number | null>(null);
  const swipeStartY = useRef<number | null>(null);
  const didSwipe = useRef(false);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const isRunning =
    !isHoverPaused &&
    !lightboxItem &&
    !prefersReducedMotion &&
    totalSlides > 1;

  // Smooth 2-second one-by-one automatic progression
  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTO_SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [isRunning, activeIndex, totalSlides]);

  // Lightbox keyboard controls & body scroll lock
  useEffect(() => {
    if (!lightboxItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      } else if (e.key === "ArrowRight") {
        const currentIdx = featuredDesigns.findIndex(
          (i) => i.id === lightboxItem.id
        );
        const nextIdx = (currentIdx + 1) % totalSlides;
        setActiveIndex(nextIdx);
        setLightboxItem(featuredDesigns[nextIdx]);
      } else if (e.key === "ArrowLeft") {
        const currentIdx = featuredDesigns.findIndex(
          (i) => i.id === lightboxItem.id
        );
        const prevIdx = (currentIdx - 1 + totalSlides) % totalSlides;
        setActiveIndex(prevIdx);
        setLightboxItem(featuredDesigns[prevIdx]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxItem, featuredDesigns, totalSlides]);

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = e.clientX;
    swipeStartY.current = e.clientY;
    didSwipe.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null || swipeStartY.current === null) return;
    const dx = e.clientX - swipeStartX.current;
    const dy = e.clientY - swipeStartY.current;
    swipeStartX.current = null;
    swipeStartY.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didSwipe.current = true;
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  // Responsive 3D coverflow geometry
  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

  const getCardStyle = (offset: number) => {
    const absOffset = Math.abs(offset);
    const sign = offset >= 0 ? 1 : -1;

    if (absOffset === 0) {
      return {
        x: 0,
        scale: 1,
        rotateY: 0,
        opacity: 1,
        zIndex: 30,
      };
    }

    if (absOffset === 1) {
      const xDist = isMobile ? 148 : isTablet ? 235 : 310;
      return {
        x: sign * xDist,
        scale: isMobile ? 0.84 : 0.85,
        rotateY: prefersReducedMotion ? 0 : sign * (isMobile ? -16 : -24),
        opacity: isMobile ? 0.44 : 0.64,
        zIndex: 20,
      };
    }

    if (absOffset === 2) {
      const xDist = isMobile ? 250 : isTablet ? 405 : 545;
      return {
        x: sign * xDist,
        scale: 0.7,
        rotateY: prefersReducedMotion ? 0 : sign * -34,
        opacity: isMobile ? 0 : isTablet ? 0.16 : 0.26,
        zIndex: 10,
      };
    }

    // Smooth entry/exit staging just outside the flanks
    const exitDist = isMobile ? 310 : isTablet ? 520 : 710;
    return {
      x: sign * exitDist,
      scale: 0.58,
      rotateY: prefersReducedMotion ? 0 : sign * -42,
      opacity: 0,
      zIndex: 1,
    };
  };

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement>,
    itemId: string,
    driveId: string
  ) => {
    const img = e.currentTarget;
    const fallbackUrl = `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`;
    if (img.src !== fallbackUrl) {
      img.src = fallbackUrl;
    } else {
      setFailedImages((prev) => (prev[itemId] ? prev : { ...prev, [itemId]: true }));
    }
  };

  // Keep only the active window (±3 around activeIndex) mounted for buttery 60fps transitions across 18 slides
  const visibleWindow = featuredDesigns
    .map((item, index) => {
      let offset = index - activeIndex;
      if (offset > totalSlides / 2) offset -= totalSlides;
      if (offset < -totalSlides / 2) offset += totalSlides;
      return { item, index, offset };
    })
    .filter(({ offset }) => Math.abs(offset) <= 3);

  return (
    <div
      id="design-gallery"
      aria-label="Design Gallery Showcase"
      className="mt-20 pt-20 border-t border-gray-200 dark:border-white/10"
    >
      {/* Editorial Section Header */}
      <div className="flex items-end justify-between gap-6 mb-8">
        <div className="space-y-2">
          <span className="font-mono text-xs text-brand-primary uppercase font-bold tracking-widest block">
            Visual Craft
          </span>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-black dark:text-white leading-none">
            Design Gallery<span className="text-brand-primary">.</span>
          </h3>
        </div>

        {/* Clean Tabular Counter */}
        <div
          className="font-mono text-xs tracking-widest uppercase text-gray-500 dark:text-gray-400 tabular-nums shrink-0"
          aria-live="polite"
        >
          <span className="text-black dark:text-white font-bold text-sm">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <span className="mx-1.5 text-gray-400 dark:text-gray-600">/</span>
          <span>{String(totalSlides).padStart(2, "0")}</span>
        </div>
      </div>

      {/* 3D Editorial Coverflow Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured Food Work Designs"
        tabIndex={0}
        onKeyDown={handleStageKeyDown}
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative w-full overflow-hidden rounded-2xl bg-[#07080A] border border-gray-200/80 dark:border-white/10 py-10 sm:py-14 px-4 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e83e27]"
      >
        {/* Subtle Editorial Radial Backdrop Accent */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 52% 48% at 50% 50%, rgba(232,62,39,0.14) 0%, rgba(14,15,18,0.4) 52%, rgba(7,8,10,0.98) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Subtle Architectural Center Horizon Line */}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
          aria-hidden="true"
        />

        {/* Coverflow Perspective Track */}
        <div
          className="relative mx-auto flex items-center justify-center h-[390px] sm:h-[465px] md:h-[515px]"
          style={{ perspective: "1400px" }}
        >
          {visibleWindow.map(({ item, index, offset }) => {
            const isActive = offset === 0;
            const isInteractive =
              Math.abs(offset) <= 1 || (!isMobile && Math.abs(offset) === 2);
            const cardTransform = getCardStyle(offset);

            return (
              <motion.article
                key={item.id}
                aria-hidden={!isActive}
                role={isActive ? "button" : undefined}
                tabIndex={isActive ? 0 : -1}
                aria-label={isActive ? `Inspect ${item.title}` : undefined}
                initial={{
                  x: cardTransform.x,
                  scale: cardTransform.scale,
                  rotateY: cardTransform.rotateY,
                  opacity: 0,
                  zIndex: cardTransform.zIndex,
                }}
                animate={{
                  x: cardTransform.x,
                  scale: cardTransform.scale,
                  rotateY: cardTransform.rotateY,
                  opacity: cardTransform.opacity,
                  zIndex: cardTransform.zIndex,
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.2 }
                    : {
                        type: "spring",
                        stiffness: 245,
                        damping: 28,
                        mass: 0.85,
                      }
                }
                onKeyDown={(e) => {
                  if (isActive && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setLightboxItem(item);
                  }
                }}
                onClick={() => {
                  if (didSwipe.current) {
                    didSwipe.current = false;
                    return;
                  }
                  if (isActive) {
                    setLightboxItem(item);
                  } else if (isInteractive) {
                    goToSlide(index);
                  }
                }}
                style={{
                  transformStyle: "preserve-3d",
                  pointerEvents: isInteractive ? "auto" : "none",
                }}
                className={`group absolute w-[268px] sm:w-[332px] md:w-[376px] aspect-[4/5] rounded-xl overflow-hidden bg-[#0E0F12] border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e83e27] ${
                  isActive
                    ? "border-[#e83e27]/70 shadow-[0_28px_70px_-12px_rgba(0,0,0,0.9),0_0_48px_-14px_rgba(232,62,39,0.45)] cursor-zoom-in"
                    : "border-white/10 hover:border-white/30 shadow-[0_18px_40px_rgba(0,0,0,0.7)] cursor-pointer"
                }`}
              >
                {/* Photograph Layer */}
                {failedImages[item.id] ? (
                  <div className="w-full h-full bg-gradient-to-br from-[#16181E] via-[#0D0E12] to-[#1A1010] flex flex-col items-center justify-center p-6 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#e83e27] mb-2">
                      {item.category}
                    </span>
                    <span className="font-display font-bold text-base text-white/80">
                      {item.title}
                    </span>
                  </div>
                ) : (
                  <img
                    src={item.imageUrl}
                    alt={`${item.title} — ${item.category} studio still by Alt DOT Creative`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={(e) => handleImageError(e, item.id, item.driveId)}
                    className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                      isActive
                        ? "group-hover:scale-[1.04]"
                        : "grayscale-[16%] group-hover:grayscale-0"
                    }`}
                  />
                )}

                {/* Top Subtle Index & Inspect Cue */}
                <div className="absolute top-3.5 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
                  <span
                    className={`font-mono text-[11px] font-bold tracking-widest tabular-nums drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)] ${
                      isActive ? "text-[#e83e27]" : "text-white/65"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {isActive && (
                    <span className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Expand size={13} aria-hidden="true" />
                    </span>
                  )}
                </div>

                {/* Measured Bottom Contrast Scrim */}
                <div
                  className={`absolute inset-x-0 bottom-0 transition-opacity duration-300 ${
                    isActive
                      ? "h-[54%] bg-gradient-to-t from-black/95 via-black/60 to-transparent opacity-100"
                      : "h-[45%] bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-90"
                  }`}
                  aria-hidden="true"
                />

                {/* Editorial Unboxed Caption */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 flex flex-col justify-end">
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#e83e27] font-bold mb-1 truncate">
                    {item.category}
                  </p>
                  <h4
                    className={`font-display font-extrabold tracking-tight text-white leading-tight ${
                      isActive
                        ? "text-lg sm:text-xl"
                        : "text-sm sm:text-base text-white/85"
                    }`}
                  >
                    {item.title}
                  </h4>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Left / Right Floating Arrows inside Stage (compact on mobile, full on desktop) */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous design"
          className="flex absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/70 hover:bg-[#e83e27] text-white border border-white/15 hover:border-[#e83e27] backdrop-blur-md items-center justify-center transition-all duration-200 cursor-pointer active:scale-95"
        >
          <ChevronLeft size={18} className="sm:w-5 sm:h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next design"
          className="flex absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/70 hover:bg-[#e83e27] text-white border border-white/15 hover:border-[#e83e27] backdrop-blur-md items-center justify-center transition-all duration-200 cursor-pointer active:scale-95"
        >
          <ChevronRight size={18} className="sm:w-5 sm:h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Clean Portfolio & Design Archive CTAs */}
      {(onOpenPortfolio || onOpenFoodWork) && (
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          {onOpenPortfolio && (
            <a
              id="gallery-see-portfolio-cta"
              href="/portfolio"
              onClick={(e) => {
                if (
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button !== 0
                ) {
                  return;
                }
                e.preventDefault();
                onOpenPortfolio();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-3.5 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-widest uppercase transition-all duration-200 shadow-[0_10px_28px_-8px_rgba(232,62,39,0.55)] hover:shadow-[0_14px_32px_-6px_rgba(232,62,39,0.7)] active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              <span>See Portfolio</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}

          {onOpenFoodWork && (
            <a
              id="see-more-designs-cta"
              href="/portfolio"
              onClick={(e) => {
                if (
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button !== 0
                ) {
                  return;
                }
                e.preventDefault();
                onOpenFoodWork();
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-7 py-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/15 text-xs font-bold tracking-widest uppercase transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap"
            >
              <span>See More Designs</span>
              <span className="font-mono text-[11px] text-white/75 tabular-nums">
                ({totalArchiveCount})
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {/* Quick Lightbox Preview Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] bg-[#0B0C0F] border border-white/15 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close design preview"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/75 hover:bg-[#e83e27] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
              </button>

              {/* High-Res Visual Frame */}
              <div className="md:col-span-7 relative bg-black flex items-center justify-center max-h-[52vh] md:max-h-[86vh] overflow-hidden">
                {failedImages[lightboxItem.id] ? (
                  <div className="w-full h-72 md:h-full bg-[#121318] flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#e83e27] mb-2">
                      {lightboxItem.category}
                    </span>
                    <span className="font-display font-bold text-lg text-white">
                      {lightboxItem.title}
                    </span>
                  </div>
                ) : (
                  <img
                    src={lightboxItem.imageUrl}
                    alt={lightboxItem.title}
                    referrerPolicy="no-referrer"
                    onError={(e) =>
                      handleImageError(e, lightboxItem.id, lightboxItem.driveId)
                    }
                    className="w-full h-full object-contain"
                  />
                )}

                {/* Lightbox Prev / Next */}
                <button
                  type="button"
                  onClick={() => {
                    const idx = featuredDesigns.findIndex(
                      (i) => i.id === lightboxItem.id
                    );
                    const prevIdx = (idx - 1 + totalSlides) % totalSlides;
                    setActiveIndex(prevIdx);
                    setLightboxItem(featuredDesigns[prevIdx]);
                  }}
                  aria-label="Previous featured design"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#e83e27] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = featuredDesigns.findIndex(
                      (i) => i.id === lightboxItem.id
                    );
                    const nextIdx = (idx + 1) % totalSlides;
                    setActiveIndex(nextIdx);
                    setLightboxItem(featuredDesigns[nextIdx]);
                  }}
                  aria-label="Next featured design"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-[#e83e27] text-white border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>

              {/* Editorial Info Panel */}
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gray-400">
                      <span className="text-[#e83e27] font-bold">
                        {lightboxItem.category}
                      </span>
                      <span className="mx-1.5 text-white/30">&middot;</span>
                      <span>{lightboxItem.dishType}</span>
                    </p>
                    <h4 className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                      {lightboxItem.title}
                    </h4>
                  </div>

                  <p className="font-sans text-sm text-gray-300 font-light leading-relaxed">
                    {lightboxItem.description}
                  </p>

                  <div className="pt-4 border-t border-white/10 space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-gray-400 block">
                      Studio Lighting &amp; Styling Notes
                    </span>
                    <p className="font-sans text-xs text-gray-300 font-light leading-relaxed">
                      {lightboxItem.stylingNotes}
                    </p>
                  </div>
                </div>

                {/* Lightbox CTAs */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
                  {onOpenFoodWork && (
                    <a
                      href="/portfolio"
                      onClick={(e) => {
                        if (
                          e.metaKey ||
                          e.ctrlKey ||
                          e.shiftKey ||
                          e.altKey ||
                          e.button !== 0
                        ) {
                          return;
                        }
                        e.preventDefault();
                        setLightboxItem(null);
                        onOpenFoodWork();
                      }}
                      className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
                    >
                      <span>See All {totalArchiveCount} Designs</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={`https://wa.me/8801310577702?text=${encodeURIComponent(
                      `Hi Alt DOT Creative, I loved "${lightboxItem.title}" from your Design Gallery and would like to discuss a food/product visual shoot.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/15 text-xs font-bold tracking-wider uppercase transition-colors"
                  >
                    <span>Book Similar Shoot</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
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
