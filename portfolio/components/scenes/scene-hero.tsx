"use client";

/**
 * Scene 1 · The spark. The Entity swirls as a nebula; the name assembles
 * out of the same darkness, bottom-left, letter by letter.
 */

import { motion, useReducedMotion } from "motion/react";
import { hero, profile } from "@/lib/data";
import { EASE } from "./shared";

function AssembledLine({ text, delay }: { text: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden">
      <span className="flex">
        {text.split("").map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={
              reduce
                ? false
                : { opacity: 0, y: "0.6em", rotateX: 45, filter: "blur(8px)" }
            }
            animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.9,
              delay: delay + i * 0.045,
              ease: EASE,
            }}
          >
            {ch}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export function SceneHero() {
  const reduce = useReducedMotion();
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] flex-col justify-end px-5 pb-16 md:px-10 md:pb-20"
    >
      <h1 className="text-[13.5vw] font-bold uppercase leading-[0.92] tracking-tighter text-foreground md:text-[10vw]">
        <AssembledLine text={hero.headline[0]} delay={0.3} />
        <AssembledLine text={hero.headline[1]} delay={0.65} />
      </h1>

      <motion.p
        className="mt-6 text-lg text-muted md:text-xl"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.3, ease: EASE }}
      >
        {hero.sub}{" "}
        <span className="text-foreground/70">{profile.availability}.</span>
      </motion.p>
    </section>
  );
}
