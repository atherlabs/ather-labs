'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import ScrollProgress from '@/components/ui/ScrollProgress';
import { scrollToContact } from '@/src/lib/scrollToContact';

const navLinks = [
  { name: 'Home', href: '/', sectionId: 'home' },
  { name: 'Services', href: '/#services', sectionId: 'services' },
  { name: 'Work', href: '/#work', sectionId: 'work' },
  { name: 'Pricing', href: '/pricing', sectionId: 'pricing' },
  { name: 'About', href: '/#about', sectionId: 'about' },
  { name: 'Contact', href: '/#contact', sectionId: 'contact' },
] as const;

const SCROLL_SPY_IDS = ['home', 'services', 'pricing', 'work', 'about', 'contact'] as const;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
      if (pathname === '/' && window.scrollY < 100) {
        setActiveSection('home');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== '/') return;

    const elements = SCROLL_SPY_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }

        if (window.scrollY < 100) {
          setActiveSection('home');
          return;
        }

        if (visibleMap.size > 0) {
          let bestId = 'home';
          let bestRatio = -1;
          for (const [id, ratio] of visibleMap.entries()) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (pathname === '/pricing') {
      return link.href === '/pricing';
    }
    if (pathname === '/') {
      return activeSection === link.sectionId;
    }
    return false;
  };

  return (
    <>
      <header
        className={`sticky top-0 left-0 w-full z-40 backdrop-blur-md transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#060608]/88 border-white/[0.16] shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-[#060608]/72 border-white/[0.08]'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-7xl mx-auto h-16 px-5 sm:px-6 lg:px-8 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] gap-3 lg:gap-4"
        >
          {/* Left: Restored Original Ather Labs Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 md:justify-self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 rounded-md py-1"
          >
            <Image
              src="/atherlabs-logo.png"
              alt="Ather Labs"
              width={1435}
              height={174}
              priority
              className="h-7 sm:h-8 w-auto max-w-[185px] sm:max-w-[205px] lg:max-w-[230px] object-contain object-left shrink-0"
            />
          </Link>

          {/* Center: Mathematically Centered Sentence-Case Links */}
          <div className="hidden md:flex items-center justify-center md:justify-self-center gap-4 lg:gap-7">
            {navLinks.map((link) => {
              const active = isLinkActive(link);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-body text-[14px] font-medium transition-colors duration-200 whitespace-nowrap rounded-md px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 ${
                    active
                      ? 'text-[#F5F5F7]'
                      : 'text-[#8A8F98] hover:text-[#F5F5F7]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right: Tactile White Pill CTA + Mobile Menu Toggle */}
          <div className="flex items-center justify-end gap-2 shrink-0 md:justify-self-end">
            <button
              type="button"
              onClick={() => scrollToContact(undefined, (href) => router.push(href))}
              className="hidden md:inline-flex items-center justify-center bg-[#F5F5F7] text-[#060608] font-body text-[13.5px] font-medium rounded-full px-4 py-2 transition-all duration-200 hover:bg-white hover:scale-[1.02] hover:-translate-y-px active:scale-[0.98] shadow-[0_1px_2px_rgba(0,0,0,0.4)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 cursor-pointer"
            >
              Start a Project
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              type="button"
              className="flex md:hidden items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[#8A8F98] hover:text-[#F5F5F7] hover:bg-[#141720] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </nav>
        <ScrollProgress />
      </header>

      {/* Responsive Mobile Drawer (< 768px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 md:hidden bg-black/70 backdrop-blur-sm flex justify-end"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm h-full bg-[#060608]/95 backdrop-blur-xl border-l border-white/[0.08] flex flex-col justify-between p-5 overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center shrink-0"
                >
                  <Image
                    src="/atherlabs-logo.png"
                    alt="Ather Labs"
                    width={1435}
                    height={174}
                    className="h-7 w-auto max-w-[190px] object-contain object-left shrink-0"
                  />
                </Link>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  type="button"
                  className="flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-white/[0.08] bg-[#0E1015] text-[#8A8F98] hover:text-[#F5F5F7] hover:border-white/[0.16] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Navigation Links with >= 44px tap targets */}
              <div className="flex flex-col gap-1 py-6 my-auto">
                {navLinks.map((link) => {
                  const active = isLinkActive(link);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`min-h-[48px] px-4 rounded-xl flex items-center justify-between font-body text-[15px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 ${
                        active
                          ? 'bg-[#0E1015] text-[#F5F5F7] border border-white/[0.08]'
                          : 'text-[#8A8F98] hover:text-[#F5F5F7] hover:bg-[#141720]'
                      }`}
                    >
                      <span>{link.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Footer CTA */}
              <div className="pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTimeout(() => {
                      scrollToContact(undefined, (href) => router.push(href));
                    }, 120);
                  }}
                  className="min-h-[48px] w-full flex items-center justify-center rounded-full bg-[#F5F5F7] text-[#060608] font-body text-[15px] font-medium hover:bg-white active:scale-[0.98] transition-all shadow-[0_1px_2px_rgba(0,0,0,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 cursor-pointer"
                >
                  Start a Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
