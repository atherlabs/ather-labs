'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bot, Cloud, Globe, Smartphone } from 'lucide-react';

type StackTabId = 'android' | 'ai' | 'web' | 'cloud';

interface StackTabConfig {
  id: StackTabId;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  stack: string[];
  metricLabel: string;
  metricValue: string;
  barPercent: number;
}

const STACK_TABS: StackTabConfig[] = [
  {
    id: 'android',
    label: 'Android',
    icon: Smartphone,
    stack: ['Kotlin', 'React Native', 'Capacitor', 'SQLite'],
    metricLabel: '60fps Native UX',
    metricValue: '96%',
    barPercent: 96,
  },
  {
    id: 'ai',
    label: 'AI Agents',
    icon: Bot,
    stack: ['Gemini AI', 'LLM Pipelines', 'Vision OCR', 'RAG'],
    metricLabel: 'Sub-200ms Inference',
    metricValue: '94%',
    barPercent: 94,
  },
  {
    id: 'web',
    label: 'Next.js Web',
    icon: Globe,
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Motion'],
    metricLabel: '99 Lighthouse Target',
    metricValue: '99/100',
    barPercent: 99,
  },
  {
    id: 'cloud',
    label: 'Cloud & API',
    icon: Cloud,
    stack: ['Supabase', 'FastAPI', 'PostgreSQL', 'Vercel'],
    metricLabel: '99.9% Edge Uptime',
    metricValue: '99.9%',
    barPercent: 98,
  },
];

const VELOCITY_BARS = [46, 62, 54, 78, 72, 90, 100];

export default function StudioConsole() {
  const [activeTab, setActiveTab] = useState<StackTabId>('android');
  const [istTime, setIstTime] = useState<string>('--:-- IST');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted.toUpperCase()} IST`);
      } catch {
        setIstTime('IST ACTIVE');
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  const currentTab =
    STACK_TABS.find((t) => t.id === activeTab) ?? STACK_TABS[0];

  return (
    <div className="mt-7 bg-[#0E1015]/90 border border-white/[0.08] rounded-2xl p-4 sm:p-5 space-y-4 shadow-[0_14px_40px_-18px_rgba(0,0,0,0.85)]">
      {/* Top Live Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-white/[0.08]">
        <div className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="font-mono text-[11px] text-[#F5F5F7]/90">
            Studio Active · {istTime}
          </span>
        </div>

        <span className="font-mono text-[10px] uppercase tracking-wider text-[#4F7DF3] bg-[#4F7DF3]/10 border border-[#4F7DF3]/25 rounded-full px-2.5 py-0.5">
          Direct Founder Access
        </span>
      </div>

      {/* Interactive Core Stack Explorer */}
      <div>
        <div
          role="tablist"
          aria-label="Core Engineering Stack"
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-[#060608]/85 border border-white/[0.08] rounded-xl p-1"
        >
          {STACK_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                onMouseEnter={() => setActiveTab(tab.id)}
                className={`relative min-h-[38px] px-2 rounded-lg inline-flex items-center justify-center gap-1.5 font-body text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 ${
                  isActive
                    ? 'text-[#F5F5F7]'
                    : 'text-[#8A8F98] hover:text-[#F5F5F7]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="about-console-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#141720] border border-white/[0.12]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
                  <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Readout Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="mt-3 bg-[#060608] border border-white/[0.08] rounded-xl p-3.5 space-y-3"
          >
            <div className="flex flex-wrap gap-1.5">
              {currentTab.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] text-[#F5F5F7]/85 bg-white/[0.04] border border-white/[0.08] rounded-full px-2.5 py-0.5"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-body text-[#8A8F98]">
                  {currentTab.metricLabel}
                </span>
                <span className="font-mono text-[#38BDF8]">
                  {currentTab.metricValue}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  initial={prefersReducedMotion ? false : { width: 0 }}
                  animate={{ width: `${currentTab.barPercent}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#4F7DF3] to-[#38BDF8]"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Mini Shipping Velocity Visual */}
      <div className="group/vel bg-[#060608] border border-white/[0.08] rounded-xl p-3.5">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#8A8F98]">
            Weekly Milestone Cadence
          </span>
          <span className="font-mono text-[10px] text-emerald-400">
            100% Code Ownership
          </span>
        </div>

        <div className="flex items-end gap-1.5 h-10">
          {VELOCITY_BARS.map((height, idx) => (
            <motion.div
              key={idx}
              initial={prefersReducedMotion ? false : { scaleY: 0.2 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ height: `${height}%`, transformOrigin: 'bottom' }}
              className={`flex-1 rounded-sm transition-colors duration-300 ${
                idx === VELOCITY_BARS.length - 1
                  ? 'bg-gradient-to-t from-[#4F7DF3] to-[#38BDF8]'
                  : 'bg-white/[0.12] group-hover/vel:bg-[#4F7DF3]/45'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
