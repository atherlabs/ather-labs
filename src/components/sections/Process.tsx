'use client';

import React from 'react';
import { Code2, Compass, Rocket, ShieldCheck } from 'lucide-react';
import Reveal from '@/components/shared/Reveal';
import SpotlightCard from '@/src/components/ui/SpotlightCard';

const steps = [
  {
    step: '01 · Scope & Prototype',
    icon: Compass,
    description:
      'Lock goals, user flows, and a rapid clickable preview before heavy build begins.',
  },
  {
    step: '02 · UI & Engineering',
    icon: Code2,
    description:
      'Clean, responsive development across Android, web, and AI integrations with regular milestone previews.',
  },
  {
    step: '03 · Testing & Polish',
    icon: ShieldCheck,
    description:
      'Real-device Android QA, mobile responsiveness checks, and speed optimization.',
  },
  {
    step: '04 · Launch & Support',
    icon: Rocket,
    description:
      'Production deployment, handover, and optional ongoing upgrades as you grow.',
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative z-10 scroll-mt-24 py-14 md:py-20 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4F7DF3] mb-3">
                HOW WE SHIP
              </p>
              <h2 className="font-heading font-semibold text-2xl sm:text-3xl tracking-tight text-[#F5F5F7]">
                Clear milestones from brief to launch.
              </h2>
            </div>
            <p className="font-body text-sm text-[#8A8F98] max-w-md">
              No black-box agency timelines—you inspect working builds at every step.
            </p>
          </div>
        </Reveal>

        {/* 4-Step Horizontal Timeline on Desktop */}
        <Reveal delay={0.06}>
          <div className="relative mt-10">
            {/* Subtle hairline progress connector on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-12 right-12 h-px bg-gradient-to-r from-[#4F7DF3]/50 via-white/[0.12] to-white/[0.06] pointer-events-none"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {steps.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <SpotlightCard
                    key={item.step}
                    glowRadius={280}
                    className="rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-xl border ${
                          idx === 0
                            ? 'bg-[#4F7DF3]/15 border-[#4F7DF3]/35 text-[#4F7DF3]'
                            : 'bg-white/[0.04] border-white/10 text-[#F5F5F7]'
                        }`}
                      >
                        <Icon className="w-4 h-4" strokeWidth={1.5} />
                      </span>

                      <span className="font-mono text-[11px] text-[#8A8F98]">
                        Step 0{idx + 1}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <h3 className="font-heading font-semibold text-base sm:text-lg text-[#F5F5F7] tracking-tight">
                        {item.step}
                      </h3>
                      <p className="font-body text-sm text-[#8A8F98] mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
