"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIMENTS_DATA } from "@/data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { useLanguage } from "./LanguageProvider";
import { Compass, FlaskConical, Gamepad2, Sliders, Sparkles } from "lucide-react";

const BIOMES = [
  {
    id: 1,
    name: "Caldera Citadel",
    tone: "#DFF5EA",
    note: {
      id: "Misi Data Explorer & Benteng Kaldera",
      en: "Data Explorer & Volcanic Fortress",
    },
  },
  {
    id: 2,
    name: "Candy Cane Isle",
    tone: "#E2F2F5",
    note: {
      id: "Jalur Konsep Input–Process–Output",
      en: "Input–Process–Output Trail",
    },
  },
  {
    id: 3,
    name: "Violet Spore Grove",
    tone: "#EEF0F8",
    note: {
      id: "Eksplorasi Sistem Informasi",
      en: "Information Systems Discovery",
    },
  },
  {
    id: 4,
    name: "Palm Cove Hut",
    tone: "#EAF4EC",
    note: {
      id: "Jaringan Data Pesisir",
      en: "Coastal Data Network",
    },
  },
  {
    id: 5,
    name: "Mossy Ruins",
    tone: "#E9F6D9",
    note: {
      id: "Sandi & Logika Reruntuhan",
      en: "Ancient Cipher & Logic",
    },
  },
  {
    id: 6,
    name: "Sunstone Highlands",
    tone: "#F4F6E1",
    note: {
      id: "Puncak Sinyal & Telemetri",
      en: "Signal & Telemetry Peak",
    },
  },
  {
    id: 7,
    name: "Emerald Savannah",
    tone: "#E4F5E8",
    note: {
      id: "Kuis Penemuan Wilayah",
      en: "Regional Ecosystem Quiz",
    },
  },
  {
    id: 8,
    name: "Ruby Crystal Caves",
    tone: "#D8F2E5",
    note: {
      id: "Misi Puncak Cyber Guardian",
      en: "Cyber Guardian Finale",
    },
  },
];

export function ExperimentsSection() {
  const { prefersReducedMotion } = useSmoothScroll();
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeBiome, setActiveBiome] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const sandboxEl = sectionRef.current?.querySelector(".exp-sandbox-sheet");
      if (sandboxEl) {
        gsap.fromTo(
          sandboxEl,
          { y: 48, scale: 0.95, opacity: 0.35 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sandboxEl,
              start: "top 95%",
              end: "top 58%",
              scrub: 0.45,
            },
          }
        );
      }

      gsap.fromTo(
        ".exp-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const currentBiome = BIOMES[activeBiome];

  const stepBiome = (delta: number) => {
    setActiveBiome((prev) => (prev + delta + BIOMES.length) % BIOMES.length);
  };

  return (
    <section
      id="experiments"
      ref={sectionRef}
      className="relative py-20 sm:py-32 px-3.5 sm:px-6 lg:px-10 bg-surface border-t border-line"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Section Header */}
        <div className="exp-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-teal-secondary font-bold">
              <span className="px-2.5 py-0.5 rounded-full clay-lime text-teal-primary">
                {lang === "id" ? "BAB 05" : "CHAPTER 05"}
              </span>
              <span>
                {lang === "id"
                  ? "EKSPERIMEN & EKSPLORASI KREATIF"
                  : "EXPERIMENTS & CREATIVE EXPLORATIONS"}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-teal-primary leading-[1.08]">
              {lang === "id"
                ? "Prototipe interaktif, studi UI/UX, dan ruang uji coba."
                : "Prototypes, interaction studies, and playful sandboxes."}
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed">
            {lang === "id"
              ? "Ruang laboratorium tempat berbagai konsep antarmuka AI, evaluasi desain, claymorphism, serta kontroler 3D diuji coba."
              : "A dedicated laboratory documenting technical explorations across AI workspaces, UX auditing, claymorphism, and 3D controllers."}
          </p>
        </div>

        {/* Interactive Clay Toy: NexoraLand 8-Biome Mobile Controller Simulator */}
        <div className="exp-sandbox-sheet editions-chapter-sheet clay-panel bg-blueprint-grid-dense p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full clay-btn-teal font-mono text-[11px] font-semibold">
                  <Gamepad2 className="w-3.5 h-3.5 text-mint-soft" />
                  <span>
                    {lang === "id" ? "SIMULASI INTERAKTIF" : "INTERACTIVE SANDBOX"}
                  </span>
                </span>
                <span className="font-mono text-xs text-teal-secondary font-bold">
                  {lang === "id"
                    ? "Terinspirasi dari NexoraLand"
                    : "Inspired by NexoraLand"}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-teal-primary">
                {lang === "id"
                  ? "Uji Jembatan Kontroler Ponsel 8 Bioma Pulau"
                  : "Test the 8-Biome Mobile Controller Bridge"}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {lang === "id" ? (
                  <>
                    Di dalam <strong className="text-teal-primary">NexoraLand</strong>,
                    pemain menjelajahi kepulauan edukasi 3D berisikan delapan bioma
                    sambil mengendalikan karakter secara langsung dari ponsel. Ketuk
                    salah satu bioma atau tekan tombol kontroler di kanan untuk
                    melihat sinkronisasi layar ganda.
                  </>
                ) : (
                  <>
                    In <strong className="text-teal-primary">NexoraLand</strong>,
                    players explore an educational 3D web archipelago across eight
                    biomes while steering from a real-time smartphone controller.
                    Tap any biome or use the pad on the right to preview dual-screen
                    state sync.
                  </>
                )}
              </p>

              {/* 8 Biome Clay Selector Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                {BIOMES.map((biome, index) => {
                  const selected = index === activeBiome;
                  return (
                    <button
                      key={biome.id}
                      type="button"
                      onClick={() => setActiveBiome(index)}
                      className={`rounded-2xl p-3 text-left transition-all ${
                        selected
                          ? "clay-btn-teal -translate-y-0.5"
                          : "clay-card-interactive text-teal-primary"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] font-bold block ${
                          selected ? "text-mint-soft" : "text-teal-secondary"
                        }`}
                      >
                        BIOME 0{biome.id}
                      </span>
                      <span className="text-xs font-bold block mt-0.5 truncate">
                        {biome.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Dual-Screen Output + Tactile Clay Phone Pad */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4">
              {/* Viewport Readout */}
              <div
                className="w-full flex-1 rounded-3xl border border-teal-secondary/20 p-5 transition-colors duration-200 space-y-4"
                style={{
                  backgroundColor: currentBiome.tone,
                  boxShadow:
                    "0 12px 26px -10px rgba(7,61,69,0.1), inset 0 2px 0 rgba(255,255,255,0.9)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-surface text-teal-primary font-bold">
                    3D WEB VIEWPORT
                  </span>
                  <span className="font-mono text-xs font-bold text-teal-secondary">
                    0{currentBiome.id} / 08
                  </span>
                </div>

                <div className="py-3">
                  <p className="font-mono text-[10px] uppercase text-teal-secondary font-bold">
                    {lang === "id" ? "DESTINASI PULAU AKTIF" : "ACTIVE ISLAND ZONE"}
                  </p>
                  <h4 className="font-display text-xl font-bold text-teal-primary mt-1">
                    {currentBiome.name}
                  </h4>
                  <p className="text-xs text-teal-primary/80 mt-1">
                    {t(currentBiome.note)}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-teal-primary/80 border-t border-teal-primary/10 pt-3 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>
                    {lang === "id"
                      ? "Sinyal Kontroler: Tersinkron"
                      : "Controller Signal: Synced"}
                  </span>
                </div>
              </div>

              {/* Tactile Clay Phone Controller */}
              <div className="w-full sm:w-44 shrink-0 rounded-[24px] sm:rounded-[28px] clay-btn-teal p-4 space-y-3">
                <div className="text-center font-mono text-[9px] uppercase tracking-[0.16em] text-mint-soft font-bold">
                  {lang === "id" ? "Kontroler Ponsel" : "Mobile Controller"}
                </div>

                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepBiome(-1)}
                    aria-label="Previous biome"
                    className="w-11 h-11 rounded-2xl bg-teal-deep hover:bg-teal-secondary border border-mint-soft/25 font-mono text-sm font-bold transition-transform active:scale-95"
                  >
                    ◀
                  </button>
                  <button
                    type="button"
                    onClick={() => stepBiome(1)}
                    aria-label="Next biome"
                    className="w-11 h-11 rounded-2xl bg-teal-deep hover:bg-teal-secondary border border-mint-soft/25 font-mono text-sm font-bold transition-transform active:scale-95"
                  >
                    ▶
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActiveBiome((prev) => (prev + 1) % BIOMES.length)
                  }
                  className="w-full py-2 rounded-xl clay-lime text-teal-primary font-mono text-[10px] font-bold uppercase tracking-wider active:scale-95 transition-transform"
                >
                  {lang === "id" ? "Pindah Pulau" : "Warp Island"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Documented Clay Experiment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {EXPERIMENTS_DATA.map((exp) => (
            <div
              key={exp.id}
              className="exp-reveal clay-card-interactive p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold text-teal-secondary">
                    {exp.code}
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full clay-well text-muted font-semibold">
                    {t(exp.status)}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-primary">
                  {exp.domainKey === "ai" ? (
                    <Sparkles className="w-3.5 h-3.5 text-teal-secondary" />
                  ) : exp.domainKey === "ux" ? (
                    <Sliders className="w-3.5 h-3.5 text-teal-secondary" />
                  ) : exp.domainKey === "game" ? (
                    <Compass className="w-3.5 h-3.5 text-teal-secondary" />
                  ) : (
                    <FlaskConical className="w-3.5 h-3.5 text-teal-secondary" />
                  )}
                  <span>{t(exp.domain)}</span>
                </div>

                <h4 className="text-base font-bold text-teal-primary leading-snug">
                  {t(exp.title)}
                </h4>

                <p className="text-xs text-muted leading-relaxed">
                  {t(exp.summary)}
                </p>
              </div>

              {exp.relatedProject && (
                <div className="pt-3 border-t border-line font-mono text-[10px] text-teal-secondary font-semibold">
                  {lang === "id" ? "Terkait: " : "Linked: "}
                  {exp.relatedProject}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
