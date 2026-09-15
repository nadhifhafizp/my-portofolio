"use client";

import { motion, AnimatePresence, useMotionValue, useAnimationFrame } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";

// Tipe karakter yang bisa dipilih
export type CompanionType = "cat" | "robot" | "slime";

interface CompanionConfig {
  name: string;
  badge: string;
  greetings: string[];
  clickPhrases: string[];
  surrenderPhrases: string[];
  fleeSpeed: number;
  baseSpeed: number;
}

const COMPANION_DATA: Record<CompanionType, CompanionConfig> = {
  cat: {
    name: "Kuro-Neko",
    badge: "🐱 Kucing Cyber",
    greetings: [
      "Nyaa~! Selamat datang di web Bang Nadhif! ✨",
      "Lagi nyari developer Next.js atau video editor nih? 🐾",
      "Meong! Web AR terapi pegal siap pijat lehermu 💆",
      "Purrr... kursornya jangan nakal ya kak! 😼",
      "Jangan lupa ngopi, deadline masih panjang ☕",
    ],
    clickPhrases: [
      "Kyaa! geli di dagu meong~ 💖",
      "Purrrrrr... elus lagi dong! 🐾",
      "Meooong! *terbang karena kaget* 🚀",
      "Mau aku review videomu pake CapCut? 🎬",
      "Level keimutan bertambah +100! ⭐",
    ],
    surrenderPhrases: [
      "Huft, capek lari... ampun bang! 🏳️",
      "Mentok di pojokan nih, minta treats dong 🐟",
      "Aku cuma kucing biasa, jangan di-bully meong 🥺",
      "Baterai zoomies habis... rebahan dulu 💤",
    ],
    baseSpeed: 1.6,
    fleeSpeed: 4.2,
  },
  robot: {
    name: "Byte-Aero",
    badge: "🤖 Droid Mecha",
    greetings: [
      "BEEP BOOP! Sistem portofolio online 🚀",
      "Memindai pengunjung... status: Sangat Keren! 🔍",
      "Golang API + Next.js Turbopack aktif sempurna ⚡",
      "Peringatan: Estetika visual melebihi batas rata-rata! 🎨",
      "Git commit: 'perbaiki bug, nambah 3 bug baru' 🤖",
    ],
    clickPhrases: [
      "Bzzzt! Kalibrasi sensor selesai! ✨",
      "Overclock CPU berhasil! Siap ngoding 24 jam! ⚡",
      "Error 404: Kebosanan tidak ditemukan! 🎉",
      "Akses sistem diterima: Halo Boss Nadhif! 🫡",
      "Mengeluarkan gelombang anti-stress... Wi-Fi terhubung! 📡",
    ],
    surrenderPhrases: [
      "Overheat! Mesin pendingin mati... nyerah deh 😵",
      "Baterai 1%... tancapkan kabel Type-C bang! 🔌",
      "Sistem navigasi mentok! Mengibarkan bendera putih 🏳️",
      "Status: Me-restart modul ketakutan... ⚠️",
    ],
    baseSpeed: 1.8,
    fleeSpeed: 4.6,
  },
  slime: {
    name: "Boba-Pudding",
    badge: "🍮 Cyber Slime",
    greetings: [
      "Boing boing! Aku slime boba kenyal~ ✨",
      "Piknik di footer web Nadhif seru banget! 🎈",
      "Jangan ditekan terlalu kencang, nanti muncrat! 🍮",
      "Kenyal, licin, dan jago animasi Framer Motion! 💫",
      "Makan memori RAM kayak Chrome nih, hehee 😋",
    ],
    clickPhrases: [
      "*SQUISH!* Hihihi geli bangettt! 🫧",
      "Boiiiing! Melompat tinggi ke awan! 🌈",
      "Boba jelly bertambah manis +50%! 🧋",
      "Pikachuuu... eh salah, aku Slime! ⚡",
      "Bentukku berubah jadi hati spesial buatmu! 💖",
    ],
    surrenderPhrases: [
      "Meleleh jadi puding... ampun kak! 🫠",
      "Gepeng deeeh kejepit kursor 😵‍💫",
      "Nyerah, aku cuma gumpalan jelly tak berdosa 🏳️",
      "Waduh, gravitasi menarikku terlalu kuat... 💦",
    ],
    baseSpeed: 1.3,
    fleeSpeed: 3.8,
  },
};

// Sintesis suara 8-bit lucu tanpa file audio luar (Web Audio API aman)
function playRetroTone(type: "chirp" | "boing" | "purr") {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === "chirp") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(587, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === "boing") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.18);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(330, now + 0.1);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now);
      osc.stop(now + 0.12);
    }
  } catch {
    // Abaikan jika browser membatasi audio autoplay
  }
}

export default function InteractiveCompanion() {
  const [mounted, setMounted] = useState(false);
  const [activePet, setActivePet] = useState<CompanionType>("cat");
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 pointer-events-none overflow-x-clip h-[180px]">
      {/* Karakter Berjalan */}
      <CompanionSprite key={activePet} type={activePet} />

      {/* Tombol Selector Karakter agar user TIDAK PERNAH BOSAN */}
      <div className="absolute bottom-3 right-4 pointer-events-auto flex items-center gap-2 z-60">
        <AnimatePresence>
          {showMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="flex items-center gap-1.5 p-1 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md rounded-full border border-zinc-200 dark:border-zinc-800 shadow-xl"
            >
              {(["cat", "robot", "slime"] as CompanionType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setActivePet(t);
                    setShowMenu(false);
                    playRetroTone("chirp");
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                    activePet === t
                      ? "bg-black text-white dark:bg-white dark:text-black shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                  }`}
                >
                  {COMPANION_DATA[t].badge}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => {
            setShowMenu(!showMenu);
            playRetroTone("boing");
          }}
          title="Ganti Karakter Interaktif!"
          className="flex items-center gap-2 px-3.5 py-2 bg-white/90 dark:bg-zinc-950/90 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-black dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-full shadow-lg backdrop-blur-md text-xs font-bold tracking-tight transition-colors cursor-pointer group"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>{COMPANION_DATA[activePet].badge}</span>
          <span className="text-[10px] text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300">
            🔄 Ganti
          </span>
        </motion.button>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// LOGIKA UTAMA KARAKTER BERGERAK (PATROL, FLEE, SURRENDER, BUBBLE)
// -------------------------------------------------------------
function CompanionSprite({ type }: { type: CompanionType }) {
  const config = COMPANION_DATA[type];
  const x = useMotionValue(100);
  const direction = useRef(1);
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Set random posisi awal di client setelah mount (bebas hydration mismatch)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const initialX = Math.random() * Math.max(window.innerWidth - 200, 100) + 40;
      x.set(initialX);
    }
  }, [x]);

  const [fleeingState, setFleeingState] = useState(false);
  const [isSurrenderedState, setIsSurrenderedState] = useState(false);
  const [isIdleStoppedState, setIsIdleStoppedState] = useState(false);
  const [isInteractingState, setIsInteractingState] = useState(false);

  const [particles, setParticles] = useState<{ id: number; char: string; x: number }[]>([]);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleText, setBubbleText] = useState("");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isFleeing = useRef(false);
  const isSurrendered = useRef(false);
  const isIdleStopped = useRef(false);
  const isInteracting = useRef(false);
  const fleeStartX = useRef<number | null>(null);
  const hasSaidSurrender = useRef(false);

  const triggerBubble = useCallback((text: string, duration = 3200) => {
    setBubbleText(text);
    setShowBubble(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setShowBubble(false), duration);
  }, []);

  const spawnParticles = (count = 3) => {
    const icons = type === "cat" ? ["✨", "🐾", "💖", "🐟"] : type === "robot" ? ["⚡", "⚙️", "💡", "🤖"] : ["🫧", "🍮", "⭐", "🎉"];
    const newItems = Array.from({ length: count }, (_, idx) => ({
      id: Date.now() + idx,
      char: icons[Math.floor(Math.random() * icons.length)],
      x: (Math.random() - 0.5) * 40,
    }));
    setParticles((prev) => [...prev.slice(-6), ...newItems]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newItems.some((n) => n.id === p.id)));
    }, 1200);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Patroli santai & ocehan acak berkala
  useEffect(() => {
    // Sapaan awal saat muncul
    const greetTimer = setTimeout(() => {
      triggerBubble(config.greetings[0], 3500);
    }, 1200);

    const patrolInterval = setInterval(() => {
      if (!isFleeing.current && !isInteracting.current && !isSurrendered.current && !isIdleStopped.current) {
        isIdleStopped.current = true;
        setIsIdleStoppedState(true);

        const randomGreeting = config.greetings[Math.floor(Math.random() * config.greetings.length)];
        triggerBubble(randomGreeting, 3200);

        setTimeout(() => {
          if (isIdleStopped.current && !isInteracting.current && !isFleeing.current) {
            isIdleStopped.current = false;
            setIsIdleStoppedState(false);
          }
        }, 3600);
      }
    }, 10000);

    return () => {
      clearTimeout(greetTimer);
      clearInterval(patrolInterval);
    };
  }, [type, config, triggerBubble]);

  // Loop Fisika & Reaksi Kursor Mouse
  useAnimationFrame(() => {
    if (isInteracting.current || isIdleStopped.current) return;

    const currentX = x.get();
    const charY = window.innerHeight - 50;
    const dist = Math.hypot(mouseX.current - currentX, mouseY.current - charY);

    if (dist < 130) {
      if (!isFleeing.current) {
        isFleeing.current = true;
        setFleeingState(true);
        fleeStartX.current = currentX;
        isSurrendered.current = false;
        hasSaidSurrender.current = false;
        playRetroTone("chirp");
      }
      direction.current = mouseX.current < currentX ? 1 : -1;

      // Jika dikejar lebih dari 80px tanpa henti -> menyerah/kelelahan
      if (fleeStartX.current !== null && !isSurrendered.current) {
        const fleeDistance = Math.abs(currentX - fleeStartX.current);
        if (fleeDistance > 90) {
          isSurrendered.current = true;
          setFleeingState(false);
          setIsSurrenderedState(true);

          if (!hasSaidSurrender.current) {
            hasSaidSurrender.current = true;
            const randomSurrender = config.surrenderPhrases[Math.floor(Math.random() * config.surrenderPhrases.length)];
            triggerBubble(randomSurrender, 4000);
            playRetroTone("boing");
          }
        }
      }
    } else {
      if (isFleeing.current || isSurrendered.current) {
        isFleeing.current = false;
        setFleeingState(false);
        fleeStartX.current = null;
        isSurrendered.current = false;
        setIsSurrenderedState(false);
        hasSaidSurrender.current = false;
      }
    }

    let speed = config.baseSpeed;
    if (isFleeing.current) speed = isSurrendered.current ? 0 : config.fleeSpeed;

    let nextX = currentX + speed * direction.current;

    // Pantul jika kena pinggir layar
    if (nextX > window.innerWidth - 90) {
      direction.current = -1;
      nextX = window.innerWidth - 90;
    } else if (nextX < 20) {
      direction.current = 1;
      nextX = 20;
    }

    x.set(nextX);

    if (direction.current === 1 && !isFlipped) setIsFlipped(true);
    if (direction.current === -1 && isFlipped) setIsFlipped(false);
  });

  const handleCharacterClick = () => {
    isInteracting.current = true;
    setIsInteractingState(true);
    setFleeingState(false);
    isIdleStopped.current = false;
    setIsIdleStoppedState(false);
    isSurrendered.current = false;
    setIsSurrenderedState(false);

    spawnParticles(4);
    playRetroTone("purr");

    const randomPhrase = config.clickPhrases[Math.floor(Math.random() * config.clickPhrases.length)];
    triggerBubble(randomPhrase, 3200);

    setTimeout(() => {
      isInteracting.current = false;
      setIsInteractingState(false);
    }, 3200);
  };

  const isMoving = !isSurrenderedState && !isIdleStoppedState && !isInteractingState;
  const bounceDuration = fleeingState ? 0.22 : 0.65;

  return (
    <motion.div
      style={{ x }}
      className="absolute bottom-4 w-16 h-16 pointer-events-auto cursor-pointer select-none"
      animate={{ scaleX: isFlipped ? -1 : 1 }}
      onClick={handleCharacterClick}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
    >
      {/* --- FLOATING BURST PARTICLES --- */}
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 1, y: 0, x: p.x, scale: 0.5 }}
            animate={{ opacity: 0, y: -50, scale: 1.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute -top-4 left-1/2 -translate-x-1/2 text-sm pointer-events-none z-30"
          >
            {p.char}
          </motion.span>
        ))}
      </AnimatePresence>

      {/* --- CHAT BUBBLE --- */}
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.8 }}
            style={{ scaleX: isFlipped ? -1 : 1 }}
            className="absolute bottom-full mb-3.5 left-1/2 -translate-x-1/2 w-max max-w-[240px] bg-white/95 dark:bg-[#121212]/95 backdrop-blur-md text-black dark:text-white text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-2xl border border-zinc-200/90 dark:border-zinc-700/80 pointer-events-none z-40 text-center leading-snug"
          >
            {bubbleText}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-[1px] border-[6px] border-transparent border-t-white dark:border-t-[#121212]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- SPRITE BADAN KARAKTER --- */}
      <motion.div
        animate={{
          y: isMoving ? (type === "robot" ? [0, -7, 0] : [0, -6, 0]) : 0,
          rotate: isMoving ? (type === "slime" ? [-3, 3, -3] : [0, 0, 0]) : 0,
        }}
        transition={{ repeat: Infinity, duration: bounceDuration, ease: "easeInOut" }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {type === "cat" && (
          <CatGraphic
            fleeing={fleeingState}
            surrendered={isSurrenderedState}
            interacting={isInteractingState || isIdleStoppedState}
            isMoving={isMoving}
          />
        )}
        {type === "robot" && (
          <RobotGraphic
            fleeing={fleeingState}
            surrendered={isSurrenderedState}
            interacting={isInteractingState || isIdleStoppedState}
            isMoving={isMoving}
          />
        )}
        {type === "slime" && (
          <SlimeGraphic
            fleeing={fleeingState}
            surrendered={isSurrenderedState}
            interacting={isInteractingState || isIdleStoppedState}
            isMoving={isMoving}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

// -------------------------------------------------------------
// 1. GRAFIS CYBER-CAT (KURO-NEKO) DENGAN EKOR & TELINGA INTERAKTIF
// -------------------------------------------------------------
function CatGraphic({
  fleeing,
  surrendered,
  interacting,
  isMoving,
}: {
  fleeing: boolean;
  surrendered: boolean;
  interacting: boolean;
  isMoving: boolean;
}) {
  return (
    <div className="relative w-14 h-14">
      {/* Telinga Kiri & Kanan */}
      <div className="absolute -top-2 left-1.5 w-4 h-4 bg-zinc-900 dark:bg-zinc-100 rounded-tl-lg transform -rotate-12 border-t border-l border-zinc-700/50 shadow-sm flex items-center justify-center">
        <div className="w-2 h-2 bg-rose-400 rounded-tl-sm opacity-80" />
      </div>
      <div className="absolute -top-2 right-1.5 w-4 h-4 bg-zinc-900 dark:bg-zinc-100 rounded-tr-lg transform rotate-12 border-t border-r border-zinc-700/50 shadow-sm flex items-center justify-center">
        <div className="w-2 h-2 bg-rose-400 rounded-tr-sm opacity-80" />
      </div>

      {/* Badan Kucing Bulat Halus */}
      <div className="w-14 h-14 rounded-[24px] bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-xl border border-zinc-700/50 dark:border-zinc-300 relative flex items-center justify-center overflow-hidden">
        {/* Kalung Cyber Emas/Cyan */}
        <div className="absolute bottom-1 w-8 h-1.5 bg-cyan-400/90 dark:bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]" />

        {/* Wajah Berdasarkan State */}
        <svg viewBox="0 0 44 44" className="w-10 h-10 transition-all">
          {surrendered ? (
            // Wajah Pusing / Nyerah (@_@)
            <>
              <path d="M 12 18 Q 15 14 18 18 Q 15 22 12 18" stroke="currentColor" strokeWidth="2.5" fill="none" />
              <path d="M 26 18 Q 29 14 32 18 Q 29 22 26 18" stroke="currentColor" strokeWidth="2.5" fill="none" />
              <ellipse cx="11" cy="24" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.7" />
              <ellipse cx="33" cy="24" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.7" />
              <path d="M 20 25 Q 22 23 24 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </>
          ) : fleeing ? (
            // Wajah Panik (> <) + Mulut O
            <>
              <path d="M 12 16 L 17 20 L 12 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M 32 16 L 27 20 L 32 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <ellipse cx="11" cy="24" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.7" />
              <ellipse cx="33" cy="24" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.7" />
              <circle cx="22" cy="27" r="3" fill="currentColor" />
            </>
          ) : interacting ? (
            // Wajah Bahagia (^ w ^) + Blush
            <>
              <path d="M 12 20 Q 16 15 20 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M 24 20 Q 28 15 32 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <ellipse cx="11" cy="24" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.9" />
              <ellipse cx="33" cy="24" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.9" />
              <path d="M 19 25 Q 22 28 25 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </>
          ) : (
            // Wajah Normal: Mata anime besar berbinar
            <>
              <circle cx="15" cy="19" r="3.5" fill="currentColor" />
              <circle cx="16.5" cy="17.5" r="1.2" fill="#38bdf8" />
              <circle cx="29" cy="19" r="3.5" fill="currentColor" />
              <circle cx="30.5" cy="17.5" r="1.2" fill="#38bdf8" />
              <ellipse cx="11" cy="24" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.6" />
              <ellipse cx="33" cy="24" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.6" />
              {/* Mulut W Kucing */}
              <path d="M 19 25 Q 22 28 22 25 Q 22 28 25 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </>
          )}

          {/* Kumis Kiri & Kanan */}
          <line x1="4" y1="21" x2="10" y2="22" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
          <line x1="4" y1="25" x2="10" y2="24" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
          <line x1="40" y1="21" x2="34" y2="22" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
          <line x1="40" y1="25" x2="34" y2="24" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
        </svg>
      </div>

      {/* Ekor Kucing Bergoyang */}
      <motion.div
        animate={{
          rotate: isMoving ? [-25, 25, -25] : [-8, 8, -8],
        }}
        transition={{ repeat: Infinity, duration: isMoving ? 0.4 : 1.6, ease: "easeInOut" }}
        className="absolute -right-3 bottom-2 w-4 h-6 origin-bottom-left pointer-events-none"
      >
        <svg viewBox="0 0 16 24" className="w-full h-full text-zinc-900 dark:text-zinc-100">
          <path d="M 2 22 Q 14 14 10 4 Q 8 0 4 2" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* Kaki Kucing Kiri & Kanan */}
      <motion.div
        animate={{ y: isMoving ? [0, -4, 0] : 0 }}
        transition={{ repeat: Infinity, duration: 0.3, delay: 0.05 }}
        className="absolute -bottom-1 left-3 w-3 h-3 bg-zinc-900 dark:bg-zinc-100 rounded-full border-t border-zinc-700/50"
      />
      <motion.div
        animate={{ y: isMoving ? [0, -4, 0] : 0 }}
        transition={{ repeat: Infinity, duration: 0.3, delay: 0.2 }}
        className="absolute -bottom-1 right-3 w-3 h-3 bg-zinc-900 dark:bg-zinc-100 rounded-full border-t border-zinc-700/50"
      />
    </div>
  );
}

// -------------------------------------------------------------
// 2. GRAFIS ROBOT MECHA DROID (BYTE-AERO) DENGAN JETPACK THRUSTER
// -------------------------------------------------------------
function RobotGraphic({
  fleeing,
  surrendered,
  interacting,
  isMoving,
}: {
  fleeing: boolean;
  surrendered: boolean;
  interacting: boolean;
  isMoving: boolean;
}) {
  return (
    <div className="relative w-14 h-14">
      {/* Antena dengan Lampu Indikator Berkedip */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ repeat: Infinity, duration: fleeing ? 0.3 : 1.2 }}
          className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
        />
        <div className="w-0.5 h-2 bg-zinc-500" />
      </div>

      {/* Sayap / Thruster Samping Mecha */}
      <motion.div
        animate={{ y: [-1, 2, -1] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="absolute -left-2.5 top-4 w-3 h-6 bg-zinc-800 dark:bg-zinc-300 rounded-l-md border border-zinc-600/40 shadow-sm"
      />
      <motion.div
        animate={{ y: [-1, 2, -1] }}
        transition={{ repeat: Infinity, duration: 0.8 }}
        className="absolute -right-2.5 top-4 w-3 h-6 bg-zinc-800 dark:bg-zinc-300 rounded-r-md border border-zinc-600/40 shadow-sm"
      />

      {/* Badan Droid Melayang */}
      <div className="w-14 h-14 rounded-2xl bg-zinc-950 dark:bg-zinc-100 shadow-2xl border-2 border-zinc-700/60 dark:border-zinc-300 relative flex items-center justify-center p-2">
        {/* Layar Visor CRT Kaca Gelap */}
        <div className="w-full h-full rounded-xl bg-black flex items-center justify-center relative overflow-hidden border border-cyan-500/30">
          {/* Scanline Grid Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(6,182,212,0.1)_51%)] bg-[length:100%_4px] pointer-events-none" />

          {/* LED Digital Display Expression */}
          <div className="text-cyan-400 font-mono font-black text-sm tracking-wider select-none z-10">
            {surrendered ? (
              <span className="text-rose-400 text-xs">[ X _ X ]</span>
            ) : fleeing ? (
              <span className="text-amber-400 animate-pulse text-xs">[ ! _ ! ]</span>
            ) : interacting ? (
              <span className="text-pink-400 text-xs">[ ^ ▽ ^ ]</span>
            ) : (
              <span className="text-cyan-400 text-xs">[ • ‿ • ]</span>
            )}
          </div>
        </div>
      </div>

      {/* Api Jetpack Bawah (Ion Thruster) */}
      <motion.div
        animate={{
          scaleY: fleeing ? [1.2, 1.8, 1.2] : [0.7, 1.2, 0.7],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{ repeat: Infinity, duration: 0.15 }}
        className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-gradient-to-b from-cyan-400 via-sky-500 to-transparent rounded-b-full blur-[1px] shadow-[0_0_10px_rgba(6,182,212,0.9)]"
      />
    </div>
  );
}

// -------------------------------------------------------------
// 3. GRAFIS SQUISHY SLIME (BOBA-PUDDING) DENGAN JIGGLE PHYSICS
// -------------------------------------------------------------
function SlimeGraphic({
  fleeing,
  surrendered,
  interacting,
  isMoving,
}: {
  fleeing: boolean;
  surrendered: boolean;
  interacting: boolean;
  isMoving: boolean;
}) {
  return (
    <div className="relative w-14 h-14 flex items-end justify-center">
      {/* Daun / Tunas Kecil di Kepala */}
      <motion.div
        animate={{ rotate: isMoving ? [-15, 15, -15] : [-4, 4, -4] }}
        transition={{ repeat: Infinity, duration: 0.5 }}
        className="absolute -top-2 left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none"
      >
        <span className="text-xs">🌱</span>
      </motion.div>

      {/* Tubuh Slime Jelly Kenyal */}
      <motion.div
        animate={{
          scaleX: surrendered ? 1.35 : fleeing ? [0.9, 1.15, 0.9] : isMoving ? [1.05, 0.95, 1.05] : [1, 1.04, 1],
          scaleY: surrendered ? 0.65 : fleeing ? [1.15, 0.9, 1.15] : isMoving ? [0.95, 1.05, 0.95] : [1, 0.96, 1],
        }}
        transition={{ repeat: Infinity, duration: fleeing ? 0.2 : 0.7, ease: "easeInOut" }}
        className="w-13 h-12 rounded-t-[28px] rounded-b-[20px] bg-gradient-to-t from-pink-500 to-rose-300 dark:from-pink-600 dark:to-rose-400 shadow-xl border border-pink-300/60 relative flex flex-col items-center justify-center overflow-hidden"
      >
        {/* Kilauan Cahaya Jelly Glossy */}
        <div className="absolute top-1.5 left-2 w-3.5 h-1.5 bg-white/70 rounded-full transform -rotate-15" />
        <div className="absolute top-3 left-1.5 w-1 h-1 bg-white/60 rounded-full" />

        {/* Wajah Imut Slime */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          {surrendered ? (
            // Mata Berair Nyerah (ToT)
            <div className="flex items-center gap-3">
              <span className="text-xs font-black text-white">T</span>
              <span className="text-[10px] text-white">﹏</span>
              <span className="text-xs font-black text-white">T</span>
            </div>
          ) : fleeing ? (
            // Mata Ketakutan bulat bergetar
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-black rounded-full" />
              </div>
              <div className="w-2.5 h-2.5 bg-white rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-black rounded-full" />
              </div>
            </div>
          ) : interacting ? (
            // Mata Bintang / Senyum Lucu (≧◡≦)
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-2.5">
                <span className="text-white text-xs font-bold">^</span>
                <span className="text-white text-xs font-bold">^</span>
              </div>
              <div className="w-2 h-1 bg-white/90 rounded-full mt-0.5" />
            </div>
          ) : (
            // Mata Bulat Lucu & Pipi Merona
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2.5 bg-zinc-900 dark:bg-black rounded-full relative">
                  <div className="w-1 h-1 bg-white rounded-full absolute top-0.5 right-0.5" />
                </div>
                <div className="w-2 h-2.5 bg-zinc-900 dark:bg-black rounded-full relative">
                  <div className="w-1 h-1 bg-white rounded-full absolute top-0.5 right-0.5" />
                </div>
              </div>
              {/* Senyum Kecil */}
              <div className="w-2 h-1 border-b-2 border-zinc-900 dark:border-black rounded-full mt-0.5" />
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
