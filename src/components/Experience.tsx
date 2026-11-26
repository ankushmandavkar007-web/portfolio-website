import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EDUCATION_TIMELINE, EXPERIENCE_TIMELINE } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="border-b border-zinc-900/10 bg-[#F8F8F6] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="max-w-2xl">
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
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Column 1: Education */}
          <div>
            <h3 className="border-b border-zinc-900/15 pb-3 text-sm font-bold tracking-wide text-[#0E0E10]">
              Education
            </h3>

            <div className="mt-6 space-y-8">
              {EDUCATION_TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-2xl border border-zinc-900/10 bg-white p-6 md:p-7"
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

          {/* Column 2: Projects, Leadership & Co-Curricular Experience */}
          <div>
            <h3 className="border-b border-zinc-900/15 pb-3 text-sm font-bold tracking-wide text-[#0E0E10]">
              Projects &amp; Co-Curricular Leadership
            </h3>

            <div className="mt-6 space-y-6">
              {EXPERIENCE_TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-2xl border border-zinc-900/10 bg-white p-6 md:p-7"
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
    </section>
  );
};
