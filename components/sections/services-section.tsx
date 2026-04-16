'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, Asterisk } from 'lucide-react';
import { FadeIn } from './motion-wrapper';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  points: string[];
}

const services: ServiceItem[] = [
  {
    id: '1',
    title: 'Roof Replacement',
    description:
      'Professional roof replacement services designed to enhance durability, efficiency, and value.',
    image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=900&q=80',
    points: [
      'Improved Home Durability',
      'Energy-Efficient Materials',
      'Long-Term Weather Protection',
    ],
  },
  {
    id: '2',
    title: 'Roof Repair',
    description:
      'Our expert repair solutions protect your home by fixing damaged areas before they worsen.',
    image: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=900&q=80',
    points: ['Fix Leaks Instantly', 'Replace Damaged Shingles', 'Prevent Future Cracks'],
  },
  {
    id: '3',
    title: 'Gutter Cleaning',
    description:
      'Thorough gutter cleaning that removes blockages and helps prevent water overflow around your home.',
    image: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=900&q=80',
    points: ['Remove Debris Build-Up', 'Improve Drainage Flow', 'Prevent Water Damage'],
  },
  {
    id: '4',
    title: 'Gutter Installation',
    description:
      'Precision gutter installation to direct water safely and protect your foundation year-round.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80',
    points: ['Seamless Water Flow', 'Reduced Roof Overflow'],
  },
  {
    id: '5',
    title: 'Roof Inspection',
    description:
      'Detailed roof inspections to identify hidden issues early and recommend practical maintenance solutions.',
    image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=900&q=80',
    points: [
      'Early Problem Detection',
      'Detailed Condition Report',
      'Maintenance Recommendations',
    ],
  },
  {
    id: '6',
    title: 'Emergency Roofing Service',
    description:
      'Fast-response emergency roofing support to secure your home after storms, leaks, or sudden damage.',
    image: 'https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?w=900&q=80',
    points: ['24/7 Rapid Response', 'Temporary Leak Protection', 'Urgent Storm Damage Repair'],
  },
];

const ease = [0.25, 0.4, 0.25, 1] as const;

interface ServiceRowProps {
  service: ServiceItem;
  onActive: (id: string) => void;
}

function ServiceRow({ service, onActive }: ServiceRowProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-35% 0px -45% 0px' });

  // fire onActive when row enters the center viewport band
  const prevInView = useRef(false);
  if (isInView && !prevInView.current) {
    onActive(service.id);
    prevInView.current = true;
  }
  if (!isInView) {
    prevInView.current = false;
  }

  return (
    <motion.article
      ref={ref}
      className="border-b border-[#D1D5DB] pb-12"
    >
      {/* id badge */}
      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 0 }}
        transition={{ duration: 0.4, ease }}
        className="mb-5 text-xs tracking-[0.24em] text-[#6B7280]"
      >
        [{service.id}]
      </motion.p>

      {/* title + arrow */}
      <motion.div
        initial={{ opacity: 0, x: 28 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0.35, x: 10 }}
        transition={{ duration: 0.55, delay: 0.05, ease }}
        className="mb-4 flex items-start justify-between gap-4"
      >
        <h3 className="text-3xl font-semibold leading-tight text-[#111827]">
          {service.title}
        </h3>
        <motion.button
          type="button"
          aria-label={`Open ${service.title}`}
          whileHover={{ x: 3, borderColor: '#F97316', color: '#F97316' }}
          whileTap={{ scale: 0.93 }}
          transition={{ duration: 0.18 }}
          className="inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-sm border border-[#D1D5DB] px-2 text-[#6B7280] transition-colors"
        >
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </motion.div>

      {/* description */}
      <motion.p
        initial={{ opacity: 0, x: 22 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0.3, x: 8 }}
        transition={{ duration: 0.5, delay: 0.12, ease }}
        className="max-w-lg text-sm leading-relaxed text-[#4B5563]"
      >
        {service.description}
      </motion.p>

      {/* bullet points */}
      <div className="mt-7 max-w-lg">
        {service.points.map((point, i) => (
          <motion.div
            key={point}
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0.2, x: 8 }}
            transition={{ duration: 0.45, delay: 0.18 + i * 0.08, ease }}
            className="flex items-center gap-2 border-b border-[#D1D5DB] py-2.5"
          >
            <motion.span
              initial={{ scale: 0, rotate: -45 }}
              animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0.4, rotate: -20 }}
              transition={{ duration: 0.3, delay: 0.22 + i * 0.08, ease }}
            >
              <Asterisk className="h-3 w-3 text-[#F97316]" />
            </motion.span>
            <span className="text-sm text-[#111827]">{point}</span>
          </motion.div>
        ))}
      </div>
    </motion.article>
  );
}

export function ServicesSection() {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService = services.find((s) => s.id === activeId) ?? services[0];

  return (
    <section id="services" className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* heading */}
        <FadeIn>
          <div className="mb-12 max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#F97316]">
              Our Services
            </p>
            <h2 className="text-4xl font-semibold leading-tight text-[#111827] sm:text-5xl">
              Roofing and Exterior Solutions Built to Last
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Explore our complete range of professional roofing services designed to protect your
              property, improve curb appeal, and keep your home safe in every season.
            </p>
          </div>
        </FadeIn>

        {/* sticky scroll layout — hidden on mobile, shown on lg+ */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12">

          {/* LEFT — sticky image */}
          <div className="lg:col-span-5">
            <div className="sticky top-28">
              <div className="relative overflow-hidden rounded-[4px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeService.id}
                    src={activeService.image}
                    alt={activeService.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.5, ease }}
                    className="h-[340px] w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/5" />
                <div className="absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.55)]" />
              </div>
            </div>
          </div>

          {/* RIGHT — scrolling content */}
          <div className="lg:col-span-7">
            <div className="space-y-12">
              {services.map((service) => (
                <ServiceRow
                  key={service.id}
                  service={service}
                  onActive={setActiveId}
                />
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE fallback — simple stacked layout */}
        <div className="space-y-10 lg:hidden">
          {services.map((service) => (
            <article key={service.id} className="border-b border-[#D1D5DB] pb-10">
              <p className="mb-3 text-xs tracking-[0.24em] text-[#6B7280]">[{service.id}]</p>
              <img
                src={service.image}
                alt={service.title}
                className="mb-5 h-[160px] w-full max-w-xs rounded object-cover"
              />
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold leading-tight text-[#111827]">
                  {service.title}
                </h3>
                <button
                  type="button"
                  aria-label={`Open ${service.title}`}
                  className="inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-sm border border-[#D1D5DB] px-2 text-[#6B7280] hover:border-[#F97316] hover:text-[#F97316] transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{service.description}</p>
              <div className="mt-5">
                {service.points.map((point) => (
                  <div key={point} className="flex items-center gap-2 border-b border-[#D1D5DB] py-2.5">
                    <Asterisk className="h-3 w-3 shrink-0 text-[#F97316]" />
                    <span className="text-sm text-[#111827]">{point}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
