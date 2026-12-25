'use client';

import React from 'react';
import { ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import Reveal from '@/components/shared/Reveal';
import GlowingEdgeCard from '@/src/components/ui/GlowingEdgeCard';
import AtherCompanion from '@/src/components/ui/AtherCompanion';
import StudioConsole from '@/src/components/ui/StudioConsole';

const principles = [
  {
    number: '01',
    icon: Terminal,
    title: 'Direct Engineering Access',
    description:
      'Work straight with the builders designing and shipping your product, with clear weekly demos instead of radio silence.',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'Zero Recycled Slop',
    description:
      'Every interface is designed from scratch for fast mobile performance, clean typography, and real business conversion.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Full Ownership at Handover',
    description:
      'Milestone-based delivery with clean repositories, documentation, and complete source-code ownership upon final payment.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative z-10 scroll-mt-24 py-16 md:py-24 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Column (5 cols) — Philosophy + Live Studio Telemetry Console */}
        <Reveal className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4F7DF3] mb-3">
              WHY ATHER LABS
            </p>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl tracking-tight text-[#F5F5F7] leading-[1.12]">
              Built like a product team, not a template factory.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#8A8F98] mt-4 leading-relaxed">
              Ather Labs works directly with founders and growing businesses to ship real Android apps, production AI workflows, and fast web platforms. You collaborate straight with the engineers building your product—without layers of account managers or bloated agency timelines.
            </p>
          </div>

          <StudioConsole />
        </Reveal>

        {/* Right Column (7 cols) — GlowingEdgeCard with AtherCompanion + 3 Principles */}
        <Reveal delay={0.06} className="lg:col-span-7 flex">
          <GlowingEdgeCard className="w-full rounded-3xl overflow-hidden flex flex-col justify-between">
            {/* Interactive Companion Spotlight Zone */}
            <div className="p-6 sm:p-8 border-b border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-br from-[#4F7DF3]/[0.07] via-transparent to-[#7C3AED]/[0.05]">
              <AtherCompanion />

              <div className="text-center sm:text-left max-w-xs space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
                  STUDIO ETHOS
                </p>
                <h3 className="font-heading font-semibold text-xl text-[#F5F5F7] tracking-tight">
                  Crafted by builders who ship daily.
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#8A8F98] leading-relaxed">
                  Direct founder-to-engineer collaboration from first wireframe to Play Store and production deploy. Move your cursor or tap the companion to interact.
                </p>
              </div>
            </div>

            {/* 3 Crisp Stacked Principle Rows */}
            <div className="divide-y divide-white/[0.08] my-auto">
              {principles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className="p-5 sm:p-6 flex items-start gap-4 hover:bg-[#141720]/55 transition-colors duration-200"
                  >
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 text-[#4F7DF3] shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] text-[#4F7DF3]">
                          {item.number}
                        </span>
                        <h4 className="font-heading font-semibold text-base sm:text-lg text-[#F5F5F7] tracking-tight">
                          {item.title}
                        </h4>
                      </div>
                      <p className="font-body text-sm text-[#8A8F98] mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlowingEdgeCard>
        </Reveal>
      </div>
    </section>
  );
}
