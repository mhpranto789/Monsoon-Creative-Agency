import { useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { BUYER_FAQ_DATA, BuyerFaqItem } from "../data/faqData";
import { SITE_ROUTES, isModifiedClick } from "../routes";

type FaqFilter = "All" | BuyerFaqItem["category"];

interface FaqProps {
  onNavigateToContact?: () => void;
}

export default function Faq({ onNavigateToContact }: FaqProps) {
  const [openId, setOpenId] = useState<string | null>(BUYER_FAQ_DATA[0].id);
  const [activeTab, setActiveTab] = useState<FaqFilter>("All");

  const highlightDot = (text: string) => {
    if (!text || !text.includes("DOT")) return text;
    const parts = text.split("DOT");
    return (
      <>
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < parts.length - 1 && (
              <span className="text-brand-primary font-bold">DOT</span>
            )}
          </span>
        ))}
      </>
    );
  };

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const filteredFaqs =
    activeTab === "All"
      ? BUYER_FAQ_DATA
      : BUYER_FAQ_DATA.filter((item) => item.category === activeTab);

  return (
    <section
      id="faq"
      className="py-24 bg-transparent relative border-t border-gray-200 dark:border-white/10 transition-colors duration-300"
    >
      {/* Dynamic graphic backgrounds */}
      <div
        className="absolute inset-0 z-0 bg-gradient-to-b from-[#FAFAF9] via-[#FAF7F2] to-[#FAFAF9] dark:from-[#050505] dark:via-[#08080A] dark:to-[#050505] opacity-40 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-white leading-none">
              Answers and Truths<span className="text-[#e83e27]">.</span>
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="font-sans text-lg text-gray-500 dark:text-gray-400 font-light leading-relaxed">
              Direct, transparent answers on what sets our next-generation
              agency apart, our core team&apos;s individual track record across
              major brands, international remote delivery, pricing, and how fast
              we kick off.
            </p>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-gray-100 dark:border-white/5 font-sans text-xs font-bold">
          {(
            [
              "All",
              "Agency & Pedigree",
              "Services",
              "Global & Pricing",
              "Process",
            ] as const
          ).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setActiveTab(tab);
                const itemsList =
                  tab === "All"
                    ? BUYER_FAQ_DATA
                    : BUYER_FAQ_DATA.filter((item) => item.category === tab);
                if (itemsList.length > 0) {
                  setOpenId(itemsList[0].id);
                } else {
                  setOpenId(null);
                }
              }}
              className={`px-5 py-2 uppercase tracking-wide transition-all duration-200 rounded-full hover:scale-[1.03] active:scale-[0.97] cursor-pointer shadow-sm whitespace-nowrap shrink-0 ${
                activeTab === tab
                  ? "btn-liquid-glass-primary"
                  : "btn-liquid-glass text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Accordion Layout Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* FAQ Accordion Side — All 6 buyer answers stay mounted in DOM for crawlability */}
          <div className="lg:col-span-8 space-y-3">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  id={`faq-item-${faq.id}`}
                  className={`border transition-all duration-300 rounded-none overflow-hidden ${
                    isOpen
                      ? "border-[#e83e27] bg-white dark:bg-[#121212] shadow-md"
                      : "border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#121212]/65 hover:border-gray-300 dark:hover:border-white/20"
                  }`}
                >
                  {/* Accordion Header Action button */}
                  <button
                    type="button"
                    onClick={() => toggleItem(faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e83e27]"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${faq.id}`}
                  >
                    <div className="flex items-center space-x-4 pr-4">
                      <span
                        className={`font-mono text-[9px] font-bold px-2 py-0.5 rounded-none border leading-none whitespace-nowrap shrink-0 ${
                          isOpen
                            ? "border-[#e83e27] text-[#e83e27] bg-[#e83e27]/5"
                            : "border-gray-200 dark:border-white/15 text-gray-400 dark:text-gray-500"
                        }`}
                      >
                        {faq.category}
                      </span>
                      <h3
                        className={`font-display font-bold text-sm md:text-base leading-snug transition-colors duration-200 ${
                          isOpen
                            ? "text-[#e83e27]"
                            : "text-black dark:text-white group-hover:text-black dark:group-hover:text-white"
                        }`}
                      >
                        {highlightDot(faq.question)}
                      </h3>
                    </div>

                    <div
                      className={`p-1.5 transition-transform duration-300 border rounded-none shrink-0 ${
                        isOpen
                          ? "border-[#e83e27] text-[#e83e27] rotate-180"
                          : "border-gray-200 dark:border-white/15 text-gray-400 dark:text-gray-500"
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown size={14} />
                    </div>
                  </button>

                  {/* Accordion Panel Content (mounted in DOM for search/AI crawlability) */}
                  <motion.div
                    id={`faq-panel-${faq.id}`}
                    aria-hidden={!isOpen}
                    initial={false}
                    animate={
                      isOpen
                        ? { height: "auto", opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-3 border-t border-gray-100 dark:border-white/5">
                      <p className="font-sans text-xs md:text-sm text-gray-600 dark:text-gray-300 font-light leading-relaxed">
                        {highlightDot(faq.answer)}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Quick Contact / Pitch Box Side */}
          <div className="lg:col-span-4">
            <div className="bg-[#121212] dark:bg-[#0E0F12] border border-neutral-800 dark:border-white/10 p-8 text-white relative overflow-hidden shadow-lg space-y-6">
              <div className="space-y-2">
                <span className="font-mono text-[9px] text-[#e83e27] tracking-widest font-bold uppercase block">
                  12-Hour Strategic Roadmap
                </span>
                <h3 className="font-display font-black text-xl sm:text-2xl leading-tight">
                  Ready to launch your next campaign?
                </h3>
                <p className="font-sans text-xs text-gray-400 font-light leading-relaxed">
                  Reach our directors at{" "}
                  <a
                    href="mailto:connect@altdotcreative.com"
                    className="text-white hover:text-[#e83e27] underline"
                  >
                    connect@altdotcreative.com
                  </a>{" "}
                  or WhatsApp{" "}
                  <a
                    href="https://wa.me/8801310577702"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#e83e27] underline"
                  >
                    +880 1310-577702
                  </a>{" "}
                  for direct pricing, timelines, and execution plans.
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-4">
                <p className="text-xs text-gray-400 font-mono">
                  Niketon, Gulshan-1, Dhaka
                </p>

                <a
                  href={SITE_ROUTES.contact.path}
                  onClick={(e) => {
                    if (isModifiedClick(e)) return;
                    e.preventDefault();
                    if (onNavigateToContact) {
                      onNavigateToContact();
                    } else {
                      const contactSec = document.getElementById("contact");
                      if (contactSec)
                        contactSec.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="btn-liquid-glass-primary w-full flex items-center justify-between px-6 py-3.5 font-sans font-bold text-xs tracking-wide transition-all duration-200 rounded-full hover:scale-[1.03] active:scale-[0.97] shadow-md hover:shadow-lg cursor-pointer"
                >
                  <span>Submit Campaign Brief</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
