"use client";

/**
 * Scene 8 · The human. The one and only place the abstraction drops:
 * the real portrait un-masks on scroll next to who Amaury actually is.
 */

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { human } from "@/lib/data";
import { Reveal } from "./shared";

export function SceneHuman() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const clip = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(12% 42% 12% 42% round 16px)", "inset(0% 0% 0% 0% round 16px)"],
  );
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <section id="human" ref={ref} className="relative px-5 py-40 md:px-10 md:py-56">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[7fr_5fr]">
        <motion.div
          style={reduce ? undefined : { clipPath: clip }}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl md:order-none"
        >
          <motion.div
            style={reduce ? undefined : { scale: imgScale }}
            className="absolute inset-0"
          >
            <Image
              src={human.portrait}
              alt={human.portraitAlt}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        <div>
          <Reveal>
            <h2 className="text-4xl font-bold tracking-tighter text-foreground md:text-5xl">
              {human.heading}
            </h2>
          </Reveal>
          {human.body.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.06}>
              <p className="mt-6 leading-relaxed text-muted">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.25}>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4">
              {human.interests.map((it) => (
                <li
                  key={it}
                  className="border-t border-border pt-3 text-sm text-foreground/80"
                >
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
