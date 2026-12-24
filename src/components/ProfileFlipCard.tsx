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
 * Locked-Square 3D Clay Flip Card:
 * - Exact same compact square dimensions as the original Hero/About/Navbar avatar frame:
 *   Hero: 96x96px (w-24 h-24) -> 112x112px (sm:w-28 sm:h-28)
 *   About: 80x80px (w-20 h-20)
 *   Navbar: 28x28px (w-7 h-7)
 * - Default Front Side: Original Pixel Avatar + "sleepydevv"
 * - Flipped Back Side: Aten's real portrait photo
 * - Desktop / Laptop: Hover cursor over the square card to flip smoothly
 * - Mobile / Touch: Tap or swipe left/right on the square card to flip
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
    if (Math.abs(deltaX) > 22) {
      e.preventDefault();
      setFlipped((prev) => !prev);
    }
    touchStartX.current = null;
  };

  if (variant === "navbar") {
    return (
      <span
        className={`flip-perspective flip-card-trigger relative inline-block w-7 h-7 min-w-[28px] max-w-[28px] min-h-[28px] max-h-[28px] shrink-0 ${className}`}
      >
        <span
          className="flip-card-inner rounded-full"
          data-flipped={flipped ? "true" : "false"}
        >
          {/* Default Front: Original Pixel Avatar */}
          <span className="flip-card-face rounded-full clay-well border border-teal-primary/25 flex items-center justify-center">
            <img
              src={PROFILE_DATA.pixelAvatarUrl}
              alt="sleepydevv pixel avatar"
              width={20}
              height={20}
              className="w-5 h-5 max-w-[20px] max-h-[20px] object-contain pixel-avatar"
            />
          </span>

          {/* Flipped Back: Real Portrait Photo */}
          <span className="flip-card-face flip-card-back rounded-full clay-mint border border-teal-primary/35 flex items-center justify-center">
            <img
              src={PROFILE_DATA.avatarUrl}
              alt="Foto profil Aten"
              width={28}
              height={28}
              className="w-7 h-7 max-w-[28px] max-h-[28px] object-cover object-top rounded-full"
            />
          </span>
        </span>
      </span>
    );
  }

  const isHero = variant === "hero";
  const boxSizeClass = isHero
    ? "w-24 h-24 sm:w-28 sm:h-28 aspect-square"
    : "w-20 h-20 aspect-square";
  const outerRadius = isHero ? "rounded-[28px]" : "rounded-2xl";
  const innerRadius = isHero ? "rounded-[22px]" : "rounded-xl";
  const pixelImgClass = isHero
    ? "w-14 h-14 sm:w-16 sm:h-16"
    : "w-12 h-12";

  return (
    <button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-pressed={flipped}
      aria-label={
        lang === "id"
          ? "Kartu profil sleepydevv — arahkan kursor atau ketuk untuk melihat foto asli Aten"
          : "sleepydevv profile card — hover or tap to switch to Aten's photo"
      }
      title={
        lang === "id"
          ? "Arahkan kursor / ketuk kartu untuk switch"
          : "Hover / tap card to switch"
      }
      className={`flip-perspective flip-card-trigger relative block shrink-0 cursor-pointer select-none focus:outline-none group ${boxSizeClass} ${className}`}
    >
      <div
        className={`flip-card-inner ${outerRadius}`}
        data-flipped={flipped ? "true" : "false"}
      >
        {/* DEFAULT FRONT FACE: Original Pixel Avatar + "sleepydev" */}
        <div
          className={`flip-card-face ${outerRadius} clay-card border-2 border-teal-primary/85 p-2 flex flex-col items-center justify-center bg-surface`}
        >
          <img
            src={PROFILE_DATA.pixelAvatarUrl}
            alt="sleepydev pixel developer avatar"
            width={64}
            height={64}
            className={`${pixelImgClass} object-contain pixel-avatar shrink-0`}
          />
          <span
            className={`mt-1 px-1.5 py-0.5 rounded-full clay-lime font-mono font-bold lowercase leading-none tracking-tight text-teal-primary ${
              isHero ? "text-[9px]" : "text-[7.5px]"
            }`}
          >
            sleepydev
          </span>
        </div>

        {/* FLIPPED BACK FACE: Exact Same Square Frame with Aten's Real Portrait Photo + "Fredsa Stanlye @ Aten" */}
        <div
          className={`flip-card-face flip-card-back ${outerRadius} clay-card border-2 border-teal-primary/85 p-1.5 flex items-center justify-center bg-surface`}
        >
          <div className={`w-full h-full ${innerRadius} overflow-hidden relative`}>
            <img
              src={PROFILE_DATA.avatarUrl}
              alt="Fredsa Stanlye @ Aten"
              width={112}
              height={112}
              className="w-full h-full object-cover object-top"
            />
            <span
              className={`absolute bottom-1 inset-x-1 px-1 py-0.5 rounded-md bg-teal-primary/85 text-white font-sans font-bold leading-[1.1] tracking-tight text-center ${
                isHero ? "text-[7px] sm:text-[7.5px]" : "text-[6.2px]"
              }`}
            >
              Fredsa Stanlye @ Aten
            </span>
          </div>
        </div>
      </div>

      {/* Small Corner Switch Badge (exact same position as the original green status dot!) */}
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
  );
}
