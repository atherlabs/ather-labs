'use client';

import React from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowColor?: string;
  glowRadius?: number;
  className?: string;
}

export default function SpotlightCard({
  children,
  glowColor = 'rgba(79, 125, 243, 0.14)',
  glowRadius = 380,
  className = '',
  onMouseMove,
  ...props
}: SpotlightCardProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    onMouseMove?.(e);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden bg-gradient-to-b from-white/[0.06] to-white/[0.015] bg-[#0E1015] border border-white/[0.08] hover:border-white/[0.18] shadow-[0_14px_40px_-18px_rgba(0,0,0,0.85)] transition-colors duration-300 ${className}`}
      {...props}
    >
      {/* Top specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-20"
      />

      {/* Cursor-reactive surface glow (disabled on touch devices via .spotlight-glow) */}
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(${glowRadius}px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${glowColor}, transparent 65%)`,
        }}
      />

      {children}
    </div>
  );
}
