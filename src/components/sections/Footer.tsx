'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import {
  GmailIcon,
  InstagramIcon,
  WhatsAppIcon,
} from '@/components/ui/SocialIcons';
import { STUDIO_CONTACT } from '@/src/data/contact';

const studioLinks = [
  { name: 'Services', href: '/#services' },
  { name: 'Work', href: '/#work' },
  { name: 'Pricing', href: '/#pricing' },
  { name: 'About', href: '/#about' },
  { name: 'Contact', href: '/#contact' },
];

const capabilityLinks = [
  { name: 'Android App Development', href: '/#services' },
  { name: 'AI Systems & Workflows', href: '/#services' },
  { name: 'Web Platforms & SaaS', href: '/#services' },
  { name: 'UI/UX & Product Redesign', href: '/#services' },
];

const legalLinks = [
  { name: 'Terms & Conditions', href: '/terms' },
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Refund & Cancellation Policy', href: '/refund-policy' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#060608]/80 backdrop-blur-sm pt-14 pb-8 px-5 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand Col (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/atherlabs-logo.png"
                alt="Ather Labs"
                width={1435}
                height={174}
                className="h-7 w-auto max-w-[200px] object-contain object-left"
              />
            </Link>

            <p className="font-body text-sm text-[#8A8F98] leading-relaxed max-w-sm">
              Product engineering studio building Android apps, AI workflows, and flagship web platforms.
            </p>

            {/* Minimal Social Icon Links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${STUDIO_CONTACT.instagramHandle}`}
                title={`Instagram: ${STUDIO_CONTACT.instagramHandle}`}
                className="h-9 w-9 rounded-xl bg-[#0E1015] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#8A8F98] hover:text-[#F5F5F7] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${STUDIO_CONTACT.WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${STUDIO_CONTACT.whatsappDisplay}`}
                title={`WhatsApp: ${STUDIO_CONTACT.whatsappDisplay}`}
                className="h-9 w-9 rounded-xl bg-[#0E1015] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#8A8F98] hover:text-[#F5F5F7] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                aria-label={`Email ${STUDIO_CONTACT.email}`}
                title={`Email: ${STUDIO_CONTACT.email}`}
                className="h-9 w-9 rounded-xl bg-[#0E1015] border border-white/[0.08] hover:border-white/[0.16] flex items-center justify-center text-[#8A8F98] hover:text-[#F5F5F7] transition-colors"
              >
                <GmailIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Studio Col (2 cols) */}
          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F7] mb-4">
              Studio
            </p>
            <ul className="space-y-2.5">
              {studioLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="font-body text-sm text-[#8A8F98] hover:text-[#F5F5F7] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities Col (3 cols) */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F7] mb-4">
              Capabilities
            </p>
            <ul className="space-y-2.5">
              {capabilityLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="font-body text-sm text-[#8A8F98] hover:text-[#F5F5F7] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Col (3 cols) */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F7] mb-4">
              Legal
            </p>
            <ul className="space-y-2.5">
              {legalLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="font-body text-sm text-[#8A8F98] hover:text-[#F5F5F7] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8A8F98]">
          <p>© 2026 Ather Labs. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-body text-xs text-[#8A8F98] hover:text-[#F5F5F7] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
