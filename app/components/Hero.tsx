"use client";

import { motion } from "framer-motion";

const scenes = [
  { emoji: "🍽️", label: "Silver cloche reveal" },
  { emoji: "🔥", label: "Fire on the stove" },
  { emoji: "🦆", label: "Duck breast, perfected" },
  { emoji: "🥂", label: "Glasses raised" },
  { emoji: "🚗", label: "Arrival in the dark" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Cinematic vignette overlay */}
      <div className="absolute inset-0 bg-radial-[ellipse_at_center] from-transparent via-black/40 to-black/80 z-10" />

      {/* Animated scene strip — placeholder for Runway video */}
      <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden">
        <div className="flex gap-0">
          {[...scenes, ...scenes].map((scene, i) => (
            <motion.div
              key={i}
              animate={{ x: [0, -100 * scenes.length + "%"] }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
                delay: 0,
              }}
              className="w-screen h-screen flex-shrink-0 flex items-center justify-center"
              style={{
                background: `radial-gradient(ellipse at center, #1a1510 0%, #080808 100%)`,
              }}
            >
              <div className="text-center opacity-20">
                <div className="text-[20rem] leading-none select-none">{scene.emoji}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* Hero content */}
      <div className="relative z-20 text-center px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="mb-8 flex items-center justify-center gap-4"
        >
          <div className="h-px w-16 bg-cream/30" />
          <span
            className="text-xs tracking-[0.4em] uppercase text-cream/50"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
          >
            New York City
          </span>
          <div className="h-px w-16 bg-cream/30" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1 }}
          className="text-7xl md:text-9xl text-cream leading-none tracking-tight mb-8"
          style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
        >
          Cloche
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="text-xl md:text-2xl text-cream/60 mb-16 tracking-widest"
          style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300, fontStyle: "italic" }}
        >
          Reserve Beyond the Usual.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#contact"
            className="border border-cream/60 hover:border-cream hover:bg-cream hover:text-black text-cream text-xs tracking-[0.3em] uppercase px-12 py-4 transition-all duration-500"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
          >
            Request an Experience
          </a>
          <a
            href="#experiences"
            className="text-cream/40 hover:text-cream text-xs tracking-[0.3em] uppercase px-8 py-4 transition-colors duration-300"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
          >
            Explore ↓
          </a>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent z-20" />
    </section>
  );
}
