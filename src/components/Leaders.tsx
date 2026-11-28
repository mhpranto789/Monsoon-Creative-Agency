import { useState, type SyntheticEvent } from "react";
import { Linkedin, Mail, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Leader } from "../types";

const LEADERS_DATA: Leader[] = [
  {
    id: "mahamudul-hasan",
    name: "Mahamudul Hasan",
    role: "CEO & Founder",
    bio: "Over 15 years designing ground-breaking campaigns for premier international brands. Head of creative direction for massive live setups and experiential grand activations.",
    imageUrl: "https://lh3.googleusercontent.com/d/1bS5yEcU5BjhWz9BU0KihTCTxO0wB8pKl",
    email: "mhpranto789@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/pranto789/",
    tag: "Strategy Architect",
    location: "Niketon, Dhaka"
  },
  {
    id: "kaiser-hamid",
    name: "Kaiser Hamid",
    role: "Digital Marketing and Planning",
    bio: "Expert in navigating complex digital segments to elevate brands. Leveraging meticulous market research, competitive intelligence, and compelling copywriting to build end-to-end digital strategies that ensure sustainable brand expansion and market leadership.",
    imageUrl: "https://lh3.googleusercontent.com/d/1AW6rJ9dU9Jo4C26faHut1yANOMXd0RVH",
    email: "kaiserhamid297@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/kaiser-hamid97/",
    tag: "GROWTH ARCHITECT"
  },
  {
    id: "sadman-shabab-kabir",
    name: "Sadman Shabab Kabir",
    role: "Business Analyst",
    bio: "Bridging market intelligence, operational analytics, and strategic business modeling to translate client objectives into measurable commercial outcomes and scalable agency growth.",
    imageUrl: "/assets/aistudio/Shabab_820c9ee8.png",
    email: "Sadmanshababkabir@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/sadman-shabab-kabir",
    tag: "BUSINESS ANALYST"
  },
  {
    id: "fazle-rabbi",
    name: "Fazle Rabbi",
    role: "Media Professional",
    bio: "Pioneering high-impact marketing initiatives, consumer psychology frameworks, and scalable go-to-market strategies. Translating visionary creative ideas into measurable brand growth and market dominance across regional and global channels.",
    imageUrl: "https://lh3.googleusercontent.com/d/1Ia2OO2feecEU7Jm9Ucx-zC6GwzqN34Yw",
    email: "rabbifazla700@gmail.com",
    tag: "MARKETING STRATEGIST"
  },
  {
    id: "ataur-rahaman",
    name: "Ataur Rahaman",
    role: "Senior Video Editor",
    bio: "Mastering the rhythm of visual storytelling, high-precision cinematic pacing, sound synchronization, and advanced color grading across commercial films, brand narratives, and digital broadcast campaigns.",
    imageUrl: "https://lh3.googleusercontent.com/d/1SxY-t5uDQ4zY0L23XiI-oe9m4rWYe7eu",
    tag: "EDITING DIRECTOR"
  },
  {
    id: "joy",
    name: "Joy",
    role: "Graphics Designer",
    bio: "Crafting striking visual identities, brand collateral, and high-impact advertising creatives with precision typography, color harmony, and modern design aesthetics.",
    imageUrl: "/assets/aistudio/Joy_887fe9d9.jpeg",
    tag: "GRAPHICS DESIGNER"
  }
];

export default function Leaders() {
  const [showAll, setShowAll] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const displayedLeaders = showAll ? LEADERS_DATA : LEADERS_DATA.slice(0, 8);

  const handleLeaderImageError = (
    e: SyntheticEvent<HTMLImageElement>,
    leader: Leader
  ) => {
    const img = e.currentTarget;
    const driveMatch = leader.imageUrl.match(/lh3\.googleusercontent\.com\/d\/([^/?]+)/);
    if (driveMatch) {
      const fallbackUrl = `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w800`;
      if (img.src !== fallbackUrl) {
        img.src = fallbackUrl;
        return;
      }
    }
    setFailedImages((prev) => ({ ...prev, [leader.id]: true }));
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

  return (
    <section id="leaders" className="py-24 bg-transparent border-t border-gray-100 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Editorial Header Section */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="font-mono text-xs text-[#e83e27] uppercase font-bold tracking-widest block">
            The Talent Powering Our Agency
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-white leading-tight">
            Meet The Minds<span className="text-brand-primary">.</span>
          </h2>
          <p className="font-sans text-gray-500 dark:text-gray-400 text-sm sm:text-base font-light max-w-2xl leading-relaxed">
            Our greatest strength and future potential come directly from the individual mastery of our core team—directors, editors, designers, and strategists whose cross-industry track record spans popular campaigns for bKash, Honda Bangladesh, Sheba Platform, Asix Bangladesh, and national Government initiatives.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <AnimatePresence mode="popLayout">
            {displayedLeaders.map((leader, index) => (
              <motion.div
                key={leader.id}
                id={`leader-card-${leader.id}`}
                viewport={{ once: true, margin: "-80px" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
                className="group flex flex-col justify-between bg-white dark:bg-[#0e0f12] border border-gray-200 dark:border-white/10 p-6 hover:border-[#e83e27] dark:hover:border-[#e83e27] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  {/* Portrait Frame */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/5 mb-6 flex items-center justify-center">
                    {failedImages[leader.id] ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-[#14161B] text-white/80">
                        <span className="font-display font-black text-4xl tracking-tight text-[#e83e27]">
                          {getInitials(leader.name)}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={leader.imageUrl}
                        alt={leader.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => handleLeaderImageError(e, leader)}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                      />
                    )}
                  </div>

                  {/* Info and Role */}
                  <div className="space-y-2">
                    <div>
                      <h3 className="font-display font-black text-2xl text-black dark:text-white group-hover:text-[#e83e27] transition-colors leading-none">
                        {leader.name}
                      </h3>
                      <p className="font-mono text-[11px] text-[#e83e27] font-bold block mt-1.5 uppercase tracking-wider">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Leader Linkages Base */}
                <div className="flex justify-between items-center pt-6 mt-6 border-t border-gray-100 dark:border-white/5 text-xs font-sans">
                  <span
                    className="font-mono text-[9px] text-gray-400 dark:text-gray-500 group-hover:text-black dark:group-hover:text-white transition-colors uppercase"
                    aria-hidden="true"
                  >
                    {leader.location || "Niketon Hub Board"}
                  </span>
                  
                  {(leader.linkedinUrl || leader.email) && (
                    <div className="flex items-center space-x-2">
                      {leader.linkedinUrl && (
                        <a
                          href={leader.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`${leader.name} on LinkedIn`}
                          className="p-2 bg-gray-50 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all rounded-none"
                          aria-label={`Connect with ${leader.name} on LinkedIn`}
                        >
                          <Linkedin size={14} aria-hidden="true" />
                        </a>
                      )}
                      {leader.email && (
                        <a
                          href={`mailto:${leader.email}`}
                          title={leader.email}
                          className="p-2 bg-gray-50 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all rounded-none"
                          aria-label={`Send an email to ${leader.name} (${leader.email})`}
                        >
                          <Mail size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Toggle Button Container */}
        {LEADERS_DATA.length > 8 && (
          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="flex items-center space-x-2 bg-white dark:bg-[#121212] hover:bg-black dark:hover:bg-[#e83e27] text-black dark:text-white hover:text-white border border-gray-200 dark:border-white/10 px-8 py-3.5 font-sans text-xs tracking-widest uppercase font-bold transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer"
            >
              <span>{showAll ? "Show Less" : "Show More Leaders"}</span>
              {showAll ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
