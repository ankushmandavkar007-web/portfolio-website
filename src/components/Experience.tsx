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
      className="border-b border-zinc-900/10 bg-[#F8F8F6] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
            <span className="font-mono text-[#FF5416]">05.</span>
            <span>Education &amp; Experience</span>
          </div>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-3 text-3xl font-bold tracking-tight text-[#0E0E10] md:text-4xl"
          >
            Academic milestones &amp;{' '}
            <span className="font-serif font-medium italic text-[#FF5416]">
              hands-on experience.
            </span>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Column 1: Education */}
          <div>
            <motion.h3
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-zinc-900/15 pb-3 text-sm font-bold tracking-wide text-[#0E0E10]"
            >
              Education
            </motion.h3>

            <div className="relative mt-6 pl-6">
              {/* Scroll-driven vertical timeline rail */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-px bg-zinc-900/10"
              />
              <motion.div
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { scaleY: lineScaleY }}
                className="absolute top-2 bottom-2 left-0 w-px origin-top bg-[#FF5416]"
              />

              <div className="space-y-8">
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
                    className="rounded-2xl border border-zinc-900/10 bg-white p-6 transition-shadow duration-200 hover:shadow-[0_14px_34px_-18px_rgba(14,14,16,0.16)] md:p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-medium text-[#FF5416] tabular-nums">
                        {item.period}
                      </span>
                      {item.metric && (
                        <span className="font-mono font-medium text-zinc-600 tabular-nums">
                          {item.metric}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2.5 text-lg font-bold tracking-tight text-[#0E0E10]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-zinc-600">{item.organization}</p>

                    <ul className="mt-4 space-y-2 border-t border-zinc-900/8 pt-4 text-sm text-zinc-600">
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

          {/* Column 2: Projects, Leadership & Co-Curricular Experience */}
          <div>
            <motion.h3
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="border-b border-zinc-900/15 pb-3 text-sm font-bold tracking-wide text-[#0E0E10]"
            >
              Projects &amp; Co-Curricular Leadership
            </motion.h3>

            <div className="relative mt-6 pl-6">
              {/* Scroll-driven vertical timeline rail */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-0 w-px bg-zinc-900/10"
              />
              <motion.div
                aria-hidden="true"
                style={shouldReduceMotion ? undefined : { scaleY: lineScaleY }}
                className="absolute top-2 bottom-2 left-0 w-px origin-top bg-[#FF5416]"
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
                    className="rounded-2xl border border-zinc-900/10 bg-white p-6 transition-shadow duration-200 hover:shadow-[0_14px_34px_-18px_rgba(14,14,16,0.16)] md:p-7"
                  >
                    <span className="font-mono text-xs font-medium text-[#FF5416] tabular-nums">
                      {item.period}
                    </span>
                    <h4 className="mt-2 text-lg font-bold tracking-tight text-[#0E0E10]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-zinc-600">{item.organization}</p>

                    <ul className="mt-4 space-y-2 border-t border-zinc-900/8 pt-4 text-sm text-zinc-600">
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
