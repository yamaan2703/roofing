'use client';

import { motion } from 'motion/react';

import { TestimonialsColumn, type TestimonialItem } from '@/components/ui/testimonials-columns-1';
import { FadeIn } from './motion-wrapper';

const testimonials: TestimonialItem[] = [
  {
    text: 'RoofPro replaced our damaged roof in two days and the finish looks excellent. The team stayed on schedule and kept the site clean.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop',
    name: 'Ahmed R.',
    role: 'Homeowner',
    project: 'Roof Repair',
  },
  {
    text: 'From estimate to final cleanup, everything was clear and professional. We now use them for all our managed properties.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=120&auto=format&fit=crop',
    name: 'Sarah K.',
    role: 'Property Manager',
    project: 'Full Replacement',
  },
  {
    text: 'They responded quickly during a storm leak and protected our interior before major damage happened. Truly reliable emergency support.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=120&auto=format&fit=crop',
    name: 'Marcus T.',
    role: 'Business Owner',
    project: 'Emergency Repair',
  },
  {
    text: 'The crew was respectful, fast, and detail-focused. They helped us choose the right shingle color and completed everything perfectly.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=120&auto=format&fit=crop',
    name: 'Linda M.',
    role: 'Homeowner',
    project: 'New Installation',
  },
  {
    text: 'As a contractor, I can confirm their workmanship is high quality. Communication, safety, and material standards were all excellent.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=120&auto=format&fit=crop',
    name: 'James P.',
    role: 'Contractor',
    project: 'Commercial Project',
  },
  {
    text: 'Great value and no hidden charges. The inspection report was detailed, and the team explained every recommended fix clearly.',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=120&auto=format&fit=crop',
    name: 'Nadia A.',
    role: 'Homeowner',
    project: 'Roof Inspection',
  },
  {
    text: 'Our gutter replacement was done neatly and now rainwater drains perfectly. The difference during heavy rain is huge.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop',
    name: 'Daniel P.',
    role: 'Property Owner',
    project: 'Gutter Service',
  },
  {
    text: 'I appreciated their punctual team and regular progress updates. They delivered exactly what they promised.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop',
    name: 'Ayesha M.',
    role: 'Client',
    project: 'Roof Upgrade',
  },
  {
    text: 'Professional service from start to finish. The final quality check was thorough and they handled every detail carefully.',
    image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=120&auto=format&fit=crop',
    name: 'Robert L.',
    role: 'Homeowner',
    project: 'Commercial Project',
  },
];

export function TestimonialsSection() {
  const firstColumn = testimonials.slice(0, 3);
  const secondColumn = testimonials.slice(3, 6);
  const thirdColumn = testimonials.slice(6, 9);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mb-12 max-w-3xl">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#F97316]">
            Testimonials
          </span>
          <h2 className="text-4xl font-semibold leading-tight text-[#111827] sm:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Real feedback from homeowners and property managers who trusted us with their roofing
            projects.
          </p>
        </FadeIn>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="overflow-hidden"
        >
          <div className="[mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] flex max-h-[720px] justify-center gap-4 overflow-hidden md:gap-6">
            <TestimonialsColumn testimonials={firstColumn} duration={16} />
            <TestimonialsColumn
              testimonials={secondColumn}
              className="hidden md:block"
              duration={20}
            />
            <TestimonialsColumn
              testimonials={thirdColumn}
              className="hidden lg:block"
              duration={18}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
