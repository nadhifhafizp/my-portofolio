import {
  BrushstrokeSwatch,
  DoubleInkUnderline,
  LightbulbDoodle,
  SparkleClusterDoodle,
  SparkleStar,
  TapeStripDoodle,
  WavyUnderlineCoral,
} from "@/components/ui/Doodles";
import { profile } from "@/data/profile";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10"
    >
      <LightbulbDoodle className="hidden lg:block w-14 h-16 absolute -top-4 left-40 -rotate-12 pointer-events-none" />
      <SparkleClusterDoodle className="hidden lg:block w-14 h-12 absolute bottom-0 left-[54%] pointer-events-none" />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center">
        {/* Left: About me! */}
        <div className="md:col-span-3">
          <div className="inline-block relative">
            <h2 className="font-display font-black text-4xl sm:text-5xl text-[#1D4ED8] leading-[1.05] tracking-tight">
              About
              <br />
              me!
            </h2>
            <WavyUnderlineCoral className="w-10 h-2.5 absolute bottom-3 -right-11" />
            <DoubleInkUnderline className="w-20 h-3 mt-1.5" />
          </div>
        </div>

        {/* Center: Bio paragraph */}
        <div className="md:col-span-6 relative">
          <p className="text-base sm:text-lg text-[#27272A] leading-relaxed font-medium max-w-[60ch]">
            {profile.aboutText}
          </p>
        </div>

        {/* Right: Lavender brushstroke + handwritten motto */}
        <div className="md:col-span-3 flex items-center justify-start md:justify-end relative">
          <SparkleStar
            color="#A6DF54"
            className="hidden md:block w-5 h-5 absolute -left-5 top-1/2 -translate-y-1/2"
          />
          <div className="relative inline-flex items-center justify-center px-10 py-6 -rotate-3">
            <TapeStripDoodle
              color="#FCE068"
              className="w-20 h-6 absolute -top-3 left-1/2 -translate-x-1/2 rotate-3 pointer-events-none z-20"
            />
            <BrushstrokeSwatch className="absolute inset-0 w-full h-full pointer-events-none" />
            <p className="relative z-10 font-script font-bold text-3xl sm:text-4xl leading-[0.95] text-[#18181B] text-center select-none">
              {profile.mottoLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
