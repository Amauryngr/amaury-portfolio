"use client";

/**
 * THE ENTITY. A single fixed WebGL particle organism living behind the whole
 * page. Scroll progress (Motion useScroll, never a raw scroll listener)
 * drives a morph value that blends the particle cloud through six states,
 * one per act of the story:
 *
 *   0 nebula   · the raw idea (hero)
 *   1 core     · the decision to build (manifesto)
 *   2 helix    · building with people (VitalityX)
 *   3 lattice  · training intelligence (AI model)
 *   4 globe    · scaling across markets (ORSYS + Korea)
 *   5 ascent   · the trajectory (vision, contact)
 *
 * All motion happens in uniforms and a Three.js render loop; React state is
 * never touched per frame. Honors prefers-reduced-motion with a static frame.
 */

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useScroll, useReducedMotion } from "motion/react";

const STATES = 6;

/* ------------------------------------------------------------------ */
/* Shape generators: each returns count*3 positions in a ~[-2.4, 2.4] box */
/* ------------------------------------------------------------------ */

function rand(seedRef: { s: number }) {
  /* deterministic LCG so SSR/CSR and every reload look identical */
  seedRef.s = (seedRef.s * 1664525 + 1013904223) % 4294967296;
  return seedRef.s / 4294967296;
}

function gaussian(r: () => number) {
  const u = Math.max(r(), 1e-6);
  const v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function makeShapes(count: number) {
  const seed = { s: 42 };
  const r = () => rand(seed);

  const nebula = new Float32Array(count * 3);
  const core = new Float32Array(count * 3);
  const helix = new Float32Array(count * 3);
  const lattice = new Float32Array(count * 3);
  const globe = new Float32Array(count * 3);
  const ascent = new Float32Array(count * 3);

  /* lattice cluster centers (neural nodes) */
  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < 44; i++) {
    const v = new THREE.Vector3(gaussian(r), gaussian(r), gaussian(r))
      .normalize()
      .multiplyScalar(0.6 + 1.5 * Math.cbrt(r()));
    nodes.push(v);
  }

  for (let i = 0; i < count; i++) {
    const j = i * 3;

    /* 0 · nebula: swirled gaussian disc with vertical dust */
    {
      const radius = Math.abs(gaussian(r)) * 1.5 + 0.15;
      const angle = r() * Math.PI * 2 + radius * 1.6;
      nebula[j] = Math.cos(angle) * radius;
      nebula[j + 1] = gaussian(r) * (0.25 + 0.35 * Math.exp(-radius));
      nebula[j + 2] = Math.sin(angle) * radius;
    }

    /* 1 · core: dense pulsing ball */
    {
      const radius = 0.95 * Math.cbrt(r());
      const theta = r() * Math.PI * 2;
      const phi = Math.acos(2 * r() - 1);
      core[j] = radius * Math.sin(phi) * Math.cos(theta);
      core[j + 1] = radius * Math.cos(phi);
      core[j + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }

    /* 2 · helix: double strand plus rungs (people building together) */
    {
      const t = r() * 2 - 1;
      const angle = t * Math.PI * 3.2;
      const kind = r();
      if (kind < 0.42) {
        helix[j] = Math.cos(angle) * 0.9;
        helix[j + 1] = t * 2.3;
        helix[j + 2] = Math.sin(angle) * 0.9;
      } else if (kind < 0.84) {
        helix[j] = Math.cos(angle + Math.PI) * 0.9;
        helix[j + 1] = t * 2.3;
        helix[j + 2] = Math.sin(angle + Math.PI) * 0.9;
      } else {
        const m = r();
        helix[j] = Math.cos(angle) * 0.9 * (m * 2 - 1);
        helix[j + 1] = t * 2.3;
        helix[j + 2] = Math.sin(angle) * 0.9 * (m * 2 - 1);
      }
      helix[j] += gaussian(r) * 0.04;
      helix[j + 2] += gaussian(r) * 0.04;
    }

    /* 3 · lattice: neural nodes plus connecting fibers */
    {
      if (r() < 0.62) {
        const n = nodes[Math.floor(r() * nodes.length)];
        lattice[j] = n.x + gaussian(r) * 0.13;
        lattice[j + 1] = n.y + gaussian(r) * 0.13;
        lattice[j + 2] = n.z + gaussian(r) * 0.13;
      } else {
        const a = nodes[Math.floor(r() * nodes.length)];
        const b = nodes[Math.floor(r() * nodes.length)];
        const t = r();
        lattice[j] = a.x + (b.x - a.x) * t + gaussian(r) * 0.02;
        lattice[j + 1] = a.y + (b.y - a.y) * t + gaussian(r) * 0.02;
        lattice[j + 2] = a.z + (b.z - a.z) * t + gaussian(r) * 0.02;
      }
    }

    /* 4 · globe: hollow shell plus flight-path arcs */
    {
      const R = 1.9;
      if (r() < 0.7) {
        const theta = r() * Math.PI * 2;
        const phi = Math.acos(2 * r() - 1);
        globe[j] = R * Math.sin(phi) * Math.cos(theta);
        globe[j + 1] = R * Math.cos(phi);
        globe[j + 2] = R * Math.sin(phi) * Math.sin(theta);
      } else {
        /* arc between two surface points, lifted above the shell */
        const t1 = r() * Math.PI * 2;
        const p1 = Math.acos(2 * r() - 1);
        const t2 = t1 + (r() - 0.5) * 2.2;
        const p2 = Math.acos(2 * r() - 1);
        const a = new THREE.Vector3(
          Math.sin(p1) * Math.cos(t1),
          Math.cos(p1),
          Math.sin(p1) * Math.sin(t1),
        );
        const b = new THREE.Vector3(
          Math.sin(p2) * Math.cos(t2),
          Math.cos(p2),
          Math.sin(p2) * Math.sin(t2),
        );
        const t = r();
        const lift = 1 + Math.sin(t * Math.PI) * 0.35;
        const p = a.lerp(b, t).normalize().multiplyScalar(R * lift);
        globe[j] = p.x;
        globe[j + 1] = p.y;
        globe[j + 2] = p.z;
      }
    }

    /* 5 · ascent: a narrowing spiral stream rising out of frame */
    {
      const t = r();
      const y = t * 5 - 2.2;
      const radius = (1 - t) * 1.6 + 0.08;
      const angle = t * Math.PI * 5 + r() * 0.8;
      if (r() < 0.85) {
        ascent[j] = Math.cos(angle) * radius;
        ascent[j + 1] = y;
        ascent[j + 2] = Math.sin(angle) * radius;
      } else {
        /* sparse distant stars around the stream */
        ascent[j] = gaussian(r) * 2.2;
        ascent[j + 1] = r() * 5 - 2;
        ascent[j + 2] = gaussian(r) * 2.2;
      }
    }
  }

  const rands = new Float32Array(count);
  for (let i = 0; i < count; i++) rands[i] = r();

  return { nebula, core, helix, lattice, globe, ascent, rands };
}

/* ------------------------------------------------------------------ */
/* Shaders                                                              */
/* ------------------------------------------------------------------ */

const vertexShader = /* glsl */ `
  attribute vec3 aCore;
  attribute vec3 aHelix;
  attribute vec3 aLattice;
  attribute vec3 aGlobe;
  attribute vec3 aAscent;
  attribute float aRand;

  uniform float uMorph;      // 0..5, smoothed on CPU
  uniform float uTime;
  uniform float uPx;         // device pixel ratio (capped)
  uniform vec3 uPointer;     // pointer projected on the z=0 plane
  uniform float uPointerOn;  // 0 on touch devices / reduced motion

  varying float vRand;
  varying float vDepth;

  void main() {
    /* chained progressive blend through the six states */
    vec3 p = position;
    p = mix(p, aCore,    clamp(uMorph,        0.0, 1.0));
    p = mix(p, aHelix,   clamp(uMorph - 1.0,  0.0, 1.0));
    p = mix(p, aLattice, clamp(uMorph - 2.0,  0.0, 1.0));
    p = mix(p, aGlobe,   clamp(uMorph - 3.0,  0.0, 1.0));
    p = mix(p, aAscent,  clamp(uMorph - 4.0,  0.0, 1.0));

    /* organic breathing so the organism never freezes */
    float breathe = 0.5 + aRand;
    p += 0.05 * breathe * vec3(
      sin(uTime * 0.55 + aRand * 41.0),
      cos(uTime * 0.45 + aRand * 73.0),
      sin(uTime * 0.65 + aRand * 17.0)
    );

    /* cursor field: particles yield around the pointer */
    vec3 away = p - uPointer;
    float d = length(away);
    p += normalize(away + 1e-4) * smoothstep(1.1, 0.0, d) * 0.45 * uPointerOn;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.4 + 2.6 * aRand) * uPx * (5.2 / -mv.z);

    vRand = aRand;
    vDepth = smoothstep(-9.0, -2.5, mv.z);
  }
`;

const fragmentShader = /* glsl */ `
  precision mediump float;

  uniform vec3 uColorA; // deep accent blue
  uniform vec3 uColorB; // cyan highlight

  varying float vRand;
  varying float vDepth;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.06, d);
    vec3 col = mix(uColorA, uColorB, vRand * vRand);
    /* a few hot white sparks */
    col = mix(col, vec3(1.0), step(0.965, vRand) * 0.85);
    gl_FragColor = vec4(col, alpha * (0.28 + 0.5 * vDepth));
  }
`;

/* ------------------------------------------------------------------ */
/* Component                                                            */
/* ------------------------------------------------------------------ */

export function Entity() {
  const mount = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const count = isMobile ? 5500 : 14000;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });
    const px = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(px);
    renderer.setSize(window.innerWidth, window.innerHeight);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      50,
    );
    camera.position.set(0, 0, 6);

    const { nebula, core, helix, lattice, globe, ascent, rands } =
      makeShapes(count);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(nebula, 3));
    geometry.setAttribute("aCore", new THREE.BufferAttribute(core, 3));
    geometry.setAttribute("aHelix", new THREE.BufferAttribute(helix, 3));
    geometry.setAttribute("aLattice", new THREE.BufferAttribute(lattice, 3));
    geometry.setAttribute("aGlobe", new THREE.BufferAttribute(globe, 3));
    geometry.setAttribute("aAscent", new THREE.BufferAttribute(ascent, 3));
    geometry.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uMorph: { value: 0 },
        uTime: { value: 0 },
        uPx: { value: px },
        uPointer: { value: new THREE.Vector3(99, 99, 0) },
        uPointerOn: { value: isMobile || reduce ? 0 : 1 },
        uColorA: { value: new THREE.Color("#2f5fe6") },
        uColorB: { value: new THREE.Color("#7dd3fc") },
      },
    });

    const points = new THREE.Points(geometry, material);
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    /* scroll → morph target (smoothed toward it every frame) */
    let morphTarget = scrollYProgress.get() * (STATES - 1);
    const unsubScroll = scrollYProgress.on("change", (v) => {
      morphTarget = v * (STATES - 1);
    });

    /* pointer → world position on the z=0 plane + camera parallax.
       Starts neutral; the cursor field only engages after real movement. */
    const pointerNdc = new THREE.Vector2(0, 0);
    let hasPointer = false;
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const pointerWorld = new THREE.Vector3(99, 99, 0);
    const onPointer = (e: PointerEvent) => {
      hasPointer = true;
      pointerNdc.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      );
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    const start = performance.now();
    let raf = 0;

    const frame = () => {
      const t = (performance.now() - start) / 1000;
      const u = material.uniforms;

      /* smooth interpolation: nothing ever snaps */
      u.uMorph.value += (morphTarget - u.uMorph.value) * 0.07;
      u.uTime.value = t;

      if (hasPointer) {
        raycaster.setFromCamera(pointerNdc, camera);
        raycaster.ray.intersectPlane(plane, pointerWorld);
        u.uPointer.value.lerp(pointerWorld, 0.12);
      }

      /* slow orbital drift + scroll-linked rotation + pointer parallax */
      group.rotation.y = t * 0.04 + u.uMorph.value * 0.45;
      group.rotation.x = Math.sin(t * 0.11) * 0.06;
      camera.position.x += (pointerNdc.x * 0.35 - camera.position.x) * 0.03;
      camera.position.y += (pointerNdc.y * 0.25 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };

    if (reduce) {
      /* static composition, no loop */
      material.uniforms.uMorph.value = 0;
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(frame);
    }

    const onVisibility = () => {
      if (reduce) return;
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      unsubScroll();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [reduce, scrollYProgress]);

  return (
    <div
      ref={mount}
      aria-hidden
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
