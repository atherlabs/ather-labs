import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/sections/Footer';

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated?: string;
  sections: LegalSection[];
}

export default function LegalLayout({
  title,
  subtitle,
  lastUpdated = 'December 2026',
  sections,
}: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-[#060608] text-[#F5F5F7] flex flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-5 sm:px-6 pt-14 pb-20 md:pt-20 md:pb-24">
          {/* Breadcrumb */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-body text-sm text-[#8A8F98] hover:text-[#F5F5F7] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Back to Ather Labs</span>
          </Link>

          {/* Header */}
          <header className="pb-8 border-b border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4F7DF3] bg-[#4F7DF3]/10 border border-[#4F7DF3]/25 rounded-full px-3 py-1">
                LEGAL
              </span>
              <span className="font-mono text-[11px] text-[#8A8F98] bg-[#0E1015] border border-white/[0.08] rounded-full px-3 py-1">
                Last updated: {lastUpdated}
              </span>
            </div>

            <h1 className="font-heading font-semibold text-3xl sm:text-4xl md:text-[2.75rem] tracking-tight text-[#F5F5F7] leading-[1.1]">
              {title}
            </h1>
            <p className="font-body text-sm sm:text-base text-[#8A8F98] mt-3 leading-relaxed">
              {subtitle}
            </p>
          </header>

          {/* Structured Sections */}
          <div className="divide-y divide-white/[0.08]">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="py-7 sm:py-8">
                <h2 className="font-heading font-semibold text-lg sm:text-xl text-[#F5F5F7] tracking-tight mb-3">
                  {section.heading}
                </h2>

                <div className="space-y-3">
                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="font-body text-sm sm:text-[15px] text-[#8A8F98] leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 pl-4 border-l border-white/[0.1]">
                    {section.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="font-body text-sm text-[#F5F5F7]/85 leading-relaxed"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
