"use client";

/**
 * Scene 9 · The ascent. The Entity rises out of frame as the story turns
 * forward. The invitation and every contact action live in SceneContact,
 * which closes the page.
 */

import { vision } from "@/lib/data";
import { Reveal } from "./shared";

export function SceneVision() {
  return (
    <section id="vision" className="relative px-5 py-40 md:px-10 md:py-56">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <Reveal>
          <h2 className="text-4xl font-bold tracking-tighter text-foreground md:text-6xl">
            {vision.headline}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-muted">
            {vision.body}
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {vision.roles.map((r) => (
              <li
                key={r}
                className="rounded-full border border-border px-4 py-1.5 text-sm text-muted"
              >
                {r}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
