"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function TaglineReveal({
  lines,
  className,
}: {
  lines: string[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [revealedCount, setRevealedCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const lineWords = useMemo(
    () => lines.map((line) => line.split(/\s+/).filter(Boolean)),
    [lines]
  );
  const totalWords = useMemo(
    () => lineWords.reduce((sum, words) => sum + words.length, 0),
    [lineWords]
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setReducedMotion(true);
      setRevealedCount(totalWords);
      return;
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.3;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const nextCount = Math.round(progress * totalWords);
      setRevealedCount((prev) => Math.max(prev, nextCount));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [totalWords]);

  let wordIndex = 0;

  return (
    <div
      ref={containerRef}
      className={cn("max-w-[680px] space-y-2", className)}
    >
      <h2 className="heading-3 sm:heading-2 text-balance">
        {lineWords.map((words, lIdx) => (
          <span key={lIdx} className="block">
            {words.map((word, wIdx) => {
              const current = wordIndex++;
              const active = reducedMotion || current < revealedCount;
              return (
                <span
                  key={`${lIdx}-${wIdx}`}
                  className={cn(
                    "inline-block mr-[0.26em] transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    active ? "opacity-100" : "opacity-30"
                  )}
                >
                  {word}
                </span>
              );
            })}
          </span>
        ))}
      </h2>
    </div>
  );
}
