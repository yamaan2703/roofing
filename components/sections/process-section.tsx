'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  ClipboardList,
  Search,
  FileText,
  HardHat,
  CheckSquare,
} from 'lucide-react';
import { FadeIn } from './motion-wrapper';

const steps = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Request a Free Quote',
    description:
      'Fill out our simple form or call us. Tell us about your roofing needs and we\'ll schedule a visit.',
  },
  {
    icon: Search,
    step: '02',
    title: 'Roof Inspection',
    description:
      'Our expert team conducts a thorough inspection of your roof to assess its condition and identify issues.',
  },
  {
    icon: FileText,
    step: '03',
    title: 'Get Detailed Estimate',
    description:
      'We provide a clear, itemized estimate with no hidden fees — so you know exactly what you\'re paying for.',
  },
  {
    icon: HardHat,
    step: '04',
    title: 'Professional Installation',
    description:
      'Our certified crew gets to work using premium materials and proven techniques for lasting results.',
  },
  {
    icon: CheckSquare,
    step: '05',
    title: 'Final Inspection & Cleanup',
    description:
      'We do a final quality walkthrough with you and leave your property cleaner than we found it.',
  },
];

export function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="overflow-hidden py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-12 max-w-3xl">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#F97316]">
            Our Process
          </span>
          <h2 className="text-4xl font-semibold leading-tight text-[#111827] sm:text-5xl">
            How It Works
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Simple, transparent, and stress-free from your first call to the final inspection.
          </p>
        </FadeIn>

        <div ref={ref} className="relative">
          <div className="absolute left-[7%] right-[7%] top-9 z-0 hidden h-px bg-[#E5E7EB] lg:block">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.2, ease: 'easeInOut' }}
              style={{ transformOrigin: 'left' }}
              className="absolute inset-0 bg-[#F97316]"
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map(({ icon: Icon, step, title, description }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1 + 0.12,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className="group rounded-xl border border-[#D1D5DB] bg-white p-5 text-center transition-colors hover:border-[#F97316]/50"
              >
                <motion.div
                  whileHover={{ y: -2, scale: 1.04 }}
                  className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#E5E7EB] bg-white transition-colors duration-300 group-hover:border-[#F97316]/60"
                >
                  <Icon className="h-7 w-7 text-[#111827] transition-colors duration-300 group-hover:text-[#F97316]" />
                  <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#F97316] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                </motion.div>

                <span className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#F97316]">
                  STEP {step}
                </span>
                <h3 className="mb-2 text-base font-semibold leading-snug text-[#111827]">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#4B5563]">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
