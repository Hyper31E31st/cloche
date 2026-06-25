"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? "bg-black/90 backdrop-blur-sm border-b border-cream/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        <span
          className="text-2xl tracking-[0.3em] uppercase text-cream"
          style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
        >
          Cloche
        </span>

        <div className="hidden md:flex items-center gap-10">
          {["Experiences", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-cream-dim hover:text-cream transition-colors duration-300 text-xs tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:block border border-cream/40 hover:border-cream text-cream text-xs tracking-[0.2em] uppercase px-6 py-3 transition-all duration-300 hover:bg-cream hover:text-black"
          style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
        >
          Reserve
        </a>
      </div>
    </motion.nav>
  );
}
