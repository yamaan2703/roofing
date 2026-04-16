'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { FadeIn, SplitText } from './motion-wrapper';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Our Address',
    value: '123 Roofing Lane, Building City, BC 10001',
  },
  {
    icon: Phone,
    label: 'Phone Number',
    value: '(555) 123-4567',
    href: 'tel:+15551234567',
  },
  {
    icon: Mail,
    label: 'Email Address',
    value: 'info@roofpro.com',
    href: 'mailto:info@roofpro.com',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon–Sat: 7am – 7pm | Emergency: 24/7',
  },
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <span className="inline-block text-[#F97316] text-sm font-bold uppercase tracking-widest mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#111827] mb-5">
            <SplitText text="Contact Us" delay={0.1} />
          </h2>
          <p className="text-[#6B7280] text-lg max-w-xl mx-auto">
            Ready to protect your home? Reach out and get your free estimate
            within 24 hours.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info + Map */}
          <FadeIn direction="left" className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-[#1E3A5F] rounded-2xl p-7 text-white">
              <h3 className="font-bold text-xl mb-6">Contact Information</h3>
              <div className="flex flex-col gap-5">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#F97316]/20 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#F97316]" />
                    </div>
                    <div>
                      <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-0.5">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-white text-sm font-medium hover:text-[#F97316] transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-white text-sm font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] h-52 bg-[#F9FAFB] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878459282!3d40.74076787932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.3)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our Location"
              />
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="right" delay={0.15} className="lg:col-span-3">
            <div className="bg-[#F9FAFB] rounded-2xl p-8 border border-[#E5E7EB]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#111827] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-[#6B7280]">
                    We'll get back to you within 2 hours. Thank you!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <h3 className="text-xl font-bold text-[#111827] mb-2">
                    Get Your Free Estimate
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] text-sm placeholder-[#6B7280]/60 focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="(555) 000-0000"
                        className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] text-sm placeholder-[#6B7280]/60 focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] text-sm placeholder-[#6B7280]/60 focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                      Service Needed
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Select a service...</option>
                      <option>Roof Installation</option>
                      <option>Roof Repair</option>
                      <option>Roof Replacement</option>
                      <option>Leak Detection</option>
                      <option>Emergency Roofing</option>
                      <option>Gutter Installation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your roofing project..."
                      className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-white text-[#111827] text-sm placeholder-[#6B7280]/60 focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02, boxShadow: '0 12px 30px rgba(249,115,22,0.35)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-[#F97316] text-white font-bold py-4 rounded-xl text-base flex items-center justify-center gap-2 hover:bg-orange-600 transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-orange-500/20"
                  >
                    {loading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message — It's Free!
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
