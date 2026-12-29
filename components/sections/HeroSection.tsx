import Image from "next/image";
import {
  FaArrowRight,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaMapMarkerAlt,
} from "react-icons/fa";
import {
  BurstLines,
  CoralSpiral,
  CrownDoodle,
  CurvedDownArrow,
  EditionLoopArrow,
  PaperPlaneDoodle,
  SmileyBadge,
  SparkleClusterDoodle,
  SparkleStar,
  Starburst,
  ZigzagScribbleDoodle,
} from "@/components/ui/Doodles";
import { profile } from "@/data/profile";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-8 sm:pt-12 pb-10 sm:pb-14"
    >
      {/* Top-right decorative green starburst + floating paper plane */}
      <Starburst
        color="#A6DF54"
        className="hidden sm:block absolute top-2 right-4 w-13 h-13 pointer-events-none"
      />
      <PaperPlaneDoodle className="hidden lg:block absolute top-6 left-[43%] w-32 h-16 pointer-events-none -rotate-6" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
        {/* Left editorial typography column */}
        <div className="lg:col-span-7 relative animate-hero-in">
          {/* Hand-drawn oval edition badge + loop arrow */}
          <div className="flex items-start gap-2 mb-3 pl-1">
            <span className="inline-flex flex-col items-center justify-center px-5 py-2 rounded-[999px] border-[1.75px] border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold leading-tight -rotate-3 bg-[#FCF9F4]">
              {profile.edition.split(" ").map((word, idx) => (
                <span key={`${word}-${idx}`}>{word}</span>
              ))}
            </span>
            <EditionLoopArrow className="w-14 h-10 mt-2 shrink-0" />
          </div>

          {/* Stacked tilted display title */}
          <div className="relative inline-block select-none">
            <CrownDoodle className="w-11 h-8 absolute -top-7 left-12 sm:left-16 -rotate-12 pointer-events-none" />
            <SparkleStar
              color="#1D4ED8"
              className="w-4 h-4 absolute -top-2 right-10 sm:right-16"
            />
            <SparkleStar
              color="#A6DF54"
              className="w-4 h-4 absolute top-24 -left-5 sm:-left-7"
            />

            <h1 className="font-display font-black text-[#1D4ED8] tracking-[-0.03em] leading-[0.88] text-[4.75rem] sm:text-[6.75rem] md:text-[7.5rem] lg:text-[8.25rem]">
              <span className="block -rotate-3 origin-left">Port</span>
              <span className="flex items-start gap-3 sm:gap-4 pl-6 sm:pl-10 -rotate-2 origin-left mt-1">
                <span>folio</span>
              </span>
            </h1>

            {/* Floating coral role pill */}
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#DC443E] text-white text-xs sm:text-sm font-bold tracking-tight shadow-[0_6px_18px_rgba(220,68,62,0.28)] rotate-2 mt-3 sm:mt-0 sm:absolute sm:top-[44%] sm:-right-8 lg:-right-6">
              {profile.roleBadge}
            </span>

            {/* Golden starburst beside "folio" */}
            <Starburst
              color="#F3C63F"
              className="hidden sm:block w-14 h-14 absolute -bottom-5 -right-10 pointer-events-none"
            />
          </div>

          {/* Tagline + curved arrow */}
          <div className="relative mt-7 sm:mt-8 max-w-xl">
            <CurvedDownArrow className="hidden sm:block w-8 h-10 absolute -left-10 -top-6 pointer-events-none" />
            <p className="text-lg sm:text-xl font-semibold text-[#18181B] leading-relaxed">
              {profile.tagline}
            </p>
          </div>

          {/* Hero CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 min-h-11 py-3 rounded-xl bg-[#18181B] text-white text-sm font-bold shadow-[0_10px_24px_rgba(24,24,27,0.16)] hover:bg-[#1D4ED8] transition-colors"
            >
              <span>Let&apos;s Work Together</span>
              <FaArrowRight size={12} className="-rotate-45" />
            </a>

            <a
              href="#work"
              className="group inline-flex flex-col items-start min-h-11 justify-center text-sm font-bold text-[#18181B] hover:text-[#1D4ED8] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <span>Explore Selected Work</span>
                <FaArrowRight
                  size={12}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
              <span className="w-full h-[2px] bg-[#1D4ED8]/70 rounded-full mt-1" />
            </a>
          </div>

          {/* Playful bottom-left scribbles */}
          <div className="hidden sm:flex items-center gap-6 mt-7 pointer-events-none">
            <ZigzagScribbleDoodle color="#DC443E" className="w-20 h-5" />
            <SparkleClusterDoodle className="w-12 h-10" />
          </div>
        </div>

        {/* Right portrait blob + overlapping ID card */}
        <div className="lg:col-span-5 relative flex flex-col items-center lg:items-end pt-4 pb-6 animate-hero-in-delay">
          <div className="relative w-full max-w-[400px]">
            {/* Thin cobalt decorative offset outline */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[3.2rem] border border-[#1D4ED8]/45 rotate-6 pointer-events-none"
            />

            {/* Top-left smiley badge */}
            <SmileyBadge className="w-11 h-11 absolute -top-4 -left-3 z-20 drop-shadow-sm" />

            {/* Top-right 3 ink accent lines */}
            <BurstLines className="w-11 h-9 absolute -top-8 right-2 z-20 pointer-events-none" />

            {/* Organic lavender portrait backdrop & photo */}
            <div className="relative aspect-[4/4.3] w-full rounded-[2.6rem] bg-[#D3DAFB] overflow-hidden shadow-[0_16px_40px_rgba(29,78,216,0.10)] border-4 border-white">
              <Image
                src={profile.avatar}
                alt={profile.fullName}
                fill
                priority
                quality={85}
                sizes="(max-width: 640px) 92vw, 400px"
                className="object-cover object-top"
              />
            </div>

            {/* Bottom-right coral spiral */}
            <CoralSpiral className="w-10 h-14 absolute -bottom-10 -right-5 z-10 pointer-events-none" />

            {/* Floating white tilted ID card */}
            <div className="relative -mt-12 mx-auto w-[92%] bg-white rounded-2xl p-5 sm:p-6 shadow-[0_16px_38px_rgba(24,24,27,0.10)] border border-[#18181B]/8 -rotate-2 z-20">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#18181B]/8">
                <span className="font-extrabold text-base sm:text-lg text-[#18181B] tracking-tight">
                  {profile.shortName}
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1D4ED8]">
                  {profile.pronouns}
                </span>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#3F3F46] font-medium">
                <li className="flex items-center gap-2.5">
                  <FaMapMarkerAlt
                    size={12}
                    className="text-[#18181B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{profile.location}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <FaEnvelope
                    size={12}
                    className="text-[#18181B] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={profile.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate hover:text-[#1D4ED8] transition-colors"
                  >
                    {profile.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <FaGithub
                    size={12}
                    className="text-[#18181B] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate hover:text-[#1D4ED8] transition-colors"
                  >
                    {profile.githubHandle}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <FaLinkedinIn
                    size={12}
                    className="text-[#18181B] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="truncate hover:text-[#1D4ED8] transition-colors"
                  >
                    {profile.linkedinHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
