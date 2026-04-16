'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from './motion-wrapper';

export function WhyChooseUs() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <motion.article
            whileHover={{ y: -2 }}
            transition={{ duration: 0.25 }}
            className="relative overflow-hidden rounded-xl border border-[#D1D5DB] shadow-sm"
          >
            <img
              src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1600&auto=format&fit=crop"
              alt="Professional roofer working on a roof"
              className="h-[520px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/5" />
            <div className="absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.55)]" />

            <div className="absolute left-6 top-6 max-w-lg sm:left-8 sm:top-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#F97316]">
                Why Choose Us
              </p>
              <h2 className="text-4xl font-semibold leading-tight text-white">
                Protect your roof with expert roofers
              </h2>
            </div>

            <div className="absolute bottom-6 right-6 w-full max-w-sm sm:bottom-8 sm:right-8 space-y-2">
              <div className="rounded-md bg-[#0F766E]/90 p-5 text-white text-primary">
                <p className="text-sm leading-tight">
                  From roof inspections and repairs to complete installations, we provide reliable
                  roofing solutions built to last.
                </p>
              </div>
              <div>
                <motion.a
                  href="#contact"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  className="inline-flex h-12 w-full items-center justify-between rounded-md bg-[#F97316] px-5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                >
                  <span>Get Service Now</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
              </div>
            </div>
          </motion.article>
        </FadeIn>
      </div>
    </section>
  );
}
