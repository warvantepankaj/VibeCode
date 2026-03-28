"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import type { Car } from "../data/cars";
import FerrariTextOverlays from "./FerrariTextOverlays";

interface FerrariScrollSequenceProps {
  car: Car;
}

export default function FerrariScrollSequence({ car }: FerrariScrollSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCount = 200; // Use all 200 frames inside the original sequence

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `${car.folderPath}/${i}.jpg`;

      // Immediately render the first frame so it isn't black when you load the page
      if (i === 1) {
        img.onload = () => {
          renderFrame(1, loadedImages);
        };
      }

      loadedImages[i] = img;
    }

    // Expose all images to state immediately
    setImages(loadedImages);
  }, [car.folderPath]);

  const renderFrame = (index: number, imgs: HTMLImageElement[] = images) => {
    if (!imgs || !imgs[index]) return;

    const img = imgs[index];
    // Safeguard: don't attempt to draw if the image hasn't finished loading yet or is broken
    if (!img.complete || img.naturalWidth === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Enhance quality for Retina/High-DPI displays
    const dpr = window.devicePixelRatio || 1;

    // Set actual canvas memory size scaled to pixel density
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    // Scale context back to CSS pixels so math works perfectly
    ctx.scale(dpr, dpr);

    // Enable max interpolation smoothing for lower-res images
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const scale = Math.max(window.innerWidth / img.width, window.innerHeight / img.height);
    const x = (window.innerWidth / 2) - (img.width / 2) * scale;
    const y = (window.innerHeight / 2) - (img.height / 2) * scale;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  useMotionValueEvent(frameIndex, "change", (latest: number) => {
    if (images.length > 0) {
      requestAnimationFrame(() => renderFrame(Math.floor(latest), images));
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (images.length > 0) {
        renderFrame(Math.floor(frameIndex.get()), images);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[800vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full block" />
        <FerrariTextOverlays car={car} progress={scrollYProgress} />
      </div>
    </div>
  );
}
