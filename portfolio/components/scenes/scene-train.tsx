"use client";

/**
 * Scene 4 · Train (the AI model). Monolith layout: one oversized ranking
 * scales up out of the neural lattice as you scroll, story beneath.
 */

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { proofs } from "@/lib/data";
import { Reveal } from "./shared";

const proof = proofs[1];

export function SceneTrain() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.72, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <section id={proof.id} ref={ref} className="relative px-5 py-40 md:py-56">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <Reveal>
          <p className="text-sm text-muted">
            {proof.org} · {proof.role}
          </p>
        </Reveal>

        <motion.p
          style={reduce ? undefined : { scale, opacity }}
          className="mt-8 bg-gradient-to-b from-foreground to-foreground/40 bg-clip-text font-mono text-[16vw] font-bold leading-none tracking-tighter text-transparent md:text-[11rem]"
        >
          TOP 100
        </motion.p>
        <Reveal delay={0.1}>
          <p className="mt-2 text-sm text-muted">
            Open LLM Leaderboard, worldwide
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <h2 className="mt-16 max-w-3xl text-3xl font-bold tracking-tighter text-foreground md:text-5xl">
            {proof.headline}
          </h2>
        </Reveal>
        {proof.story.map((p, i) => (
          <Reveal key={i} delay={0.2 + i * 0.06}>
            <p className="mt-6 max-w-[58ch] leading-relaxed text-muted">{p}</p>
          </Reveal>
        ))}

        <Reveal delay={0.3}>
          <ul className="mt-12 flex flex-wrap justify-center gap-2.5">
            {proof.skills.map((s) => (
              <li
                key={s}
                className="rounded-full border border-accent-border bg-accent-soft px-4 py-1.5 text-sm text-accent-text"
              >
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
