"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

export interface GalleryPhoto {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3 max-w-xl">
        {photos.map((photo, idx) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View photo: ${photo.alt}`}
            className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F1F6E4] border border-[#18181B]/10 shadow-xs hover:shadow-md hover:border-[#1D4ED8]/40 transition-all cursor-pointer"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 30vw, 190px"
              style={
                photo.objectPosition
                  ? { objectPosition: photo.objectPosition }
                  : undefined
              }
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </button>
        ))}
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-[#18181B]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full bg-[#FAF6EE] rounded-3xl p-3 sm:p-4 border border-white/20 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo preview"
              className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-white text-[#18181B] border border-[#18181B]/12 shadow-md flex items-center justify-center hover:bg-[#18181B] hover:text-white transition-colors z-20 cursor-pointer"
            >
              <FaTimes size={13} />
            </button>

            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden bg-[#18181B]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 768px) 95vw, 768px"
                className="object-contain"
              />
            </div>

            <div className="mt-3 px-1 flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm font-bold text-[#18181B]">
                {activePhoto.alt}
              </p>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-bold text-[#52525B] tabular-nums">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + photos.length) % photos.length
                    )
                  }
                  aria-label="Previous photo"
                  className="w-9 h-9 rounded-lg bg-white border border-[#18181B]/12 text-[#18181B] flex items-center justify-center hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
                >
                  <FaChevronLeft size={11} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % photos.length)
                  }
                  aria-label="Next photo"
                  className="w-9 h-9 rounded-lg bg-white border border-[#18181B]/12 text-[#18181B] flex items-center justify-center hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
                >
                  <FaChevronRight size={11} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
