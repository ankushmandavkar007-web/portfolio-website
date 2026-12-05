import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { EDUCATION_TIMELINE, EXPERIENCE_TIMELINE } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 80%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="border-b border-[#E35A00]/20 bg-transparent py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        {/* Heading Split */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
        >
          <div className="rounded-3xl border border-[#E35A00]/25 bg-[#FDF7E7]/94 p-6 lg:col-span-4 lg:p-7">
            <div className="flex items-center gap-3 text-xs font-medium text-[#5C4534]">
              <span className="font-mono font-bold text-[#E35A00]">05.</span>
              <span>Education &amp; Experience</span>
            </div>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-3 text-2xl font-bold tracking-tight text-[#1F1610] md:text-3xl"
            >
              Academic milestones &amp;{' '}
              <span className="font-serif font-medium italic text-[#E35A00]">
                hands-on experience.
              </span>
            </h2>
          </div>
          <div aria-hidden="true" className="hidden lg:col-span-8 lg:block" />
        </motion.div>

        {/* Left Education | Open Center | Right Leadership & Experience */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Education */}
          <div className="lg:col-span-4">
            <motion.h3
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-[#E35A00]/30 pb-3 text-sm font-bold tracking-wide text-[#1F1610]"
            >
              Education
            </motion.h3>

            <div className="relative mt-6 pl-5">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-px bg-[#1F1610]/15"
              />
              <motion.div
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { scaleY: lineScaleY }}
                className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-[#FBA17E] via-[#F69100] to-[#E35A00]"
              />

              <div className="space-y-6">
                {EDUCATION_TIMELINE.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-2xl border border-[#E35A00]/25 bg-[#FDF7E7]/95 p-5 shadow-sm transition-colors duration-200 hover:border-[#E35A00]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold text-[#E35A00] tabular-nums">
                        {item.period}
                      </span>
                      {item.metric && (
                        <span className="rounded-full bg-[#FBA17E]/45 px-2.5 py-0.5 font-mono font-semibold text-[#1F1610] tabular-nums">
                          {item.metric}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2 text-base font-bold tracking-tight text-[#1F1610]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[#5C4534] sm:text-sm">
                      {item.organization}
                    </p>

                    <ul className="mt-3.5 space-y-1.5 border-t border-[#1F1610]/10 pt-3.5 text-xs text-[#4A372B] sm:text-sm">
                      {item.highlights.map((h) => (
                        <li key={h} className="leading-relaxed">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* CENTER CORRIDOR */}
          <div aria-hidden="true" className="hidden min-h-[420px] lg:col-span-4 lg:block" />

          {/* RIGHT COLUMN: Projects & Co-Curricular Leadership */}
          <div className="lg:col-span-4">
            <motion.h3
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-[#E35A00]/30 pb-3 text-sm font-bold tracking-wide text-[#1F1610]"
            >
              Projects &amp; Co-Curricular Leadership
            </motion.h3>

            <div className="relative mt-6 pl-5">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-px bg-[#1F1610]/15"
              />
              <motion.div
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { scaleY: lineScaleY }}
                className="absolute top-2 bottom-2 left-0 w-px origin-top bg-gradient-to-b from-[#FBA17E] via-[#F69100] to-[#E35A00]"
              />

              <div className="space-y-6">
                {EXPERIENCE_TIMELINE.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="rounded-2xl border border-[#E35A00]/25 bg-[#FDF7E7]/95 p-5 shadow-sm transition-colors duration-200 hover:border-[#E35A00]"
                  >
                    <span className="font-mono text-xs font-bold text-[#E35A00] tabular-nums">
                      {item.period}
                    </span>
                    <h4 className="mt-1.5 text-base font-bold tracking-tight text-[#1F1610]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[#5C4534] sm:text-sm">
                      {item.organization}
                    </p>

                    <ul className="mt-3.5 space-y-1.5 border-t border-[#1F1610]/10 pt-3.5 text-xs text-[#4A372B] sm:text-sm">
                      {item.highlights.map((h) => (
                        <li key={h} className="leading-relaxed">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
