"use client";

import React, { useEffect, useState } from "react";
import { NAV_CHAPTERS, ProjectEntry } from "@/data/portfolioData";
import { useLanguage } from "./LanguageProvider";
import { EyeOff, MessageCircle, Sparkles, X } from "lucide-react";

interface TinkiMascotProps {
  selectedProject: ProjectEntry | null;
}

type TinkiMood = "happy" | "curious" | "excited" | "gamer" | "proud" | "friendly";

interface ChapterPrompt {
  mood: TinkiMood;
  badge: { id: string; en: string };
  lines: Array<{ id: string; en: string }>;
}

const CHAPTER_PROMPTS: Record<string, ChapterPrompt> = {
  hero: {
    mood: "happy",
    badge: { id: "BAB 01 · PEMBUKA", en: "CH 01 · INTRO" },
    lines: [
      {
        id: "Hai! Aku Tinki, teman ngulik di portofolio Aten. Yuk gulir ke bawah buat menembus portal edisi!",
        en: "Hi! I'm Tinki, Aten's little tinkering guide. Scroll down to fly through the edition portal!",
      },
      {
        id: "Psst... kamu juga bisa ganti bahasa ID / EN kapan saja lewat tombol di atas lho!",
        en: "Psst... you can switch between ID / EN anytime from the top bar!",
      },
    ],
  },
  about: {
    mood: "curious",
    badge: { id: "BAB 02 · PROFIL", en: "CH 02 · STORY" },
    lines: [
      {
        id: "Aten itu mahasiswa Sistem Informasi yang suka prinsip 'Build, Break, Fix' — belajar dari prototipe nyata!",
        en: "Aten is an Information Systems student who loves 'Build, Break, Fix' — learning by shipping real prototypes!",
      },
      {
        id: "Dari Purwokerto, Aten mengeksplorasi 7 bidang sekaligus mulai dari Web, AI, sampai Game 3D.",
        en: "Based in Purwokerto, Aten explores 7 focus areas spanning Web, AI, Mobile, and 3D Games.",
      },
    ],
  },
  stack: {
    mood: "excited",
    badge: { id: "BAB 03 · TEKNOLOGI", en: "CH 03 · STACK" },
    lines: [
      {
        id: "Ini kotak perkakas favorit Aten! Coba klik tab kategori untuk menyaring bahasa, frontend, atau desain.",
        en: "Here's Aten's toolkit! Tap the filter pills to sort by languages, frontend, backend, or design.",
      },
      {
        id: "React, TypeScript, Python, dan Flutter paling sering menemani Aten merakit eksperimen.",
        en: "React, TypeScript, Python, and Flutter are Aten's go-to companions when tinkering.",
      },
    ],
  },
  projects: {
    mood: "excited",
    badge: { id: "BAB 04 · 13 KARYA", en: "CH 04 · 13 WORKS" },
    lines: [
      {
        id: "Ada 13 karya asli di sini! Klik kartu mana pun untuk melihat tangkapan layar penuh & cerita pembuatannya.",
        en: "There are 13 real creations here! Click any card to inspect its full screenshot & case study.",
      },
      {
        id: "Mau cari cepat? Kamu bisa pindah ke mode 'Indeks 01–13' di kanan atas bagian ini!",
        en: "Want a quick overview? Switch to the '01–13 Blueprint Index' mode at the top right of this section!",
      },
    ],
  },
  experiments: {
    mood: "gamer",
    badge: { id: "BAB 05 · EKSPERIMEN", en: "CH 05 · LAB" },
    lines: [
      {
        id: "Bagian favoritku! Coba tekan tombol kontroler ◀ ▶ untuk berpindah antar 8 bioma pulau NexoraLand.",
        en: "My favorite lab! Try pressing the ◀ ▶ controller pad to warp across NexoraLand's 8 island biomes.",
      },
      {
        id: "Di sini semua ide liar diuji coba dulu sebelum jadi sistem yang matang.",
        en: "This is where playful interface and controller ideas get tested before becoming full projects.",
      },
    ],
  },
  journey: {
    mood: "proud",
    badge: { id: "BAB 06 · PERJALANAN", en: "CH 06 · JOURNEY" },
    lines: [
      {
        id: "Lihat garis hijau di kiri linimasa — dia ikut terisi seiring langkah perjalanan belajar Aten!",
        en: "Watch the teal timeline rail fill up as you trace Aten's learning milestones!",
      },
      {
        id: "Setiap proyek kuliah maupun eksplorasi mandiri jadi pijakan tumbuh ke level berikutnya.",
        en: "Every campus project and late-night prototype builds the foundation for what comes next.",
      },
    ],
  },
  contact: {
    mood: "friendly",
    badge: { id: "BAB 07 · KONTAK", en: "CH 07 · CONNECT" },
    lines: [
      {
        id: "Punya ide seru atau ingin kolaborasi? Jangan ragu sapa Aten lewat Email, LinkedIn, atau Instagram ya!",
        en: "Have an idea or want to collaborate? Say hello to Aten via Email, LinkedIn, or Instagram!",
      },
      {
        id: "Terima kasih sudah jalan-jalan bareng Tinki di portofolio Aten! Sampai jumpa di karya berikutnya ✨",
        en: "Thanks for exploring Aten's portfolio with Tinki! See you on the next build ✨",
      },
    ],
  },
};

const HIDDEN_STORAGE_KEY = "aten-tinki-hidden";

export function TinkiMascot({ selectedProject }: TinkiMascotProps) {
  const { lang, t } = useLanguage();

  const [activeChapterId, setActiveChapterId] = useState<string>("hero");
  const [isHidden, setIsHidden] = useState<boolean>(false);
  const [bubbleOpen, setBubbleOpen] = useState<boolean>(true);
  const [lineIndex, setLineIndex] = useState<number>(0);
  const [squish, setSquish] = useState<boolean>(false);

  // Restore hide/show preference; on compact phone screens default bubble to compact avatar so content stays clean
  useEffect(() => {
    if (window.innerWidth < 640) {
      setBubbleOpen(false);
    }
    try {
      const saved = window.localStorage.getItem(HIDDEN_STORAGE_KEY);
      if (saved === "1") {
        setIsHidden(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Track active chapter lightweight via rAF passive scroll
  useEffect(() => {
    let ticking = false;

    const detectChapter = () => {
      const midY = window.innerHeight * 0.45;
      let current = "hero";
      for (const chap of NAV_CHAPTERS) {
        const el = document.getElementById(chap.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= midY) {
            current = chap.id;
          }
        }
      }
      setActiveChapterId((prev) => {
        if (prev !== current) {
          setLineIndex(0);
        }
        return current;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(detectChapter);
        ticking = true;
      }
    };

    const initRaf = window.requestAnimationFrame(detectChapter);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initRaf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleHideTinki = () => {
    setIsHidden(true);
    try {
      window.localStorage.setItem(HIDDEN_STORAGE_KEY, "1");
    } catch {
      // ignore
    }
  };

  const handleShowTinki = () => {
    setIsHidden(false);
    setBubbleOpen(true);
    try {
      window.localStorage.setItem(HIDDEN_STORAGE_KEY, "0");
    } catch {
      // ignore
    }
  };

  const handlePokeTinki = () => {
    setSquish(true);
    window.setTimeout(() => setSquish(false), 240);

    if (!bubbleOpen) {
      setBubbleOpen(true);
      return;
    }

    const prompt = CHAPTER_PROMPTS[activeChapterId] ?? CHAPTER_PROMPTS.hero;
    setLineIndex((prev) => (prev + 1) % prompt.lines.length);
  };

  // Avoid covering the modal when a project case study is open
  if (selectedProject) {
    return null;
  }

  // STATE A: TINKI IS HIDDEN -> Show compact lightweight "Munculkan Tinki" Clay Pill
  if (isHidden) {
    return (
      <div className="fixed bottom-16 sm:bottom-5 right-3 sm:right-6 z-40 safe-bottom-dock">
        <button
          type="button"
          onClick={handleShowTinki}
          aria-label={lang === "id" ? "Munculkan Tinki" : "Show Tinki"}
          className="editions-view-swap inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full clay-mint clay-pill text-[11px] sm:text-xs font-bold text-teal-primary shadow-md hover:brightness-95"
        >
          <TinkiMiniIcon />
          <span>{lang === "id" ? "Munculkan Tinki" : "Show Tinki"}</span>
        </button>
      </div>
    );
  }

  const currentPrompt =
    CHAPTER_PROMPTS[activeChapterId] ?? CHAPTER_PROMPTS.hero;
  const activeLine =
    currentPrompt.lines[lineIndex % currentPrompt.lines.length];

  // STATE B: TINKI IS VISIBLE -> Clay Mascot + Speech Bubble + Explicit Hide Tinki Control
  return (
    <aside
      aria-label="Tinki portfolio guide mascot"
      className="fixed bottom-16 sm:bottom-5 right-3 sm:right-6 z-40 safe-bottom-dock flex flex-col items-end gap-2 sm:gap-2.5 max-w-[calc(100vw-24px)] sm:max-w-[305px] pointer-events-none"
    >
      {/* Speech Bubble */}
      {bubbleOpen && (
        <div className="pointer-events-auto editions-view-swap clay-panel rounded-[24px] p-4 space-y-2.5 relative">
          {/* Bubble Top Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-full clay-lime font-mono text-[10px] font-bold text-teal-primary">
                TINKI
              </span>
              <span className="font-mono text-[10px] text-teal-secondary font-bold truncate">
                {t(currentPrompt.badge)}
              </span>
            </div>

            {/* Close Bubble Only */}
            <button
              type="button"
              onClick={() => setBubbleOpen(false)}
              title={lang === "id" ? "Tutup pesan" : "Minimize message"}
              aria-label={lang === "id" ? "Tutup pesan" : "Minimize message"}
              className="w-6 h-6 rounded-full clay-well flex items-center justify-center text-muted hover:text-teal-primary transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Guide Text */}
          <p className="text-xs text-teal-primary/90 leading-relaxed font-medium">
            {t(activeLine)}
          </p>

          {/* Bubble Footer Controls: Next Tip + Hide Tinki */}
          <div className="pt-2 border-t border-line flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePokeTinki}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-secondary hover:text-teal-primary transition-colors"
            >
              <Sparkles className="w-3 h-3" />
              <span>{lang === "id" ? "Tips lain" : "Next tip"}</span>
            </button>

            <button
              type="button"
              onClick={handleHideTinki}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full clay-well text-[10px] font-mono font-bold text-muted hover:text-teal-primary transition-colors"
            >
              <EyeOff className="w-3 h-3" />
              <span>{lang === "id" ? "Sembunyikan Tinki" : "Hide Tinki"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Tinki Character Row + Quick Hide Button when bubble is minimized */}
      <div className="pointer-events-auto flex items-center gap-2">
        {!bubbleOpen && (
          <div className="editions-view-swap flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setBubbleOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full clay-card text-[11px] font-bold text-teal-primary"
            >
              <MessageCircle className="w-3 h-3 text-teal-secondary" />
              <span>{lang === "id" ? "Tanya Tinki" : "Ask Tinki"}</span>
            </button>
            <button
              type="button"
              onClick={handleHideTinki}
              title={lang === "id" ? "Sembunyikan Tinki" : "Hide Tinki"}
              aria-label={lang === "id" ? "Sembunyikan Tinki" : "Hide Tinki"}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full clay-well text-[10px] font-mono font-bold text-muted hover:text-teal-primary"
            >
              <EyeOff className="w-3 h-3" />
              <span>{lang === "id" ? "Hide Tinki" : "Hide Tinki"}</span>
            </button>
          </div>
        )}

        {/* Tactile Clay 3D Tinki Avatar Button */}
        <button
          type="button"
          onClick={handlePokeTinki}
          aria-label={
            lang === "id"
              ? "Klik Tinki untuk sapaan berikutnya"
              : "Click Tinki for next guide tip"
          }
          className={`group relative w-14 h-14 sm:w-16 sm:h-16 rounded-[20px] sm:rounded-[22px] clay-mint border-2 border-white/90 flex items-center justify-center transition-transform duration-200 ${
            squish ? "scale-90 translate-y-1" : "hover:-translate-y-1"
          }`}
        >
          <div className="tinki-bob w-12 h-12 sm:w-14 sm:h-14">
            <TinkiClaySvg mood={currentPrompt.mood} />
          </div>

          {/* Little Name Tag Pill */}
          <span className="absolute -bottom-1.5 px-2 py-0.5 rounded-full clay-btn-teal font-mono text-[8px] sm:text-[9px] font-bold tracking-wider text-mint-soft">
            TINKI
          </span>
        </button>
      </div>
    </aside>
  );
}

/* ============================================================================
 * PURE INLINE CLAY 3D SVG FOR TINKI (~2 KB, ZERO NETWORK REQUESTS)
 * ============================================================================ */
function TinkiClaySvg({ mood }: { mood: TinkiMood }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full overflow-visible"
    >
      <defs>
        {/* Clay Body 3D Gradient */}
        <radialGradient id="tinkiBodyGrad" cx="35%" cy="25%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#DFF5EA" />
          <stop offset="100%" stopColor="#B8E6D2" />
        </radialGradient>

        {/* Clay Ear / Cheek Accent */}
        <linearGradient id="tinkiLimeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F4FCEB" />
          <stop offset="100%" stopColor="#D7EEBE" />
        </linearGradient>

        {/* Deep Teal Screen Visor */}
        <linearGradient id="tinkiVisorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0C4F59" />
          <stop offset="100%" stopColor="#062E35" />
        </linearGradient>
      </defs>

      {/* Tinkerer Antenna Stem + Glowing Bulb */}
      <path
        d="M40 16V8"
        stroke="#073D45"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Tiny Wrench / Star Nut Collar */}
      <rect
        x="35"
        y="13"
        width="10"
        height="4"
        rx="2"
        fill="#167C82"
      />
      <circle
        cx="40"
        cy="6.5"
        r="4.5"
        fill="url(#tinkiLimeGrad)"
        stroke="#073D45"
        strokeWidth="2"
      />
      <circle cx="38.7" cy="5.2" r="1.3" fill="#FFFFFF" />

      {/* Left & Right Soft Clay Side Pods (Headphone / Tinkerer Ears) */}
      <rect
        x="7"
        y="34"
        width="8"
        height="16"
        rx="4"
        fill="url(#tinkiLimeGrad)"
        stroke="#073D45"
        strokeWidth="2"
      />
      <rect
        x="65"
        y="34"
        width="8"
        height="16"
        rx="4"
        fill="url(#tinkiLimeGrad)"
        stroke="#073D45"
        strokeWidth="2"
      />

      {/* Main Chubby Clay Head/Body */}
      <rect
        x="13"
        y="16"
        width="54"
        height="48"
        rx="22"
        fill="url(#tinkiBodyGrad)"
        stroke="#073D45"
        strokeWidth="2.4"
      />

      {/* Top Specular Clay Highlight */}
      <path
        d="M25 22C31 19.5 47 19.5 54 22"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Face Screen Visor */}
      <rect
        x="20"
        y="26"
        width="40"
        height="26"
        rx="12"
        fill="url(#tinkiVisorGrad)"
        stroke="#05272D"
        strokeWidth="1.5"
      />

      {/* Visor Glass Reflection */}
      <path
        d="M25 30H33"
        stroke="#DFF5EA"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Dynamic Mood Eyes + Mouth */}
      <g className="tinki-eye-blink">
        {mood === "gamer" ? (
          <>
            {/* Happy Pixel Chevron Eyes `^ ^` */}
            <path
              d="M27 38L30.5 34.5L34 38"
              stroke="#DFF5EA"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M46 38L49.5 34.5L53 38"
              stroke="#DFF5EA"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : mood === "excited" ? (
          <>
            {/* Sparkly Wide Eyes */}
            <circle cx="30.5" cy="37" r="4" fill="#DFF5EA" />
            <circle cx="31.8" cy="35.7" r="1.4" fill="#FFFFFF" />
            <circle cx="49.5" cy="37" r="4" fill="#DFF5EA" />
            <circle cx="50.8" cy="35.7" r="1.4" fill="#FFFFFF" />
          </>
        ) : (
          <>
            {/* Warm Rounded Bot Eyes */}
            <circle cx="30.5" cy="37" r="3.4" fill="#DFF5EA" />
            <circle cx="31.5" cy="36" r="1.1" fill="#FFFFFF" />
            <circle cx="49.5" cy="37" r="3.4" fill="#DFF5EA" />
            <circle cx="50.5" cy="36" r="1.1" fill="#FFFFFF" />
          </>
        )}
      </g>

      {/* Soft Mint Rosy Cheeks */}
      <ellipse cx="25.5" cy="42.5" rx="2.6" ry="1.4" fill="#5CE1C6" opacity="0.55" />
      <ellipse cx="54.5" cy="42.5" rx="2.6" ry="1.4" fill="#5CE1C6" opacity="0.55" />

      {/* Cute Mouth */}
      {mood === "curious" ? (
        <circle cx="40" cy="44" r="2.2" stroke="#E9F6D9" strokeWidth="2" />
      ) : (
        <path
          d="M36 43.2C37.3 45.6 42.7 45.6 44 43.2"
          stroke="#E9F6D9"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function TinkiMiniIcon() {
  return (
    <span className="w-5 h-5 rounded-full bg-teal-primary flex items-center justify-center shrink-0">
      <span className="w-1.5 h-1.5 rounded-full bg-mint-soft mr-0.5" />
      <span className="w-1.5 h-1.5 rounded-full bg-mint-soft" />
    </span>
  );
}
