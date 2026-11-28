import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from "motion/react";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Clients from "./components/Clients";
import Values from "./components/Values";
import Faq from "./components/Faq";
import Leaders from "./components/Leaders";
import Footer from "./components/Footer";
import FoodWorkPage from "./components/FoodWorkPage";
import {
  SITE_ROUTES,
  NAVBAR_ROUTE_IDS,
  resolveRouteFromLocation,
  buildRouteUrl,
  type HomeSectionId,
  type AppRouteId,
} from "./routes";

function syncHeadMetadata(title: string, description: string, canonicalPath: string) {
  if (typeof document === "undefined") return;

  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute("content", content);
  };

  const canonicalUrl =
    typeof window !== "undefined" && window.location.origin
      ? `${window.location.origin}${canonicalPath}`
      : `https://www.altdotcreative.com${canonicalPath}`;

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute("href", canonicalUrl);
  }
}

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const initialRoute: AppRouteId =
    typeof window !== "undefined"
      ? resolveRouteFromLocation(window.location.pathname, window.location.hash)
      : "home";

  const [currentPage, setCurrentPage] = useState<'home' | 'food-work'>(
    initialRoute === "food-work" ? "food-work" : "home"
  );
  const [activeSection, setActiveSection] = useState<HomeSectionId>(
    initialRoute === "food-work" ? "home" : initialRoute
  );
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<{ title: string; timestamp: number } | null>(null);
  const [highlightedServiceId, setHighlightedServiceId] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const navTimerRef = useRef<number | null>(null);
  const scrollLockTimerRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const whatsAppRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
      if (navTimerRef.current) {
        window.clearTimeout(navTimerRef.current);
      }
      if (scrollLockTimerRef.current) {
        window.clearTimeout(scrollLockTimerRef.current);
      }
    };
  }, []);

  const lockScrollSyncBriefly = useCallback((ms = 750) => {
    isProgrammaticScrollRef.current = true;
    if (scrollLockTimerRef.current) {
      window.clearTimeout(scrollLockTimerRef.current);
    }
    scrollLockTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, ms);
  }, []);

  const scrollToSectionElement = useCallback(
    (sectionId: HomeSectionId, behavior: ScrollBehavior = "smooth") => {
      lockScrollSyncBriefly(behavior === "smooth" ? 800 : 250);
      if (sectionId === "home") {
        window.scrollTo({ top: 0, behavior });
        setActiveSection("home");
        return;
      }
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 90;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = Math.max(0, elementPosition - headerOffset);
        window.scrollTo({
          top: offsetPosition,
          behavior,
        });
        setActiveSection(sectionId);
      }
    },
    [lockScrollSyncBriefly]
  );

  // Dismiss WhatsApp popup on Escape key or outside click
  useEffect(() => {
    if (!isWhatsAppOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsWhatsAppOpen(false);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      if (whatsAppRef.current && !whatsAppRef.current.contains(e.target as Node)) {
        setIsWhatsAppOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isWhatsAppOpen]);

  // Force dark mode to be active at all times for a premium aesthetic
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  // Scroll to target section on initial direct URL visit (e.g. /services, /projects, /contact-us)
  // Smoothly redirects unknown/mistyped paths to / while preserving marketing/UTM query parameters
  useEffect(() => {
    const route = resolveRouteFromLocation(
      window.location.pathname,
      window.location.hash
    );
    const canonicalPath = SITE_ROUTES[route].path;
    if (window.location.pathname !== canonicalPath || window.location.hash) {
      window.history.replaceState(
        { route },
        "",
        buildRouteUrl(canonicalPath, window.location.search)
      );
    }

    if (route !== "home" && route !== "food-work") {
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      requestAnimationFrame(() => {
        scrollToSectionElement(route, "auto");
        navTimerRef.current = window.setTimeout(() => {
          scrollToSectionElement(route, "auto");
        }, 160);
      });
    }
  }, [scrollToSectionElement]);

  // Listen to browser Back/Forward (popstate) and hash changes for all distinct URL routes
  useEffect(() => {
    const handleRouteSync = () => {
      const route = resolveRouteFromLocation(
        window.location.pathname,
        window.location.hash
      );
      const canonicalPath = SITE_ROUTES[route].path;
      if (window.location.pathname !== canonicalPath || window.location.hash) {
        window.history.replaceState(
          { route },
          "",
          buildRouteUrl(canonicalPath, window.location.search)
        );
      }

      if (route === "food-work") {
        setCurrentPage("food-work");
        window.scrollTo({ top: 0, behavior: "auto" });
      } else {
        setCurrentPage("home");
        setActiveSection(route);
        if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
        navTimerRef.current = window.setTimeout(() => {
          scrollToSectionElement(route, "smooth");
        }, 110);
      }
    };

    window.addEventListener("hashchange", handleRouteSync);
    window.addEventListener("popstate", handleRouteSync);
    return () => {
      window.removeEventListener("hashchange", handleRouteSync);
      window.removeEventListener("popstate", handleRouteSync);
    };
  }, [scrollToSectionElement]);

  // Track active scroll sections with rAF throttling + bottom-of-page Contact detection
  useEffect(() => {
    if (currentPage !== "home") return;

    let rafId: number | null = null;

    const updateActiveFromScroll = () => {
      rafId = null;
      if (isProgrammaticScrollRef.current) return;

      const headerHeight = 110;
      let currentSection: HomeSectionId = "home";

      const isAtPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;

      if (window.scrollY < 80) {
        currentSection = "home";
      } else if (isAtPageBottom) {
        currentSection = "contact";
      } else {
        for (const sectionId of NAVBAR_ROUTE_IDS) {
          const element = document.getElementById(sectionId);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= headerHeight + 20 && rect.bottom > headerHeight + 20) {
              currentSection = sectionId;
              break;
            }
          }
        }
      }

      setActiveSection((prev) => {
        if (prev !== currentSection) {
          const nextPath = SITE_ROUTES[currentSection].path;
          if (window.location.pathname !== nextPath || window.location.hash) {
            window.history.replaceState(
              { route: currentSection },
              "",
              buildRouteUrl(nextPath, window.location.search)
            );
          }
        }
        return currentSection;
      });
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [currentPage]);

  const navigateToPage = (page: 'home' | 'food-work') => {
    setCurrentPage(page);
    if (page === 'food-work') {
      const path = SITE_ROUTES["food-work"].path;
      if (window.location.pathname !== path || window.location.hash) {
        window.history.pushState(
          { route: "food-work" },
          "",
          buildRouteUrl(path, window.location.search)
        );
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setActiveSection("home");
      if (window.location.pathname !== "/" || window.location.hash) {
        window.history.pushState(
          { route: "home" },
          "",
          buildRouteUrl("/", window.location.search)
        );
      }
      lockScrollSyncBriefly(700);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Smooth scroll handler with distinct History API URL updates
  const handleNavigation = (sectionId: string) => {
    if (sectionId === "food-work") {
      navigateToPage("food-work");
      return;
    }

    const targetId: HomeSectionId =
      sectionId in SITE_ROUTES && sectionId !== "food-work"
        ? (sectionId as HomeSectionId)
        : "home";
    const targetPath = SITE_ROUTES[targetId].path;

    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(
        { route: targetId },
        "",
        buildRouteUrl(targetPath, window.location.search)
      );
    }

    if (currentPage !== "home") {
      setCurrentPage("home");
      setActiveSection(targetId);
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      navTimerRef.current = window.setTimeout(() => {
        scrollToSectionElement(targetId, "smooth");
      }, 110);
      return;
    }

    scrollToSectionElement(targetId, "smooth");
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService({ title: serviceTitle, timestamp: Date.now() });
    handleNavigation("contact");
  };

  const handleNavigateToServiceCard = (serviceId: string) => {
    const targetPath = SITE_ROUTES.services.path;
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(
        { route: "services" },
        "",
        buildRouteUrl(targetPath, window.location.search)
      );
    }

    const scrollToCard = () => {
      lockScrollSyncBriefly(800);
      const targetCard =
        document.getElementById(`service-card-${serviceId}`) ||
        document.getElementById("services");
      if (targetCard) {
        const headerOffset = 104;
        const elementPosition =
          targetCard.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: Math.max(0, elementPosition - headerOffset),
          behavior: "smooth",
        });
        setActiveSection("services");
      }
      setHighlightedServiceId(serviceId);
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedServiceId(null);
      }, 2200);
    };

    if (currentPage !== "home") {
      setCurrentPage("home");
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      navTimerRef.current = window.setTimeout(scrollToCard, 120);
    } else {
      scrollToCard();
    }
  };

  const activeRouteMeta =
    currentPage === "food-work"
      ? SITE_ROUTES["food-work"]
      : SITE_ROUTES[activeSection];

  // Keep <head> title, description, canonical, OG & Twitter metadata synchronized without duplicate tags
  useEffect(() => {
    syncHeadMetadata(
      activeRouteMeta.title,
      activeRouteMeta.description,
      activeRouteMeta.path
    );
  }, [activeRouteMeta]);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div 
          id="app-root" 
          className="relative min-h-screen text-gray-100 antialiased selection:bg-[#e83e27] selection:text-white transition-colors duration-300 overflow-x-clip"
        >
          {/* Keyboard Accessibility Skip Link */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-[#e83e27] focus:text-white focus:text-xs focus:font-bold focus:tracking-wider focus:uppercase focus:rounded-md focus:shadow-lg"
          >
            Skip to main content
          </a>
      {/* 
        Unified Animated Glass Backdrop for the Entire Website
        Creates a deep, fluid space with floating glowing orbs and a premium frosted glass blur sheet.
      */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
        {/* Deep modern background backing */}
        <div className="absolute inset-0 bg-[#050505]" />
        
        {/* Soft, rotating, premium glowing orbs */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 90, -70, 0],
                  y: [0, -110, 90, 0],
                  scale: [1, 1.25, 0.85, 1],
                }
          }
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-5%] left-[-5%] w-[55vw] h-[55vw] rounded-full bg-brand-primary/10 blur-[120px]"
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -100, 80, 0],
                  y: [0, 90, -100, 0],
                  scale: [1, 0.9, 1.15, 1],
                }
          }
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-500/8 blur-[140px]"
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 60, -60, 0],
                  y: [0, 70, -80, 0],
                  scale: [1, 1.1, 0.95, 1],
                }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="hidden sm:block absolute top-[35%] right-[10%] w-[45vw] h-[45vw] rounded-full bg-purple-600/6 blur-[110px]"
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -50, 50, 0],
                  y: [0, -60, 70, 0],
                  scale: [1, 0.95, 1.05, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="hidden sm:block absolute bottom-[25%] left-[5%] w-[40vw] h-[40vw] rounded-full bg-emerald-500/6 blur-[100px]"
        />

        {/* Global technical alignment grid */}
        <div 
          className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px]"
          style={{ 
            maskImage: "radial-gradient(circle at 50% 50%, white 30%, transparent 95%)", 
            WebkitMaskImage: "radial-gradient(circle at 50% 50%, white 30%, transparent 95%)" 
          }}
        />

        {/* High-fidelity Frosted Glass Overlay Pane */}
        <div className="absolute inset-0 bg-[#050505]/85 backdrop-blur-[8px]" />
      </div>

      {/* Actual page markup floating on top of the glass pane */}
      <div className="relative z-10">
        {currentPage === 'food-work' ? (
          <FoodWorkPage 
            onBackToHome={() => navigateToPage('home')}
            onNavigateToContact={() => handleNavigation('contact')}
          />
        ) : (
          <>
            {/* Structured Nav Header */}
            <Navbar 
              onNavigate={handleNavigation} 
              activeSection={activeSection} 
              onOpenFoodWork={() => navigateToPage('food-work')}
            />
      
            {/* Main Agency Content Showcase */}
            <main id="main-content">
              <Hero
                onLearnMore={handleNavigation}
                onNavigateToService={handleNavigateToServiceCard}
              />
              <Services
                onSelectService={handleSelectService}
                highlightedServiceId={highlightedServiceId}
              />
              <Projects 
                onNavigateToContact={() => handleNavigation("contact")} 
                onOpenFoodWork={() => navigateToPage('food-work')}
              />
              <Clients />
              <Values onNavigateToContact={() => handleNavigation("contact")} />
              <Leaders />
              <Faq onNavigateToContact={() => handleNavigation("contact")} />
            </main>
      
            {/* Footer and Inquiry capture area */}
            <Footer
              selectedService={selectedService}
              onBackToTop={() => handleNavigation("home")}
            />
          </>
        )}
      </div>

      {/* Floating WhatsApp Widget */}
      <div ref={whatsAppRef} className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        {/* Support Team Popup */}
        <AnimatePresence>
          {isWhatsAppOpen && (
            <motion.div
              id="whatsapp-support-popup"
              role="dialog"
              aria-label="WhatsApp Support"
              initial={{ opacity: 0, scale: 0.85, y: 30, x: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30, x: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="mb-4 w-[290px] sm:w-[320px] bg-white dark:bg-[#121B2B] rounded-3xl p-5 shadow-[0_15px_40px_rgba(0,0,0,0.18)] border border-gray-100 dark:border-white/10 select-none relative text-left"
            >
              {/* Close Button */}
              <button 
                type="button"
                onClick={() => setIsWhatsAppOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 cursor-pointer"
                aria-label="Close WhatsApp support popup"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Header */}
              <div className="flex items-center space-x-3">
                {/* Support Team Avatar Container */}
                <div className="relative w-11 h-11 rounded-full bg-gradient-to-tr from-[#e83e27] to-[#f05a46] flex items-center justify-center shadow-inner">
                  {/* Chat speech bubble icon */}
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  {/* Online dot indicator right on the avatar edge */}
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-[#121B2B] rounded-full"></span>
                </div>

                <div>
                  <h4 className="font-sans font-extrabold text-[#0F172A] dark:text-white text-[15px] leading-tight">
                    Support Team
                  </h4>
                  <div className="flex items-center space-x-1 mt-0.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-sans font-bold text-emerald-500 tracking-wider uppercase">
                      Online
                    </span>
                  </div>
                </div>
              </div>

              {/* Message text with emoji */}
              <p className="text-gray-600 dark:text-gray-300 font-sans font-medium text-xs mt-3.5 mb-4 leading-relaxed">
                Hi there! 👋 How can we help you today?
              </p>

              {/* Connect Button inside popup */}
              <a
                href="https://wa.me/8801310577702"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2.5 px-4 text-center rounded-2xl bg-gradient-to-r from-[#e83e27] to-[#f05a46] hover:from-[#c92f1b] hover:to-[#e83e27] text-white font-sans font-extrabold text-xs tracking-wider transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-md hover:shadow-lg"
              >
                Chat on WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Circular Floating WhatsApp Trigger Button */}
        <motion.button
          id="floating-whatsapp-trigger"
          type="button"
          onClick={() => setIsWhatsAppOpen(!isWhatsAppOpen)}
          aria-label="Chat with Support Team on WhatsApp"
          aria-expanded={isWhatsAppOpen}
          aria-controls="whatsapp-support-popup"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5, type: "spring", stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] rounded-full flex items-center justify-center shadow-[0_5px_20px_rgba(37,211,102,0.4)] cursor-pointer transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          title="Chat with Support Team"
        >
          <svg 
            className="w-7 h-7 fill-current text-white transition-transform duration-300" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.456h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </motion.button>
      </div>
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
