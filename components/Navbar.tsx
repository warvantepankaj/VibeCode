"use client";

import React, { useState, useEffect } from "react";
import { MoveRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 md:px-12 ${scrolled
        ? "border-b border-ferrari-red/50 bg-black/80 backdrop-blur-lg"
        : "bg-transparent backdrop-blur-none"
        }`}
    >
      <div className="flex items-center space-x-3">
        <img
          src="https://di-uploads-pod15.dealerinspire.com/lakeforestsportscars/uploads/2021/06/Ferrari-Logo.png"
          alt="Ferrari Logo"
          className="h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
        />
        <span className="bg-gradient-to-r from-red-600 to-red-900 bg-clip-text font-orbitron text-xl font-bold tracking-widest text-transparent">
          FERRARI DRIFT
        </span>
      </div>

      <div>
        <button className="group relative flex items-center justify-center space-x-2 overflow-hidden rounded border border-ferrari-red bg-transparent px-6 py-2 font-orbitron text-sm font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-1 hover:bg-ferrari-red hover:shadow-[0_0_20px_rgba(255,0,0,0.6)]">
          <span className="relative z-10 transition-transform duration-300 group-hover:-translate-x-1">
            Drive Now
          </span>
          <MoveRight className="relative z-10 h-4 w-4 transform opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
        </button>
      </div>
    </nav>
  );
}
