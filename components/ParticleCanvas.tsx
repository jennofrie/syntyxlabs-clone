"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

export default function ParticleCanvas() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false, zIndex: 0 },
      fpsLimit: 60,
      background: { color: { value: "" } },
      particles: {
        color: {
          value: ["#F9DB9A", "#ffffff", "#AB59D7"],
        },
        number: {
          value: 80,
          density: {
            enable: true,
            width: 1920,
            height: 1080,
          },
        },
        size: {
          value: { min: 1.5, max: 3.5 },
        },
        move: {
          enable: true,
          speed: 0.6,
          direction: "none" as const,
          random: true,
          straight: false,
          outModes: { default: "out" as const },
        },
        opacity: {
          value: { min: 0.3, max: 0.7 },
          animation: {
            enable: true,
            speed: 0.8,
            sync: false,
            startValue: "random" as const,
            destroy: "none" as const,
          },
        },
        links: {
          enable: true,
          color: { value: "#F9DB9A" },
          distance: 180,
          opacity: 0.25,
          width: 1,
        },
        shape: {
          type: "circle",
        },
      },
      interactivity: {
        detectsOn: "window" as const,
        events: {
          onHover: {
            enable: true,
            mode: "grab",
          },
          onClick: {
            enable: false,
          },
          resize: {
            enable: true,
            delay: 0.5,
          },
        },
        modes: {
          grab: {
            distance: 250,
            links: {
              opacity: 0.6,
            },
          },
        },
      },
    }),
    []
  );

  if (!ready) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Particles
        className="h-full w-full"
        options={options}
      />
    </div>
  );
}
