"use client";

/**
 * Minimal fixed nav: monogram, one contact action, and a 1px scroll
 * progress hairline that doubles as the story's progress bar.
 */

import { motion, useScroll, useSpring } from "motion/react";
import { profile } from "@/lib/data";

export function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="flex h-16 items-center justify-between px-5 md:px-10">
        <a
          href="#top"
          aria-label="Back to top"
          className="font-mono text-sm font-semibold tracking-widest text-foreground/90 transition-colors hover:text-accent-text"
        >
          AN
        </a>
        <div className="flex items-center gap-6">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hidden text-sm text-muted transition-colors hover:text-foreground sm:block"
          >
            LinkedIn
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border bg-background/60 px-4 py-1.5 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:border-accent-border hover:text-accent-text"
          >
            Contact
          </a>
        </div>
      </nav>
      <motion.div
        aria-hidden
        style={{ scaleX: progress, transformOrigin: "0% 50%" }}
        className="h-px w-full bg-accent"
      />
    </header>
  );
}
