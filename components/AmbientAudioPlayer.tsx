"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function AmbientAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35; // Volume nyaman & tidak mengagetkan

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Jika diblokir oleh kebijakan Autoplay browser, tunggu interaksi pertama user (klik/scroll/sentuh)
          const unlock = () => {
            audio
              .play()
              .then(() => {
                setIsPlaying(true);
                cleanupListeners();
              })
              .catch(() => {});
          };

          const cleanupListeners = () => {
            window.removeEventListener("pointerdown", unlock);
            window.removeEventListener("scroll", unlock);
            window.removeEventListener("keydown", unlock);
          };

          window.addEventListener("pointerdown", unlock, { once: true });
          window.addEventListener("scroll", unlock, { once: true });
          window.addEventListener("keydown", unlock, { once: true });
        });
    };

    tryPlay();
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  if (!mounted) return null;

  return (
    <>
      {/* Audio Element Asli */}
      <audio ref={audioRef} src="/ambient.mp3" loop preload="auto" />

      {/* Tombol Pause/Play Mengambang Minimalis di Pojok Kiri Bawah */}
      <div className="fixed bottom-4 left-4 z-50 pointer-events-auto">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleAudio}
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full border shadow-lg backdrop-blur-md text-xs font-semibold transition-all cursor-pointer select-none ${
            isPlaying
              ? "bg-white/90 dark:bg-zinc-950/90 text-black dark:text-white border-zinc-200 dark:border-zinc-800"
              : "bg-zinc-200/90 dark:bg-zinc-900/90 text-zinc-500 dark:text-zinc-400 border-zinc-300 dark:border-zinc-700"
          }`}
          title={isPlaying ? "Klik untuk pause musik" : "Klik untuk putar musik"}
        >
          {isPlaying ? (
            <>
              {/* Animasi equalizer gelombang suara aktif */}
              <div className="flex items-end gap-0.5 h-3">
                <motion.span
                  animate={{ height: ["20%", "100%", "30%"] }}
                  transition={{ repeat: Infinity, duration: 0.5, ease: "easeInOut" }}
                  className="w-0.5 bg-emerald-500 rounded-full"
                />
                <motion.span
                  animate={{ height: ["80%", "30%", "90%"] }}
                  transition={{ repeat: Infinity, duration: 0.7, ease: "easeInOut", delay: 0.1 }}
                  className="w-0.5 bg-emerald-500 rounded-full"
                />
                <motion.span
                  animate={{ height: ["40%", "90%", "20%"] }}
                  transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0.2 }}
                  className="w-0.5 bg-emerald-500 rounded-full"
                />
              </div>
              <span className="text-[11px] font-bold">Lofi Music</span>
              <span className="text-[10px] text-zinc-400">⏸ Pause</span>
            </>
          ) : (
            <>
              <span className="text-xs">🔇</span>
              <span className="text-[11px] font-bold">Lofi Music</span>
              <span className="text-[10px] text-zinc-400">▶ Play</span>
            </>
          )}
        </motion.button>
      </div>
    </>
  );
}
