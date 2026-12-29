"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import {
  CoralSpiral,
  SparkleClusterDoodle,
  Starburst,
  TapeStripDoodle,
  WrenchSparkDoodle,
} from "@/components/ui/Doodles";
import { profile } from "@/data/profile";

export default function SkillsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedSkill = profile.skills[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? profile.skills.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === profile.skills.length - 1 ? 0 : prev + 1
    );
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      id="skills"
      className="scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8 relative"
    >
      <div className="bg-[#FCF5E1] rounded-[2.4rem] rounded-tl-[2.8rem] rounded-br-[3.4rem] p-7 sm:p-10 lg:p-12 relative">
        <TapeStripDoodle
          color="#D3DAFB"
          className="hidden sm:block w-24 h-7 absolute -top-3 left-1/3 -rotate-3 pointer-events-none"
        />
        <WrenchSparkDoodle className="hidden sm:block w-14 h-14 absolute -top-6 left-6 -rotate-12 pointer-events-none" />
        <Starburst
          color="#1D4ED8"
          className="w-11 h-11 absolute -top-4 right-6 pointer-events-none"
        />
        <CoralSpiral className="hidden sm:block w-9 h-13 absolute -bottom-6 right-10 pointer-events-none" />
        <SparkleClusterDoodle className="hidden md:block w-14 h-12 absolute -bottom-5 left-12 pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <h2 className="font-display font-black text-4xl sm:text-5xl text-[#1D4ED8] tracking-tight">
            Skills
          </h2>
          <p className="text-sm sm:text-base font-semibold text-[#524933]">
            Click any skill below to see how I use it across my work.
          </p>
        </div>

        {/* Clickable Skill Pills */}
        <div
          role="tablist"
          aria-label="Skills list"
          onKeyDown={handleTabKeyDown}
          className="flex flex-wrap gap-3"
        >
          {profile.skills.map((skill, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={skill.name}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="skill-detail-panel"
                onClick={() => setSelectedIndex(idx)}
                className={`px-4 sm:px-5 min-h-11 py-2.5 rounded-xl text-sm sm:text-[15px] font-bold transition-all cursor-pointer border ${
                  isSelected
                    ? "bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-[0_8px_20px_rgba(29,78,216,0.24)] -translate-y-0.5"
                    : "bg-white text-[#18181B] border-[#18181B]/8 shadow-[0_3px_10px_rgba(24,24,27,0.05)] hover:border-[#1D4ED8]/45 hover:text-[#1D4ED8] hover:-translate-y-0.5"
                }`}
              >
                {skill.name}
              </button>
            );
          })}
        </div>

        {/* Interactive Detail Panel */}
        <div
          id="skill-detail-panel"
          role="tabpanel"
          className="mt-7 bg-white rounded-2xl p-6 sm:p-7 border border-[#18181B]/8 shadow-[0_8px_24px_rgba(24,24,27,0.05)]"
        >
          <AnimatePresence mode="wait">
            <m.div
              key={selectedSkill.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-[#18181B] tracking-tight">
                    {selectedSkill.name}
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-[#D3DAFB]/65 text-[#1D4ED8] text-xs font-extrabold">
                    {selectedSkill.category}
                  </span>
                </div>

                {/* Prev / Next quick navigation */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#52525B] mr-1 tabular-nums">
                    {selectedIndex + 1} / {profile.skills.length}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous skill"
                    className="w-9 h-9 rounded-lg border border-[#18181B]/12 bg-[#FCF9F4] text-[#18181B] flex items-center justify-center hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    <FaChevronLeft size={11} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next skill"
                    className="w-9 h-9 rounded-lg border border-[#18181B]/12 bg-[#FCF9F4] text-[#18181B] flex items-center justify-center hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                  >
                    <FaChevronRight size={11} />
                  </button>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed max-w-[72ch]">
                {selectedSkill.description}
              </p>

              <div className="mt-5 pt-4 border-t border-[#18181B]/8 flex flex-wrap items-center gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#524933] mr-1">
                  Applied in:
                </span>
                {selectedSkill.usedIn.map((context) => (
                  <span
                    key={context}
                    className="px-3 py-1 rounded-lg bg-[#FCF5E1] text-[#3F351C] border border-[#18181B]/8 text-xs font-bold"
                  >
                    {context}
                  </span>
                ))}
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
