import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X, Check, Layers, Terminal, Mail } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { QrAttendancePreview, SocFirewallPreview } from './ProjectPreviews';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<'overview' | 'interactive'>('overview');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const openCaseStudy = (project: ProjectItem) => {
    setModalTab('overview');
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="border-b border-zinc-900/10 bg-[#F8F8F6] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
              <span className="font-mono text-[#FF5416]">03.</span>
              <span>Selected Projects</span>
            </div>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-3 text-3xl font-bold tracking-tight text-[#0E0E10] md:text-4xl"
            >
              Practical systems built across{' '}
              <span className="font-serif font-medium italic text-[#FF5416]">
                web &amp; cybersecurity.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Click any project to inspect the full architecture, role breakdown, key features, and
            live interactive simulation.
          </p>
        </motion.div>

        {/* Asymmetrical Project Showcase Cards */}
        <div className="mt-12 space-y-10">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-zinc-900/12 bg-white transition-all duration-300 hover:border-zinc-900/30 hover:shadow-[0_24px_60px_-24px_rgba(14,14,16,0.16)] lg:grid-cols-12"
              >
                {/* Interactive Preview Pane */}
                <div
                  className={`flex flex-col justify-between bg-[#F2F2EE] p-6 md:p-8 lg:col-span-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between text-xs text-zinc-500">
                    <span className="font-mono font-medium text-[#FF5416]">
                      Project {project.index}
                    </span>
                    <span>
                      {project.typeLabel} · {project.year}
                    </span>
                  </div>

                  <div className="flex-1 transition-transform duration-300 group-hover:scale-[1.01]">
                    {project.id === 'qr-attendance' ? (
                      <QrAttendancePreview compact />
                    ) : (
                      <SocFirewallPreview compact />
                    )}
                  </div>
                </div>

                {/* Editorial Case-Study Summary */}
                <div
                  className={`flex flex-col justify-between p-7 md:p-10 lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h3
                      style={{ textWrap: 'balance' }}
                      className="mt-3 text-2xl font-bold tracking-tight text-[#0E0E10] md:text-3xl"
                    >
                      {project.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-600 md:text-base">
                      {project.shortDescription}
                    </p>

                    {/* Key Highlights */}
                    <ul className="mt-6 space-y-2.5 border-t border-zinc-900/8 pt-5">
                      {project.features.slice(0, 3).map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-700">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5416]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Unboxed Technology Stack Line */}
                    <div className="mt-6 text-xs font-medium text-zinc-500">
                      <span className="text-[#0E0E10] font-semibold">Stack: </span>
                      {project.technologies.join(' · ')}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-900/10 pt-6">
                    <motion.button
                      type="button"
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                      onClick={() => openCaseStudy(project)}
                      className="group/btn inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0E0E10] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#FF5416] transition-colors duration-200 whitespace-nowrap shrink-0"
                    >
                      <span>Open Case Study</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </motion.button>

                    <span className="text-xs text-zinc-500">
                      Source walkthrough on request
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Expanded Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-zinc-900/12 bg-[#F8F8F6] p-6 shadow-2xl md:p-10"
            >
              {/* Modal Top Bar */}
              <div className="flex items-start justify-between gap-4 border-b border-zinc-900/10 pb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                    <span className="font-mono text-[#FF5416]">
                      Case Study {selectedProject.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.typeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.year}</span>
                  </div>
                  <h3
                    id="case-study-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#0E0E10] md:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study modal"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-900/15 bg-white text-[#0E0E10] hover:bg-[#0E0E10] hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal View Switcher Tabs with animated layoutId pill */}
              <div className="mt-6 flex items-center gap-1 rounded-xl bg-zinc-200/70 p-1 w-fit">
                <button
                  type="button"
                  onClick={() => setModalTab('overview')}
                  className={`relative inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    modalTab === 'overview' ? 'text-[#0E0E10]' : 'text-zinc-600 hover:text-[#0E0E10]'
                  }`}
                >
                  {modalTab === 'overview' && (
                    <motion.span
                      layoutId="modal-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-sm"
                    />
                  )}
                  <Layers className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">Overview &amp; Architecture</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab('interactive')}
                  className={`relative inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    modalTab === 'interactive'
                      ? 'text-[#0E0E10]'
                      : 'text-zinc-600 hover:text-[#0E0E10]'
                  }`}
                >
                  {modalTab === 'interactive' && (
                    <motion.span
                      layoutId="modal-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-sm"
                    />
                  )}
                  <Terminal className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">Interactive Preview</span>
                </button>
              </div>

              <AnimatePresence mode="wait">
                {modalTab === 'overview' ? (
                  <motion.div
                    key="overview"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="mt-7 space-y-8"
                  >
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <h4 className="text-xs font-semibold tracking-wide text-zinc-500">
                          Problem Context
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                          {selectedProject.problemStatement}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold tracking-wide text-zinc-500">
                          My Role &amp; Contribution
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                          <strong className="font-semibold text-[#0E0E10]">
                            {selectedProject.role}:
                          </strong>{' '}
                          {selectedProject.contribution}
                        </p>
                      </div>
                    </div>

                    {/* Architecture Flow */}
                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-zinc-500">
                        System Architecture
                      </h4>
                      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
                        {selectedProject.architectureSteps.map((arch, idx) => (
                          <motion.div
                            key={arch.step}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25, delay: idx * 0.06 }}
                            className="rounded-2xl border border-zinc-900/10 bg-white p-5"
                          >
                            <div className="font-mono text-xs font-semibold text-[#FF5416]">
                              {arch.step}
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                              {arch.detail}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Full Feature List */}
                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-zinc-500">
                        Implemented Capabilities
                      </h4>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {selectedProject.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 rounded-xl border border-zinc-900/8 bg-white p-3.5 text-sm text-zinc-700"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5416]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="interactive"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="mt-7 space-y-4"
                  >
                    <p className="text-xs text-zinc-600">{selectedProject.availabilityNote}</p>
                    <div className="min-h-[300px]">
                      {selectedProject.id === 'qr-attendance' ? (
                        <QrAttendancePreview />
                      ) : (
                        <SocFirewallPreview />
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Modal Footer CTA */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-900/10 pt-6">
                <div className="text-xs text-zinc-500">
                  <span className="font-semibold text-[#0E0E10]">Technologies: </span>
                  {selectedProject.technologies.join(' · ')}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#FF5416] px-5 py-2 text-xs font-semibold text-white hover:bg-[#E2440A] transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request Code Walkthrough</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
