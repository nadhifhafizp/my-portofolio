import { FaExternalLinkAlt } from "react-icons/fa";
import {
  BriefcaseDoodle,
  CoralSpiral,
  SparkleClusterDoodle,
  TapeStripDoodle,
} from "@/components/ui/Doodles";
import PhotoGallery from "@/components/ui/PhotoGallery";
import { profile } from "@/data/profile";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8 relative"
    >
      <CoralSpiral className="hidden lg:block w-9 h-14 absolute -left-2 top-20 pointer-events-none" />

      <div className="bg-[#F1F6E4] rounded-[2.4rem] rounded-tl-[3.2rem] rounded-br-[3rem] p-7 sm:p-10 lg:p-12 relative">
        <TapeStripDoodle
          color="#FCE068"
          className="hidden sm:block w-24 h-7 absolute -top-3 left-12 -rotate-6 pointer-events-none"
        />
        <BriefcaseDoodle className="w-14 h-12 absolute -top-5 right-8 sm:right-12 rotate-6 pointer-events-none" />
        <SparkleClusterDoodle className="hidden sm:block w-14 h-12 absolute -bottom-5 right-10 pointer-events-none" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <h2 className="font-display font-black text-4xl sm:text-5xl text-[#1D4ED8] tracking-tight">
            Experience
          </h2>
          <p className="text-sm sm:text-base font-semibold text-[#3F4A36]">
            Hands-on software engineering, community web builds, and video
            craft.
          </p>
        </div>

        <ol className="space-y-4">
          {profile.experience.map((item) => (
            <li
              key={`${item.period}-${item.role}`}
              className="bg-white/95 rounded-2xl p-5 sm:p-6 border border-[#18181B]/6 shadow-[0_4px_14px_rgba(24,24,27,0.03)] flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
            >
              <div className="flex items-center gap-2.5 sm:w-40 shrink-0 pt-0.5">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#8BC34A] shrink-0"
                />
                <span className="text-xs sm:text-sm font-extrabold text-[#3F4A36] tabular-nums">
                  {item.period}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-extrabold text-[#18181B] tracking-tight">
                  {item.role}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-[#1D4ED8] mt-0.5">
                  {item.organization}
                </p>
                <p className="text-xs sm:text-sm text-[#45503B] leading-relaxed mt-2 max-w-[65ch]">
                  {item.summary}
                </p>
                {item.photos && item.photos.length > 0 && (
                  <PhotoGallery photos={item.photos} />
                )}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1D4ED8] hover:underline underline-offset-4 mt-3"
                  >
                    <span>View Program Certificate</span>
                    <FaExternalLinkAlt size={10} />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
