"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";
import { FaExternalLinkAlt, FaTimes } from "react-icons/fa";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const MODAL_STAGE_BG: Record<Project["accent"], string> = {
  lime: "bg-[#D9EE9B]",
  blush: "bg-[#F4C9CE]",
  sky: "bg-[#C8DDFB]",
  lilac: "bg-[#DACAF7]",
};

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#18181B]/45 backdrop-blur-sm"
          onClick={onClose}
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#FCF9F4] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#18181B]/10 shadow-[0_24px_60px_rgba(24,24,27,0.22)] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study modal"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white border border-[#18181B]/10 text-[#18181B] flex items-center justify-center shadow-sm hover:bg-[#18181B] hover:text-white transition-colors z-20 cursor-pointer"
            >
              <FaTimes size={14} />
            </button>

            <div
              className={`w-full h-56 sm:h-68 relative ${MODAL_STAGE_BG[project.accent]} p-5 flex items-center justify-center`}
            >
              <div
                className={`relative ${
                  project.category === "Video"
                    ? "w-32 h-full rounded-2xl overflow-hidden shadow-xl border-4 border-[#18181B]"
                    : "w-full h-full rounded-2xl overflow-hidden shadow-lg border border-[#18181B]/10 bg-white"
                }`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <span className="inline-block px-3 py-1 rounded-full bg-[#D3DAFB]/65 text-[#1D4ED8] text-xs font-bold mb-3">
                {project.categoryLabel}
              </span>

              <h2
                id="project-modal-title"
                className="font-display font-black text-2xl sm:text-3xl text-[#18181B] tracking-tight"
              >
                {project.title}
              </h2>
              <p className="text-sm font-semibold text-[#52525B] mt-1 mb-5">
                {project.subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#27272A] leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-white border border-[#18181B]/7">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                    Objective
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed">
                    {project.objective}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-[#18181B]/7">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                    Approach
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-white border border-[#18181B]/10 text-xs font-bold text-[#18181B]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-11 py-3.5 px-6 rounded-xl bg-[#18181B] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#1D4ED8] transition-colors"
                >
                  <span>Open Live Project</span>
                  <FaExternalLinkAlt size={12} />
                </a>
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
