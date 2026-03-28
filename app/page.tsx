"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import FerrariScrollSequence from "@/components/FerrariScrollSequence";
import FerrariTextOverlays from "@/components/FerrariTextOverlays";
import PerformanceStats from "@/components/PerformanceStats";
import Footer from "@/components/Footer";
import { cars } from "@/data/cars";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const selectedCar = cars[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="min-h-screen bg-black" />;

  return (
    <AnimatePresence>
      <motion.main 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
        className="relative bg-black"
      >
        <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#0a0000] opacity-50 z-0"></div>
        <Navbar />
        <div className="relative z-10 block">
          <FerrariScrollSequence car={selectedCar} />
        </div>
        <PerformanceStats car={selectedCar} />
        <Footer />
      </motion.main>
    </AnimatePresence>
  );
}
