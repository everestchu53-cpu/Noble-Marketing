import React from "react";
import { motion } from "framer-motion";

export default function Website() {
  return (
    <div className="bg-[#0B0B0F] text-white font-sans">
      {/* HERO */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold"
        >
          I Help Brands <span className="text-[#00FFB2]">Scale Fast</span>
        </motion.h1>
        <p className="text-gray-400 mt-6 max-w-xl">
          Freelance growth strategist focused on paid ads, brand scaling, and high-performance systems.
        </p>
        <button className="mt-8 bg-[#00FFB2] text-black px-6 py-3 rounded-2xl font-bold">
          Work With Me
        </button>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {["Paid Ads", "Brand Scaling", "Consulting"].map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-[#16161d] p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-3">{s}</h3>
              <p className="text-gray-400">
                High-performance strategies focused on real growth and ROI.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* RESULTS */}
      <section className="px-6 py-20 bg-[#111] text-center">
        <h2 className="text-3xl font-bold">Results Driven</h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Every strategy is built around scaling revenue — not vanity metrics.
        </p>
      </section>

      {/* PORTFOLIO */}
      <section className="px-6 py-20 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Case Studies</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="bg-[#16161d] p-6 rounded-2xl">
              <h3 className="text-xl font-semibold">Project {i}</h3>
              <p className="text-gray-400 mt-2">
                Scaled brand revenue through targeted campaigns and optimized funnels.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <h2 className="text-3xl font-bold">Let’s Build Something Big</h2>
        <button className="mt-6 bg-[#00FFB2] text-black px-6 py-3 rounded-2xl font-bold">
          Get Started
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-gray-500">
        © 2026 Your Brand. All rights reserved.
      </footer>
    </div>
  );
}
