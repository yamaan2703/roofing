import { Navbar } from '@/components/sections/navbar';
import { HeroSection } from '@/components/sections/hero-section';
import { TrustBar } from '@/components/sections/trust-bar';
import { AboutSection } from '@/components/sections/about-section';
import { ServicesSection } from '@/components/sections/services-section';
import { WhyChooseUs } from '@/components/sections/why-choose-us';
import { ProcessSection } from '@/components/sections/process-section';
import { GallerySection } from '@/components/sections/gallery-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { CTASection } from '@/components/sections/cta-section';
import { FAQSection } from '@/components/sections/faq-section';
import { ContactSection } from '@/components/sections/contact-section';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <main className="bg-[#F9FAFB]">
      <Navbar />
      <HeroSection />
      {/* <TrustBar /> */}
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      {/* <ProcessSection /> */}
      <GallerySection />
      <TestimonialsSection />
      <CTASection />
      <FAQSection />
      {/* <ContactSection /> */}
      <Footer />
    </main>
  );
}
