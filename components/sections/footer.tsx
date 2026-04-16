'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const services = [
  'Roof Installation',
  'Roof Repair',
  'Roof Replacement',
  'Leak Detection',
  'Emergency Roofing',
  'Gutter Installation',
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F97316]">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M3 12L12 3L21 12V20C21 20.5523 20.5523 21 20 21H15V15H9V21H4C3.44772 21 3 20.5523 3 20V12Z" />
                </svg>
              </div>
              <span className="text-xl font-bold tracking-tight text-[#111827]">RoofPro</span>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-[#4B5563]">
              Dedicated to delivering high-quality craftsmanship and long-lasting
              roofing solutions since 2014.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ y: -2 }}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-[#D1D5DB] bg-white text-[#6B7280] transition-colors hover:border-[#F97316] hover:text-[#F97316]"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#111827]">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="group flex items-center gap-2 text-sm text-[#4B5563] transition-colors hover:text-[#F97316]"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#F97316] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#111827]">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex items-center gap-2 text-sm text-[#4B5563] transition-colors hover:text-[#F97316]"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#F97316] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#111827]">
              Contact
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F97316] mt-0.5 shrink-0" />
                <span className="text-sm text-[#4B5563]">
                  123 Roofing Lane, Building City, BC 10001
                </span>
              </li>
              <li>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-3 text-sm text-[#4B5563] transition-colors hover:text-[#F97316]"
                >
                  <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@roofpro.com"
                  className="flex items-center gap-3 text-sm text-[#4B5563] transition-colors hover:text-[#F97316]"
                >
                  <Mail className="w-4 h-4 text-[#F97316] shrink-0" />
                  info@roofpro.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E5E7EB] pt-8 sm:flex-row">
          <p className="text-center text-sm text-[#6B7280]">
            © {new Date().getFullYear()} RoofPro. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs text-[#6B7280] transition-colors hover:text-[#F97316]"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
