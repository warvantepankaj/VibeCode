"use client";

import React from "react";
import { motion } from "framer-motion";
import type { Car } from "../data/cars";

interface Props {
  car: Car;
}

export default function PerformanceStats({ car }: Props) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative w-full bg-black py-32 sm:py-48 text-white z-20">
      <div className="absolute inset-0 bg-gradient-to-t from-ferrari-red/10 to-transparent pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-orbitron text-4xl sm:text-6xl text-white font-bold uppercase tracking-wider"
          >
            Precision under pressure.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-gray-400 font-light text-xl sm:text-2xl"
          >
            Luxury automotive storytelling
          </motion.p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-8 md:grid-cols-3"
        >
          {/* Horsepower */}
          <motion.div variants={item} className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-10 backdrop-blur-sm transition-all duration-500 hover:border-ferrari-red/50 hover:bg-white/10">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ferrari-red opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />
            <h3 className="text-gray-400 uppercase tracking-widest text-sm font-semibold mb-2">Horsepower</h3>
            <p className="font-orbitron text-5xl sm:text-7xl font-light text-white">{car.horsepower.replace(' HP', '')} <span className="text-2xl sm:text-3xl text-gray-500">HP</span></p>
          </motion.div>

          {/* Top Speed */}
          <motion.div variants={item} className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-10 backdrop-blur-sm transition-all duration-500 hover:border-ferrari-red/50 hover:bg-white/10">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ferrari-red opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />
            <h3 className="text-gray-400 uppercase tracking-widest text-sm font-semibold mb-2">Top Speed</h3>
            <p className="font-orbitron text-5xl sm:text-7xl font-light text-white">{car.topSpeed.replace(' km/h', '')} <span className="text-2xl sm:text-3xl text-gray-500">KM/H</span></p>
          </motion.div>

          {/* Acceleration */}
          <motion.div variants={item} className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-10 backdrop-blur-sm transition-all duration-500 hover:border-ferrari-red/50 hover:bg-white/10">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ferrari-red opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20" />
            <h3 className="text-gray-400 uppercase tracking-widest text-sm font-semibold mb-2">0-100 KM/H</h3>
            <p className="font-orbitron text-5xl sm:text-7xl font-light text-white">{car.acceleration}</p>
          </motion.div>
        </motion.div>
        
        {/* Engine Section & CTA section */}
        <div className="mt-40 text-center">
           <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1.2, ease: "easeOut" }}
           >
             <h2 className="font-orbitron text-6xl sm:text-9xl font-black uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-800 tracking-tighter">
               Twin Turbo V8
             </h2>
           </motion.div>
           
           <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-24 inline-block"
           >
             <button className="group relative overflow-hidden border border-white/20 bg-black px-12 py-6 font-orbitron text-xl font-bold uppercase tracking-widest text-white transition-all duration-500 hover:border-ferrari-red hover:text-white skew-x-[-10deg]">
               <div className="absolute inset-0 -translate-x-full bg-ferrari-red transition-transform duration-500 group-hover:translate-x-0" />
               <span className="relative z-10 block skew-x-[10deg]">Continue the Drive</span>
             </button>
           </motion.div>
        </div>
      </div>
    </section>
  );
}
