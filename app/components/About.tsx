"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-32 px-8 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

        {/* Left — text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px w-8 bg-cream/30" />
            <span
              className="text-xs tracking-[0.4em] uppercase text-cream/40"
              style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
            >
              About
            </span>
          </div>

          <h2
            className="text-5xl md:text-6xl text-cream leading-tight mb-8"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
          >
            For the humans
            <br />
            <span className="italic text-cream/60">behind the work.</span>
          </h2>

          <p
            className="text-cream/50 leading-relaxed mb-6 text-sm"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
          >
            The best teams in the world are moving fast — building, shipping, iterating. Cloche exists for the moment when you step away from the screen and remember what you're doing it all for.
          </p>
          <p
            className="text-cream/50 leading-relaxed mb-12 text-sm"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
          >
            We partner with New York City's most exceptional chefs and source locations that feel nothing like a restaurant. Every detail — the table, the menu, the arrival — is handled. You simply show up.
          </p>

          <a
            href="#contact"
            className="inline-block border border-cream/30 hover:border-cream hover:bg-cream hover:text-black text-cream text-xs tracking-[0.3em] uppercase px-10 py-4 transition-all duration-500"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
          >
            Begin a Conversation
          </a>
        </motion.div>

        {/* Right — cinematic placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-[3/4] bg-[#111] overflow-hidden"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-8xl mb-6 opacity-20">🍽️</div>
              <p
                className="text-cream/20 text-xs tracking-[0.3em] uppercase"
                style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
              >
                Video coming soon
              </p>
            </div>
          </div>
          {/* Corner accents */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-cream/20" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-cream/20" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-cream/20" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-cream/20" />
        </motion.div>
      </div>
    </section>
  );
}
