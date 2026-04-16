'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { FadeIn } from './motion-wrapper';

const aboutPoints = [
  'Built on Trust & Reliability',
  'Skilled in Every Fix',
  'Fast Response, Every Time',
];

export function AboutSection() {
  return (
    <section id="about" className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <FadeIn direction="left" className="lg:col-span-3">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#F97316]">
              About Us
            </p>
          </FadeIn>

          <FadeIn direction="right" className="lg:col-span-9">
            <div className="max-w-4xl">
              <h2 className="max-w-4xl text-3xl font-semibold leading-tight text-primary sm:text-4xl">
                Built on trust backed experience driven by quality committed to
                protection powered precision for your better future.
              </h2>

              <p className="mt-5 max-w-3xl text-sm leading-tight text-primary sm:text-base">
                We are a team of certified roofing professionals committed to
                protecting homes and businesses with durable, high-quality
                roofing systems. With years of industry experience, we bring
                precision, reliability, and peace of mind to every project
                whether it&apos;s a minor repair or a full replacement.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                {aboutPoints.map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#F97316]" />
                    <span className="text-sm font-medium text-[#111827]">
                      {point}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center justify-center border border-[#F97316] bg-transparent px-6 py-2.5 text-sm font-medium text-[#F97316] transition-colors hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
              >
                Read More
              </a>
            </div>
          </FadeIn>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-12">
          <FadeIn direction="left" className="sm:col-span-4">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-md"
            >
              <img
                src="https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Technician with electrical and repair tools"
                className="h-[210px] w-full object-cover sm:h-[225px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/25" />
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_180px_rgba(0,0,0,0.55)]" />
            </motion.div>
          </FadeIn>

          <FadeIn direction="right" className="sm:col-span-8">
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden rounded-md"
            >
              <img
                src="https://images.unsplash.com/photo-1635424709845-3a85ad5e1f5e?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Roofing professionals working on a modern metal roof"
                className="h-[230px] w-full object-cover sm:h-[255px]"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/25" />
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_180px_rgba(0,0,0,0.55)]" />
            </motion.div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}