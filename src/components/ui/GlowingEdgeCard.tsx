'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '@/src/lib/utils';

export interface GlowingEdgeCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  enableIntroSweep?: boolean;
}

export default function GlowingEdgeCard({
  children,
  className,
  enableIntroSweep = true,
  onPointerMove,
  ...props
}: GlowingEdgeCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sweepRafRef = useRef<number | null>(null);
  const hasSweptRef = useRef(false);

  const stopIntroSweep = () => {
    if (sweepRafRef.current !== null) {
      cancelAnimationFrame(sweepRafRef.current);
      sweepRafRef.current = null;
    }
    cardRef.current?.classList.remove('glowing-edge-animating');
  };

  useEffect(() => {
    if (!enableIntroSweep || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = cardRef.current;
    if (!el) return;

    const runSweep = () => {
      if (hasSweptRef.current) return;
      hasSweptRef.current = true;
      el.classList.add('glowing-edge-animating');
      el.style.setProperty('--pointer-d', '85');
      el.style.setProperty('--pointer-x', '50%');
      el.style.setProperty('--pointer-y', '50%');

      const duration = 4000;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 2);
        const angle = 45 + eased * 360;
        const fadeOut = progress > 0.8 ? (1 - progress) / 0.2 : 1;

        el.style.setProperty('--pointer-deg', `${angle.toFixed(1)}deg`);
        el.style.setProperty('--pointer-d', `${(85 * fadeOut).toFixed(1)}`);

        if (progress < 1) {
          sweepRafRef.current = requestAnimationFrame(tick);
        } else {
          el.style.setProperty('--pointer-d', '0');
          el.classList.remove('glowing-edge-animating');
          sweepRafRef.current = null;
        }
      };

      sweepRafRef.current = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runSweep();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.22 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      stopIntroSweep();
    };
  }, [enableIntroSweep]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);

    if (e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;

    stopIntroSweep();

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const px = Math.min(100, Math.max(0, (x / rect.width) * 100));
    const py = Math.min(100, Math.max(0, (y / rect.height) * 100));

    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = x - cx;
    const dy = y - cy;

    let angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (angle < 0) angle += 360;

    // Normalized edge proximity (0 at center, 100 near border)
    const kx = dx !== 0 ? cx / Math.abs(dx) : Infinity;
    const ky = dy !== 0 ? cy / Math.abs(dy) : Infinity;
    const edgeFactor = Math.min(1, 1 / Math.min(kx, ky));
    const distancePct = Math.round(edgeFactor * 100);

    el.style.setProperty('--pointer-x', `${px.toFixed(1)}%`);
    el.style.setProperty('--pointer-y', `${py.toFixed(1)}%`);
    el.style.setProperty('--pointer-deg', `${angle.toFixed(1)}deg`);
    el.style.setProperty('--pointer-d', `${distancePct}`);
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty('--pointer-d', '0');
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'glowing-edge-card rounded-2xl transition-colors duration-300',
        className
      )}
      {...props}
    >
      {/* Outer blurred conic aura */}
      <span
        aria-hidden="true"
        className="glowing-edge-outer pointer-events-none"
      />
      {/* 1.5px conic-masked glowing border */}
      <span
        aria-hidden="true"
        className="glowing-edge-border pointer-events-none"
      />
      {/* Subtle interior radial surface aura */}
      <span
        aria-hidden="true"
        className="glowing-edge-aura pointer-events-none"
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
