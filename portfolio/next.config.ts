import type { NextConfig } from "next";

/**
 * 100% static site: no server (no API routes, no middleware, no Server
 * Actions), just mailto/tel links. `output: "export"` makes `next build`
 * emit a plain HTML/CSS/JS bundle into `out/`.
 *
 * next/image's default loader needs a live image-optimization server, which
 * a static export does not have, so it is unsupported under `output:
 * "export"` (build fails otherwise). Every image on this site is a local
 * file already shipped pre-sized (logos, portrait), so `unoptimized: true`
 * is the correct choice here, not a workaround.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
