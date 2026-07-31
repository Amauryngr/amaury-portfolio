"use client";

/**
 * Scene 2 · The ignition. Pinned viewport; the manifesto lines scrub in and
 * out with scroll while the Entity condenses into its core. Centered type is
 * deliberate here: the message is the design.
 */

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { manifesto } from "@/lib/data";

function ScrubLine({
  progress,
  range,
  children,
  className,
}: {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  children: string;
  className: string;
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [40, 0, 0, -40]);
  return (
    <motion.p style={{ opacity, y }} className={className}>
      {children}
    </motion.p>
  );
}

export function SceneManifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  if (reduce) {
    return (
      <section className="relative flex min-h-[100dvh] flex-col items-center justify-center gap-6 px-5 text-center">
        <p className="text-3xl font-semibold tracking-tight md:text-5xl">
          {manifesto.lines[0]} {manifesto.lines[1]}
        </p>
        <p className="text-5xl font-bold tracking-tighter text-accent-text md:text-7xl">
          {manifesto.punch}
        </p>
        <p className="text-lg text-muted">{manifesto.coda}</p>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[380vh]">
      <div className="sticky top-0 flex h-[100dvh] items-center justify-center px-5">
        <div className="relative w-full max-w-4xl text-center">
          <ScrubLine
            progress={scrollYProgress}
            range={[0.02, 0.14, 0.24, 0.34]}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-4xl font-semibold tracking-tight text-foreground md:text-6xl"
          >
            {manifesto.lines[0]}
          </ScrubLine>
          <ScrubLine
            progress={scrollYProgress}
            range={[0.28, 0.38, 0.48, 0.58]}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-4xl font-semibold tracking-tight text-foreground md:text-6xl"
          >
            {manifesto.lines[1]}
          </ScrubLine>
          <ScrubLine
            progress={scrollYProgress}
            range={[0.52, 0.62, 0.78, 0.92]}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-7xl font-bold tracking-tighter text-accent-text md:text-[9rem]"
          >
            {manifesto.punch}
          </ScrubLine>
          <ScrubLine
            progress={scrollYProgress}
            range={[0.8, 0.88, 0.96, 1]}
            className="absolute inset-x-0 top-[68%] text-base text-muted md:text-lg"
          >
            {manifesto.coda}
          </ScrubLine>
        </div>
      </div>
    </section>
  );
}
