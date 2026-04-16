'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, CheckCircle, Users, Award } from 'lucide-react';

const stats = [
  {
    icon: Star,
    value: '4.9',
    label: 'Google Rating',
    sub: '500+ Reviews',
    color: '#F97316',
  },
  {
    icon: CheckCircle,
    value: '500+',
    label: 'Projects Completed',
    sub: 'Across the region',
    color: '#1E3A5F',
  },
  {
    icon: Users,
    value: '10+',
    label: 'Years Experience',
    sub: 'Certified experts',
    color: '#F97316',
  },
  {
    icon: Award,
    value: '100%',
    label: 'Satisfaction Rate',
    sub: 'Guaranteed quality',
    color: '#1E3A5F',
  },
];

const partnerLogos = [
  'GAF',
  'CertainTeed',
  'Owens Corning',
  'IKO',
  'Atlas Roofing',
];

export function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className="bg-white py-16 border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {stats.map(({ icon: Icon, value, label, sub, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.25, 0.4, 0.25, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="flex flex-col items-center text-center group"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${color}15` }}
              >
                <Icon className="w-7 h-7" style={{ color }} />
              </div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: i * 0.12 + 0.3 }}
                className="text-3xl font-extrabold text-[#111827] mb-1"
              >
                {value}
              </motion.span>
              <span className="text-sm font-semibold text-[#111827]">{label}</span>
              <span className="text-xs text-[#6B7280] mt-0.5">{sub}</span>
            </motion.div>
          ))}
        </div>

        {/* Partner logos */}
        <div className="border-t border-[#E5E7EB] pt-10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-center text-xs font-semibold uppercase tracking-widest text-[#6B7280] mb-6"
          >
            Certified & Partnered With
          </motion.p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {partnerLogos.map((logo, i) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.08 }}
                whileHover={{ scale: 1.05, color: '#1E3A5F' }}
                className="text-[#6B7280] font-bold text-sm tracking-wide px-4 py-2 border border-[#E5E7EB] rounded-lg hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors cursor-default"
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
