"use client";

/**
 * Auto-advancing logo carousel, adapted from the reference AnimatedCarousel:
 * same idea (embla + a timer that scrollNext, looping back at the end), but
 * built on embla-carousel-react directly rather than the shadcn wrapper this
 * project does not use.
 *
 * The logo files are already transparent white marks (see lib/data.ts), so
 * no CSS filter is applied: they sit at reduced opacity and lift to full
 * white on hover.
 */

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "motion/react";

type Logo = { name: string; src: string };

export function LogoCarousel({
  logos,
  autoPlayInterval = 2200,
}: {
  logos: readonly Logo[];
  autoPlayInterval?: number;
}) {
  const reduce = useReducedMotion();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    dragFree: true,
    /* keyboard/drag stay on; only the timer is gated by reduced motion */
    watchDrag: true,
  });
  const [paused, setPaused] = useState(false);

  const advance = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || reduce || paused) return;
    const timer = setInterval(advance, autoPlayInterval);
    return () => clearInterval(timer);
  }, [emblaApi, advance, autoPlayInterval, reduce, paused]);

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      style={{
        maskImage:
          "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)",
      }}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="min-w-0 shrink-0 grow-0 basis-1/2 pl-4 sm:basis-1/3 lg:basis-1/5"
            >
              <div className="group flex h-24 items-center justify-center rounded-2xl border border-transparent px-6 transition-colors duration-500 hover:border-border hover:bg-surface/60">
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={180}
                  height={64}
                  className="max-h-12 w-auto max-w-[140px] object-contain opacity-50 transition-opacity duration-500 group-hover:opacity-100"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
