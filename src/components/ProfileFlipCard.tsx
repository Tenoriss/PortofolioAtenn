"use client";

import React, { useRef, useState } from "react";
import { Repeat2 } from "lucide-react";
import { PROFILE_DATA } from "@/data/portfolioData";
import { useLanguage } from "./LanguageProvider";

interface ProfileFlipCardProps {
  variant?: "hero" | "about" | "navbar";
  className?: string;
}

/**
 * Interactive 3D Clay Flip Card:
 * - Default Front Side: Original Pixel-Art Avatar + "sleepydevv" badge
 * - Flipped Back Side: Aten's real portrait photo
 * - Desktop / Laptop: Smoothly flips when the mouse cursor hovers over the card
 *   (and can also be clicked to pin/toggle)
 * - Mobile / Touch: Tap the card or swipe left/right on the card to flip!
 *   Includes a subtle tactile tap/flip indicator badge on mobile so visitors
 *   immediately know it's interactive.
 */
export function ProfileFlipCard({
  variant = "hero",
  className = "",
}: ProfileFlipCardProps) {
  const { lang } = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    // If user swipes left/right across the card on mobile (> 22px), flip it
    // and prevent the subsequent synthetic click from double-toggling.
    if (Math.abs(deltaX) > 22) {
      e.preventDefault();
      setFlipped((prev) => !prev);
    }
    touchStartX.current = null;
  };

  if (variant === "navbar") {
    return (
      <span
        className={`flip-perspective flip-card-trigger relative inline-flex w-7 h-7 shrink-0 ${className}`}
      >
        <span
          className="flip-card-inner rounded-full"
          data-flipped={flipped ? "true" : "false"}
        >
          {/* Default Front: Original Pixel Avatar */}
          <span className="flip-card-face rounded-full clay-well border border-teal-primary/25 overflow-hidden flex items-center justify-center p-0.5">
            <img
              src={PROFILE_DATA.pixelAvatarUrl}
              alt="sleepydevv pixel avatar"
              className="w-5 h-5 object-contain pixel-avatar"
            />
          </span>
          {/* Hover/Flip Back: Real Portrait Photo */}
          <span className="flip-card-face flip-card-back rounded-full clay-mint border border-teal-primary/35 overflow-hidden flex items-center justify-center">
            <img
              src={PROFILE_DATA.avatarUrl}
              alt="Foto profil Aten"
              className="w-full h-full object-cover object-top"
            />
          </span>
        </span>
      </span>
    );
  }

  const isHero = variant === "hero";
  const outerRadius = isHero ? "rounded-[28px]" : "rounded-2xl";
  const innerRadius = isHero ? "rounded-[22px]" : "rounded-xl";
  const sizeClass = isHero ? "w-24 h-24 sm:w-28 sm:h-28" : "w-20 h-20";

  return (
    <div className="inline-flex flex-col items-start gap-1.5 shrink-0">
      <button
        type="button"
        onClick={() => setFlipped((prev) => !prev)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-pressed={flipped}
        aria-label={
          lang === "id"
            ? "Kartu profil sleepydevv — arahkan kursor atau ketuk untuk melihat foto asli Aten"
            : "sleepydevv profile card — hover or tap to reveal Aten's photo"
        }
        title={
          lang === "id"
            ? "Arahkan kursor / ketuk untuk membalik kartu"
            : "Hover / tap to flip card"
        }
        className={`flip-perspective flip-card-trigger relative shrink-0 cursor-pointer select-none focus:outline-none group ${sizeClass} ${className}`}
      >
        <div
          className={`flip-card-inner ${outerRadius}`}
          data-flipped={flipped ? "true" : "false"}
        >
          {/* DEFAULT FRONT FACE: Original Pixel Avatar + "sleepydevv" */}
          <div
            className={`flip-card-face ${outerRadius} clay-card border-2 border-teal-primary/85 p-2 flex flex-col items-center justify-center bg-gradient-to-br from-surface via-surface to-mint/55`}
          >
            <img
              src={PROFILE_DATA.pixelAvatarUrl}
              alt="sleepydevv pixel developer avatar"
              className={`${
                isHero ? "w-[74%] h-[74%]" : "w-[76%] h-[76%]"
              } object-contain pixel-avatar drop-shadow-sm`}
            />
            <span
              className={`mt-0.5 font-mono font-bold lowercase tracking-tight text-teal-primary/90 ${
                isHero ? "text-[9px]" : "text-[8px]"
              }`}
            >
              sleepydevv
            </span>
          </div>

          {/* FLIPPED BACK FACE: Aten's Real Portrait Photo */}
          <div
            className={`flip-card-face flip-card-back ${outerRadius} clay-card border-2 border-teal-primary/85 p-1.5 flex items-center justify-center`}
          >
            <div
              className={`w-full h-full ${innerRadius} overflow-hidden relative`}
            >
              <img
                src={PROFILE_DATA.avatarUrl}
                alt="Foto profil Aten"
                className="w-full h-full object-cover object-top"
              />
              <span className="absolute bottom-1 inset-x-1 py-0.5 rounded-full bg-teal-primary/80 text-white font-mono text-[8px] font-bold tracking-wide text-center">
                sleepydevv
              </span>
            </div>
          </div>
        </div>

        {/* Corner Flip Indicator Badge (rotates on hover/tap, shows flip icon on mobile) */}
        <span
          aria-hidden="true"
          className={`absolute -bottom-1.5 -right-1.5 z-10 ${
            isHero ? "w-6 h-6" : "w-5 h-5"
          } rounded-full clay-mint border-2 border-surface flex items-center justify-center shadow-sm transition-transform duration-500 ${
            flipped ? "rotate-180" : ""
          } group-hover:rotate-180`}
        >
          <Repeat2 className="w-3 h-3 text-teal-primary" />
        </span>
      </button>

      {/* Subtle Mobile-Only Tap Hint Pill under the Hero Card */}
      {isHero && (
        <span className="sm:hidden inline-flex items-center gap-1 pl-1 text-[10px] font-mono font-semibold text-teal-secondary/90">
          <Repeat2 className="w-2.5 h-2.5" />
          <span>{lang === "id" ? "Ketuk kartu untuk balik" : "Tap card to flip"}</span>
        </span>
      )}
    </div>
  );
}
