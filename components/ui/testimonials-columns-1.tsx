'use client';

import { motion } from 'motion/react';
import { cva } from 'class-variance-authority';
import React from 'react';

import { cn } from '@/lib/utils';

export interface TestimonialItem {
  text: string;
  image: string;
  name: string;
  role: string;
  project: string;
}

interface TestimonialsColumnProps {
  className?: string;
  cardClassName?: string;
  testimonials: TestimonialItem[];
  duration?: number;
}

const cardStyles = cva(
  'w-full max-w-xs rounded-2xl border border-[#D1D5DB] bg-white p-6 shadow-sm transition-colors',
);

export function TestimonialsColumn({
  className,
  cardClassName,
  testimonials,
  duration = 10,
}: TestimonialsColumnProps) {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: '-50%' }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="flex flex-col gap-6 bg-transparent pb-6"
      >
        {Array.from({ length: 2 }).map((_, index) => (
          <React.Fragment key={index}>
            {testimonials.map((testimonial) => (
              <article key={`${testimonial.name}-${testimonial.project}-${index}`} className={cn(cardStyles(), cardClassName)}>
                <p className="text-sm leading-relaxed text-[#4B5563]">{testimonial.text}</p>
                <div className="mt-5 flex items-center gap-3">
                  <img
                    width={40}
                    height={40}
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="flex min-w-0 flex-col">
                    <p className="truncate text-sm font-semibold leading-5 tracking-tight text-[#111827]">
                      {testimonial.name}
                    </p>
                    <p className="truncate text-xs leading-5 tracking-tight text-[#6B7280]">
                      {testimonial.role}
                    </p>
                  </div>
                  <span className="ml-auto rounded-full bg-[#F97316]/10 px-2.5 py-1 text-[10px] font-semibold text-[#F97316]">
                    {testimonial.project}
                  </span>
                </div>
              </article>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}
