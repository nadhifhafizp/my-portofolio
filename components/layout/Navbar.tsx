"use client";

import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { WavyUnderlineCoral } from "@/components/ui/Doodles";
import { navLinks, profile } from "@/data/profile";

const SECTION_IDS = [
  "home",
  "about",
  "work",
  "experience",
  "education",
  "skills",
  "contact",
];

export default function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Scroll-spy: highlight the section currently in view
  useEffect(() => {
    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6EE]/90 backdrop-blur-md border-b border-[#18181B]/6">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-20 flex items-center justify-between"
      >
        <a
          href="#home"
          onClick={() => setActiveHref("#home")}
          className="inline-flex items-center gap-2 text-lg sm:text-xl font-extrabold tracking-tight text-[#18181B] hover:opacity-80 transition-opacity"
        >
          <span>{profile.shortName}</span>
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[#DC443E] inline-block translate-y-0.5 shrink-0"
          />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#18181B]"
                    : "text-[#52525B] hover:text-[#18181B]"
                }`}
              >
                {item.name}
                {isActive && (
                  <WavyUnderlineCoral className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-11 h-2" />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileOpen}
          className="md:hidden w-11 h-11 rounded-xl border border-[#18181B]/12 bg-white flex items-center justify-center text-[#18181B] shadow-xs cursor-pointer"
        >
          {isMobileOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
        </button>
      </nav>

      {/* Mobile drawer (pure CSS transition, zero motion JS overhead) */}
      <div
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-out bg-[#FAF6EE] border-b border-[#18181B]/10 ${
          isMobileOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 border-b-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 py-4 flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={isMobileOpen ? 0 : -1}
                onClick={() => {
                  setActiveHref(item.href);
                  setIsMobileOpen(false);
                }}
                className={`py-3 px-3 rounded-xl text-sm font-semibold transition-colors ${
                  activeHref === item.href
                    ? "bg-[#D3DAFB]/55 text-[#1D4ED8]"
                    : "text-[#3F3F46] hover:bg-[#18181B]/5"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
