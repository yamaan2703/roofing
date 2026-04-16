'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Asterisk, Phone, Send } from 'lucide-react';
import { FadeIn } from './motion-wrapper';

const highlights = [
  'Free on-site inspection and written estimate',
  'Licensed crew, clear timeline, no surprise fees',
  'Fast response for urgent leaks and storm damage',
];

export function CTASection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <motion.article
            whileHover={{ y: -2 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="grid lg:grid-cols-12">
              <div className="relative min-h-[280px] lg:col-span-5 lg:min-h-[420px]">
                <img
                  src="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=1200&auto=format&fit=crop"
                  alt="Quality roofing work"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/10 lg:to-black/35" />
                <div className="absolute bottom-6 left-6 right-6 lg:bottom-8 lg:left-8 lg:right-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                    RoofPro
                  </p>
                  <p className="mt-2 max-w-xs text-lg font-semibold leading-snug text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                    Ready when you are — one call starts your project.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center border-t border-[#E5E7EB] p-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-10 xl:p-12">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#F97316]">
                  Get started
                </p>
                <h2 className="text-3xl font-semibold leading-tight text-[#111827] sm:text-4xl">
                  Book your free roofing estimate
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  Tell us what you need — repair, replacement, or inspection — and we will walk you
                  through options and pricing with no pressure.
                </p>

                <ul className="mt-8 space-y-3">
                  {highlights.map((line) => (
                    <li key={line} className="flex items-start gap-3">
                      <Asterisk className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden />
                      <span className="text-sm leading-relaxed text-[#111827]">{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <motion.a
                    href="#contact"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#F97316] px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                  >
                    <Send className="h-4 w-4" />
                    Request a quote
                    <ArrowRight className="h-4 w-4 opacity-90" />
                  </motion.a>
                  <motion.a
                    href="tel:+15551234567"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#D1D5DB] bg-white px-6 text-sm font-semibold text-[#111827] transition-colors hover:border-[#F97316] hover:text-[#F97316]"
                  >
                    <Phone className="h-4 w-4" />
                    (555) 123-4567
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.article>
        </FadeIn>
      </div>
    </section>
  );
}
