'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { useRouter } from 'next/navigation';
import { scrollToContact } from '@/src/lib/scrollToContact';

const STUDIO_STATUS_LINES = [
  { label: 'Ather AI · Online & Shipping', action: false },
  { label: '5+ Android Apps Engineered', action: false },
  { label: 'Avg Reply · Under 12 Hours', action: false },
  { label: 'Ready to Scope Your Build →', action: true },
] as const;

export default function AtherCompanion() {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [statusIndex, setStatusIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  // Primary eye parallax (±11px X, ±7px Y)
  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 190, damping: 20, mass: 0.55 });
  const eyeY = useSpring(rawEyeY, { stiffness: 190, damping: 20, mass: 0.55 });

  // Secondary half-depth face parallax (±5px X, ±3px Y)
  const rawFaceX = useMotionValue(0);
  const rawFaceY = useMotionValue(0);
  const faceX = useSpring(rawFaceX, { stiffness: 160, damping: 22, mass: 0.6 });
  const faceY = useSpring(rawFaceY, { stiffness: 160, damping: 22, mass: 0.6 });

  // 3D spherical tilt on hover
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const rotateX = useSpring(rawTiltX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawTiltY, { stiffness: 180, damping: 22 });

  // Natural blink loop every ~4.2s
  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimer: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      setIsBlinking(true);
      blinkTimer = setTimeout(() => setIsBlinking(false), 150);
    }, 4200);

    return () => {
      clearInterval(interval);
      clearTimeout(blinkTimer);
    };
  }, [prefersReducedMotion]);

  // Throttled window pointer tracking (works across the viewport with zero re-renders)
  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover)').matches) return;

    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;

    const updateTracking = () => {
      rafId = null;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const normX = Math.max(-1, Math.min(1, (latestX - cx) / 360));
      const normY = Math.max(-1, Math.min(1, (latestY - cy) / 300));

      rawEyeX.set(normX * 11);
      rawEyeY.set(normY * 7);
      rawFaceX.set(normX * 5);
      rawFaceY.set(normY * 3);

      const insideOrb =
        latestX >= rect.left &&
        latestX <= rect.right &&
        latestY >= rect.top &&
        latestY <= rect.bottom;

      if (insideOrb) {
        rawTiltY.set(normX * 12);
        rawTiltX.set(-normY * 10);
      } else {
        rawTiltY.set(normX * 4);
        rawTiltX.set(-normY * 3);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(updateTracking);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, rawEyeX, rawEyeY, rawFaceX, rawFaceY, rawTiltX, rawTiltY]);

  const triggerOrbInteraction = () => {
    setPulseCount((c) => c + 1);
    setIsBlinking(true);
    setTimeout(() => setIsBlinking(false), 180);
    setStatusIndex((prev) => (prev + 1) % STUDIO_STATUS_LINES.length);
  };

  const currentStatus = STUDIO_STATUS_LINES[statusIndex];

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        rawTiltX.set(0);
        rawTiltY.set(0);
      }}
      className="relative z-20 pointer-events-auto flex flex-col items-center justify-center select-none"
    >
      {/* Interactive Diffused Aurora Sphere */}
      <motion.button
        type="button"
        onClick={triggerOrbInteraction}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
        aria-label="Ather AI studio companion — click to interact"
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformPerspective: 600,
              }
        }
        className="group/orb relative z-20 pointer-events-auto w-[176px] h-[176px] sm:w-[188px] sm:h-[188px] rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 animate-ather-float"
      >
        {/* Expanding Aurora Pulse Ring on Click */}
        <AnimatePresence>
          {pulseCount > 0 && !prefersReducedMotion && (
            <motion.span
              key={pulseCount}
              aria-hidden="true"
              initial={{ scale: 0.65, opacity: 0.7 }}
              animate={{ scale: 1.45, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-2 rounded-full border border-[#38BDF8]/60 bg-[#4F7DF3]/10 blur-[2px]"
            />
          )}
        </AnimatePresence>

        {/* Outer Soft Atmospheric Halo */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-7 rounded-full blur-2xl transition-all duration-500 ${
            isHovered ? 'opacity-95 scale-110' : 'opacity-65 scale-100'
          }`}
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.34) 0%, rgba(79,125,243,0.32) 38%, rgba(124,58,237,0.22) 64%, transparent 82%)',
          }}
        />

        {/* Inner Foggy Diffused Core (zero hard circular clipping edge) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-2 rounded-full"
          style={{
            maskImage:
              'radial-gradient(circle, black 38%, rgba(0,0,0,0.5) 56%, transparent 74%)',
            WebkitMaskImage:
              'radial-gradient(circle, black 38%, rgba(0,0,0,0.5) 56%, transparent 74%)',
          }}
        >
          <span
            className="animate-ather-aurora absolute inset-0 rounded-full blur-xl opacity-95"
            style={{
              background:
                'conic-gradient(from 90deg at 50% 50%, #38BDF8 0deg, #4F7DF3 110deg, #7C3AED 230deg, #38BDF8 360deg)',
            }}
          />
          <span
            className="absolute inset-4 rounded-full blur-lg opacity-80"
            style={{
              background:
                'radial-gradient(circle at 38% 34%, rgba(255,255,255,0.28) 0%, rgba(56,189,248,0.22) 42%, rgba(14,16,21,0.4) 85%)',
            }}
          />
        </span>

        {/* Crisp Glowing White Geometric Face */}
        <svg
          viewBox="0 0 120 120"
          className="relative z-10 w-[114px] h-[114px] sm:w-[122px] sm:h-[122px] pointer-events-none"
          style={{
            filter: 'drop-shadow(0 0 9px rgba(255, 255, 255, 0.52))',
          }}
          fill="none"
          aria-hidden="true"
        >
          {/* Half-depth Eyebrows + Minimal "L" Nose */}
          <motion.g
            style={{
              x: prefersReducedMotion ? 0 : faceX,
              y: prefersReducedMotion ? 0 : faceY,
            }}
          >
            <motion.g
              animate={{ y: isHovered && !prefersReducedMotion ? -3 : 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <path
                d="M34 39C38.5 34.5 45.5 34.5 49.5 38"
                stroke="#F5F5F7"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M70.5 38C74.5 34.5 81.5 34.5 86 39"
                stroke="#F5F5F7"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </motion.g>

            {/* Minimal geometric "L"-shaped nose line */}
            <path
              d="M60 47V67H68"
              stroke="#F5F5F7"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Primary-depth Cursor-Tracking Blinking Dot Eyes */}
          <motion.g
            style={{
              x: prefersReducedMotion ? 0 : eyeX,
              y: prefersReducedMotion ? 0 : eyeY,
            }}
          >
            <motion.ellipse
              cx="42"
              cy="52"
              rx="2.7"
              ry={isBlinking ? 0.35 : 3}
              fill="#F5F5F7"
              animate={{ ry: isBlinking ? 0.35 : 3 }}
              transition={{ duration: 0.08 }}
            />
            <motion.ellipse
              cx="78"
              cy="52"
              rx="2.7"
              ry={isBlinking ? 0.35 : 3}
              fill="#F5F5F7"
              animate={{ ry: isBlinking ? 0.35 : 3 }}
              transition={{ duration: 0.08 }}
            />
          </motion.g>
        </svg>
      </motion.button>

      {/* Interactive Status Pill */}
      <button
        type="button"
        onClick={() => {
          if (currentStatus.action) {
            scrollToContact(undefined, (href) => router.push(href));
          } else {
            triggerOrbInteraction();
          }
        }}
        className={`relative z-20 pointer-events-auto mt-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all duration-300 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 ${
          currentStatus.action
            ? 'bg-[#4F7DF3]/15 border-[#4F7DF3]/45 text-[#F5F5F7] hover:bg-[#4F7DF3]/25'
            : isHovered
              ? 'bg-[#141720] border-[#4F7DF3]/40 text-[#F5F5F7]'
              : 'bg-[#060608]/85 border-white/[0.1] text-[#8A8F98] hover:text-[#F5F5F7]'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-pulse shrink-0" />
        <span>{currentStatus.label}</span>
      </button>
    </div>
  );
}
