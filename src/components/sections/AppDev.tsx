'use client';

import { motion } from 'framer-motion';
import { Check, Smartphone } from 'lucide-react';
import Reveal from '@/components/shared/Reveal';
import { scrollToContact } from '@/src/lib/scrollToContact';

const features = [
  'User login / signup',
  'Database',
  'User profiles',
  'Push notifications',
  'Admin panel',
  'Payments',
  'APIs',
  'Maps / location',
  'Chat',
  'Booking systems',
  'Dashboard',
  'Cloud backend',
];

export default function AppDev() {
  return (
    <section id="app-dev" className="relative z-10 scroll-mt-24 py-14 md:py-20 px-5 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-[#4F7DF3] mb-4">
              ● APP DEVELOPMENT
            </p>
            <h2 className="font-heading font-bold text-4xl md:text-6xl tracking-tight text-[#F5F5F7] mb-4">
              Apps Users Love. Built to Scale.
            </h2>
            <p className="font-body text-[#8A8F98] max-w-2xl mx-auto text-sm sm:text-base">
              Native iOS, Android, and cross-platform apps with clean UI, solid backends, and features that actually matter.
            </p>
          </div>
        </Reveal>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          {/* Left Column — Features included */}
          <div>
            <h3 className="font-heading font-bold text-xl text-[#F5F5F7] mb-6">
              Possible features in your app:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-start gap-2.5 font-body text-sm text-[#F5F5F7]/80">
                  <Check className="w-4 h-4 text-[#4F7DF3] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column — Play Store highlight card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative glass-panel p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 hover:border-white/[0.16] hover:-translate-y-1"
          >
            {/* Corner Markers */}
            <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-[#4F7DF3]/40" />
            <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-[#4F7DF3]/40" />

            <div>
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#141720] border border-white/[0.08] text-[#4F7DF3] mb-4">
                <Smartphone className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading font-bold text-2xl text-[#F5F5F7] mb-3">
                Play Store Deployment Included
              </h3>
              <p className="font-body text-sm text-[#8A8F98]">
                We handle the entire Play Store setup and deployment process for you — from build signing to store listing.
              </p>
            </div>
            <p className="font-body text-sm text-[#8A8F98]/75 mt-4">
              Third-party recurring fees (Google Play, Apple Developer) will be disclosed before development.
            </p>
          </motion.div>
        </div>

        {/* CTA at bottom */}
        <div className="text-center mt-10">
          <button
            type="button"
            onClick={() => scrollToContact({ service: 'Android App' })}
            className="w-full sm:w-auto inline-flex items-center justify-center text-center bg-[#F5F5F7] text-[#060608] font-body text-sm font-medium rounded-full px-8 py-3.5 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 transition-all duration-200 cursor-pointer"
          >
            Build Your App →
          </button>
        </div>
      </div>
    </section>
  );
}
