import { MessageSquare, Briefcase } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import CreativeBurst from "./CreativeBurst";
import { SITE_ROUTES, isModifiedClick } from "../routes";

interface HeroProps {
  onLearnMore: (sectionId: string) => void;
  onNavigateToService?: (serviceId: string) => void;
}

export default function Hero({
  onLearnMore,
  onNavigateToService,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#050505] flex flex-col justify-center overflow-hidden pt-24 transition-colors duration-300"
    >
      {/* Background atmosphere & kinetic typography */}
      <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
        {/* Rich dark overlay vignette specific to hero */}
        <div
          className="absolute inset-0 z-[1] bg-[#020202]/30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, rgba(3, 3, 3, 0.2) 20%, rgba(2, 2, 3, 0.9) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Modern minimal grid pattern */}
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]"
          style={{
            maskImage:
              "radial-gradient(circle at 50% 50%, white 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(circle at 50% 50%, white 40%, transparent 100%)",
          }}
          aria-hidden="true"
        />

        {/* Subtle static ambient radial highlight (avoids stacking duplicate blurred orbs over global backdrop) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(232,62,39,0.08),transparent_50%),radial-gradient(circle_at_75%_70%,rgba(59,130,246,0.05),transparent_52%)] pointer-events-none"
        />

        {/* Kinetic Typography Marquees: Only first primary group exposed; all cloned/looping tracks aria-hidden */}
        <div className="absolute inset-0 flex flex-col justify-around py-16 opacity-30 z-0">
          {/* Track 1: Moving Left */}
          <div className="overflow-hidden flex w-full">
            <motion.div
              className="flex whitespace-nowrap gap-12"
              animate={prefersReducedMotion ? undefined : { x: [0, "-50%"] }}
              transition={{ ease: "linear", duration: 32, repeat: Infinity }}
            >
              <div className="flex gap-12 pr-12 font-display font-black text-[12vw] tracking-widest text-white/5 uppercase select-none">
                <span>Innovation</span>
                <span className="text-brand-primary/20" aria-hidden="true">•</span>
                <span>Marketing</span>
                <span className="text-brand-primary/20" aria-hidden="true">•</span>
                <span>Communication</span>
                <span className="text-brand-primary/20" aria-hidden="true">•</span>
              </div>
              <div
                aria-hidden="true"
                className="flex gap-12 pr-12 font-display font-black text-[12vw] tracking-widest text-white/5 uppercase select-none"
              >
                <span>Innovation</span>
                <span className="text-brand-primary/20">•</span>
                <span>Marketing</span>
                <span className="text-brand-primary/20">•</span>
                <span>Communication</span>
                <span className="text-brand-primary/20">•</span>
              </div>
            </motion.div>
          </div>

          {/* Track 2: Moving Right (Cloned visual track) */}
          <div className="overflow-hidden flex w-full" aria-hidden="true">
            <motion.div
              className="flex whitespace-nowrap gap-12"
              animate={prefersReducedMotion ? undefined : { x: ["-50%", "0%"] }}
              transition={{ ease: "linear", duration: 38, repeat: Infinity }}
            >
              <div className="flex gap-12 pr-12 font-display font-black text-[12vw] tracking-widest text-white/5 uppercase select-none">
                <span>Marketing</span>
                <span className="text-brand-primary/20">•</span>
                <span>Communication</span>
                <span className="text-brand-primary/20">•</span>
                <span>Innovation</span>
                <span className="text-brand-primary/20">•</span>
              </div>
              <div className="flex gap-12 pr-12 font-display font-black text-[12vw] tracking-widest text-white/5 uppercase select-none">
                <span>Marketing</span>
                <span className="text-brand-primary/20">•</span>
                <span>Communication</span>
                <span className="text-brand-primary/20">•</span>
                <span>Innovation</span>
                <span className="text-brand-primary/20">•</span>
              </div>
            </motion.div>
          </div>

          {/* Track 3: Moving Left (Cloned visual track) */}
          <div className="overflow-hidden flex w-full" aria-hidden="true">
            <motion.div
              className="flex whitespace-nowrap gap-12"
              animate={prefersReducedMotion ? undefined : { x: [0, "-50%"] }}
              transition={{ ease: "linear", duration: 28, repeat: Infinity }}
            >
              <div className="flex gap-12 pr-12 font-display font-black text-[12vw] tracking-widest text-white/5 uppercase select-none">
                <span>Communication</span>
                <span className="text-brand-primary/20">•</span>
                <span>Innovation</span>
                <span className="text-brand-primary/20">•</span>
                <span>Marketing</span>
                <span className="text-brand-primary/20">•</span>
              </div>
              <div className="flex gap-12 pr-12 font-display font-black text-[12vw] tracking-widest text-white/5 uppercase select-none">
                <span>Communication</span>
                <span className="text-brand-primary/20">•</span>
                <span>Innovation</span>
                <span className="text-brand-primary/20">•</span>
                <span>Marketing</span>
                <span className="text-brand-primary/20">•</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Vignette & Contrast Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full py-16 flex flex-col justify-between min-h-[calc(100vh-6rem)]">
        {/* Core Editorial Headlines */}
        <div className="my-auto py-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
            {/* Left Column: Static Crawlable H1, Editorial Sub-Headline, Entity Summary & CTAs */}
            <div className="lg:col-span-7 space-y-6 w-full -translate-y-[10px]">
              <h1
                id="hero-title"
                className="hero-fade-slide font-display font-black tracking-tight text-white leading-[1.06] text-4xl sm:text-5xl md:text-6xl lg:text-[64px]"
              >
                <span className="block">Welcome to </span>
                <span className="block">
                  Alt <span className="text-brand-primary">DOT</span> Creative
                </span>
              </h1>

              <h2
                id="hero-subheadline"
                className="hero-fade-slide-delay-1 font-display font-light tracking-normal text-gray-100 leading-snug text-xl sm:text-2xl md:text-3xl"
              >
                <span className="block font-light">Big-Brand Minds. </span>
                <span className="block font-light">
                  Next-Gen Video &amp; Creative Studio.
                </span>
              </h2>

              {/* Crawlable Authentic Entity Summary */}
              <p
                id="hero-entity-summary"
                className="hero-fade-slide-delay-1 font-montserrat text-base sm:text-lg text-gray-300 font-light max-w-2xl leading-relaxed"
              >
                Alt DOT Creative is Dhaka&rsquo;s fast-rising video, brand, and
                experiential studio. Built by creative minds behind standout
                work for bKash, Honda, Sheba, Asix, and Government projects, we
                scale ambitious local and global brands.
              </p>

              {/* Responsive CTAs */}
              <div className="hero-fade-slide-delay-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-2">
                <a
                  id="hero-cta-projects"
                  href={SITE_ROUTES.projects.path}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    onLearnMore("projects");
                  }}
                  className="btn-liquid-glass-primary group flex items-center justify-center space-x-3 text-sm font-semibold transition-all duration-200 rounded-full cursor-pointer px-8 py-4 shadow-md hover:shadow-lg hover:scale-[1.03] active:scale-[0.97] whitespace-nowrap shrink-0"
                >
                  <Briefcase size={16} aria-hidden="true" />
                  <span>Explore Case Studies</span>
                </a>
                <a
                  id="hero-cta-contact"
                  href={SITE_ROUTES.contact.path}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    onLearnMore("contact");
                  }}
                  className="btn-liquid-glass group flex items-center justify-center space-x-3 text-white text-sm font-semibold px-8 py-4 transition-all duration-200 rounded-full cursor-pointer shadow-sm hover:shadow-md hover:scale-[1.03] active:scale-[0.97] whitespace-nowrap shrink-0"
                >
                  <MessageSquare size={16} aria-hidden="true" />
                  <span>Start a Partnership</span>
                </a>
              </div>
            </div>

            {/* Right Column: Creative Brain Launching Core Services */}
            <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
              <CreativeBurst onSelectServiceCard={onNavigateToService} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
