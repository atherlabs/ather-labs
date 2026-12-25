'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import LightBeamButton from '@/src/components/ui/LightBeamButton';
import { scrollToContact, scrollToSection } from '@/src/lib/scrollToContact';
import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Globe,
  Layers,
  Lock,
  MessageSquare,
  Send,
  Smartphone,
  Sparkles,
  Zap,
} from 'lucide-react';

type PreviewTabId = 'android' | 'ai' | 'web';

const previewTabs: {
  id: PreviewTabId;
  label: string;
  cornerBadge: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  {
    id: 'android',
    label: 'Android App',
    cornerBadge: 'Play Store Ready',
    icon: Smartphone,
  },
  {
    id: 'ai',
    label: 'AI Workflow',
    cornerBadge: 'AI Synced',
    icon: Bot,
  },
  {
    id: 'web',
    label: 'Web Platform',
    cornerBadge: '99 Performance',
    icon: Globe,
  },
];

const TECH_STACK_MARQUEE = [
  'Next.js',
  'Android',
  'TypeScript',
  'Tailwind CSS',
  'Gemini AI',
  'Supabase',
  'FastAPI',
  'Vercel',
] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const NOISE_SVG_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<PreviewTabId>('android');
  const [isHovering, setIsHovering] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, { stiffness: 200, damping: 24 });
  const rotateY = useSpring(rawTiltY, { stiffness: 200, damping: 24 });

  useEffect(() => {
    if (isHovering || hasInteracted) return;

    const timer = setInterval(() => {
      setActiveTab((prev) => {
        const currentIndex = previewTabs.findIndex((t) => t.id === prev);
        return previewTabs[(currentIndex + 1) % previewTabs.length].id;
      });
    }, 5000);

    return () => clearInterval(timer);
  }, [isHovering, hasInteracted]);

  const handleSelectTab = (tabId: PreviewTabId) => {
    setActiveTab(tabId);
    setHasInteracted(true);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawTiltY.set(nx * 4);
    rawTiltX.set(-ny * 4);
  };

  const handleStagePointerLeave = () => {
    setIsHovering(false);
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const currentTabConfig =
    previewTabs.find((t) => t.id === activeTab) ?? previewTabs[0];

  return (
    <section
      id="home"
      className="relative z-10 overflow-hidden pt-8 pb-12 sm:pt-12 md:pt-14 md:pb-16"
    >
      {/* Dual-Beam Ambient Aurora Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-24 left-[18%] w-[520px] h-[380px] rounded-full blur-[120px] opacity-[0.14]"
          style={{
            background:
              'radial-gradient(circle, #4F7DF3 0%, rgba(56, 189, 248, 0.25) 48%, transparent 76%)',
          }}
        />
        <div
          className="absolute -top-16 right-[8%] w-[560px] h-[440px] rounded-full blur-[130px] opacity-[0.13]"
          style={{
            background:
              'radial-gradient(circle, #38BDF8 0%, rgba(124, 58, 237, 0.35) 48%, transparent 78%)',
          }}
        />

        {/* Ultra-faint Radial-Masked Micro Dot-Grid */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255, 255, 255, 0.32) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage:
              'radial-gradient(ellipse 72% 65% at 55% 42%, black 22%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 72% 65% at 55% 42%, black 22%, transparent 78%)',
          }}
        />
      </div>

      {/* Ultra-subtle fine noise overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: NOISE_SVG_DATA_URI }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN — Editorial Copy & CTAs (7 cols) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Status Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2.5 bg-white/[0.03] border border-white/10 rounded-full px-3.5 py-1.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span className="font-mono text-[11px] sm:text-xs text-[#F5F5F7]/90 tracking-wide">
                  Taking New Projects · Android, AI &amp; Web
                </span>
              </div>
            </motion.div>

            {/* Display Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-heading font-semibold tracking-[-0.03em] text-3xl sm:text-5xl lg:text-[3.15rem] leading-[1.08] mt-5"
            >
              <span className="block text-[#F5F5F7]">
                We engineer Android apps,
              </span>
              <span className="block bg-gradient-to-b from-white to-[#9CA3AF] bg-clip-text text-transparent pb-1">
                AI systems &amp; flagship websites.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="font-body text-[#8A8F98] text-base sm:text-lg max-w-xl leading-relaxed mt-4"
            >
              Ather Labs is a product engineering studio building custom Android
              apps, automated AI workflows, and high-converting websites for
              ambitious businesses and founders.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3.5 mt-7 w-full sm:w-auto"
            >
              <LightBeamButton
                onClick={() => scrollToContact()}
                className="w-full sm:w-auto"
              >
                <span>Start a Project</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </LightBeamButton>

              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="inline-flex items-center justify-center bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.2] text-[#F5F5F7] font-body text-sm font-medium rounded-full px-6 py-3.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 transition-all duration-200 w-full sm:w-auto cursor-pointer"
              >
                Explore Our Work
              </button>
            </motion.div>

            {/* Grounded Capability Strip */}
            <motion.div
              variants={itemVariants}
              className="w-full mt-8 pt-5 border-t border-white/[0.08]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-5">
                <div className="flex items-center gap-2.5 text-[13px] font-body font-medium text-[#8A8F98]">
                  <Smartphone
                    className="w-4 h-4 text-[#4F7DF3] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="text-[#F5F5F7]/85">5+ Android Apps Built</span>
                </div>
                <div className="flex items-center gap-2.5 text-[13px] font-body font-medium text-[#8A8F98]">
                  <Sparkles
                    className="w-4 h-4 text-[#4F7DF3] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="text-[#F5F5F7]/85">
                    Production AI Integrations
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[13px] font-body font-medium text-[#8A8F98]">
                  <Zap
                    className="w-4 h-4 text-[#4F7DF3] shrink-0"
                    strokeWidth={1.5}
                  />
                  <span className="text-[#F5F5F7]/85">
                    Fast, Mobile-First Delivery
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN — Interactive Live Studio Preview Stage with 3D Tilt (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 w-full"
          >
            <motion.div
              ref={stageRef}
              onMouseEnter={() => setIsHovering(true)}
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      transformPerspective: 900,
                    }
              }
              className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.015] bg-[#0E1015]/95 border border-white/10 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl"
            >
              {/* Top specular rim highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/55 to-transparent"
              />

              {/* Segmented Switcher with 5s Auto-Cycle Progress Indicator */}
              <div
                role="tablist"
                aria-label="Live Studio Preview"
                className="grid grid-cols-3 gap-1 bg-[#060608]/85 border border-white/[0.08] rounded-xl p-1"
              >
                {previewTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => handleSelectTab(tab.id)}
                      className={`relative min-h-[42px] px-2 sm:px-3 rounded-lg flex items-center justify-center gap-1.5 font-body text-[11px] sm:text-xs font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3] overflow-hidden ${
                        isActive
                          ? 'text-[#F5F5F7]'
                          : 'text-[#8A8F98] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-preview-active-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-lg bg-[#141720] border border-white/[0.12] shadow-sm"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                        <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                        <span>{tab.label}</span>
                      </span>

                      {/* Subtle 5s auto-cycle progress hairline on active tab */}
                      {isActive && !isHovering && !hasInteracted && !prefersReducedMotion && (
                        <motion.span
                          key={`progress-${activeTab}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 5, ease: 'linear' }}
                          className="pointer-events-none absolute bottom-0 left-1 right-1 h-[1.5px] bg-gradient-to-r from-[#4F7DF3] to-[#38BDF8] origin-left z-10"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Non-overlapping Floating Corner Status Badge */}
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F98]">
                  Live Interactive Mockup
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentTabConfig.cornerBadge}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#38BDF8] bg-[#4F7DF3]/10 border border-[#4F7DF3]/30 rounded-full px-2.5 py-0.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                    <span>{currentTabConfig.cornerBadge}</span>
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Stage Viewport */}
              <div className="mt-3 min-h-[330px] sm:min-h-[340px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {activeTab === 'android' && (
                    <motion.div
                      key="android"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="w-full"
                    >
                      {/* Mobile App Frame */}
                      <div className="mx-auto max-w-[300px] bg-[#060608] border border-white/10 rounded-[24px] p-3.5 shadow-xl">
                        {/* Top Phone Bar */}
                        <div className="flex items-center justify-between px-1 pb-2.5 border-b border-white/[0.06]">
                          <span className="font-mono text-[10px] text-[#8A8F98]">
                            9:41
                          </span>
                          <div className="h-1.5 w-12 rounded-full bg-white/10" />
                          <span className="font-mono text-[10px] text-emerald-400">
                            v2.4 Live
                          </span>
                        </div>

                        {/* App Header */}
                        <div className="flex items-center justify-between mt-3 px-0.5">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#8A8F98]">
                              Merchant Ops
                            </p>
                            <p className="font-heading font-semibold text-sm text-[#F5F5F7]">
                              Studio Dashboard
                            </p>
                          </div>
                          <span className="h-7 w-7 rounded-full bg-[#141720] border border-white/10 flex items-center justify-center">
                            <Smartphone
                              className="w-3.5 h-3.5 text-[#4F7DF3]"
                              strokeWidth={1.5}
                            />
                          </span>
                        </div>

                        {/* Live Booking / Order Metric Card */}
                        <div className="mt-3 bg-[#0E1015] border border-white/[0.08] rounded-xl p-3">
                          <div className="flex items-center justify-between">
                            <span className="font-body text-[11px] text-[#8A8F98]">
                              Today&apos;s Bookings
                            </span>
                            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-full px-2 py-0.5">
                              +18.4%
                            </span>
                          </div>
                          <div className="flex items-baseline justify-between mt-1.5">
                            <span className="font-heading font-semibold text-xl text-[#F5F5F7]">
                              ₹48,200
                            </span>
                            <span className="font-mono text-[10px] text-[#8A8F98]">
                              34 active
                            </span>
                          </div>

                          {/* Minimal Micro Bar Chart */}
                          <div className="flex items-end gap-1.5 h-8 mt-3">
                            {[42, 65, 50, 78, 60, 88, 100].map((height, idx) => (
                              <div
                                key={idx}
                                className={`flex-1 rounded-sm ${
                                  idx === 6 ? 'bg-[#4F7DF3]' : 'bg-white/10'
                                }`}
                                style={{ height: `${height}%` }}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Two Quick-Action Tiles */}
                        <div className="grid grid-cols-2 gap-2 mt-2.5">
                          <div className="bg-[#0E1015] border border-white/[0.08] hover:border-white/[0.16] rounded-xl p-2.5 transition-colors">
                            <div className="flex items-center justify-between mb-1.5">
                              <Send
                                className="w-3.5 h-3.5 text-[#4F7DF3]"
                                strokeWidth={1.5}
                              />
                              <span className="font-mono text-[10px] text-[#8A8F98]">
                                4
                              </span>
                            </div>
                            <p className="font-body text-xs font-medium text-[#F5F5F7]">
                              Dispatch
                            </p>
                            <p className="font-body text-[10px] text-[#8A8F98]">
                              Ready to ship
                            </p>
                          </div>

                          <div className="bg-[#0E1015] border border-white/[0.08] hover:border-white/[0.16] rounded-xl p-2.5 transition-colors">
                            <div className="flex items-center justify-between mb-1.5">
                              <Layers
                                className="w-3.5 h-3.5 text-[#F5F5F7]/80"
                                strokeWidth={1.5}
                              />
                              <span className="font-mono text-[10px] text-[#8A8F98]">
                                128
                              </span>
                            </div>
                            <p className="font-body text-xs font-medium text-[#F5F5F7]">
                              Catalog
                            </p>
                            <p className="font-body text-[10px] text-[#8A8F98]">
                              Synced live
                            </p>
                          </div>
                        </div>

                        {/* Animated Notification Toast */}
                        <motion.div
                          initial={{ opacity: 0.7, y: 2 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            repeatType: 'reverse',
                            ease: 'easeInOut',
                          }}
                          className="mt-2.5 bg-[#141720] border border-[#4F7DF3]/30 rounded-lg px-2.5 py-2 flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                            <span className="font-body text-[11px] font-medium text-[#F5F5F7] truncate">
                              New order synced
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-[#8A8F98] shrink-0">
                            Just now
                          </span>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'ai' && (
                    <motion.div
                      key="ai"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="w-full"
                    >
                      <div className="bg-[#060608] border border-white/10 rounded-xl p-4 sm:p-5 flex flex-col justify-between min-h-[330px]">
                        {/* Pipeline Header */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                          <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            <span className="font-body text-xs font-medium text-[#F5F5F7]">
                              Lead Automation Pipeline
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-[#4F7DF3] bg-[#4F7DF3]/10 border border-[#4F7DF3]/25 rounded-full px-2.5 py-0.5">
                            140ms avg response
                          </span>
                        </div>

                        {/* 3 Connected Nodes */}
                        <div className="my-auto py-3 flex flex-col items-center">
                          {/* Node 1 */}
                          <div className="w-full bg-[#0E1015] border border-white/[0.08] rounded-xl p-3 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-8 h-8 rounded-lg bg-[#141720] border border-white/[0.08] flex items-center justify-center shrink-0">
                                <MessageSquare
                                  className="w-4 h-4 text-[#F5F5F7]/85"
                                  strokeWidth={1.5}
                                />
                              </span>
                              <div className="min-w-0">
                                <p className="font-body text-xs sm:text-[13px] font-medium text-[#F5F5F7] truncate">
                                  Incoming Lead
                                </p>
                                <p className="font-body text-[11px] text-[#8A8F98] truncate">
                                  Web form &amp; WhatsApp inquiry
                                </p>
                              </div>
                            </div>
                            <span className="font-mono text-[10px] text-[#8A8F98] bg-white/[0.04] border border-white/[0.08] rounded-md px-2 py-0.5 shrink-0">
                              Captured
                            </span>
                          </div>

                          {/* Connector 1 with travelling pulse */}
                          <div className="relative h-6 w-px bg-white/15 overflow-hidden">
                            <motion.div
                              animate={{ y: [-8, 28] }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                ease: 'linear',
                              }}
                              className="w-px h-3 bg-gradient-to-b from-transparent via-[#4F7DF3] to-transparent"
                            />
                          </div>

                          {/* Node 2 */}
                          <div className="w-full bg-[#0E1015] border border-[#4F7DF3]/35 rounded-xl p-3 flex items-center justify-between gap-3 shadow-[0_0_24px_rgba(79,125,243,0.08)]">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-8 h-8 rounded-lg bg-[#4F7DF3]/15 border border-[#4F7DF3]/30 flex items-center justify-center shrink-0">
                                <Bot
                                  className="w-4 h-4 text-[#4F7DF3]"
                                  strokeWidth={1.5}
                                />
                              </span>
                              <div className="min-w-0">
                                <p className="font-body text-xs sm:text-[13px] font-medium text-[#F5F5F7] truncate">
                                  AI Qualifier
                                </p>
                                <p className="font-body text-[11px] text-[#8A8F98] truncate">
                                  Extracts scope, budget &amp; urgency
                                </p>
                              </div>
                            </div>
                            <span className="font-mono text-[10px] text-[#4F7DF3] bg-[#4F7DF3]/10 border border-[#4F7DF3]/25 rounded-md px-2 py-0.5 shrink-0">
                              Scored 98%
                            </span>
                          </div>

                          {/* Connector 2 with travelling pulse */}
                          <div className="relative h-6 w-px bg-white/15 overflow-hidden">
                            <motion.div
                              animate={{ y: [-8, 28] }}
                              transition={{
                                duration: 1.5,
                                delay: 0.75,
                                repeat: Infinity,
                                ease: 'linear',
                              }}
                              className="w-px h-3 bg-gradient-to-b from-transparent via-[#4F7DF3] to-transparent"
                            />
                          </div>

                          {/* Node 3 */}
                          <div className="w-full bg-[#0E1015] border border-white/[0.08] rounded-xl p-3 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-8 h-8 rounded-lg bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center shrink-0">
                                <CheckCircle2
                                  className="w-4 h-4 text-emerald-400"
                                  strokeWidth={1.5}
                                />
                              </span>
                              <div className="min-w-0">
                                <p className="font-body text-xs sm:text-[13px] font-medium text-[#F5F5F7] truncate">
                                  Instant WhatsApp &amp; CRM Sync
                                </p>
                                <p className="font-body text-[11px] text-[#8A8F98] truncate">
                                  Tailored reply sent &amp; deal logged
                                </p>
                              </div>
                            </div>
                            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-md px-2 py-0.5 shrink-0">
                              Synced
                            </span>
                          </div>
                        </div>

                        {/* Pipeline Footer */}
                        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] text-[#8A8F98]">
                          <span>24/7 Autonomous</span>
                          <span>Zero manual entry</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'web' && (
                    <motion.div
                      key="web"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      className="w-full"
                    >
                      <div className="bg-[#060608] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between min-h-[330px]">
                        {/* Browser Chrome */}
                        <div className="px-3.5 py-2.5 bg-[#0E1015] border-b border-white/[0.08] flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-white/15" />
                            <span className="w-2 h-2 rounded-full bg-white/15" />
                            <span className="w-2 h-2 rounded-full bg-white/15" />
                          </div>
                          <div className="flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.08] rounded-md px-2.5 py-0.5">
                            <Lock
                              className="w-2.5 h-2.5 text-emerald-400/85"
                              strokeWidth={1.5}
                            />
                            <span className="font-mono text-[10px] text-[#8A8F98]">
                              client-flagship.in
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-[#4F7DF3]">
                            Next.js
                          </span>
                        </div>

                        {/* Minimalist Conversion Hero Wireframe */}
                        <div className="p-4 space-y-3 my-auto">
                          {/* Mini Nav Wireframe */}
                          <div className="flex items-center justify-between px-1">
                            <div className="w-14 h-2 rounded-full bg-white/25" />
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-1.5 rounded-full bg-white/10" />
                              <div className="w-7 h-1.5 rounded-full bg-white/10" />
                              <div className="w-10 h-4 rounded-full bg-[#F5F5F7]/90" />
                            </div>
                          </div>

                          {/* Hero Card Wireframe */}
                          <div className="bg-[#0E1015] border border-white/[0.08] rounded-xl p-4 space-y-3">
                            <div className="inline-flex items-center gap-1.5 bg-[#4F7DF3]/10 border border-[#4F7DF3]/25 rounded-full px-2.5 py-0.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#4F7DF3]" />
                              <span className="font-mono text-[10px] text-[#4F7DF3]">
                                Conversion Architecture
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              <div className="w-5/6 h-3 rounded bg-[#F5F5F7]/80" />
                              <div className="w-3/5 h-3 rounded bg-[#F5F5F7]/35" />
                            </div>

                            <div className="space-y-1.5 pt-0.5">
                              <div className="w-full h-1.5 rounded bg-white/10" />
                              <div className="w-3/4 h-1.5 rounded bg-white/10" />
                            </div>

                            <div className="flex items-center gap-2 pt-1">
                              <div className="h-6 w-24 rounded-full bg-[#F5F5F7]" />
                              <div className="h-6 w-20 rounded-full border border-white/15 bg-white/[0.03]" />
                            </div>
                          </div>

                          {/* Compact Feature Wireframe Strip */}
                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="bg-[#0E1015] border border-white/[0.08] rounded-lg p-2.5 space-y-1.5">
                              <div className="w-1/2 h-2 rounded bg-white/30" />
                              <div className="w-5/6 h-1.5 rounded bg-white/10" />
                            </div>
                            <div className="bg-[#0E1015] border border-white/[0.08] rounded-lg p-2.5 space-y-1.5">
                              <div className="w-1/2 h-2 rounded bg-white/30" />
                              <div className="w-5/6 h-1.5 rounded bg-white/10" />
                            </div>
                          </div>
                        </div>

                        {/* Live Performance Pills */}
                        <div className="px-4 py-3 bg-[#0E1015]/70 border-t border-white/[0.08] flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F5F5F7] bg-white/[0.04] border border-white/[0.08] rounded-full px-2.5 py-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            99 Speed
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F5F5F7] bg-white/[0.04] border border-white/[0.08] rounded-full px-2.5 py-1">
                            <Check
                              className="w-3 h-3 text-[#4F7DF3]"
                              strokeWidth={1.5}
                            />
                            SEO Ready
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F5F5F7] bg-white/[0.04] border border-white/[0.08] rounded-full px-2.5 py-1">
                            <Smartphone
                              className="w-3 h-3 text-[#4F7DF3]"
                              strokeWidth={1.5}
                            />
                            Mobile Native
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Built With Production Tech Strip */}
        <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A8F98] shrink-0">
            Built With Production Tech
          </span>

          <div
            className="w-full md:flex-1 overflow-hidden relative"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            }}
          >
            {prefersReducedMotion ? (
              <div className="flex flex-wrap items-center justify-start md:justify-end gap-2">
                {TECH_STACK_MARQUEE.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] text-[#8A8F98] hover:text-[#F5F5F7] bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.07] hover:border-white/[0.15] rounded-full px-3 py-1 transition-colors duration-200 whitespace-nowrap"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ) : (
              <motion.div
                className="flex items-center gap-2.5 w-max"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              >
                {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map(
                  (tech, idx) => (
                    <span
                      key={`${tech}-${idx}`}
                      className="font-mono text-[11px] text-[#8A8F98] hover:text-[#F5F5F7] bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.07] hover:border-white/[0.15] rounded-full px-3.5 py-1 transition-colors duration-200 whitespace-nowrap"
                    >
                      {tech}
                    </span>
                  )
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
