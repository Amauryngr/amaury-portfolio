"use client";

/**
 * Scene 5 · Scale (ORSYS ×2). A true sticky stack: the 2024 card pins,
 * then the 2025 card slides over it while the first recedes. The company
 * hiring him back is the story; the stack makes it physical.
 */

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { proofs, orsysActs } from "@/lib/data";
import { GhostWord, Reveal } from "./shared";

const proof = proofs[2];

function ActCard({ act, index }: { act: (typeof orsysActs)[number]; index: number }) {
  return (
    <div className="rounded-2xl border border-border bg-surface/80 p-8 backdrop-blur-xl md:p-12">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          {act.title}
        </h3>
        <span className="font-mono text-5xl font-semibold tracking-tighter text-accent-text/90 md:text-6xl">
          {act.year}
        </span>
      </div>
      <p className="mt-2 text-sm text-muted">{act.place}</p>
      <p className="mt-6 text-lg text-foreground/85">{act.summary}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {act.points.map((p) => (
          <li key={p} className="text-sm leading-relaxed text-muted">
            {p}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex gap-12 border-t border-border pt-6">
        {act.stats.map((s) => (
          <div key={s.label}>
            <span className="font-mono text-3xl font-semibold tracking-tight text-foreground">
              {s.value}
            </span>
            <p className="mt-1 max-w-[20ch] text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>
      <span className="sr-only">{`ORSYS act ${index + 1}`}</span>
    </div>
  );
}

export function SceneScale() {
  const stackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });
  /* first card recedes as the second arrives */
  const scale = useTransform(scrollYProgress, [0.2, 0.85], [1, 0.92]);
  const dim = useTransform(scrollYProgress, [0.2, 0.85], [1, 0.45]);

  return (
    <section id={proof.id} className="relative px-5 py-40 md:px-10 md:py-56">
      <div className="relative mx-auto max-w-5xl">
        <GhostWord word={proof.chapter} />

        <div className="relative max-w-2xl">
          <Reveal>
            <p className="text-sm text-muted">
              {proof.org} · {proof.period}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-4xl font-bold tracking-tighter text-foreground md:text-6xl">
              {proof.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-6 max-w-[62ch] leading-relaxed text-muted">
              {proof.story[0]}
            </p>
          </Reveal>
        </div>

        {reduce ? (
          <div className="mt-20 grid gap-8">
            {orsysActs.map((act, i) => (
              <ActCard key={act.year} act={act} index={i} />
            ))}
          </div>
        ) : (
          <div ref={stackRef} className="relative mt-20">
            <div className="sticky top-24 mb-[45vh]">
              <motion.div style={{ scale, opacity: dim }}>
                <ActCard act={orsysActs[0]} index={0} />
              </motion.div>
            </div>
            <div className="sticky top-28 -mt-[30vh]">
              <ActCard act={orsysActs[1]} index={1} />
            </div>
            <div className="h-[35vh]" aria-hidden />
          </div>
        )}
      </div>
    </section>
  );
}
