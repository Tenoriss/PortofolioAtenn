"use client";

import { useEffect } from "react";

/**
 * Lightweight Animated Browser Tab Favicon (~2 KB)
 * Draws a crisp 32x32 Clay Tinki frame on an offscreen canvas at a calm 2.5 fps
 * so the tab icon gently bobs, blinks, and pulses its antenna in Chrome, Safari,
 * Edge, and Firefox — pausing automatically whenever the tab is hidden.
 */
const FRAMES: Array<{ dy: number; blink: boolean; glow: string }> = [
  { dy: 0, blink: false, glow: "#E9F6D9" },
  { dy: -1, blink: false, glow: "#5CE1C6" },
  { dy: -1, blink: true, glow: "#5CE1C6" },
  { dy: 0, blink: false, glow: "#DFF5EA" },
  { dy: 1, blink: false, glow: "#E9F6D9" },
  { dy: 0, blink: false, glow: "#5CE1C6" },
];

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function AnimatedTabIcon() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Pre-render the 6 tiny PNG data URLs once on mount (zero continuous CPU work!)
    const renderedFrames = FRAMES.map(({ dy, blink, glow }) => {
      ctx.clearRect(0, 0, 32, 32);

      // Clean rounded white badge so it stands out on dark & light browser tabs
      ctx.fillStyle = "#FFFFFF";
      drawRoundRect(ctx, 1, 1, 30, 30, 9);
      ctx.fill();

      // Antenna stem
      ctx.strokeStyle = "#073D45";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(16, 9 + dy);
      ctx.lineTo(16, 5 + dy);
      ctx.stroke();

      // Antenna orb
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(16, 4.5 + dy, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Clay body
      ctx.fillStyle = "#DFF5EA";
      ctx.strokeStyle = "#073D45";
      ctx.lineWidth = 1.8;
      drawRoundRect(ctx, 5, 8 + dy, 22, 20, 7.5);
      ctx.fill();
      ctx.stroke();

      // Deep teal visor
      ctx.fillStyle = "#073D45";
      drawRoundRect(ctx, 7.5, 11.5 + dy, 17, 12, 4.8);
      ctx.fill();

      // Eyes
      ctx.fillStyle = "#DFF5EA";
      if (blink) {
        ctx.fillRect(10.5, 16.5 + dy, 3.6, 1.3);
        ctx.fillRect(17.9, 16.5 + dy, 3.6, 1.3);
      } else {
        ctx.beginPath();
        ctx.arc(12.3, 16.8 + dy, 1.9, 0, Math.PI * 2);
        ctx.arc(19.7, 16.8 + dy, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cute mint smile
      ctx.strokeStyle = "#5CE1C6";
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(16, 19.2 + dy, 2.3, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      return canvas.toDataURL("image/png");
    });

    let link = document.querySelector<HTMLLinkElement>(
      "link[rel='icon'][data-animated='true']"
    );
    if (!link) {
      // Remove default static icon links so Chrome doesn't prioritize them over our dynamic link
      document
        .querySelectorAll("link[rel='icon'], link[rel='shortcut icon']")
        .forEach((el) => el.parentNode?.removeChild(el));

      link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/png";
      link.setAttribute("data-animated", "true");
      document.head.appendChild(link);
    }

    let idx = 0;
    link.href = renderedFrames[0];

    const timer = window.setInterval(() => {
      if (document.hidden || !link) return;
      idx = (idx + 1) % renderedFrames.length;
      link.href = renderedFrames[idx];
    }, 360);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return null;
}
