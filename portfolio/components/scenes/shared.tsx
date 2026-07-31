"use client";

/**
 * Shared scene primitives: scroll-reveal wrapper, stat block, and the giant
 * ghost chapter word that anchors each act (display type, not a micro-label).
 */

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Stat({
  value,
  label,
  delay = 0,
}: {
  value: string;
  label: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
          {value}
        </span>
        <span className="max-w-[22ch] text-sm leading-relaxed text-muted">
          {label}
        </span>
      </div>
    </Reveal>
  );
}

/** Huge translucent chapter word floating behind an act's content. */
export function GhostWord({ word }: { word: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute -top-8 left-0 select-none text-[24vw] font-bold leading-none tracking-tighter text-foreground/[0.045] md:-top-16 md:text-[17vw]"
      initial={reduce ? false : { opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      {word}
    </motion.span>
  );
}

export { EASE };
