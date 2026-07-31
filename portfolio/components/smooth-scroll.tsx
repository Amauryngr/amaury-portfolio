"use client";

/**
 * Lenis smooth scrolling. Gives the whole story its cinematic glide and
 * keeps native scroll semantics (Motion's useScroll keeps working).
 * Disabled entirely under prefers-reduced-motion.
 */

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "motion/react";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    /* anchors: true lets #contact / #top links glide through Lenis instead
       of being overridden by its internal scroll position */
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: true });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduce]);

  return <>{children}</>;
}
