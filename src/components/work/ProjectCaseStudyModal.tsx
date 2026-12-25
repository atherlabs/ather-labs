'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowRight, Check, ExternalLink, X } from 'lucide-react';
import type { Project } from '@/src/data/projects';
import ProjectDevicePreview from './ProjectDevicePreview';
import { scrollToContact, type ContactServiceOption } from '@/src/lib/scrollToContact';

interface ProjectCaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const router = useRouter();

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const handleBuildSimilar = () => {
    if (!project) return;
    const categoryServiceMap: Record<Project['category'], ContactServiceOption> = {
      Mobile: 'Android App',
      AI: 'AI Automation',
      'Web App': 'Website / SaaS',
      'E-commerce': 'Website / SaaS',
      '3D Web': 'Website / SaaS',
      Web: 'Website / SaaS',
    };
    const preset = {
      service: categoryServiceMap[project.category],
      note: `I'd like to build something similar to ${project.title}.`,
    };
    onClose();
    setTimeout(() => {
      scrollToContact(preset, (href) => router.push(href));
    }, 150);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] bg-[#0E1015]/95 border border-white/[0.12] rounded-2xl shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-7 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4 shrink-0">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F5F7] bg-white/[0.05] border border-white/[0.1] rounded-full px-3 py-1">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-[#4F7DF3] bg-[#4F7DF3]/10 border border-[#4F7DF3]/25 rounded-full px-3 py-1">
                  {project.outcomeMetric}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-white/[0.08] bg-[#141720] text-[#8A8F98] hover:text-[#F5F5F7] hover:border-white/[0.16] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
              <div className="bg-[#090B10] border border-white/[0.08] rounded-xl p-4 sm:p-6 flex items-center justify-center">
                <div className="w-full max-w-lg">
                  <ProjectDevicePreview project={project} variant="modal" />
                </div>
              </div>

              <div>
                <h3
                  id="case-study-title"
                  className="font-heading font-semibold text-2xl sm:text-3xl tracking-tight text-[#F5F5F7]"
                >
                  {project.title}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#8A8F98] mt-2 leading-relaxed">
                  {project.tagline}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#060608] border border-white/[0.08] rounded-xl p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-2">
                    The Challenge
                  </p>
                  <p className="font-body text-sm text-[#F5F5F7]/85 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div className="bg-[#060608] border border-white/[0.08] rounded-xl p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#4F7DF3] mb-2">
                    What We Engineered
                  </p>
                  <p className="font-body text-sm text-[#F5F5F7]/85 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-3">
                  Key Deliverables
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.deliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 bg-[#060608] border border-white/[0.06] rounded-lg px-3.5 py-2.5"
                    >
                      <Check
                        className="w-4 h-4 text-[#4F7DF3] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span className="font-body text-sm text-[#F5F5F7]/90">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F98] mb-2.5">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-[#F5F5F7]/85 bg-white/[0.04] border border-white/[0.08] rounded-full px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Action Bar */}
            <div className="px-5 sm:px-7 py-4 border-t border-white/[0.08] bg-[#0E1015] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
              <a
                href={encodeURI(project.liveUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-body text-sm font-medium text-[#F5F5F7] bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] rounded-full px-5 py-2.5 transition-colors"
              >
                <span>Open Live Preview</span>
                <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>

              <button
                type="button"
                onClick={handleBuildSimilar}
                className="group inline-flex items-center justify-center gap-2 bg-[#F5F5F7] text-[#060608] font-body text-sm font-semibold rounded-full px-6 py-3 hover:bg-white transition-all duration-200 cursor-pointer"
              >
                <span>Build Something Similar</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
