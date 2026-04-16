'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { FadeIn } from './motion-wrapper';

const faqItems = [
  {
    id: '1',
    question: 'How often should I inspect my roof?',
    answer:
      'We recommend a professional inspection at least once a year and after major storms. Catching small issues early helps avoid costly water damage and extends the life of your roof.',
  },
  {
    id: '2',
    question: 'How long does a roof installation take?',
    answer:
      'Most residential replacements take one to three days depending on size, pitch, and weather. We give you a clear schedule before work begins and keep you updated throughout the project.',
  },
  {
    id: '3',
    question: 'Can you repair a section only?',
    answer:
      'Yes. When damage is localized, we can repair or replace specific areas to match your existing shingles where possible. We will always explain whether a repair or full replacement is the better long-term choice.',
  },
  {
    id: '4',
    question: "What's the best roofing material?",
    answer:
      'The best material depends on your climate, budget, and style. Asphalt shingles are popular for value and durability; metal and tile offer longer life in some regions. We help you compare options for your home.',
  },
  {
    id: '5',
    question: 'Do you offer emergency repairs?',
    answer:
      'Yes. We prioritize urgent leaks and storm damage to protect your interior. Call us any time — we respond as quickly as possible and can provide temporary protection until a full repair is scheduled.',
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F97316]">FAQ</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-[#111827] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
              Everything you need to know
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              Have any more questions in your mind?
            </p>
            <motion.a
              href="#contact"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#F97316] px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Ask Question
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </FadeIn>

          <FadeIn>
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="border-b border-[#E5E7EB] last:border-b-0"
                >
                  <AccordionPrimitive.Header className="flex">
                    <AccordionPrimitive.Trigger
                      className={cn(
                        'group flex flex-1 items-center gap-4 py-5 text-left text-[#111827] transition-colors',
                        'hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]/30 focus-visible:ring-offset-2',
                      )}
                    >
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#F97316] text-sm font-bold text-white"
                        aria-hidden
                      >
                        ?
                      </span>
                      <span className="flex-1 text-sm font-medium leading-snug sm:text-base">
                        {item.question}
                      </span>
                      <Plus className="h-5 w-5 shrink-0 text-[#F97316] transition-transform duration-200 group-data-[state=open]:rotate-45" />
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionContent className="pl-[3.25rem] text-[#4B5563]">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
