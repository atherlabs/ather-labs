'use client';

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import ContactForm from '@/components/ui/ContactForm';
import Reveal from '@/components/shared/Reveal';
import { STUDIO_CONTACT } from '@/src/data/contact';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${STUDIO_CONTACT.WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Ather Labs, I'd like to discuss a project."
  )}`;

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-24 py-16 md:py-24 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column (5 cols) — Direct Channels & Clarity */}
        <Reveal className="lg:col-span-5">
          <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4F7DF3] mb-3">
            START A PROJECT
          </p>
          <h2 className="font-heading font-semibold text-3xl sm:text-4xl tracking-tight text-[#F5F5F7] leading-[1.12]">
            Tell us what you want to build.
          </h2>
          <p className="font-body text-sm sm:text-base text-[#8A8F98] mt-4 leading-relaxed">
            Share a quick brief and we&apos;ll reply with scope, timeline, and a rough execution plan.
          </p>

          <div className="mt-8 space-y-3">
            {/* Direct WhatsApp Chat */}
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 bg-gradient-to-b from-white/[0.05] to-white/[0.015] bg-[#0E1015] border border-white/[0.08] hover:border-white/[0.18] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 rounded-xl p-4 transition-all"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 shrink-0">
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <p className="font-body text-sm font-medium text-[#F5F5F7]">
                    Direct WhatsApp Chat
                  </p>
                  <p className="font-mono text-xs text-[#8A8F98] truncate">
                    {STUDIO_CONTACT.whatsappDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#8A8F98] group-hover:text-[#F5F5F7] transition-colors shrink-0"
                strokeWidth={1.5}
              />
            </a>

            {/* Studio Email + Copy Button */}
            <div className="flex items-center justify-between gap-3 bg-gradient-to-b from-white/[0.05] to-white/[0.015] bg-[#0E1015] border border-white/[0.08] hover:border-white/[0.18] rounded-xl p-4 transition-colors">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="flex items-center gap-3.5 min-w-0 flex-1 group"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 text-[#4F7DF3] shrink-0">
                  <Mail className="w-4 h-4" strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <p className="font-body text-sm font-medium text-[#F5F5F7] group-hover:text-[#4F7DF3] transition-colors">
                    Studio Email
                  </p>
                  <p className="font-mono text-xs text-[#8A8F98] truncate">
                    {STUDIO_CONTACT.email}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy studio email"
                className="min-h-[38px] inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] px-3 py-1.5 font-mono text-[11px] text-[#F5F5F7] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 transition-all shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#8A8F98]" strokeWidth={1.5} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Availability & Location Badge Row */}
            <div className="bg-gradient-to-b from-white/[0.05] to-white/[0.015] bg-[#0E1015] border border-white/[0.08] rounded-xl p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2 font-body text-xs sm:text-[13px] text-[#F5F5F7]/90">
                <Clock className="w-3.5 h-3.5 text-[#4F7DF3] shrink-0" strokeWidth={1.5} />
                <span>{STUDIO_CONTACT.responseTime}</span>
              </div>
              <div className="flex items-center gap-2 font-body text-xs sm:text-[13px] text-[#8A8F98]">
                <MapPin className="w-3.5 h-3.5 text-[#8A8F98] shrink-0" strokeWidth={1.5} />
                <span>{STUDIO_CONTACT.location}</span>
              </div>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Right Column (7 cols) — Interactive Project Brief Form */}
        <Reveal delay={0.06} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
