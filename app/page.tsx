import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/layout/ScrollProgress";
import MotionProvider from "@/components/providers/MotionProvider";
import AboutSection from "@/components/sections/AboutSection";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import FooterSection from "@/components/sections/FooterSection";
import HeroSection from "@/components/sections/HeroSection";
import SelectedWorkSection from "@/components/sections/SelectedWorkSection";
import SkillsSection from "@/components/sections/SkillsSection";
import WhatIDoSection from "@/components/sections/WhatIDoSection";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="min-h-screen paper-canvas text-[#18181B] relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[#1D4ED8] focus:text-white focus:text-sm focus:font-bold"
        >
          Skip to main content
        </a>

        <div
          aria-hidden="true"
          className="paper-grain absolute inset-0 pointer-events-none opacity-[0.075] mix-blend-multiply z-10"
        />

        <ScrollProgress />
        <Navbar />

        <main id="main-content" className="relative z-20 overflow-x-clip">
          <HeroSection />
          <AboutSection />
          <WhatIDoSection />
          <SelectedWorkSection />
          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
        </main>

        <div className="relative z-20">
          <FooterSection />
        </div>
      </div>
    </MotionProvider>
  );
}
