import { useState, useEffect, useRef } from "react";
import { Client } from "../types";

const CLIENTS_DATA: Client[] = [
  {
    id: "bkash",
    name: "bKash Limited",
    logoText: "bKash",
    industry: "Fintech & MFS",
    bgImage: "https://lh3.googleusercontent.com/d/18hYVE2ZOQ9ZM3Vd5tOEOQVKjGVTeus6P",
  },
  {
    id: "honda",
    name: "Honda Bangladesh",
    logoText: "Honda",
    industry: "Automotive",
    bgImage: "https://lh3.googleusercontent.com/d/158HYjtU3n0hdgBARyGppp4ZYS02PzpyW",
  },
  {
    id: "sheba",
    name: "Sheba Platform",
    logoText: "Sheba.xyz",
    industry: "Service Tech",
    bgImage: "https://lh3.googleusercontent.com/d/1wjHZAJ9Q8_zuWqQY3DRm_FyAVvs-QX3N",
  },
  {
    id: "asix-bangladesh",
    name: "Asix Bangladesh",
    logoText: "ASIX",
    industry: "Sustainable Lifestyle",
    bgImage: "/assets/asix-bangladesh-logo.png",
  },
  {
    id: "gov-projects-bd",
    name: "Popular Government Projects",
    logoText: "Govt. Projects",
    industry: "Public Sector",
    bgImage: "/assets/government-seal-bd.svg",
  },
];

const CLONED_MARQUEE_REPEATS: Client[] = [...CLIENTS_DATA, ...CLIENTS_DATA];
const FULL_CLONED_TRACK: Client[] = [
  ...CLIENTS_DATA,
  ...CLIENTS_DATA,
  ...CLIENTS_DATA,
];

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  label: string;
}

function AnimatedCounter({
  end,
  duration = 1400,
  suffix = "",
  label,
}: AnimatedCounterProps) {
  // Always initialize with the true value so non-JS crawlers & SSR snapshots never index "0"
  const [displayCount, setDisplayCount] = useState<number>(end);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  const formattedFinal = `${end.toLocaleString("en-US")}${suffix}`;
  const formattedDisplay = `${displayCount.toLocaleString("en-US")}${suffix}`;

  useEffect(() => {
    let animationFrameId: number;
    let observer: IntersectionObserver;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      !prefersReducedMotion &&
      typeof window !== "undefined" &&
      "IntersectionObserver" in window
    ) {
      observer = new IntersectionObserver(
        (entries) => {
          const [entry] = entries;
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const startValue = Math.max(1, Math.round(end * 0.35));
            const startTime = performance.now();

            const animate = (timestamp: number) => {
              const elapsed = timestamp - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easeProgress = 1 - Math.pow(1 - progress, 3);
              const currentCount = Math.round(
                startValue + easeProgress * (end - startValue)
              );

              setDisplayCount(currentCount);

              if (progress < 1) {
                animationFrameId = requestAnimationFrame(animate);
              } else {
                setDisplayCount(end);
              }
            };

            animationFrameId = requestAnimationFrame(animate);
          }
        },
        { threshold: 0.2 }
      );

      if (elementRef.current) {
        observer.observe(elementRef.current);
      }
    }

    return () => {
      if (observer) observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [end, duration]);

  return (
    <span
      ref={elementRef}
      aria-label={`${formattedFinal} ${label}`}
      className="inline-block tabular-nums font-display font-black text-5xl"
    >
      <span aria-hidden="true">{formattedDisplay}</span>
      <span className="sr-only">{formattedFinal}</span>
    </span>
  );
}

export default function Clients() {
  return (
    <section
      id="clients"
      className="py-24 bg-transparent text-black dark:text-white overflow-hidden relative border-t border-gray-100 dark:border-white/10 transition-colors duration-400"
    >
      {/* Soft color highlights */}
      <div
        className="absolute inset-0 z-0 bg-gradient-to-b from-[#FAFAF9] via-[#FAF7F2] to-[#FAFAF9] dark:from-[#050505] dark:via-[#08080A] dark:to-[#050505] opacity-50"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-xs text-[#e83e27] uppercase font-bold tracking-widest block">
            Collective Specialist Pedigree
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-white leading-tight">
            Brands &amp; Initiatives Shaped by Our Minds
            <span className="text-[#e83e27]">.</span>
          </h2>
          <p className="font-sans text-gray-500 dark:text-gray-400 text-sm sm:text-base font-light max-w-2xl leading-relaxed">
            Alt DOT Creative is a rising creative powerhouse—driven by
            specialists who have individually crafted widely popular work across
            Bangladesh&apos;s leading brands and national initiatives.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Marquee: Only the first 5-brand primary list is exposed semantically; all cloned tracks aria-hidden */}
      <div className="relative w-full overflow-hidden bg-gray-50/80 dark:bg-[#121212]/30 border-y border-gray-150 dark:border-white/10 py-10 mb-16 select-none transition-colors duration-300">
        {/* Shadow Overlays to hide edge clips */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#FAFAF9] dark:from-[#050505] to-transparent z-15 pointer-events-none transition-all"
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#FAFAF9] dark:from-[#050505] to-transparent z-15 pointer-events-none transition-all"
          aria-hidden="true"
        />

        <div className="flex w-[200%] animate-infinite-scroll hover:[animation-play-state:paused] whitespace-nowrap">
          {/* First half: Primary exposed list + visual repeat clones hidden from crawlers */}
          <div className="flex justify-around items-center w-1/2 min-w-max space-x-12 px-6">
            {CLIENTS_DATA.map((client) => (
              <div
                key={`${client.id}-marquee-primary`}
                className="flex items-center justify-center bg-white dark:bg-white border border-gray-200 dark:border-gray-100/20 px-6 py-3 hover:bg-[#e83e27]/5 hover:border-[#e83e27]/40 hover:shadow-md transition-all duration-300 h-16 w-40 rounded-md shadow-xs"
              >
                {client.bgImage ? (
                  <img
                    src={client.bgImage}
                    alt={client.name}
                    loading="lazy"
                    className="h-10 w-auto object-contain max-w-full"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="font-display font-semibold text-xs tracking-widest text-black uppercase">
                    {client.logoText}
                  </span>
                )}
              </div>
            ))}

            {/* Visual filler repeats inside first half (hidden from crawlers/screen readers) */}
            <div className="flex items-center space-x-12" aria-hidden="true">
              {CLONED_MARQUEE_REPEATS.map((client, idx) => (
                <div
                  key={`${client.id}-marquee-clone1-${idx}`}
                  className="flex items-center justify-center bg-white dark:bg-white border border-gray-200 dark:border-gray-100/20 px-6 py-3 hover:bg-[#e83e27]/5 hover:border-[#e83e27]/40 hover:shadow-md transition-all duration-300 h-16 w-40 rounded-md shadow-xs"
                >
                  {client.bgImage ? (
                    <img
                      src={client.bgImage}
                      alt=""
                      loading="lazy"
                      className="h-10 w-auto object-contain max-w-full"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="font-display font-semibold text-xs tracking-widest text-black uppercase">
                      {client.logoText}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Second duplicate loop track (completely hidden from crawlers/screen readers) */}
          <div
            className="flex justify-around items-center w-1/2 min-w-max space-x-12 px-6"
            aria-hidden="true"
          >
            {FULL_CLONED_TRACK.map((client, idx) => (
              <div
                key={`${client.id}-marquee-clone2-${idx}`}
                className="flex items-center justify-center bg-white dark:bg-white border border-gray-200 dark:border-gray-100/20 px-6 py-3 hover:bg-[#e83e27]/5 hover:border-[#e83e27]/40 hover:shadow-md transition-all duration-300 h-16 w-40 rounded-md shadow-xs"
              >
                {client.bgImage ? (
                  <img
                    src={client.bgImage}
                    alt=""
                    loading="lazy"
                    className="h-10 w-auto object-contain max-w-full"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span className="font-display font-semibold text-xs tracking-widest text-black uppercase">
                    {client.logoText}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Structured Responsive Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {CLIENTS_DATA.map((client) => (
            <div
              key={client.id}
              id={`client-card-${client.id}`}
              className="relative overflow-hidden bg-white dark:bg-[#0E0F12] border border-gray-150 dark:border-white/10 p-5 sm:p-6 flex flex-col justify-end aspect-[4/3] group hover:border-[#e83e27] dark:hover:border-[#e83e27] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              {/* Brand-specific Background Image */}
              {client.bgImage && (
                <div
                  className="absolute inset-x-5 sm:inset-x-6 top-5 sm:top-6 bottom-14 sm:bottom-16 bg-contain bg-no-repeat bg-center scale-100 group-hover:scale-105 transition-transform duration-700 opacity-95 pointer-events-none z-0"
                  style={{
                    backgroundImage: `url(${client.bgImage})`,
                  }}
                  aria-hidden="true"
                />
              )}

              <div className="relative z-10 mt-auto">
                <p className="font-sans text-[11px] sm:text-xs text-gray-800 dark:text-gray-200 font-semibold tracking-wide leading-snug">
                  {client.name}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Crawlable Metric Counter Segment: 120+, 100%, 2,500+ with honest framing, spacing & aria-label */}
        <div className="mt-20 border-t border-gray-200 dark:border-white/10 pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center md:text-left transition-colors font-sans">
          <div className="space-y-2">
            <div className="flex flex-col space-y-2">
              <span className="text-[#e83e27] block">
                <AnimatedCounter
                  end={120}
                  suffix="+"
                  duration={1400}
                  label="Campaigns & Projects Shaped by Our Minds"
                />{" "}
              </span>
              <span className="font-mono text-xs tracking-wider text-black dark:text-white uppercase block font-bold">
                Campaigns &amp; Projects Shaped by Our Minds
              </span>
            </div>
            <p className="font-sans text-xs text-gray-500 dark:text-gray-400 font-light">
              Collective individual experience across fintech, automotive,
              service-tech, and national public initiatives.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex flex-col space-y-2">
              <span className="text-black dark:text-white block">
                <AnimatedCounter
                  end={100}
                  suffix="%"
                  duration={1400}
                  label="Senior Talent Craft & Zero Agency Fluff"
                />{" "}
              </span>
              <span className="font-mono text-xs tracking-wider text-black dark:text-white uppercase block font-bold">
                Senior Talent Craft &amp; Zero Agency Fluff
              </span>
            </div>
            <p className="font-sans text-xs text-gray-500 dark:text-gray-400 font-light">
              Direct collaboration with our core creative specialists—no bloated
              layers or hidden agency markups.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex flex-col space-y-2">
              <span className="text-black dark:text-white block">
                <AnimatedCounter
                  end={2500}
                  suffix="+"
                  duration={1600}
                  label="Commercial Videos, Stills & Brand Assets Crafted"
                />{" "}
              </span>
              <span className="font-mono text-xs tracking-wider text-black dark:text-white uppercase block font-bold">
                Commercial Videos, Stills &amp; Brand Assets Crafted
              </span>
            </div>
            <p className="font-sans text-xs text-gray-500 dark:text-gray-400 font-light">
              High-retention reels, commercial films, Food Work gastronomy
              photography, and brand identity visuals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
