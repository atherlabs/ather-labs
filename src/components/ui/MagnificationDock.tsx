'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  CreditCard,
  FolderKanban,
  Home,
  Layers,
  Mail,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { STUDIO_CONTACT } from '@/src/data/contact';

interface DockLinkItem {
  id: string;
  label: string;
  sectionId: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const dockItems: DockLinkItem[] = [
  { id: 'home', label: 'Home', sectionId: 'home', icon: Home },
  { id: 'services', label: 'Services', sectionId: 'services', icon: Layers },
  { id: 'work', label: 'Work', sectionId: 'work', icon: FolderKanban },
  { id: 'pricing', label: 'Pricing', sectionId: 'pricing', icon: CreditCard },
  { id: 'about', label: 'About', sectionId: 'about', icon: Sparkles },
  { id: 'contact', label: 'Contact', sectionId: 'contact', icon: Mail },
];

const SCROLL_SPY_IDS = [
  'home',
  'services',
  'pricing',
  'work',
  'about',
  'contact',
] as const;

interface DockIconProps {
  mouseX: MotionValue<number>;
  label: string;
  isActive?: boolean;
  onClick: () => void;
  href?: string;
  external?: boolean;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  accent?: boolean;
}

function DockIcon({
  mouseX,
  label,
  isActive = false,
  onClick,
  href,
  external = false,
  icon: Icon,
  accent = false,
}: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds || val === Infinity) return 150;
    return val - (bounds.left + bounds.width / 2);
  });

  const targetSize = useTransform(distance, [-130, 0, 130], [40, 56, 40]);
  const size = useSpring(targetSize, {
    mass: 0.12,
    stiffness: 240,
    damping: 18,
  });

  const sharedClass = `relative flex items-center justify-center rounded-full border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 ${
    accent
      ? 'bg-[#4F7DF3]/15 border-[#4F7DF3]/40 text-[#F5F5F7] hover:bg-[#4F7DF3]/25'
      : isActive
        ? 'bg-[#171B26] border-[#4F7DF3]/55 text-[#F5F5F7]'
        : 'bg-[#12151F] border-white/[0.1] text-[#8A8F98] hover:text-[#F5F5F7] hover:border-[#4F7DF3]/50'
  }`;

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col items-center"
    >
      {/* Floating Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute -top-10 px-2.5 py-1 rounded-lg bg-[#0E1015] border border-white/[0.14] text-[#F5F5F7] font-body text-[11px] font-medium shadow-xl whitespace-nowrap"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      {href && external ? (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          style={
            prefersReducedMotion
              ? { width: 40, height: 40 }
              : { width: size, height: size }
          }
          className={sharedClass}
        >
          <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
        </motion.a>
      ) : (
        <motion.button
          type="button"
          onClick={onClick}
          aria-label={label}
          style={
            prefersReducedMotion
              ? { width: 40, height: 40 }
              : { width: size, height: size }
          }
          className={sharedClass}
        >
          <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
        </motion.button>
      )}

      {/* Active Glowing Indicator Dot */}
      <span
        aria-hidden="true"
        className={`mt-1 h-1 w-1 rounded-full transition-opacity duration-200 ${
          isActive
            ? 'bg-[#4F7DF3] shadow-[0_0_8px_#4F7DF3] opacity-100'
            : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default function MagnificationDock() {
  const mouseX = useMotionValue(Infinity);
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
      if (window.scrollY < 120) {
        setActiveSection('home');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide gracefully when a modal dialog is open
  useEffect(() => {
    const checkModal = () => {
      setModalOpen(
        document.querySelector('[role="dialog"][aria-modal="true"]') !== null
      );
    };
    checkModal();

    const observer = new MutationObserver(checkModal);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const elements = SCROLL_SPY_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);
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

        if (window.scrollY < 120) {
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
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappUrl = `https://wa.me/${STUDIO_CONTACT.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Ather Labs, I'd like to discuss a project."
  )}`;

  const shouldShow = visible && !modalOpen;

  return (
    <div className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
      <AnimatePresence>
        {shouldShow && (
          <motion.nav
            aria-label="Quick Dock Navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={(e) => mouseX.set(e.clientX)}
            onMouseLeave={() => mouseX.set(Infinity)}
            className="pointer-events-auto flex items-end gap-2 bg-[#0B0D14]/82 backdrop-blur-xl border border-white/[0.12] shadow-[0_16px_48px_rgba(0,0,0,0.65)] rounded-full px-3.5 pt-2.5 pb-1.5"
          >
            {dockItems.map((item) => (
              <DockIcon
                key={item.id}
                mouseX={mouseX}
                label={item.label}
                icon={item.icon}
                isActive={activeSection === item.sectionId}
                onClick={() => handleNavigate(item.sectionId)}
              />
            ))}

            {/* Hairline Divider */}
            <span
              aria-hidden="true"
              className="w-px h-7 bg-white/[0.12] mx-1 self-center mb-1"
            />

            {/* Direct WhatsApp Quick Action */}
            <DockIcon
              mouseX={mouseX}
              label="WhatsApp Chat"
              icon={MessageCircle}
              href={whatsappUrl}
              external
              accent
              onClick={() => undefined}
            />
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
