"use client";

import { AnimatePresence, m } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useState } from "react";
import {
  FaArrowRight,
  FaChevronDown,
  FaChevronUp,
  FaCode,
  FaExternalLinkAlt,
  FaPlay,
  FaVideo,
} from "react-icons/fa";
import {
  BurstLines,
  ClapperboardDoodle,
  CodeTagDoodle,
  CoffeeCupDoodle,
  CoralSpiral,
  CurlyArrowRightDoodle,
  HighlighterBar,
  SparkleClusterDoodle,
  SparkleStar,
  Starburst,
  TapeStripDoodle,
} from "@/components/ui/Doodles";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";

const ProjectModal = dynamic(() => import("@/components/ui/ProjectModal"), {
  ssr: false,
});

const INITIAL_WEB_COUNT = 2;
const INITIAL_VIDEO_COUNT = 3;

const ACCENT_MAP: Record<
  Project["accent"],
  { stage: string; dot: string; label: string; pill: string }
> = {
  lime: {
    stage: "bg-[#D9EE9B]",
    dot: "bg-[#7CB342]",
    label: "text-[#4D7C0F]",
    pill: "bg-[#EFF7DC] text-[#365314] border-[#C5E087]",
  },
  blush: {
    stage: "bg-[#F4C9CE]",
    dot: "bg-[#E26D7A]",
    label: "text-[#BE123C]",
    pill: "bg-[#FCECEF] text-[#9F1239] border-[#F2B8C0]",
  },
  sky: {
    stage: "bg-[#C8DDFB]",
    dot: "bg-[#3B82F6]",
    label: "text-[#1D4ED8]",
    pill: "bg-[#EBF3FE] text-[#1E40AF] border-[#B4D1FA]",
  },
  lilac: {
    stage: "bg-[#DACAF7]",
    dot: "bg-[#8B5CF6]",
    label: "text-[#6D28D9]",
    pill: "bg-[#F3EEFD] text-[#5B21B6] border-[#CDB8F5]",
  },
};

const webProjects = projects.filter((p) => p.category === "Web");
const videoProjects = projects.filter((p) => p.category === "Video");

export default function SelectedWorkSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [hasOpenedModal, setHasOpenedModal] = useState(false);
  const [showAllWeb, setShowAllWeb] = useState(false);
  const [showAllVideos, setShowAllVideos] = useState(false);

  const handleOpenProject = useCallback((project: Project) => {
    setHasOpenedModal(true);
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const visibleWebProjects = showAllWeb
    ? webProjects
    : webProjects.slice(0, INITIAL_WEB_COUNT);
  const hiddenWebCount = Math.max(webProjects.length - INITIAL_WEB_COUNT, 0);

  const visibleVideoProjects = showAllVideos
    ? videoProjects
    : videoProjects.slice(0, INITIAL_VIDEO_COUNT);
  const hiddenVideoCount = Math.max(
    videoProjects.length - INITIAL_VIDEO_COUNT,
    0
  );

  return (
    <section
      id="work"
      className="relative scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-12"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-9">
        <div className="relative inline-block">
          <BurstLines className="hidden sm:block w-8 h-7 absolute -left-10 top-6 -rotate-90 pointer-events-none" />
          <h2 className="font-display font-black text-4xl sm:text-5xl text-[#1D4ED8] tracking-tight">
            Selected Work
          </h2>
          <HighlighterBar className="w-56 sm:w-64 h-4 mt-1" />
        </div>

        <div className="flex items-center gap-3 self-start sm:self-end">
          <p className="text-sm sm:text-[15px] font-semibold text-[#3F3F46] sm:text-right max-w-[260px] leading-snug">
            Here are a few things I&apos;ve built with passion and lots of
            coffee.
          </p>
          <CoffeeCupDoodle className="w-13 h-13 shrink-0" />
        </div>
      </div>

      {/* SUB-SECTION A: WEB DEVELOPMENT (ZIG-ZAG LAYOUT) */}
      <div id="web-work" className="scroll-mt-28 mb-14">
        <div className="flex items-center justify-between gap-3 pb-4 mb-8 border-b border-[#18181B]/10">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-xl bg-[#D9EE9B] text-[#1E3A14] flex items-center justify-center"
            >
              <FaCode size={16} />
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#18181B] tracking-tight">
              Web Development
            </h3>
            <CodeTagDoodle className="hidden sm:block w-12 h-7 ml-1 pointer-events-none" />
          </div>
          <span className="text-xs sm:text-sm font-bold text-[#52525B] tabular-nums">
            Showing {visibleWebProjects.length} of {webProjects.length}
          </span>
        </div>

        <div className="space-y-12">
          <AnimatePresence initial={false}>
            {visibleWebProjects.map((project, idx) => {
              const theme = ACCENT_MAP[project.accent];
              const isReversed = idx % 2 !== 0;

              return (
                <m.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex flex-col gap-7 md:gap-12 items-center ${
                    isReversed ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  {/* Visual showcase side (Pastel stage + browser frame) */}
                  <div className="w-full md:w-[56%]">
                    <button
                      type="button"
                      onClick={() => handleOpenProject(project)}
                      aria-label={`Open case study for ${project.title}`}
                      className={`group relative w-full aspect-[16/11] rounded-[2rem] ${theme.stage} p-5 sm:p-7 flex items-end justify-center overflow-hidden shadow-[0_12px_32px_rgba(24,24,27,0.06)] border border-[#18181B]/6 cursor-pointer text-left`}
                    >
                      <div className="relative w-full h-full bg-white rounded-2xl shadow-[0_14px_34px_rgba(24,24,27,0.14)] border border-[#18181B]/10 overflow-hidden flex flex-col group-hover:-translate-y-1 transition-transform duration-300">
                        <div className="h-6 px-3 bg-[#F4F4F5] border-b border-[#18181B]/8 flex items-center gap-1.5 shrink-0">
                          <span className="w-2 h-2 rounded-full bg-[#F87171]" />
                          <span className="w-2 h-2 rounded-full bg-[#FBBF24]" />
                          <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
                          <span className="ml-2 h-3 w-32 rounded-full bg-white/90" />
                        </div>
                        <div className="relative flex-1 w-full bg-zinc-100">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 540px"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-[#18181B]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-center justify-center">
                            <span className="px-5 py-2.5 rounded-full bg-white text-[#18181B] text-xs font-extrabold shadow-lg">
                              View Case Study
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Details side */}
                  <div className="w-full md:w-[44%] flex flex-col items-start">
                    <div className="inline-flex items-center gap-2 mb-3">
                      <span
                        aria-hidden="true"
                        className={`w-2.5 h-2.5 rounded-full ${theme.dot}`}
                      />
                      <span className={`text-xs sm:text-sm font-extrabold ${theme.label}`}>
                        {project.categoryLabel}
                      </span>
                    </div>

                    <h4 className="font-display font-black text-3xl sm:text-4xl text-[#18181B] tracking-tight mb-3">
                      {project.title}
                    </h4>

                    <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed mb-5">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 rounded-lg text-xs font-bold border ${theme.pill}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 min-h-11 rounded-xl bg-[#18181B] text-white text-xs sm:text-sm font-bold shadow-[0_8px_20px_rgba(24,24,27,0.14)] hover:bg-[#1D4ED8] transition-colors"
                        >
                          <span>Visit Web</span>
                          <FaExternalLinkAlt size={10} />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => handleOpenProject(project)}
                        className={`inline-flex items-center gap-1.5 min-h-11 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                          project.link
                            ? "px-2 text-[#1D4ED8] hover:text-[#1E40AF]"
                            : "px-5 rounded-xl bg-[#18181B] text-white shadow-[0_8px_20px_rgba(24,24,27,0.14)] hover:bg-[#1D4ED8]"
                        }`}
                      >
                        <span>View Case Study</span>
                        <FaArrowRight size={11} />
                      </button>
                    </div>
                  </div>
                </m.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Show More / Show Less Toggle for Web Projects */}
        {hiddenWebCount > 0 && (
          <div className="mt-10 flex items-center justify-center gap-4">
            <CurlyArrowRightDoodle
              color="#1D4ED8"
              className="hidden sm:block w-16 h-9 pointer-events-none"
            />
            <button
              type="button"
              onClick={() => setShowAllWeb((prev) => !prev)}
              aria-expanded={showAllWeb}
              className="inline-flex items-center gap-2.5 px-6 min-h-11 rounded-xl bg-white border border-[#18181B]/15 text-[#18181B] text-xs sm:text-sm font-bold shadow-[0_6px_18px_rgba(24,24,27,0.05)] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              {showAllWeb ? (
                <>
                  <span>Show Less</span>
                  <FaChevronUp size={11} />
                </>
              ) : (
                <>
                  <span>View More Web Projects (+{hiddenWebCount})</span>
                  <FaChevronDown size={11} />
                </>
              )}
            </button>
            <SparkleClusterDoodle className="hidden sm:block w-12 h-10 pointer-events-none" />
          </div>
        )}
      </div>

      {/* SUB-SECTION B: VISUAL & VIDEO WORKS (3-COLUMN VERTICAL 9:16 GRID) */}
      <div id="video-work" className="scroll-mt-28 relative">
        <SparkleStar
          color="#F36760"
          className="hidden lg:block w-5 h-5 absolute -right-7 top-16 pointer-events-none"
        />
        <CoralSpiral className="hidden lg:block w-9 h-14 absolute -left-8 bottom-16 pointer-events-none" />

        <div className="flex items-center justify-between gap-3 pb-4 mb-8 border-b border-[#18181B]/10">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="w-10 h-10 rounded-xl bg-[#F4C9CE] text-[#9F1239] flex items-center justify-center"
            >
              <FaVideo size={15} />
            </span>
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#18181B] tracking-tight">
              Visual &amp; Video Works
            </h3>
            <ClapperboardDoodle className="hidden sm:block w-11 h-10 ml-1 -rotate-6 pointer-events-none" />
          </div>
          <span className="text-xs sm:text-sm font-bold text-[#52525B] tabular-nums">
            Showing {visibleVideoProjects.length} of {videoProjects.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence initial={false}>
            {visibleVideoProjects.map((project) => {
              const theme = ACCENT_MAP[project.accent];
              return (
                <m.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group bg-white rounded-3xl border border-[#18181B]/8 shadow-[0_8px_24px_rgba(24,24,27,0.04)] hover:shadow-[0_16px_36px_rgba(29,78,216,0.10)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  {/* Vertical 9:16 video poster with pastel frame */}
                  <button
                    type="button"
                    onClick={() => handleOpenProject(project)}
                    aria-label={`Open details for ${project.title}`}
                    className={`relative w-full aspect-[9/14] ${theme.stage} p-4 flex items-center justify-center overflow-hidden cursor-pointer`}
                  >
                    <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#18181B] shadow-[0_10px_24px_rgba(24,24,27,0.18)] border-2 border-[#18181B]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-white text-[#18181B] flex items-center justify-center pl-1 shadow-lg group-hover:scale-110 transition-transform">
                          <FaPlay size={14} />
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Card Content */}
                  <div className="p-5 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-bold ${theme.label}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`w-2 h-2 rounded-full ${theme.dot}`}
                          />
                          {project.categoryLabel}
                        </span>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Watch ${project.title} on TikTok`}
                            className="text-[#52525B] hover:text-[#1D4ED8] transition-colors p-1"
                          >
                            <FaExternalLinkAlt size={12} />
                          </a>
                        )}
                      </div>

                      <h4 className="text-base font-extrabold text-[#18181B] tracking-tight mb-2">
                        {project.title}
                      </h4>

                      <p className="text-xs sm:text-[13px] text-[#52525B] leading-relaxed line-clamp-3 mb-4">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#18181B]/6 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 2).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md bg-[#FCF9F4] border border-[#18181B]/8 text-[11px] font-bold text-[#3F3F46]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenProject(project)}
                        className="text-xs font-extrabold text-[#1D4ED8] hover:text-[#1E40AF] shrink-0 cursor-pointer"
                      >
                        Details →
                      </button>
                    </div>
                  </div>
                </m.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Show More / Show Less Toggle for Videos (auto-activates if > 3 clips) */}
        {hiddenVideoCount > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllVideos((prev) => !prev)}
              aria-expanded={showAllVideos}
              className="inline-flex items-center gap-2.5 px-6 min-h-11 rounded-xl bg-white border border-[#18181B]/15 text-[#18181B] text-xs sm:text-sm font-bold shadow-[0_6px_18px_rgba(24,24,27,0.05)] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
            >
              {showAllVideos ? (
                <>
                  <span>Show Less</span>
                  <FaChevronUp size={11} />
                </>
              ) : (
                <>
                  <span>View More Videos (+{hiddenVideoCount})</span>
                  <FaChevronDown size={11} />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Bottom GitHub CTA */}
      <div className="mt-12 flex items-center justify-center gap-4 relative">
        <Starburst
          color="#A6DF54"
          className="hidden sm:block w-9 h-9 pointer-events-none"
        />
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 min-h-11 rounded-xl bg-[#18181B] text-white text-xs sm:text-sm font-bold shadow-[0_10px_24px_rgba(24,24,27,0.14)] hover:bg-[#1D4ED8] transition-colors"
        >
          <span>See More on GitHub</span>
          <FaArrowRight size={11} className="-rotate-45" />
        </a>
        <TapeStripDoodle
          color="#D3DAFB"
          className="hidden md:block w-16 h-5 rotate-12 pointer-events-none"
        />
      </div>

      {hasOpenedModal && (
        <ProjectModal project={selectedProject} onClose={handleCloseModal} />
      )}
    </section>
  );
}
