'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

import { FadeIn, StaggerContainer, StaggerItem } from './motion-wrapper';

interface GalleryImage {
  id: number;
  alt: string;
  src: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    alt: 'Professional roofer installing asphalt shingles',
    src: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 2,
    alt: 'Residential home with quality roof',
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 3,
    alt: 'Roof shingles and ridge detail',
    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 4,
    alt: 'Modern home exterior and roofing',
    src: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 5,
    alt: 'Roofing crew on site',
    src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 6,
    alt: 'House roofline at golden hour',
    src: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 7,
    alt: 'Roof repair and materials',
    src: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 8,
    alt: 'New roof installation overview',
    src: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 9,
    alt: 'Commercial flat roof work',
    src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 10,
    alt: 'Roof inspection on ladder',
    src: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 11,
    alt: 'Storm-ready roofing detail',
    src: 'https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?q=80&w=900&auto=format&fit=crop',
  },
  {
    id: 12,
    alt: 'Residential roofing project',
    src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=900&auto=format&fit=crop',
  },
];

const cardFrame =
  'relative h-44 w-[7.75rem] shrink-0 overflow-hidden rounded-xl border border-black/10 bg-black/5 sm:h-48 sm:w-36 md:h-52 md:w-40';


interface GalleryCardProps {
  image: GalleryImage;
}

function GalleryCard({ image }: GalleryCardProps) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.03,
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      className={`${cardFrame} `}
    >
      <img
        src={image.src}
        alt={image.alt}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0" />
    </motion.div>
  );
}

interface MarqueeTrackProps {
  reverse?: boolean;
  duration?: number;
}

function MarqueeTrack({ reverse = false, duration = 48 }: MarqueeTrackProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.15 });

  const loopItems = [...galleryImages, ...galleryImages];

  return (
    <div
      ref={ref}
      className="relative overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <motion.div
        className="flex w-max items-center gap-4 px-2 md:gap-5"
        initial={{ x: reverse ? '-50%' : '0%' }}
        animate={
          isInView
            ? { x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }
            : { x: reverse ? '-50%' : '0%' }
        }
        transition={{
          duration,
          repeat: isInView ? Infinity : 0,
          ease: 'linear',
          repeatType: 'loop',
        }}
      >
        {loopItems.map((image, index) => (
          <GalleryCard key={`${image.id}-${index}-${reverse ? 'r' : 'f'}`} image={image} />
        ))}
      </motion.div>
    </div>
  );
}

export function GallerySection() {
  return (
    <section id="projects" className=" py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="mb-10 max-w-3xl">
          <StaggerItem>
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#F97316]">
              Our Work
            </span>
          </StaggerItem>
          <StaggerItem>
            <h2 className="text-4xl font-semibold leading-tight text-[#111827] sm:text-5xl">
              Projects Gallery
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
              A curated look at roofing and exterior work we are proud of — two rows scroll
              automatically so you can preview projects without lifting a finger.
            </p>
          </StaggerItem>
        </StaggerContainer>

        <FadeIn>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.25, 0.4, 0.25, 1] }}
            className="overflow-hidden bg-[#F9FAFB]"
          >

            <div className="space-y-1 pb-4 pt-2">
              <MarqueeTrack duration={52} />
              <MarqueeTrack reverse duration={64} />
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </section>
  );
}
