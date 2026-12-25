'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Reveal from '@/components/shared/Reveal';
import SpotlightCard from '@/src/components/ui/SpotlightCard';
import GlowingEdgeCard from '@/src/components/ui/GlowingEdgeCard';
import LightBeamButton from '@/src/components/ui/LightBeamButton';
import { scrollToContact, type ContactPreset } from '@/src/lib/scrollToContact';

type Currency = 'INR' | 'USD';

interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  popular?: boolean;
  price: {
    INR: string;
    USD: string;
  };
  priceMeta: string;
  features: string[];
  ctaLabel: string;
}

const tiers: PricingTier[] = [
  {
    id: 'launch-web',
    name: 'Launch Web',
    subtitle:
      'Best for businesses needing a high-converting flagship website or landing platform.',
    price: {
      INR: '₹3,000+',
      USD: '$49+',
    },
    priceMeta: 'Starting from',
    features: [
      'Custom minimalist UI',
      'Mobile-first Next.js build',
      'WhatsApp & Lead capture',
      'Basic SEO & Speed pass',
      '7-day launch support',
    ],
    ctaLabel: 'Start This Build',
  },
  {
    id: 'android-ai-build',
    name: 'Android App / AI Build',
    subtitle:
      'For founders shipping custom Android applications or production AI workflows.',
    popular: true,
    price: {
      INR: '₹10,000+',
      USD: '$149+',
    },
    priceMeta: 'Starting from',
    features: [
      'Custom Android App or AI Workflow',
      'Backend, database & API sync',
      'Auth & Admin dashboard',
      'Real-device QA testing',
      'Deployment support',
      '14-day post-launch priority fixes',
    ],
    ctaLabel: 'Start This Build',
  },
  {
    id: 'custom-studio-mvp',
    name: 'Custom Studio / MVP',
    subtitle:
      'For startups, SaaS platforms, or multi-platform Web + App + AI builds.',
    price: {
      INR: 'Custom Scope',
      USD: 'Custom Scope',
    },
    priceMeta: 'Milestone-based',
    features: [
      'Full-stack Web + Android + AI',
      'Dedicated founder sprint cycles',
      'Custom API & payment gateways',
      'Architecture & scalability',
      'Optional monthly care retainer',
    ],
    ctaLabel: 'Book Scope Call',
  },
];

export default function PricingPreview() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const router = useRouter();

  const handleSelectPlan = (tierId: string) => {
    const presetMap: Record<string, ContactPreset> = {
      'launch-web': { service: 'Website / SaaS', budget: 'Under ₹15k' },
      'android-ai-build': {
        services: ['Android App', 'AI Automation'],
        budget: '₹15k – ₹35k',
      },
      'custom-studio-mvp': {
        service: 'Full MVP Build',
        budget: '₹75k+ / Custom',
      },
    };
    scrollToContact(presetMap[tierId], (href) => router.push(href));
  };

  return (
    <section
      id="pricing"
      className="relative z-10 scroll-mt-24 py-16 md:py-24 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header + Currency Switcher */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4F7DF3] mb-3">
              TRANSPARENT PRICING
            </p>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl tracking-tight text-[#F5F5F7]">
              Clear investment. Zero hidden agency bloat.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#8A8F98] mt-3 leading-relaxed">
              Every project is scoped to your exact deliverables—transparent starting points, negotiable for lean startups.
            </p>
          </div>

          {/* Interactive Currency Switcher */}
          <div
            role="group"
            aria-label="Select currency"
            className="inline-flex items-center bg-[#0E1015] border border-white/[0.08] rounded-full p-1 self-start md:self-auto shrink-0"
          >
            {(['INR', 'USD'] as const).map((unit) => {
              const isActive = currency === unit;
              return (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setCurrency(unit)}
                  className={`relative min-h-[38px] px-4 py-1.5 rounded-full font-mono text-xs font-medium transition-colors active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 cursor-pointer ${
                    isActive
                      ? 'text-[#060608]'
                      : 'text-[#8A8F98] hover:text-[#F5F5F7]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pricing-currency-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F5F5F7]"
                    />
                  )}
                  <span className="relative z-10">
                    {unit === 'INR' ? 'INR ₹' : 'USD $'}
                  </span>
                </button>
              );
            })}
          </div>
          </div>
        </Reveal>

        {/* 3 Conversion Tier Cards */}
        <Reveal delay={0.06}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10 items-stretch">
          {tiers.map((tier) => {
            const isPopular = !!tier.popular;
            const cardInner = (
              <>
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4 min-h-[26px]">
                    <h3 className="font-heading font-semibold text-xl text-[#F5F5F7] tracking-tight">
                      {tier.name}
                    </h3>
                    {isPopular && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#F5F5F7] bg-[#4F7DF3]/20 border border-[#4F7DF3]/45 rounded-full px-2.5 py-1 shrink-0">
                        <Sparkles className="w-3 h-3 text-[#4F7DF3]" strokeWidth={1.5} />
                        MOST POPULAR
                      </span>
                    )}
                  </div>

                  <p className="font-body text-sm text-[#8A8F98] leading-relaxed min-h-[42px]">
                    {tier.subtitle}
                  </p>

                  {/* Price Block */}
                  <div className="mt-6 pb-6 border-b border-white/[0.08]">
                    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-1">
                      {tier.priceMeta}
                    </div>
                    <div className="font-heading font-semibold text-3xl sm:text-4xl tracking-tight text-[#F5F5F7]">
                      {tier.price[currency]}
                    </div>
                  </div>

                  {/* Checklist */}
                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 font-body text-sm text-[#F5F5F7]/85"
                      >
                        <Check
                          className="w-4 h-4 text-[#4F7DF3] shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <div className="relative z-10 mt-8 pt-2">
                  {isPopular ? (
                    <LightBeamButton
                      onClick={() => handleSelectPlan(tier.id)}
                      className="w-full min-h-[46px] font-medium"
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </LightBeamButton>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelectPlan(tier.id)}
                      className="group w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-body text-sm font-medium bg-white/[0.05] text-[#F5F5F7] border border-white/[0.12] hover:bg-[#F5F5F7] hover:text-[#060608] hover:border-transparent transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 cursor-pointer"
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </button>
                  )}
                </div>
              </>
            );

            if (isPopular) {
              return (
                <GlowingEdgeCard
                  key={tier.id}
                  className="rounded-2xl p-6 sm:p-8 flex flex-col justify-between bg-[#101420] shadow-[0_0_40px_rgba(79,125,243,0.12)]"
                >
                  <div className="flex flex-col justify-between h-full">
                    {cardInner}
                  </div>
                </GlowingEdgeCard>
              );
            }

            return (
              <SpotlightCard
                key={tier.id}
                glowRadius={360}
                className="rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
              >
                {cardInner}
              </SpotlightCard>
            );
          })}
          </div>
        </Reveal>

        {/* Reassurance Note + Full Pricing Route Link */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-6 border-t border-white/[0.06]">
          <p className="font-body text-xs sm:text-sm text-[#8A8F98]">
            All projects include milestone-based payments, source-code ownership on completion, and transparent timelines.
          </p>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-1.5 font-body text-xs sm:text-sm font-medium text-[#F5F5F7] hover:text-[#4F7DF3] transition-colors rounded-md px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 shrink-0"
          >
            <span>Detailed rate card</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
