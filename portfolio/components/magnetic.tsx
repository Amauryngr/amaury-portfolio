"use client";

/**
 * Magnetic hover primitive. The element leans toward the cursor and springs
 * back on leave. Implemented with Motion values so the physics never touches
 * React state (no re-render per pointer move), and disabled entirely under
 * reduced motion or on touch, where there is no hover to respond to.
 */

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

const SPRING = { stiffness: 150, damping: 15, mass: 0.6 };

export function Magnetic({
  children,
  className,
  href,
  strength = 0.35,
  onClick,
  download,
  target,
  rel,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  strength?: number;
  onClick?: () => void;
  download?: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  const handleMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const common = {
    ref: ref as React.Ref<HTMLAnchorElement & HTMLButtonElement>,
    className,
    style: { x, y },
    onPointerMove: handleMove,
    onPointerLeave: handleLeave,
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        {...common}
        href={href}
        target={target}
        rel={rel}
        download={download}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...common} type="button" onClick={onClick}>
      {children}
    </motion.button>
  );
}
