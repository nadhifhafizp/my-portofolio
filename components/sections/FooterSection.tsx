import {
  FaArrowRight,
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import {
  CurlyArrowRightDoodle,
  FooterUnderline,
  PaperPlaneDoodle,
  SparkleClusterDoodle,
  Starburst,
} from "@/components/ui/Doodles";
import { profile, type SocialLink } from "@/data/profile";

const SOCIAL_ICONS: Record<SocialLink["id"], React.ReactNode> = {
  linkedin: <FaLinkedinIn size={15} />,
  github: <FaGithub size={16} />,
  instagram: <FaInstagram size={16} />,
  email: <FaEnvelope size={14} />,
};

export default function FooterSection() {
  return (
    <footer id="contact" className="scroll-mt-20 mt-6 relative">
      {/* Organic wave top edge into warm butter-yellow footer */}
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 block"
        >
          <path
            d="M0 44C210 8 440 4 690 34C940 64 1190 56 1440 16V72H0V44Z"
            fill="#FEF0BA"
          />
        </svg>
      </div>

      <div className="bg-[#FEF0BA] relative">
        <Starburst
          color="#E45750"
          className="hidden md:block w-11 h-11 absolute -top-5 left-[56%] pointer-events-none"
        />
        <PaperPlaneDoodle className="hidden lg:block w-32 h-14 absolute -top-8 left-[36%] pointer-events-none" />
        <SparkleClusterDoodle className="hidden md:block w-14 h-12 absolute bottom-6 left-6 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-6 pb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#18181B]/10">
            <div>
              <p className="font-display font-black text-3xl sm:text-4xl text-[#1D4ED8] tracking-tight">
                Have a project in mind?
              </p>
              <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#18181B] tracking-tight leading-snug">
                Let&apos;s build{" "}
                <span className="relative inline-block">
                  <span>something great</span>
                  <FooterUnderline className="absolute left-0 -bottom-2 w-full h-2.5" />
                </span>{" "}
                together!
              </h2>
            </div>

            <div className="flex flex-col items-start md:items-end gap-4 shrink-0 relative">
              <CurlyArrowRightDoodle
                color="#18181B"
                className="hidden lg:block w-20 h-10 absolute -left-24 top-1 pointer-events-none"
              />

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={profile.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 min-h-11 py-3 rounded-xl bg-[#1D4ED8] text-white text-sm font-bold shadow-[0_10px_24px_rgba(29,78,216,0.28)] hover:bg-[#1E40AF] transition-colors"
                >
                  <span>Get In Touch</span>
                  <FaArrowRight size={12} className="-rotate-45" />
                </a>

                <CopyEmailButton
                  email={profile.email}
                  fallbackUrl={profile.gmailComposeUrl}
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#3F3F46]">
                  Let&apos;s connect
                </span>
                <div className="flex items-center gap-2">
                  {profile.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="w-10 h-10 rounded-full bg-[#18181B] text-white flex items-center justify-center hover:bg-[#1D4ED8] hover:-translate-y-0.5 transition-all"
                    >
                      {SOCIAL_ICONS[social.id]}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold text-[#524933]">
            <p>
              © {new Date().getFullYear()} {profile.fullName}. All rights
              reserved.
            </p>
            <p>Crafted in {profile.location}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
