'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Mail, MessageCircle, RotateCcw } from 'lucide-react';
import AnimatedStepper, { Step } from '@/src/components/ui/AnimatedStepper';
import { STUDIO_CONTACT } from '@/src/data/contact';
import {
  consumeStoredContactPreset,
  type ContactPreset,
} from '@/src/lib/scrollToContact';

const SERVICE_OPTIONS = [
  'Android App',
  'AI Automation',
  'Website / SaaS',
  'Full MVP Build',
] as const;

const TIMELINE_OPTIONS = ['ASAP / 2 Weeks', '1 Month', 'Flexible'] as const;

const BUDGET_OPTIONS = [
  'Under ₹15k',
  '₹15k – ₹35k',
  '₹35k – ₹75k',
  '₹75k+ / Custom',
] as const;

type ServiceOption = (typeof SERVICE_OPTIONS)[number];
type TimelineOption = (typeof TIMELINE_OPTIONS)[number];
type BudgetOption = (typeof BUDGET_OPTIONS)[number];

interface FormErrors {
  name?: string;
  contact?: string;
  summary?: string;
}

export default function ContactForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<ServiceOption[]>([
    'Website / SaaS',
  ]);
  const [timeline, setTimeline] = useState<TimelineOption>('1 Month');
  const [budgetRange, setBudgetRange] = useState<BudgetOption>('₹15k – ₹35k');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [summary, setSummary] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'submitted' | 'fallback'
  >('idle');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    services: ServiceOption[];
    timeline: TimelineOption;
    budget: BudgetOption;
    name: string;
    contact: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    const applyPreset = (preset: ContactPreset) => {
      if (preset.services && preset.services.length > 0) {
        setSelectedServices(preset.services);
      } else if (preset.service) {
        setSelectedServices([preset.service]);
      }
      if (preset.budget) {
        setBudgetRange(preset.budget);
      }
      if (preset.note) {
        setSummary(preset.note);
      }
      setStatus('idle');
      setCurrentStep(1);
      setErrors({});
    };

    const syncFromLocation = () => {
      const stored = consumeStoredContactPreset();
      if (stored) {
        applyPreset(stored);
        return;
      }

      const searchParams = new URLSearchParams(window.location.search);
      const hashParts = window.location.hash.split('?');
      const hashParams = new URLSearchParams(hashParts[1] ?? '');
      const planParam = (
        searchParams.get('plan') ||
        hashParams.get('plan') ||
        ''
      ).toLowerCase();

      if (!planParam) return;

      if (planParam.includes('launch web')) {
        applyPreset({ service: 'Website / SaaS', budget: 'Under ₹15k' });
      } else if (planParam.includes('android') || planParam.includes('ai')) {
        applyPreset({
          services: ['Android App', 'AI Automation'],
          budget: '₹15k – ₹35k',
        });
      } else if (planParam.includes('custom') || planParam.includes('mvp')) {
        applyPreset({ service: 'Full MVP Build', budget: '₹75k+ / Custom' });
      }
    };

    const handlePrefillEvent = (event: Event) => {
      const customEvent = event as CustomEvent<ContactPreset>;
      if (customEvent.detail) {
        applyPreset(customEvent.detail);
      }
    };

    const rafId = requestAnimationFrame(syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('ather:prefill-contact', handlePrefillEvent);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('ather:prefill-contact', handlePrefillEvent);
    };
  }, []);

  const toggleService = (service: ServiceOption) => {
    setSelectedServices((prev) => {
      if (prev.includes(service)) {
        return prev.length > 1 ? prev.filter((s) => s !== service) : prev;
      }
      return [...prev, service];
    });
  };

  const handleBeforeNext = (step: number) => {
    if (step === 2) {
      if (!summary.trim()) {
        setErrors((prev) => ({
          ...prev,
          summary: 'Please share a brief project summary before continuing.',
        }));
        return false;
      }
      setErrors((prev) => ({ ...prev, summary: undefined }));
    }
    return true;
  };

  const buildBriefText = (data: {
    services: ServiceOption[];
    timeline: TimelineOption;
    budget: BudgetOption;
    name: string;
    contact: string;
    summary: string;
  }) => {
    return [
      `Hi Ather Labs, I'd like to discuss a project.`,
      ``,
      `Name: ${data.name}`,
      `Contact: ${data.contact}`,
      `Services: ${data.services.join(', ')}`,
      `Timeline: ${data.timeline}`,
      `Budget: ${data.budget}`,
      `Brief: ${data.summary}`,
    ].join('\n');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!contact.trim()) {
      nextErrors.contact = 'Please enter an email or WhatsApp number.';
    }
    if (!summary.trim()) {
      nextErrors.summary = 'Please share a brief project summary.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.summary && !nextErrors.name && !nextErrors.contact) {
        setCurrentStep(2);
      }
      return;
    }

    setErrors({});
    setStatus('submitting');

    const snapshot = {
      services: selectedServices,
      timeline,
      budget: budgetRange,
      name: name.trim(),
      contact: contact.trim(),
      summary: summary.trim(),
    };
    setSubmittedSnapshot(snapshot);

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || '';
    if (!formspreeId) {
      setStatus('fallback');
      return;
    }

    const endpoint = formspreeId.startsWith('http')
      ? formspreeId
      : `https://formspree.io/f/${formspreeId}`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: snapshot.name,
          email: snapshot.contact,
          projectType: `${snapshot.services.join(', ')} (${snapshot.timeline})`,
          budgetRange: snapshot.budget,
          message: snapshot.summary,
        }),
      });

      if (response.ok) {
        setStatus('submitted');
      } else {
        setStatus('fallback');
      }
    } catch {
      setStatus('fallback');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setCurrentStep(1);
    setName('');
    setContact('');
    setSummary('');
    setErrors({});
    setSubmittedSnapshot(null);
  };

  const activeData = submittedSnapshot ?? {
    services: selectedServices,
    timeline,
    budget: budgetRange,
    name: name.trim() || 'Prospective Client',
    contact: contact.trim() || 'Not provided',
    summary: summary.trim() || 'Looking to discuss a build.',
  };

  const encodedMessage = encodeURIComponent(buildBriefText(activeData));
  const whatsappUrl = `https://wa.me/${STUDIO_CONTACT.WHATSAPP_NUMBER}?text=${encodedMessage}`;
  const mailtoUrl = `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
    `Project Brief — ${activeData.services.join(', ')}`
  )}&body=${encodedMessage}`;

  const inputClass = (hasError?: boolean) =>
    `w-full bg-[#060608] border ${
      hasError
        ? 'border-rose-400/60 focus:border-rose-400'
        : 'border-white/[0.1] focus:border-[#4F7DF3]'
    } rounded-xl px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#8A8F98]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/50 transition-colors font-body box-border`;

  const isCompleted = status === 'submitted' || status === 'fallback';

  const completedView = (
    <div className="space-y-6 py-2">
      <div className="flex items-start gap-3.5">
        <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-emerald-400/10 border border-emerald-400/25 text-emerald-400 shrink-0">
          <CheckCircle2 className="w-5 h-5" strokeWidth={1.5} />
        </span>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-400 mb-1">
            {status === 'submitted' ? 'Brief Received' : 'Brief Ready'}
          </p>
          <h3 className="font-heading font-semibold text-xl sm:text-2xl text-[#F5F5F7] tracking-tight">
            {status === 'submitted'
              ? "We've received your project brief."
              : 'Send directly for an immediate reply.'}
          </h3>
          <p className="font-body text-sm text-[#8A8F98] mt-1.5 leading-relaxed">
            {status === 'submitted'
              ? 'We review every inquiry personally and reply within 12 hours with scope and next steps. Want a faster response? Ping us directly below.'
              : 'Your brief is formatted and ready. Launch WhatsApp or your email app below to send it straight to our engineering desk.'}
          </p>
        </div>
      </div>

      {/* Summary Snapshot */}
      <div className="bg-[#060608] border border-white/[0.08] rounded-2xl p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-body text-sm font-medium text-[#F5F5F7]">
            {activeData.services.join(', ')}
          </span>
          <span className="font-mono text-xs text-[#4F7DF3]">
            {activeData.budget} · {activeData.timeline}
          </span>
        </div>
        <p className="font-body text-xs text-[#8A8F98] line-clamp-2">
          {activeData.summary}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F7] text-[#060608] font-body text-xs sm:text-sm font-medium px-5 py-2.5 hover:bg-white active:scale-[0.98] transition-all"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            <span>Open in WhatsApp</span>
          </a>
          <a
            href={mailtoUrl}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-[#F5F5F7] font-body text-xs sm:text-sm font-medium px-5 py-2.5 active:scale-[0.98] transition-all"
          >
            <Mail className="w-4 h-4" strokeWidth={1.5} />
            <span>Open in Email</span>
          </a>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="min-h-[40px] inline-flex items-center gap-1.5 font-body text-xs text-[#8A8F98] hover:text-[#F5F5F7] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
          <span>Start Another Brief</span>
        </button>
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <AnimatedStepper
        currentStep={currentStep}
        onStepChange={setCurrentStep}
        beforeNext={handleBeforeNext}
        isSubmitting={status === 'submitting'}
        isCompleted={isCompleted}
        completedContent={completedView}
        stepLabels={[
          'What are we building?',
          'Budget & Goals',
          'Contact Details & Send',
        ]}
        finalStepLabel="Send Project Brief"
        footerNote={
          currentStep === 3 ? (
            <p className="font-body text-xs text-[#8A8F98]">
              By submitting, you agree to our{' '}
              <Link
                href="/privacy"
                className="text-[#F5F5F7]/85 underline underline-offset-4 hover:text-[#4F7DF3] transition-colors"
              >
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link
                href="/terms"
                className="text-[#F5F5F7]/85 underline underline-offset-4 hover:text-[#4F7DF3] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              .
            </p>
          ) : undefined
        }
      >
        {/* Step 1 — What are we building? */}
        <Step>
          <div className="space-y-6">
            <div>
              <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-3 block">
                Select Services (Multi-select)
              </label>
              <div className="flex flex-wrap gap-2.5">
                {SERVICE_OPTIONS.map((service) => {
                  const isSelected = selectedServices.includes(service);
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      aria-pressed={isSelected}
                      className={`min-h-[42px] px-4 py-2 rounded-full font-body text-xs sm:text-[13px] font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 cursor-pointer ${
                        isSelected
                          ? 'bg-[#F5F5F7] text-[#060608] border border-transparent shadow-sm'
                          : 'bg-[#060608] text-[#8A8F98] border border-white/[0.1] hover:text-[#F5F5F7] hover:border-white/[0.2]'
                      }`}
                    >
                      {service}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-3 block">
                Target Timeline (Optional)
              </label>
              <div className="flex flex-wrap gap-2.5">
                {TIMELINE_OPTIONS.map((option) => {
                  const isSelected = timeline === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTimeline(option)}
                      aria-pressed={isSelected}
                      className={`min-h-[40px] px-3.5 py-2 rounded-full font-mono text-xs transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 cursor-pointer ${
                        isSelected
                          ? 'bg-[#4F7DF3]/20 text-[#F5F5F7] border border-[#4F7DF3]/55'
                          : 'bg-[#060608] text-[#8A8F98] border border-white/[0.1] hover:text-[#F5F5F7] hover:border-white/[0.2]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Step>

        {/* Step 2 — Budget & Goals */}
        <Step>
          <div className="space-y-6">
            <div>
              <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-3 block">
                Estimated Budget
              </label>
              <div className="flex flex-wrap gap-2">
                {BUDGET_OPTIONS.map((option) => {
                  const isSelected = budgetRange === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setBudgetRange(option)}
                      aria-pressed={isSelected}
                      className={`min-h-[40px] px-3.5 py-2 rounded-full font-mono text-xs transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 cursor-pointer ${
                        isSelected
                          ? 'bg-[#4F7DF3]/20 text-[#F5F5F7] border border-[#4F7DF3]/55'
                          : 'bg-[#060608] text-[#8A8F98] border border-white/[0.1] hover:text-[#F5F5F7] hover:border-white/[0.2]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="brief-summary"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-2 block"
              >
                Project Summary &amp; Goals
              </label>
              <textarea
                id="brief-summary"
                rows={4}
                value={summary}
                onChange={(e) => {
                  setSummary(e.target.value);
                  if (errors.summary)
                    setErrors((p) => ({ ...p, summary: undefined }));
                }}
                placeholder="Tell us about your app, AI workflow, or website goals..."
                className={`${inputClass(!!errors.summary)} resize-none`}
              />
              {errors.summary && (
                <p className="font-mono text-[11px] text-rose-400 mt-1.5">
                  {errors.summary}
                </p>
              )}
            </div>
          </div>
        </Step>

        {/* Step 3 — Contact Details & Send */}
        <Step>
          <div className="space-y-5">
            {/* Live Mini Summary Card */}
            <div className="bg-[#060608] border border-white/[0.08] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#8A8F98]">
                  Selected Scope
                </p>
                <p className="font-body text-xs sm:text-sm font-medium text-[#F5F5F7] truncate">
                  {selectedServices.join(', ')}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono text-xs text-[#4F7DF3]">{budgetRange}</p>
                <p className="font-mono text-[10px] text-[#8A8F98]">
                  {timeline}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="brief-name"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-2 block"
                >
                  Your Name
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name)
                      setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Aarav Sharma"
                  className={inputClass(!!errors.name)}
                />
                {errors.name && (
                  <p className="font-mono text-[11px] text-rose-400 mt-1.5">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="brief-contact"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-2 block"
                >
                  Email or WhatsApp Number
                </label>
                <input
                  id="brief-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (errors.contact)
                      setErrors((p) => ({ ...p, contact: undefined }));
                  }}
                  placeholder="you@company.com or +91 98..."
                  className={inputClass(!!errors.contact)}
                />
                {errors.contact && (
                  <p className="font-mono text-[11px] text-rose-400 mt-1.5">
                    {errors.contact}
                  </p>
                )}
              </div>
            </div>
          </div>
        </Step>
      </AnimatedStepper>
    </form>
  );
}
