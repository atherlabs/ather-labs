'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { scrollToContact } from '@/src/lib/scrollToContact';
import {
  PROJECT_CATEGORIES,
  projects,
  type Project,
  type ProjectCategory,
} from '@/src/data/projects';
import ProjectDevicePreview from '@/src/components/work/ProjectDevicePreview';
import ProjectCaseStudyModal from '@/src/components/work/ProjectCaseStudyModal';
import Reveal from '@/components/shared/Reveal';
import SpotlightCard from '@/src/components/ui/SpotlightCard';

type FilterOption = 'All' | ProjectCategory;

export default function Work() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterOption, number> = {
      All: projects.length,
      'Web App': 0,
      Mobile: 0,
      AI: 0,
      'E-commerce': 0,
      '3D Web': 0,
      Web: 0,
    };
    for (const project of projects) {
      counts[project.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const featuredProject = useMemo(() => {
    return (
      filteredProjects.find((p) => p.featured) ??
      (filteredProjects.length === 1 ? filteredProjects[0] : null)
    );
  }, [filteredProjects]);

  const secondaryProjects = useMemo(() => {
    if (!featuredProject) return filteredProjects;
    return filteredProjects.filter((p) => p.id !== featuredProject.id);
  }, [filteredProjects, featuredProject]);

  return (
    <section
      id="work"
      className="relative z-10 scroll-mt-24 py-16 md:py-24 px-5 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Header + Horizontally Scrollable 7-Pill Category Filter Bar */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#4F7DF3] mb-3">
              SELECTED ENGINEERING
            </p>
            <h2 className="font-heading font-semibold text-3xl sm:text-4xl tracking-tight text-[#F5F5F7]">
              Real apps, AI systems &amp; platforms shipped.
            </h2>
            <p className="font-body text-sm sm:text-base text-[#8A8F98] mt-3 leading-relaxed">
              Built for speed, reliability, and mobile-first conversion—not recycled templates.
            </p>
          </div>

          {/* 7-Pill Filter Bar: Scrollable row on mobile, wrapping cleanly on sm+ */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-2 overflow-x-auto flex-nowrap sm:flex-wrap pb-1 sm:pb-0 -mx-1 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden max-w-full"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category];
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 whitespace-nowrap min-h-[40px] px-3.5 py-2 rounded-full font-body text-xs sm:text-[13px] font-medium inline-flex items-center gap-1.5 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 cursor-pointer ${
                    isActive
                      ? 'bg-[#F5F5F7] text-[#060608] border border-transparent shadow-sm'
                      : 'bg-white/[0.04] text-[#8A8F98] hover:text-[#F5F5F7] hover:bg-white/[0.08] border border-white/[0.08]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-[#060608]/10 text-[#060608]'
                        : 'bg-white/[0.06] text-[#8A8F98]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        </Reveal>

        {/* Showcase Content */}
        <Reveal delay={0.06}>
          <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mt-10"
          >
            {/* Flagship Featured Spotlight Card */}
            {featuredProject && (
              <SpotlightCard
                glowRadius={480}
                className="rounded-2xl"
              >
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Left Info Column (5 cols) */}
                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-5">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5F5F7] bg-white/[0.05] border border-white/[0.1] rounded-full px-3 py-1">
                          {featuredProject.category}
                        </span>
                        <span className="font-mono text-[11px] text-[#4F7DF3] bg-[#4F7DF3]/10 border border-[#4F7DF3]/25 rounded-full px-3 py-1">
                          {featuredProject.outcomeMetric}
                        </span>
                      </div>

                      <h3 className="font-heading font-semibold text-2xl sm:text-[1.75rem] tracking-tight text-[#F5F5F7] leading-snug">
                        {featuredProject.title}
                      </h3>

                      <p className="font-body text-sm sm:text-[15px] text-[#8A8F98] mt-3 leading-relaxed line-clamp-3">
                        {featuredProject.summary}
                      </p>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-2 mt-5">
                        {featuredProject.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] text-[#F5F5F7]/80 bg-white/[0.03] border border-white/[0.08] rounded-full px-2.5 py-1"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveProject(featuredProject)}
                        className="group/btn inline-flex items-center justify-center gap-2 bg-[#F5F5F7] text-[#060608] font-body text-sm font-medium rounded-full px-5 py-2.5 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 transition-all duration-200 cursor-pointer"
                      >
                        <span>Inspect Case Study</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </button>

                      <a
                        href={encodeURI(featuredProject.liveUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-[#F5F5F7] font-body text-sm font-medium rounded-full px-4 py-2.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 transition-all"
                      >
                        <span>Open Live Preview</span>
                        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </a>
                    </div>
                  </div>

                  {/* Right Device Stage (7 cols) */}
                  <div className="lg:col-span-7 bg-[#090B10]/90 border-t lg:border-t-0 lg:border-l border-white/[0.08] p-5 sm:p-8 flex items-center justify-center">
                    <ProjectDevicePreview project={featuredProject} variant="featured" />
                  </div>
                </div>
              </SpotlightCard>
            )}

            {/* Secondary Showcase Grid */}
            {secondaryProjects.length > 0 && (
              <div
                className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${
                  featuredProject ? 'mt-6' : ''
                }`}
              >
                {secondaryProjects.map((project) => (
                  <SpotlightCard
                    key={project.id}
                    glowRadius={340}
                    onClick={() => setActiveProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveProject(project);
                      }
                    }}
                    className="rounded-2xl p-5 flex flex-col justify-between cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70"
                  >

                    <div className="relative z-10">
                      {/* Visual Preview Header */}
                      <div className="bg-[#090B10] border border-white/[0.07] rounded-xl p-3 mb-5 flex items-center justify-center">
                        <ProjectDevicePreview project={project} variant="compact" />
                      </div>

                      {/* Category & Year */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#8A8F98] bg-white/[0.04] border border-white/[0.08] rounded-full px-2.5 py-0.5">
                          {project.category}
                        </span>
                        <span className="font-mono text-[11px] text-[#4F7DF3]">
                          {project.outcomeMetric}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="font-heading font-semibold text-lg sm:text-xl text-[#F5F5F7] tracking-tight leading-snug">
                        {project.title}
                      </h3>
                      <p className="font-body text-sm text-[#8A8F98] mt-2 leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    {/* Tech Pills & Bottom Row */}
                    <div className="relative z-10 mt-5 pt-4 border-t border-white/[0.06] space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] text-[#8A8F98] bg-white/[0.03] border border-white/[0.07] rounded-full px-2.5 py-0.5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 font-body text-xs sm:text-[13px] font-medium text-[#F5F5F7] group-hover:text-[#4F7DF3] transition-colors">
                          <span>Inspect Case Study</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            strokeWidth={1.5}
                          />
                        </span>

                        <a
                          href={encodeURI(project.liveUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8A8F98] hover:text-[#F5F5F7] transition-colors shrink-0"
                        >
                          <span>Live Preview</span>
                          <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        </Reveal>

        {/* Bottom Conversion Nudge */}
        <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body text-sm sm:text-[15px] text-[#F5F5F7]/90 leading-relaxed">
            Want to see a live walkthrough of our Android apps or a custom prototype for your business?
          </p>
          <button
            type="button"
            onClick={() =>
              scrollToContact({
                note: "I'd like to request a live walkthrough demo of Ather Labs' apps & builds.",
              })
            }
            className="group shrink-0 inline-flex items-center justify-center gap-2 bg-[#F5F5F7] text-[#060608] font-body text-sm font-medium rounded-full px-5 py-2.5 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F7DF3]/70 transition-all duration-200 w-full sm:w-auto cursor-pointer"
          >
            <span>Request a Live Demo</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
