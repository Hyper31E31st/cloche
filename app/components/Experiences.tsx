"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    number: "01",
    title: "Private Dinners",
    description: "An intimate table for two to twelve. A chef curated to your palate, a location chosen for its character. No menu the same twice.",
    detail: "2 – 12 guests",
  },
  {
    number: "02",
    title: "Business Gatherings",
    description: "The meeting that actually matters. Where ideas arrive over a first course and decisions are made before dessert.",
    detail: "6 – 30 guests",
  },
  {
    number: "03",
    title: "Pop-Up Events",
    description: "Unexpected locations. Singular chefs. An evening that exists once, perfectly, and never again.",
    detail: "20 – 100 guests",
  },
  {
    number: "04",
    title: "Bespoke Experiences",
    description: "Tell us what you're celebrating, who you want to impress, or simply that you want something extraordinary. We'll take it from there.",
    detail: "Any occasion",
  },
];

export default function Experiences() {
  return (
    <section id="experiences" className="py-32 px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
          className="mb-24 flex items-center gap-6"
        >
          <div className="h-px flex-1 bg-cream/10" />
          <span
            className="text-xs tracking-[0.4em] uppercase text-cream/40"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
          >
            Experiences
          </span>
          <div className="h-px flex-1 bg-cream/10" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-cream/10">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="bg-black p-12 group hover:bg-[#0f0f0f] transition-colors duration-500"
            >
              <div
                className="text-xs text-cream/20 mb-8 tracking-[0.3em]"
                style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
              >
                {exp.number}
              </div>
              <h3
                className="text-4xl text-cream mb-6 group-hover:text-cream transition-colors"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
              >
                {exp.title}
              </h3>
              <p
                className="text-cream/50 leading-relaxed mb-8 text-sm"
                style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
              >
                {exp.description}
              </p>
              <div className="flex items-center gap-4">
                <div className="h-px w-8 bg-cream/20" />
                <span
                  className="text-xs text-cream/30 tracking-[0.2em] uppercase"
                  style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                >
                  {exp.detail}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
