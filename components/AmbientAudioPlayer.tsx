"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function AmbientAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35; // Volume nyaman & tidak bising

    // Fungsi untuk mencoba memutar audio
    const startAudio = () => {
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Jika browser menahan autoplay sebelum gesture pengguna, tunggu interaksi pertama
        });
    };

    // Coba langsung putar saat web selesai dimuat
    startAudio();

    // Fallback: Langsung putar saat user pertama kali klik, scroll, atau sentuh layar
    const onUserInteraction = () => {
      if (audio && audio.paused) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {});
      }
    };

    window.addEventListener("pointerdown", onUserInteraction, { once: true });
    window.addEventListener("scroll", onUserInteraction, { once: true });
    window.addEventListener("keydown", onUserInteraction, { once: true });
    window.addEventListener("touchstart", onUserInteraction, { once: true });

    return () => {
      window.removeEventListener("pointerdown", onUserInteraction);
      window.removeEventListener("scroll", onUserInteraction);
      window.removeEventListener("keydown", onUserInteraction);
      window.removeEventListener("touchstart", onUserInteraction);
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <>
      {/* Audio element selalu ada di DOM agar ref terikat langsung saat mount */}
      <audio
        ref={audioRef}
        src="/ambient.mp3"
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Tombol Pause/Play Mengambang di Pojok Kiri Bawah */}
      <div className="fixed bottom-4 left-4 z-50 pointer-events-auto">
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={toggleAudio}
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full border shadow-xl backdrop-blur-md text-xs font-semibold transition-all cursor-pointer select-none ${
            isPlaying
              ? "bg-black/90 dark:bg-white/95 text-white dark:text-black border-zinc-800 dark:border-white shadow-emerald-500/10"
              : "bg-white/90 dark:bg-zinc-900/90 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800"
          }`}
          title={isPlaying ? "Klik untuk pause musik" : "Klik untuk putar musik"}
        >
          {isPlaying ? (
            <>
              {/* Animasi equalizer gelombang suara aktif */}
              <div className="flex items-end gap-[2px] h-3">
                <motion.span
                  animate={{ height: ["25%", "100%", "30%"] }}
                  transition={{ repeat: Infinity, duration: 0.5, ease: "easeInOut" }}
                  className="w-[2.5px] bg-emerald-400 dark:bg-emerald-600 rounded-full"
                />
                <motion.span
                  animate={{ height: ["85%", "35%", "95%"] }}
                  transition={{ repeat: Infinity, duration: 0.7, ease: "easeInOut", delay: 0.1 }}
                  className="w-[2.5px] bg-emerald-400 dark:bg-emerald-600 rounded-full"
                />
                <motion.span
                  animate={{ height: ["45%", "95%", "25%"] }}
                  transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut", delay: 0.2 }}
                  className="w-[2.5px] bg-emerald-400 dark:bg-emerald-600 rounded-full"
                />
              </div>
              <span className="text-[11px] font-bold tracking-tight">Musik Santai</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/20 dark:bg-black/10 font-mono">
                ⏸ Pause
              </span>
            </>
          ) : (
            <>
              <span className="text-xs">🔇</span>
              <span className="text-[11px] font-bold tracking-tight">Musik Santai</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 font-mono">
                ▶ Putar
              </span>
            </>
          )}
        </motion.button>
      </div>
    </>
  );
}
