"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-32 px-8 bg-black border-t border-cream/10">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px w-8 bg-cream/30" />
            <span
              className="text-xs tracking-[0.4em] uppercase text-cream/40"
              style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
            >
              Reserve
            </span>
            <div className="h-px w-8 bg-cream/30" />
          </div>

          <h2
            className="text-5xl md:text-6xl text-cream leading-tight mb-6"
            style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
          >
            Reserve Beyond
            <br />
            <span className="italic text-cream/60">the Usual.</span>
          </h2>

          <p
            className="text-cream/40 mb-16 text-sm leading-relaxed"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
          >
            Tell us about your vision. We'll be in touch within 24 hours.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16"
            >
              <p
                className="text-cream/60 text-lg tracking-widest italic"
                style={{ fontFamily: "var(--font-cormorant)", fontWeight: 300 }}
              >
                Your inquiry has been received.
                <br />We look forward to creating something extraordinary.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="space-y-6 text-left"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    className="block text-xs tracking-[0.2em] uppercase text-cream/30 mb-2"
                    style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full bg-transparent border-b border-cream/20 focus:border-cream/60 text-cream outline-none py-3 text-sm transition-colors duration-300"
                    style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs tracking-[0.2em] uppercase text-cream/30 mb-2"
                    style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full bg-transparent border-b border-cream/20 focus:border-cream/60 text-cream outline-none py-3 text-sm transition-colors duration-300"
                    style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label
                  className="block text-xs tracking-[0.2em] uppercase text-cream/30 mb-2"
                  style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                >
                  Type of Experience
                </label>
                <select
                  className="w-full bg-black border-b border-cream/20 focus:border-cream/60 text-cream/60 outline-none py-3 text-sm transition-colors duration-300"
                  style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                >
                  <option value="">Select one</option>
                  <option>Private Dinner</option>
                  <option>Business Gathering</option>
                  <option>Pop-Up Event</option>
                  <option>Bespoke Experience</option>
                </select>
              </div>

              <div>
                <label
                  className="block text-xs tracking-[0.2em] uppercase text-cream/30 mb-2"
                  style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                >
                  Tell us about your vision
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-transparent border-b border-cream/20 focus:border-cream/60 text-cream outline-none py-3 text-sm resize-none transition-colors duration-300"
                  style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                  placeholder="Number of guests, occasion, preferences..."
                />
              </div>

              <div className="pt-6 text-center">
                <button
                  type="submit"
                  className="border border-cream/40 hover:border-cream hover:bg-cream hover:text-black text-cream text-xs tracking-[0.3em] uppercase px-16 py-4 transition-all duration-500"
                  style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                >
                  Submit Inquiry
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
