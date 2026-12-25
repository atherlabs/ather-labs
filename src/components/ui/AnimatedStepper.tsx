'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import LightBeamButton from '@/src/components/ui/LightBeamButton';
import { cn } from '@/src/lib/utils';

interface StepProps {
  children: React.ReactNode;
}

export function Step({ children }: StepProps) {
  return <div className="w-full">{children}</div>;
}

interface AnimatedStepperProps {
  children: React.ReactNode;
  stepLabels?: string[];
  beforeNext?: (currentStep: number) => boolean;
  isSubmitting?: boolean;
  isCompleted?: boolean;
  completedContent?: React.ReactNode;
  finalStepLabel?: string;
  footerNote?: React.ReactNode;
  currentStep?: number;
  onStepChange?: (step: number) => void;
  className?: string;
}

export default function AnimatedStepper({
  children,
  stepLabels,
  beforeNext,
  isSubmitting = false,
  isCompleted = false,
  completedContent,
  finalStepLabel = 'Send Project Brief',
  footerNote,
  currentStep: controlledStep,
  onStepChange,
  className,
}: AnimatedStepperProps) {
  const stepsArray = React.Children.toArray(children);
  const totalSteps = stepsArray.length;

  const [internalStep, setInternalStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [contentHeight, setContentHeight] = useState<number | undefined>(
    undefined
  );

  const measureRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const currentStep = controlledStep ?? internalStep;

  const updateStep = (next: number) => {
    setDirection(next > currentStep ? 1 : -1);
    if (controlledStep === undefined) {
      setInternalStep(next);
    }
    onStepChange?.(next);
  };

  // Use useEffect + ResizeObserver (never useLayoutEffect) to avoid Next.js SSR warnings
  useEffect(() => {
    const el = measureRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const updateHeight = () => {
      if (measureRef.current) {
        setContentHeight(measureRef.current.offsetHeight);
      }
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);

    return () => observer.disconnect();
  }, [currentStep, isCompleted]);

  const handleBack = () => {
    if (currentStep > 1) {
      updateStep(currentStep - 1);
    }
  };

  const handleNext = () => {
    if (beforeNext && !beforeNext(currentStep)) {
      return;
    }
    if (currentStep < totalSteps) {
      updateStep(currentStep + 1);
    }
  };

  if (isCompleted && completedContent) {
    return (
      <div
        className={cn(
          'relative overflow-hidden bg-gradient-to-b from-white/[0.06] to-white/[0.015] bg-[#0E1015] border border-white/[0.08] shadow-[0_14px_40px_-18px_rgba(0,0,0,0.85)] rounded-3xl p-6 sm:p-8',
          className
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {completedContent}
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-gradient-to-b from-white/[0.06] to-white/[0.015] bg-[#0E1015] border border-white/[0.08] shadow-[0_14px_40px_-18px_rgba(0,0,0,0.85)] rounded-3xl p-5 sm:p-8',
        className
      )}
    >
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Step Progress Header */}
      <div className="mb-7">
        <div className="flex items-center w-full">
          {stepsArray.map((_, index) => {
            const stepNum = index + 1;
            const isStepCompleted = currentStep > stepNum;
            const isActive = currentStep === stepNum;
            const isLast = stepNum === totalSteps;

            return (
              <React.Fragment key={stepNum}>
                <button
                  type="button"
                  onClick={() => {
                    if (stepNum < currentStep) {
                      updateStep(stepNum);
                    }
                  }}
                  disabled={stepNum > currentStep}
                  aria-label={`Step ${stepNum}${
                    stepLabels?.[index] ? `: ${stepLabels[index]}` : ''
                  }`}
                  className={cn(
                    'relative flex items-center justify-center w-8 h-8 rounded-full font-mono text-xs font-medium transition-all duration-300 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70',
                    isStepCompleted &&
                      'bg-[#4F7DF3] text-[#F5F5F7] cursor-pointer hover:bg-[#3B6AE6]',
                    isActive &&
                      'bg-[#4F7DF3]/20 text-[#F5F5F7] border border-[#4F7DF3] shadow-[0_0_16px_rgba(79,125,243,0.35)] cursor-default',
                    !isStepCompleted &&
                      !isActive &&
                      'bg-[#060608] text-[#8A8F98] border border-white/[0.12] cursor-default'
                  )}
                >
                  {isStepCompleted ? (
                    <motion.span
                      initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2} />
                    </motion.span>
                  ) : (
                    <span>0{stepNum}</span>
                  )}
                </button>

                {!isLast && (
                  <div className="relative flex-1 h-[2px] mx-2.5 sm:mx-3 bg-white/[0.08] rounded-full overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ scaleX: currentStep > stepNum ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 bg-gradient-to-r from-[#4F7DF3] to-[#38BDF8] origin-left"
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {stepLabels && stepLabels[currentStep - 1] && (
          <div className="flex items-center justify-between mt-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4F7DF3]">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="font-body text-xs text-[#8A8F98]">
              {stepLabels[currentStep - 1]}
            </span>
          </div>
        )}
      </div>

      {/* Smooth Dynamic Height Step Stage */}
      <motion.div
        animate={
          prefersReducedMotion || contentHeight === undefined
            ? undefined
            : { height: contentHeight }
        }
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <div ref={measureRef}>
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: direction * 20 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? undefined
                  : { opacity: 0, x: direction * -20 }
              }
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {stepsArray[currentStep - 1]}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Stepper Footer Navigation */}
      <div className="mt-7 pt-5 border-t border-white/[0.08] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-full px-4 py-2 font-body text-sm font-medium text-[#8A8F98] hover:text-[#F5F5F7] hover:bg-white/[0.04] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 transition-all cursor-pointer disabled:opacity-50"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span>Back</span>
            </button>
          ) : (
            <span className="font-mono text-[11px] text-[#8A8F98]/80">
              Takes ~30 seconds
            </span>
          )}

          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={handleNext}
              className="group min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F7] text-[#060608] font-body text-sm font-semibold px-6 py-2.5 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 transition-all duration-200 cursor-pointer ml-auto"
            >
              <span>Continue</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </button>
          ) : (
            <LightBeamButton
              type="submit"
              disabled={isSubmitting}
              className="ml-auto min-h-[48px] px-7"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />
                  <span>Sending Brief...</span>
                </>
              ) : (
                <>
                  <span>{finalStepLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </>
              )}
            </LightBeamButton>
          )}
        </div>

        {footerNote && <div className="pt-1">{footerNote}</div>}
      </div>
    </div>
  );
}
