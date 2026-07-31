"use client";

/**
 * Scene 6 · Explore (South Korea). Full-width editorial layout while the
 * Entity becomes a globe: wide headline, story, then the five languages as
 * a single interactive row.
 */

import { proofs, languages } from "@/lib/data";
import { Reveal, Stat } from "./shared";

const proof = proofs[3];

export function SceneExplore() {
  return (
    <section id={proof.id} className="relative px-5 py-40 md:px-10 md:py-56">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm text-muted">
            {proof.org} · {proof.period}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 max-w-4xl text-4xl font-bold tracking-tighter text-foreground md:text-7xl">
            {proof.headline}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_auto]">
          <div>
            {proof.story.map((p, i) => (
              <Reveal key={i} delay={0.12 + i * 0.06}>
                <p className="mt-4 max-w-[60ch] leading-relaxed text-muted first:mt-0">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
          <div className="flex gap-12 md:flex-col md:gap-8">
            {proof.stats.map((s, i) => (
              <Stat key={s.label} value={s.value} label={s.label} delay={0.15 + i * 0.1} />
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <ul className="mt-16 flex flex-wrap gap-3">
            {languages.map((l) => (
              <li
                key={l.label}
                className="group flex items-baseline gap-2 rounded-full border border-border px-5 py-2.5 transition-colors hover:border-accent-border hover:bg-accent-soft"
              >
                <span className="text-sm font-medium text-foreground">
                  {l.label}
                </span>
                <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent-text">
                  {l.level}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
