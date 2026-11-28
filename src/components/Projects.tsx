import { useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Utensils,
  ExternalLink,
  Play,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Project } from "../types";
import { SPECIALIST_TRACK_RECORD, PROJECTS_DATA } from "../data/portfolioData";
import ProjectSpotlight from "./ProjectSpotlight";

interface ProjectsProps {
  onNavigateToContact?: () => void;
  onOpenFoodWork?: () => void;
}

export default function Projects({
  onNavigateToContact,
  onOpenFoodWork,
}: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | "Digital Marketing" | "Creative Graphics" | "Real Estate"
  >("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [activeVideoIds, setActiveVideoIds] = useState<Record<string, boolean>>(
    {}
  );

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  const displayedProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 9);

  const activateVideo = (projectId: string) => {
    setActiveVideoIds((prev) => ({ ...prev, [projectId]: true }));
  };

  return (
    <section
      id="projects"
      className="py-24 bg-transparent border-t border-gray-100 dark:border-white/10 transition-colors duration-400"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-8">
          <div className="space-y-4">
            <span className="font-mono text-xs text-brand-primary uppercase font-bold tracking-widest block">
              Agency Studio Craft &amp; Specialist Track Record
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-white leading-none">
              Featured Projects<span className="text-brand-primary">.</span>
            </h2>
          </div>

          {/* Tab Filters for Video & Campaign Reel */}
          <div className="flex flex-wrap items-center gap-1 border border-gray-200 dark:border-white/10 p-1 bg-white dark:bg-[#121212] rounded-full shadow-sm transition-all duration-200">
            {(
              [
                "All",
                "Digital Marketing",
                "Creative Graphics",
                "Real Estate",
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                id={`filter-${cat.replace(/\s+/g, "-").toLowerCase()}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowAll(false);
                }}
                className={`px-5 py-2 text-xs font-sans font-semibold tracking-normal rounded-full cursor-pointer transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? "btn-liquid-glass-primary shadow-sm"
                    : "btn-liquid-glass text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Selected Specialist Track Record Articles (Directly in Initial HTML DOM) */}
        <div
          id="specialist-track-record"
          aria-label="Selected Specialist Track Record"
          className="mb-14 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 dark:border-white/10 pb-4">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-[#e83e27] uppercase block mb-1">
                Crafted by Our Team Members in Individual Capacities
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-black dark:text-white tracking-tight">
                Selected Specialist Track Record
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-light max-w-md leading-relaxed">
              Before and alongside building Alt DOT Creative, our core minds
              individually contributed to widely popular campaigns—bringing
              proven big-brand craft into every brief we lead today.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {SPECIALIST_TRACK_RECORD.map((record, index) => (
              <article
                key={record.id}
                id={`track-record-${record.id}`}
                className="group bg-white dark:bg-[#0E0F12] border border-gray-200 dark:border-white/10 hover:border-[#e83e27]/70 p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
              >
                <div className="space-y-4">
                  {/* Top Metadata Bar: Honest Attribution Badge & Tabular Index */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center px-3 py-1 text-[11px] font-bold tracking-wide text-[#e83e27] bg-[#e83e27]/10 border border-[#e83e27]/30">
                      {record.badge}
                    </span>
                    <span
                      className="font-mono text-xs font-bold text-gray-400 dark:text-gray-500 tabular-nums"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title & Craft Focus */}
                  <div className="space-y-1.5">
                    <h4 className="font-display text-xl sm:text-2xl font-black text-black dark:text-white tracking-tight group-hover:text-[#e83e27] transition-colors">
                      {record.title}
                    </h4>
                    <p className="font-mono text-[11px] font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider leading-snug">
                      {record.focus}
                    </p>
                  </div>

                  {/* Always-Mounted Crawlable Summary */}
                  <p className="font-sans text-sm text-gray-600 dark:text-gray-300 font-light leading-relaxed">
                    {record.summary}
                  </p>
                </div>

                {/* Footer Brief Trigger */}
                {onNavigateToContact && (
                  <div className="mt-6 pt-5 border-t border-gray-100 dark:border-white/10 flex items-center justify-between gap-4">
                    <span className="text-[11px] text-gray-500 dark:text-gray-400 font-light">
                      Individual specialist pedigree applied to your brand
                    </span>
                    <button
                      type="button"
                      onClick={onNavigateToContact}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-black dark:text-white hover:text-[#e83e27] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Start Similar Brief</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Dedicated Food Work Portal Card */}
        <div className="mb-14 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-[#16161c] via-[#121216] to-[#1f110f] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden group">
          <div className="flex items-center space-x-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-primary shrink-0 group-hover:scale-110 transition-transform">
              <Utensils size={24} aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-mono text-[10px] text-brand-primary uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-brand-primary/10 border border-brand-primary/20">
                  Specialized Division
                </span>
                <span className="font-mono text-xs text-gray-400">
                  50 High-Res Stills
                </span>
              </div>
              <h3 className="font-display font-black text-xl sm:text-2xl text-white">
                Food Work Static Showcase
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm font-light mt-1 max-w-xl leading-relaxed">
                Explore our dedicated gastronomic studio gallery featuring
                artisan burgers, dry-aged steaks, Asian fusion, craft cocktails,
                and menu cinematography.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenFoodWork}
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#e83e27] to-[#f05a46] hover:from-[#c92f1b] hover:to-[#e83e27] text-white text-xs font-bold tracking-wider uppercase transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg cursor-pointer whitespace-nowrap"
          >
            <span>Open Food Work Page</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>

        {/* Video Showreel & Campaign Productions Header */}
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-black dark:text-white tracking-tight">
            Commercial Video Showreel &amp; Productions
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400 tabular-nums">
            {filteredProjects.length} productions
          </span>
        </div>

        {/* Projects Video Grid with Lazy Click-to-Play YouTube Facade */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project) => {
              const isYoutubeActive = Boolean(activeVideoIds[project.id]);
              const youtubeWatchUrl =
                project.videoUrl ||
                (project.youtubeId
                  ? `https://www.youtube.com/watch?v=${project.youtubeId}`
                  : undefined);

              return (
                <motion.article
                  key={project.id}
                  id={`project-card-${project.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className="group relative bg-white dark:bg-[#0E0F12] border border-gray-200/80 dark:border-white/10 hover:border-[#e83e27]/60 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col"
                >
                  {/* Image / Video Wrapper */}
                  <div className="relative aspect-video w-full bg-black overflow-hidden">
                    {project.videoType === "facebook" && project.facebookUrl ? (
                      <div className="w-full h-full absolute inset-0 z-0 overflow-hidden bg-black flex items-center justify-center">
                        <iframe
                          src={`https://www.facebook.com/plugins/video.php?height=476&href=${encodeURIComponent(
                            project.facebookUrl
                          )}&show_text=false&t=0`}
                          title={project.title}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          loading="lazy"
                          className="w-full h-full absolute inset-0 opacity-95 transition-opacity duration-300 hover:opacity-100"
                        ></iframe>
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
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            loading="lazy"
                            className="w-full h-full absolute inset-0"
                          ></iframe>
                          {youtubeWatchUrl && (
                            <a
                              href={youtubeWatchUrl}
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
                          <img
                            src={project.thumbnailUrl || project.imageUrl}
                            alt={`${project.title} video preview`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (img.src !== project.imageUrl) {
                                img.src = project.imageUrl;
                              }
                            }}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Contrast Scrim */}
                          <div
                            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25"
                            aria-hidden="true"
                          />

                          {/* Click-to-Play Facade Button */}
                          <button
                            type="button"
                            onClick={() => activateVideo(project.id)}
                            aria-label={`Play ${project.title} video`}
                            className="absolute inset-0 z-10 flex flex-col items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e83e27]"
                          >
                            <span className="w-16 h-16 rounded-full bg-[#e83e27] hover:bg-[#c92f1b] text-white flex items-center justify-center shadow-[0_8px_30px_rgba(232,62,39,0.5)] transition-transform duration-200 group-hover:scale-110">
                              <Play
                                size={24}
                                className="fill-white ml-1"
                                aria-hidden="true"
                              />
                            </span>
                            <span className="mt-3 text-[11px] font-bold uppercase tracking-widest text-white/95 bg-black/60 px-3 py-1 rounded-full border border-white/15 backdrop-blur-sm">
                              Play Video
                            </span>
                          </button>

                          {/* Top Metadata & Direct YouTube Fallback Link */}
                          <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
                            <span className="text-[10px] font-bold tracking-widest text-white bg-black/75 border border-white/15 px-2.5 py-1 uppercase backdrop-blur-sm">
                              {project.category}
                            </span>
                            {youtubeWatchUrl && (
                              <a
                                href={youtubeWatchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="pointer-events-auto px-3 py-1 rounded-full bg-black/80 hover:bg-[#e83e27] text-white text-[11px] font-semibold flex items-center space-x-1.5 backdrop-blur-md border border-white/20 transition-colors"
                              >
                                <span>Watch on YouTube</span>
                                <ExternalLink size={11} aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      )
                    ) : (
                      <>
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-none">
                          <span className="font-mono text-[9px] font-bold tracking-widest text-white bg-black dark:bg-[#e83e27] px-2.5 py-1 z-10">
                            {project.category.toUpperCase()}
                          </span>
                          <span className="font-mono text-xs font-bold text-white drop-shadow-md z-10">
                            {project.year}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Card Footer Info & Spotlight Trigger */}
                  <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gray-100 dark:border-white/10">
                    <div className="space-y-1 min-w-0">
                      <p className="text-[11px] font-semibold text-[#e83e27] uppercase tracking-wider">
                        {project.type}
                      </p>
                      <h4 className="font-display font-bold text-base sm:text-lg text-black dark:text-white leading-snug">
                        {project.title}
                      </h4>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0">
                      {youtubeWatchUrl && (
                        <a
                          href={youtubeWatchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-gray-500 dark:text-gray-400 hover:text-white transition-colors whitespace-nowrap inline-flex items-center space-x-1"
                        >
                          <span>YouTube</span>
                          <ExternalLink size={11} aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center space-x-1 text-xs font-bold text-black dark:text-white hover:text-[#e83e27] transition-colors cursor-pointer whitespace-nowrap px-3 py-1.5 border border-gray-200 dark:border-white/15 hover:border-[#e83e27]"
                      >
                        <span>Case Details</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Toggle Button Container */}
        {filteredProjects.length > 9 && (
          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="flex items-center space-x-2 bg-white dark:bg-[#121212] hover:bg-black dark:hover:bg-[#e83e27] text-black dark:text-white hover:text-white border border-gray-200 dark:border-white/10 px-8 py-3.5 font-sans text-xs tracking-widest uppercase font-bold transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer"
            >
              <span>{showAll ? "Show Less" : "Show More Projects"}</span>
              {showAll ? (
                <ChevronUp size={14} aria-hidden="true" />
              ) : (
                <ChevronDown size={14} aria-hidden="true" />
              )}
            </button>
          </div>
        )}

        {/* Immersive Case Study Spotlight Portal */}
        <AnimatePresence>
          {selectedProject &&
            (() => {
              const index = PROJECTS_DATA.findIndex(
                (p) => p.id === selectedProject.id
              );
              return (
                <ProjectSpotlight
                  project={selectedProject}
                  onClose={() => setSelectedProject(null)}
                  allProjectsCount={PROJECTS_DATA.length}
                  currentIndex={index}
                  onNext={() => {
                    const nextIdx = (index + 1) % PROJECTS_DATA.length;
                    setSelectedProject(PROJECTS_DATA[nextIdx]);
                  }}
                  onPrev={() => {
                    const prevIdx =
                      (index - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
                    setSelectedProject(PROJECTS_DATA[prevIdx]);
                  }}
                />
              );
            })()}
        </AnimatePresence>
      </div>
    </section>
  );
}
