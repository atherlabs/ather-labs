'use client';

import React from 'react';
import Image from 'next/image';
import { Lock } from 'lucide-react';
import type { Project } from '@/src/data/projects';

interface ProjectDevicePreviewProps {
  project: Project;
  variant?: 'featured' | 'compact' | 'modal';
}

export default function ProjectDevicePreview({
  project,
  variant = 'compact',
}: ProjectDevicePreviewProps) {
  const isCompact = variant === 'compact';

  const hostLabel = project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const mediaContent = project.demoVideo ? (
    <video
      src={project.demoVideo}
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-full object-cover block"
    />
  ) : (
    <Image
      src={project.previewImage}
      alt={project.title}
      fill
      loading="lazy"
      decoding="async"
      sizes={
        variant === 'featured'
          ? '(max-width: 1024px) 100vw, 55vw'
          : variant === 'modal'
            ? '(max-width: 768px) 100vw, 680px'
            : '(max-width: 768px) 100vw, 33vw'
      }
      className="object-cover object-top transition-transform duration-500 md:group-hover:scale-[1.03]"
    />
  );

  if (project.deviceType === 'phone') {
    return (
      <div
        className={`mx-auto w-full bg-[#060608] border border-white/[0.14] rounded-[24px] p-2 shadow-2xl ${
          isCompact ? 'max-w-[200px]' : 'max-w-[260px]'
        }`}
      >
        <div className="flex items-center justify-between px-2.5 pt-1 pb-1.5">
          <span className="font-mono text-[9px] text-[#8A8F98]">9:41</span>
          <span className="h-1 w-10 rounded-full bg-white/15" />
          <span className="font-mono text-[9px] text-emerald-400">Live</span>
        </div>
        <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full rounded-[16px] overflow-hidden bg-[#0E1015] border border-white/[0.06]">
          {mediaContent}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#060608] border border-white/[0.12] rounded-xl overflow-hidden shadow-2xl">
      <div className="px-3 py-2 bg-[#0E1015] border-b border-white/[0.08] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2 h-2 rounded-full bg-white/15" />
          <span className="w-2 h-2 rounded-full bg-white/15" />
          <span className="w-2 h-2 rounded-full bg-white/15" />
        </div>
        <div className="inline-flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-0.5 min-w-0">
          <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" strokeWidth={1.5} />
          <span className="font-mono text-[10px] text-[#8A8F98] truncate">
            {hostLabel}.atherlabs.in
          </span>
        </div>
        <span className="font-mono text-[10px] text-[#4F7DF3] shrink-0">
          {project.category}
        </span>
      </div>

      <div
        className={`relative w-full overflow-hidden bg-[#0E1015] ${
          isCompact ? 'aspect-[16/10]' : 'aspect-[16/10]'
        }`}
      >
        {mediaContent}
      </div>
    </div>
  );
}
