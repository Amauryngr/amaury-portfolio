"use client";

/**
 * Final scene · the invitation. Adapted from the cinematic-footer reference:
 * giant ghost word parallaxing behind the headline, breathing aurora, faint
 * grid, glass pills and magnetic buttons, credits bar with back to top.
 *
 * Two differences from the reference, both deliberate:
 *  - motion runs on Motion (useScroll / springs) instead of GSAP, because the
 *    page already runs Motion plus a Three.js loop and mixing a third
 *    animation library means three schedulers fighting for the same frames.
 *  - no fixed-position curtain reveal: the Entity canvas is already fixed at
 *    z-0, and a second fixed full-screen layer would occlude it.
 */

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import {
  LinkedinLogo,
  EnvelopeSimple,
  FileArrowDown,
  Phone,
  UserCircle,
  ArrowUp,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { contact, profile } from "@/lib/data";
import { Magnetic } from "@/components/magnetic";
import { EASE } from "./shared";

export function SceneContact() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const ghostY = useTransform(scrollYProgress, [0, 1], ["14vh", "0vh"]);
  const ghostOpacity = useTransform(scrollYProgress, [0, 0.85], [0, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-5 pt-32 pb-8 md:px-10"
    >
      {/* ambient layers */}
      <div
        aria-hidden
        className="aurora pointer-events-none absolute left-1/2 top-1/2 h-[55vh] w-[85vw] rounded-[50%] blur-[90px]"
      />
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />

      {/* giant ghost word */}
      <motion.span
        aria-hidden
        style={reduce ? undefined : { y: ghostY, opacity: ghostOpacity }}
        className="pointer-events-none absolute inset-x-0 bottom-[6vh] select-none text-center text-[26vw] font-bold leading-[0.75] tracking-tighter text-foreground/[0.05]"
      >
        {contact.ghost}
      </motion.span>

      {/* invitation */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center text-center">
        <motion.h2
          className="text-metal text-5xl font-bold tracking-tighter md:text-8xl"
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {contact.heading}
        </motion.h2>

        <motion.p
          className="mt-6 max-w-[46ch] text-base text-muted md:text-lg"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        >
          {contact.sub}
        </motion.p>

        {/* two primary doors */}
        <motion.div
          className="mt-14 flex w-full flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        >
          <Magnetic
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-9 py-5 text-base font-semibold text-on-accent shadow-[0_18px_45px_-15px_rgba(61,123,255,0.75)] transition-colors hover:bg-accent-hover active:scale-[0.98] md:text-lg"
          >
            <EnvelopeSimple size={22} weight="bold" />
            Email me
            <ArrowUpRight
              size={18}
              weight="bold"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Magnetic>

          <Magnetic
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="glass-pill group inline-flex items-center justify-center gap-3 rounded-full px-9 py-5 text-base font-semibold text-foreground md:text-lg"
          >
            <LinkedinLogo size={22} weight="fill" />
            LinkedIn
            <ArrowUpRight
              size={18}
              weight="bold"
              className="text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
            />
          </Magnetic>
        </motion.div>

        {/* three secondary doors */}
        <motion.div
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
        >
          <Magnetic
            href={profile.cv}
            download
            strength={0.25}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-muted hover:text-foreground"
          >
            <FileArrowDown size={17} weight="bold" />
            Download CV
          </Magnetic>

          <Magnetic
            href={`tel:${profile.phoneHref}`}
            strength={0.25}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-muted hover:text-foreground"
          >
            <Phone size={17} weight="bold" />
            <span className="font-mono">{profile.phone}</span>
          </Magnetic>

          <Magnetic
            href="#human"
            strength={0.25}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-muted hover:text-foreground"
          >
            <UserCircle size={17} weight="bold" />
            About me
          </Magnetic>
        </motion.div>
      </div>

      {/* credits bar */}
      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 border-t border-border pt-7 text-sm text-muted sm:flex-row">
        <p>
          {profile.name} · {profile.location}
        </p>
        <p className="order-3 text-xs text-muted-2 sm:order-2">
          {profile.availability}
        </p>
        <Magnetic
          onClick={scrollToTop}
          ariaLabel="Back to top"
          strength={0.3}
          className="glass-pill order-2 grid h-12 w-12 place-items-center rounded-full text-muted hover:text-foreground sm:order-3"
        >
          <ArrowUp
            size={18}
            weight="bold"
            className="transition-transform duration-300 hover:-translate-y-1"
          />
        </Magnetic>
      </footer>
    </section>
  );
}
