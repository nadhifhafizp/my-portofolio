import Image from "next/image";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";
import {
  BookDoodle,
  GraduationCapDoodle,
  SparkleStar,
  TapeStripDoodle,
  ZigzagScribbleDoodle,
} from "@/components/ui/Doodles";
import { certificates } from "@/data/certificates";
import { profile } from "@/data/profile";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 sm:py-8 relative"
    >
      <SparkleStar
        color="#1D4ED8"
        className="hidden sm:block w-5 h-5 absolute top-4 right-16 pointer-events-none"
      />

      <div className="bg-[#F4EFFA] rounded-[2.4rem] rounded-tr-[3.2rem] rounded-bl-[3rem] p-7 sm:p-10 lg:p-12 relative">
        <TapeStripDoodle
          color="#F4C9CE"
          className="hidden sm:block w-24 h-7 absolute -top-3 left-14 rotate-3 pointer-events-none"
        />
        <GraduationCapDoodle className="w-16 h-11 absolute -top-5 right-6 sm:right-10 pointer-events-none" />
        <BookDoodle className="hidden sm:block w-16 h-12 absolute -bottom-5 left-8 -rotate-6 pointer-events-none" />
        <ZigzagScribbleDoodle
          color="#1D4ED8"
          className="hidden sm:block w-20 h-5 absolute -bottom-2.5 right-12 pointer-events-none"
        />

        <h2 className="font-display font-black text-4xl sm:text-5xl text-[#1D4ED8] tracking-tight mb-7">
          Education
        </h2>

        {/* Featured University Card */}
        <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#18181B]/7 shadow-[0_6px_20px_rgba(24,24,27,0.04)] flex flex-col sm:flex-row items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-[#F4EFFA] border border-[#18181B]/8 p-2.5 flex items-center justify-center shrink-0">
            <Image
              src={profile.education.logo}
              alt="UNSIKA Logo"
              width={48}
              height={48}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE7F3] text-[#9D174D] text-xs font-bold">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#E57CA4]"
                />
                {profile.education.status}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-extrabold text-[#18181B] tracking-tight">
              {profile.education.institution}
            </h3>
            <p className="text-sm font-bold text-[#1D4ED8] mt-0.5">
              {profile.education.degree}
            </p>
            <p className="text-xs sm:text-sm text-[#4F445C] leading-relaxed mt-3 max-w-[68ch]">
              {profile.education.summary}
            </p>
          </div>
        </div>

        {/* Licenses & Certifications */}
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-4">
            <FaAward className="text-[#1D4ED8]" size={16} aria-hidden="true" />
            <h3 className="font-display font-extrabold text-xl text-[#18181B] tracking-tight">
              Certifications &amp; Licenses
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {certificates.map((cert) => (
              <a
                key={cert.id}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl p-5 border border-[#18181B]/7 shadow-[0_4px_14px_rgba(24,24,27,0.03)] hover:shadow-[0_12px_28px_rgba(29,78,216,0.10)] hover:border-[#1D4ED8]/30 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <span className="inline-block text-[11px] font-extrabold text-[#6D28D9] bg-[#F3EEFD] px-2.5 py-0.5 rounded-md mb-2.5 tabular-nums">
                    {cert.date}
                  </span>
                  <h4 className="text-sm font-extrabold text-[#18181B] group-hover:text-[#1D4ED8] transition-colors leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-[#4F445C] mt-1.5">{cert.issuer}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#18181B]/6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1D4ED8] group-hover:underline underline-offset-4">
                    <span>View Credential</span>
                    <FaExternalLinkAlt
                      size={9}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
