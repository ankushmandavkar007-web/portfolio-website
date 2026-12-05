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
    <section id="projects" className="border-b border-[#E35A00]/20 bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        {/* Section Heading Split Left & Right */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8"
        >
          <div className="rounded-3xl border border-[#E35A00]/25 bg-[#FDF7E7]/94 p-6 lg:col-span-4 lg:p-7">
            <div className="flex items-center gap-3 text-xs font-medium text-[#5C4534]">
              <span className="font-mono font-bold text-[#E35A00]">03.</span>
              <span>Selected Projects</span>
            </div>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-3 text-2xl font-bold tracking-tight text-[#1F1610] md:text-3xl"
            >
              Practical systems built across{' '}
              <span className="font-serif font-medium italic text-[#E35A00]">
                web &amp; cybersecurity.
              </span>
            </h2>
          </div>

          <div aria-hidden="true" className="hidden lg:col-span-4 lg:block" />

          <div className="rounded-2xl border border-[#E35A00]/25 bg-[#FDF7E7]/94 p-5 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#4A372B]">
              Click any project to inspect the full architecture, role breakdown, key features, and
              live interactive simulation.
            </p>
          </div>
        </motion.div>

        {/* Projects Framing the Open Center Corridor */}
        <div className="mt-12 space-y-14">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
              >
                {/* Interactive Preview Pane */}
                <div
                  className={`flex flex-col justify-between rounded-3xl border border-[#E35A00]/25 bg-[#F8E9C2]/95 p-6 shadow-sm transition-all duration-300 group-hover:border-[#E35A00] group-hover:shadow-[0_24px_54px_-24px_rgba(227,90,0,0.25)] lg:col-span-4 ${
                    isReversed ? 'lg:order-3' : 'lg:order-1'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between text-xs text-[#5C4534]">
                    <span className="font-mono font-bold text-[#E35A00]">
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

                {/* Open Center Corridor */}
                <div aria-hidden="true" className="hidden lg:order-2 lg:col-span-4 lg:block" />

                {/* Editorial Case-Study Summary */}
                <div
                  className={`flex flex-col justify-between rounded-3xl border border-[#E35A00]/25 bg-[#FDF7E7]/95 p-7 shadow-sm transition-all duration-300 group-hover:border-[#E35A00] group-hover:shadow-[0_24px_54px_-24px_rgba(227,90,0,0.25)] lg:col-span-4 ${
                    isReversed ? 'lg:order-1' : 'lg:order-3'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C4534]">
                      <span className="rounded-full bg-[#FBA17E]/50 px-2.5 py-0.5 font-semibold text-[#1F1610]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h3
                      style={{ textWrap: 'balance' }}
                      className="mt-3 text-xl font-bold tracking-tight text-[#1F1610] md:text-2xl"
                    >
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#4A372B]">
                      {project.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#1F1610]/10 pt-4">
                      {project.features.slice(0, 3).map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-[#1F1610] sm:text-sm">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#E35A00]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 text-xs font-medium text-[#5C4534]">
                      <span className="font-semibold text-[#1F1610]">Stack: </span>
                      {project.technologies.join(' · ')}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1610]/10 pt-5">
                    <motion.button
                      type="button"
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                      onClick={() => openCaseStudy(project)}
                      className="group/btn inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E35A00] px-5 py-2.5 text-sm font-semibold text-[#FFFDF9] hover:bg-[#F69100] transition-colors duration-200 whitespace-nowrap shrink-0"
                    >
                      <span>Open Case Study</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </motion.button>

                    <span className="text-xs text-[#5C4534]">Walkthrough on request</span>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1610]/65 p-4 md:p-8"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#E35A00]/30 bg-[#FDF7E7] p-6 text-[#1F1610] shadow-2xl md:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E35A00]/20 pb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C4534]">
                    <span className="font-mono font-bold text-[#E35A00]">
                      Case Study {selectedProject.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.typeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.year}</span>
                  </div>
                  <h3
                    id="case-study-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#1F1610] md:text-3xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study modal"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E35A00]/30 bg-[#F8E9C2] text-[#1F1610] hover:border-[#E35A00] hover:bg-[#FBA17E]/50 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 flex w-fit items-center gap-1 rounded-xl border border-[#E35A00]/20 bg-[#F8E9C2] p-1">
                <button
                  type="button"
                  onClick={() => setModalTab('overview')}
                  className={`relative inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    modalTab === 'overview' ? 'text-[#FFFDF9]' : 'text-[#4A372B] hover:text-[#E35A00]'
                  }`}
                >
                  {modalTab === 'overview' && (
                    <motion.span
                      layoutId="modal-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#E35A00] shadow-sm"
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
                      ? 'text-[#FFFDF9]'
                      : 'text-[#4A372B] hover:text-[#E35A00]'
                  }`}
                >
                  {modalTab === 'interactive' && (
                    <motion.span
                      layoutId="modal-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#E35A00] shadow-sm"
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
                        <h4 className="text-xs font-semibold tracking-wide text-[#E35A00]">
                          Problem Context
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A372B]">
                          {selectedProject.problemStatement}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold tracking-wide text-[#E35A00]">
                          My Role &amp; Contribution
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#4A372B]">
                          <strong className="font-semibold text-[#1F1610]">
                            {selectedProject.role}:
                          </strong>{' '}
                          {selectedProject.contribution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-[#5C4534]">
                        System Architecture
                      </h4>
                      <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
                        {selectedProject.architectureSteps.map((arch, idx) => (
                          <motion.div
                            key={arch.step}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.25, delay: idx * 0.06 }}
                            className="rounded-2xl border border-[#E35A00]/20 bg-[#F8E9C2] p-5"
                          >
                            <div className="font-mono text-xs font-bold text-[#E35A00]">
                              {arch.step}
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-[#4A372B]">
                              {arch.detail}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold tracking-wide text-[#5C4534]">
                        Implemented Capabilities
                      </h4>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {selectedProject.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 rounded-xl border border-[#E35A00]/20 bg-[#F8E9C2]/70 p-3.5 text-sm text-[#1F1610]"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#E35A00]"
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
                    <p className="text-xs text-[#5C4534]">{selectedProject.availabilityNote}</p>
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

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E35A00]/20 pt-6">
                <div className="text-xs text-[#5C4534]">
                  <span className="font-semibold text-[#1F1610]">Technologies: </span>
                  {selectedProject.technologies.join(' · ')}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#E35A00] px-5 py-2 text-xs font-semibold text-[#FFFDF9] hover:bg-[#F69100] transition-colors whitespace-nowrap shrink-0"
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
