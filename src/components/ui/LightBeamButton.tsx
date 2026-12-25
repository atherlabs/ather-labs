'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/src/lib/utils';

export interface LightBeamButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    'onAnimationStart' | 'onDrag' | 'onDragEnd' | 'onDragStart'
  > {
  children: React.ReactNode;
  className?: string;
  href?: string;
  gradientColors?: [string, string, string];
}

export default function LightBeamButton({
  children,
  className,
  href,
  type = 'button',
  disabled = false,
  gradientColors = ['#4F7DF3', '#38BDF8', '#7C3AED'],
  onClick,
  ...props
}: LightBeamButtonProps) {
  const [c1, c2, c3] = gradientColors;

  const innerContent = (
    <>
      {/* Rotating conic-gradient light beam border */}
      <span
        aria-hidden="true"
        className="animate-ather-beam pointer-events-none absolute inset-0 rounded-full opacity-90 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `conic-gradient(from var(--gradient-angle), transparent 15%, ${c1} 35%, ${c2} 50%, ${c3} 65%, transparent 85%)`,
        }}
      />

      {/* Obsidian inner fill */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1.5px] rounded-full bg-[#0B0D14] group-hover:bg-[#111522] transition-colors duration-200"
      />

      {/* Subtle top hover sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1.5px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(85% 75% at 50% 0%, rgba(79, 125, 243, 0.18) 0%, transparent 70%)',
        }}
      />

      {/* Label & Icon Content */}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  const sharedClasses = cn(
    'group relative inline-flex items-center justify-center rounded-full bg-[#0B0D14] text-[#F5F5F7] font-body text-sm font-semibold px-6 py-3.5 overflow-hidden shadow-[0_0_24px_-6px_rgba(79,125,243,0.45)] hover:shadow-[0_0_32px_-4px_rgba(79,125,243,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3] transition-shadow duration-300 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed',
    className
  );

  if (href) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className={cn(
          'inline-flex',
          className?.includes('w-full') ? 'w-full' : ''
        )}
      >
        <Link
          href={href}
          onClick={onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined}
          className={sharedClasses}
        >
          {innerContent}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={sharedClasses}
      {...props}
    >
      {innerContent}
    </motion.button>
  );
}
