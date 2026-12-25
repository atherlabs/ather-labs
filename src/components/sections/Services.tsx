'use client';

import React from 'react';
import Image from 'next/image';
import { Bot, Box, Globe, Palette, Smartphone, Zap } from 'lucide-react';
import Reveal from '@/components/shared/Reveal';

const services = [
  {
    number: '01',
    icon: Bot,
    title: 'AI Applications',
    description:
      'Custom LLM integrations, intelligent agents, and RAG pipelines engineered to automate workflows.',
    tags: ['LLM Agents', 'Custom RAG', 'Automation'],
    image: '/services/service-1.jpg',
  },
  {
    number: '02',
    icon: Globe,
    title: 'Web Development',
    description:
      'High-speed Next.js and React platforms built for conversion, Core Web Vitals, and scale.',
    tags: ['Next.js & React', 'Full-Stack', '99+ Speed'],
    image: '/services/service-2.jpg',
  },
  {
    number: '03',
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'Native-feeling Android and cross-platform apps with offline sync and Play Store deployment.',
    tags: ['Android Native', 'React Native', 'Offline Sync'],
    image: '/services/service-3.jpg',
  },
  {
    number: '04',
    icon: Palette,
    title: 'UI/UX Design',
    description:
      'Minimalist interface systems, interactive prototypes, and high-contrast product identities.',
    tags: ['Design Systems', 'Prototypes', 'Brand UI'],
    image: '/services/service-4.jpg',
  },
  {
    number: '05',
    icon: Box,
    title: '3D Experiences',
    description:
      'Interactive WebGL and Three.js product showcases engineered to stay responsive on mobile.',
    tags: ['WebGL', 'Three.js', '3D Launches'],
    image: '/services/service-5.jpg',
  },
  {
    number: '06',
    icon: Zap,
    title: 'Automation & APIs',
    description:
      'Resilient backend services, WhatsApp/CRM webhooks, and real-time event pipelines.',
    tags: ['REST & GraphQL', 'Webhooks', 'Cloud Sync'],
    image: '/services/service-6.jpg',
  },
];

export default function Services() {
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="services"
      className="relative z-10 scroll-mt-24 pt-20 pb-20 md:pt-28 md:pb-28 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4F7DF3] mb-3">
              CAPABILITIES
            </p>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl tracking-tight text-[#F5F5F7]">
              End-to-end engineering, built to convert.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#8A8F98] mt-3 leading-relaxed">
              From custom Android apps and AI automation to flagship web and 3D experiences—engineered under one roof.
            </p>
          </div>
        </Reveal>

        {/* Living 6-Card Cinematic Glass-Image Grid */}
        <Reveal delay={0.06}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.number}
                  onMouseMove={handleCardMouseMove}
                  className="group relative min-h-[380px] sm:min-h-[410px] rounded-2xl overflow-hidden border border-white/[0.10] hover:border-white/[0.24] bg-[#0E1015] shadow-[0_18px_45px_-20px_rgba(0,0,0,0.9)] transition-colors duration-300 flex flex-col"
                >
                  {/* Top-edge specular highlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent z-30"
                  />

                  {/* Cursor-reactive subtle glow */}
                  <div
                    aria-hidden="true"
                    className="spotlight-glow pointer-events-none absolute inset-0 transition-opacity duration-300 z-20"
                    style={{
                      background:
                        'radial-gradient(360px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(79, 125, 243, 0.14), transparent 60%)',
                    }}
                  />

                  {/* Full-bleed background photography */}
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out md:group-hover:scale-[1.06]"
                  />

                  {/* Multi-stop cinematic dark gradient scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/72 to-[#060608]/35 z-10"
                  />

                  {/* Card Content */}
                  <div className="relative z-20 flex flex-col flex-1 p-6">
                    {/* Top Row: Icon Badge & Number */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#060608]/65 backdrop-blur-md border border-white/[0.14] text-[#F5F5F7]">
                        <Icon className="w-4 h-4 text-[#4F7DF3]" strokeWidth={1.5} />
                      </span>
                      <span className="font-mono text-[11px] text-[#F5F5F7]/75 bg-[#060608]/60 backdrop-blur-md border border-white/[0.1] rounded-full px-2.5 py-0.5">
                        {service.number}
                      </span>
                    </div>

                    {/* Foreground Copy & Evenly Pinned Micro-Tags */}
                    <div className="mt-auto pt-16 flex flex-col">
                      <h3 className="font-heading font-semibold text-xl sm:text-2xl text-[#F5F5F7] tracking-tight">
                        {service.title}
                      </h3>
                      <p className="font-body text-sm text-[#F5F5F7]/75 mt-2 leading-relaxed line-clamp-2 min-h-[44px]">
                        {service.description}
                      </p>

                      <div className="mt-5 pt-4 border-t border-white/[0.10] flex flex-wrap gap-1.5">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] text-[#F5F5F7]/80 bg-[#060608]/65 backdrop-blur-sm border border-white/[0.10] rounded-full px-2.5 py-1"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
