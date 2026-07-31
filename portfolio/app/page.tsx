import { Nav } from "@/components/nav";
import { Entity } from "@/components/entity";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Analytics } from "@/components/analytics";
import { SceneHero } from "@/components/scenes/scene-hero";
import { SceneManifesto } from "@/components/scenes/scene-manifesto";
import { SceneBuild } from "@/components/scenes/scene-build";
import { SceneTrain } from "@/components/scenes/scene-train";
import { SceneScale } from "@/components/scenes/scene-scale";
import { SceneExplore } from "@/components/scenes/scene-explore";
import { SceneFoundation } from "@/components/scenes/scene-foundation";
import { SceneHuman } from "@/components/scenes/scene-human";
import { SceneVision } from "@/components/scenes/scene-vision";
import { SceneContact } from "@/components/scenes/scene-contact";

/**
 * One continuous story. The Entity (fixed WebGL layer) morphs behind the
 * scenes as the visitor scrolls: nebula → core → helix → lattice → globe
 * → ascent. Scenes are plain DOM content layered above it (z-10), so SEO
 * and accessibility read a normal document.
 */
export default function Home() {
  return (
    <SmoothScroll>
      <Entity />
      <Nav />
      <main id="main" className="relative z-10">
        <SceneHero />
        <SceneManifesto />
        <SceneBuild />
        <SceneTrain />
        <SceneScale />
        <SceneExplore />
        <SceneFoundation />
        <SceneHuman />
        <SceneVision />
        <SceneContact />
      </main>
      <Analytics />
    </SmoothScroll>
  );
}
