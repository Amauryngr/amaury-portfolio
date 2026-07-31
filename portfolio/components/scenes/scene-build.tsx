"use client";

/**
 * Scene 3 · Build (VitalityX). Asymmetric composition: ghost chapter word,
 * story column pushed right, stats emerging along a hairline.
 */

import { proofs } from "@/lib/data";
import { GhostWord, Reveal, Stat } from "./shared";

const proof = proofs[0];

export function SceneBuild() {
  return (
    <section id={proof.id} className="relative px-5 py-40 md:px-10 md:py-56">
      <div className="relative mx-auto max-w-6xl">
        <GhostWord word={proof.chapter} />

        <div className="relative md:ml-[28%] md:max-w-2xl">
          <Reveal>
            <p className="text-sm text-muted">
              {proof.org} · {proof.role} · {proof.period}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-4xl font-bold tracking-tighter text-foreground md:text-6xl">
              {proof.headline}
            </h2>
          </Reveal>
          {proof.story.map((p, i) => (
            <Reveal key={i} delay={0.14 + i * 0.06}>
              <p className="mt-6 max-w-[62ch] leading-relaxed text-muted">
                {p}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-border pt-10 sm:grid-cols-3 md:ml-[28%] md:max-w-2xl">
          {proof.stats.map((s, i) => (
            <Stat key={s.label} value={s.value} label={s.label} delay={i * 0.1} />
          ))}
        </div>

        <Reveal delay={0.2} className="md:ml-[28%]">
          <ul className="mt-10 flex flex-wrap gap-2.5">
            {proof.skills.map((s) => (
              <li
                key={s}
                className="rounded-full border border-border px-4 py-1.5 text-sm text-muted"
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
