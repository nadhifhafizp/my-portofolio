import {
  FaArrowRight,
  FaCode,
  FaCube,
  FaDatabase,
  FaFilm,
} from "react-icons/fa";
import {
  BlueSquiggleLoop,
  CloudArchDoodle,
  SparkleClusterDoodle,
  Starburst,
  ZigzagScribbleDoodle,
} from "@/components/ui/Doodles";
import { profile, type ServiceItem } from "@/data/profile";

const SERVICE_STYLES: Record<
  ServiceItem["color"],
  { bg: string; fg: string }
> = {
  lime: { bg: "bg-[#C7EC6B]", fg: "text-[#1E3A14]" },
  butter: { bg: "bg-[#FCE068]", fg: "text-[#423208]" },
  lavender: { bg: "bg-[#CFCBF9]", fg: "text-[#292066]" },
  coral: { bg: "bg-[#F36760]", fg: "text-white" },
};

const SERVICE_ICONS: Record<ServiceItem["id"], React.ReactNode> = {
  web: <FaCode size={18} />,
  backend: <FaDatabase size={17} />,
  iot: <FaCube size={17} />,
  creative: <FaFilm size={17} />,
};

export default function WhatIDoSection() {
  return (
    <section className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10">
      <div className="flex items-center justify-between gap-4 mb-7">
        <div className="flex items-center gap-3">
          <h2 className="font-display font-black text-4xl sm:text-5xl text-[#1D4ED8] tracking-tight">
            What I Do
          </h2>
          <CloudArchDoodle className="w-10 h-6 mt-1" />
        </div>
        <SparkleClusterDoodle className="hidden sm:block w-14 h-12 pointer-events-none" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {profile.services.map((service) => {
          const style = SERVICE_STYLES[service.color];
          return (
            <a
              key={service.id}
              href={service.targetHref}
              className="group bg-white rounded-3xl p-6 sm:p-7 border border-[#18181B]/7 shadow-[0_6px_22px_rgba(24,24,27,0.04)] hover:shadow-[0_14px_32px_rgba(29,78,216,0.10)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[245px]"
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-2xl ${style.bg} ${style.fg} flex items-center justify-center mb-5`}
                  aria-hidden="true"
                >
                  {SERVICE_ICONS[service.id]}
                </div>
                <h3 className="text-lg font-extrabold text-[#18181B] tracking-tight mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 flex justify-end">
                <span className="w-7 h-7 rounded-full flex items-center justify-center text-[#18181B] group-hover:bg-[#1D4ED8] group-hover:text-white transition-colors">
                  <FaArrowRight size={11} />
                </span>
              </div>
            </a>
          );
        })}
      </div>

      <div className="flex items-center justify-between px-2 sm:px-8 mt-5 pointer-events-none">
        <div className="flex items-center gap-4">
          <Starburst color="#F3C63F" className="w-9 h-9" />
          <ZigzagScribbleDoodle color="#DC443E" className="w-20 h-5" />
        </div>
        <BlueSquiggleLoop className="w-28 h-7" />
      </div>
    </section>
  );
}
