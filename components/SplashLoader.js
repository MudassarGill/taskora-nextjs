"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";

const TOTAL_SECONDS = 5;

export default function SplashLoader() {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const fadeTimerId = window.setTimeout(() => {
      setFading(true);
    }, (TOTAL_SECONDS - 0.5) * 1000);

    const hideTimerId = window.setTimeout(() => {
      setVisible(false);
    }, TOTAL_SECONDS * 1000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(fadeTimerId);
      window.clearTimeout(hideTimerId);
    };
  }, []);

  if (!visible) return null;

  const progressPercent = ((TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS) * 100;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Sofa Store"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-stone-950 text-white px-6 transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex items-center gap-3 mb-8">
        <Logo className="w-11 h-11" />
        <div className="leading-tight">
          <span className="block text-2xl font-bold tracking-tight text-white">
            Sofa <span className="text-amber-500">Store</span>
          </span>
          <span className="block text-xs uppercase tracking-widest text-stone-400">
            Living &amp; Tables
          </span>
        </div>
      </div>

      {/* Spinner Icon */}
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-4 border-stone-800" />
        <div className="w-16 h-16 rounded-full border-4 border-transparent border-t-amber-500 border-r-amber-500 animate-spin" />
      </div>

      <p className="mt-6 text-sm font-medium text-stone-300 tracking-wide">
        Preparing your showroom... {secondsLeft}s
      </p>

      {/* Progress Bar */}
      <div className="mt-4 w-56 h-1.5 bg-stone-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-amber-500 transition-all duration-1000 ease-linear"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}

