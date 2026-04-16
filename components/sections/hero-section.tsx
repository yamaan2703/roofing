'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { SplitText } from './motion-wrapper';

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen overflow-hidden pt-28 m-2 rounded-xl">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1587061633437-187ac80e8e7a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Reliable roofing project"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
        <div className="absolute inset-0 shadow-[inset_0_0_190px_rgba(0,0,0,0.68)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold uppercase leading-[1.05] tracking-[0.5px] text-white drop-shadow-[0_3px_14px_rgba(0,0,0,0.45)]">
              <SplitText text="Dependable Roofing &" className="block" delay={0.1} />
              <SplitText text="Repair Services" className="block" delay={0.2} />
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mx-auto mt-6 max-w-2xl px-2 text-sm sm:text-base md:text-lg leading-relaxed text-white/90"
          >
            Professional roof installation, repair, and maintenance services
            designed to protect your property with durable materials and expert
            workmanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-8 flex items-center justify-center gap-5"
          >
            <motion.a
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex h-10 items-center justify-center rounded-sm bg-[#F97316] px-6 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-orange-600"
            >
              Discover More
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 text-white transition-colors hover:border-[#F97316] hover:text-[#F97316]"
              aria-label="Play intro video"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
