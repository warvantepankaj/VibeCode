"use client";

import React from "react";
import { useTransform, motion, MotionValue } from "framer-motion";
import type { Car } from "../data/cars";

export default function FerrariTextOverlays({ car, progress }: { car: Car; progress: MotionValue<number> }) {
  // Localized perfectly to the 500vh scroll progress (0 to 1)
  const opacityIntro = useTransform(progress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
  const scaleIntro = useTransform(progress, [0, 0.25], [0.9, 1.1]);

  const opacityDrift = useTransform(progress, [0.25, 0.35, 0.45, 0.5], [0, 1, 1, 0]);
  const scaleDrift = useTransform(progress, [0.25, 0.5], [0.9, 1.1]);

  const opacityPerformance = useTransform(progress, [0.5, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
  const scalePerformance = useTransform(progress, [0.5, 0.75], [0.95, 1.05]);

  const opacityFinal = useTransform(progress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 0]);
  const scaleFinal = useTransform(progress, [0.75, 1], [0.9, 1.1]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center text-white md:p-12">
      <motion.div style={{ opacity: opacityIntro, scale: scaleIntro }} className="absolute">
        <h1 className="font-orbitron text-5xl font-black uppercase tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl drop-shadow-2xl">
          {car.introSection.title}
        </h1>
        <p className="mt-6 text-xl font-light tracking-wide text-gray-300 sm:text-3xl md:text-4xl">
          {car.introSection.subtitle}
        </p>
      </motion.div>

      <motion.div style={{ opacity: opacityDrift, scale: scaleDrift }} className="absolute">
        <h2 className="font-orbitron text-4xl font-bold uppercase tracking-widest text-[#ff0000] sm:text-6xl md:text-8xl drop-shadow-[0_0_30px_rgba(255,0,0,0.8)]">
          {car.driftSection.title}
        </h2>
        <p className="mt-4 text-lg font-light tracking-wider text-gray-200 sm:text-2xl md:text-3xl drop-shadow-md">
          {car.driftSection.subtitle}
        </p>
      </motion.div>

      <motion.div style={{ opacity: opacityPerformance, scale: scalePerformance }} className="absolute">
        <h2 className="font-orbitron text-5xl font-black uppercase italic tracking-[-0.05em] sm:text-7xl md:text-9xl text-white drop-shadow-xl">
          {car.performanceSection.title}
        </h2>
        <p className="mt-6 text-xl tracking-widest text-gray-400 sm:text-2xl md:text-3xl uppercase">
          {car.performanceSection.subtitle}
        </p>
      </motion.div>

      <motion.div style={{ opacity: opacityFinal, scale: scaleFinal }} className="absolute">
        <h2 className="font-orbitron text-4xl font-extrabold uppercase sm:text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">
          {car.finalSection.title}
        </h2>
        <p className="mt-4 text-base font-medium tracking-[0.2em] text-gray-300 sm:text-xl md:text-2xl uppercase">
          {car.finalSection.subtitle}
        </p>
      </motion.div>
    </div>
  );
}
