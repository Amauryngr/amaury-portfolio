"use client";

/**
 * Scene 7 · Foundation. Schools as calm grouped rows, certifications as
 * chips that surface and settle with stagger, and the real logo carousel
 * closing the block.
 */

import { motion, useReducedMotion } from "motion/react";
import { foundation, orbitLogos } from "@/lib/data";
import { LogoCarousel } from "@/components/logo-carousel";
import { Reveal, EASE } from "./shared";

export function SceneFoundation() {
  const reduce = useReducedMotion();
  return (
    <section id="foundation" className="relative px-5 py-40 md:px-10 md:py-52">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="max-w-3xl text-4xl font-bold tracking-tighter text-foreground md:text-6xl">
            {foundation.heading}
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-y-10 md:grid-cols-3 md:gap-x-10">
          {foundation.schools.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.08}>
              <div className="border-t border-border pt-6">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {s.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <ul className="mt-16 flex flex-wrap gap-3">
          {foundation.certifications.map((c, i) => (
            <motion.li
              key={c}
              initial={reduce ? false : { opacity: 0, y: 18, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: i * 0.09, ease: EASE }}
              className="rounded-full border border-border bg-surface/60 px-4 py-2 text-sm text-muted backdrop-blur"
            >
              {c}
            </motion.li>
          ))}
        </ul>

        <div className="mt-20">
          <LogoCarousel logos={orbitLogos} />
        </div>
      </div>
    </section>
  );
}
