import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MapPin, GraduationCap, Compass } from 'lucide-react';
import { ABOUT_CHAPTERS, PROFILE } from '../data/portfolioData';

export const About: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-[#E35A00]/20 bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Editorial Index & Core Profile Facts */}
          <div className="rounded-3xl border border-[#E35A00]/25 bg-[#FDF7E7]/95 p-6 shadow-sm sm:p-8 lg:col-span-4">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 text-xs font-medium text-[#5C4534]"
            >
              <span className="font-mono font-bold text-[#E35A00]">01.</span>
              <span>About Me</span>
            </motion.div>

            <motion.h2
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              style={{ textWrap: 'balance' }}
              className="mt-4 text-2xl font-bold leading-[1.14] tracking-tight text-[#1F1610] md:text-3xl"
            >
              Bridging engineering fundamentals with{' '}
              <span className="font-serif font-medium italic text-[#E35A00]">
                thoughtful user experience.
              </span>
            </motion.h2>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-sm leading-relaxed text-[#4A372B] md:text-[15px]"
            >
              I am an Information Technology undergraduate focused on writing structured, maintainable
              code while designing digital interfaces that remain clear and effortless to navigate.
            </motion.p>

            {/* Profile facts separated by hairline dividers */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 divide-y divide-[#1F1610]/12 border-y border-[#1F1610]/12 text-xs sm:text-sm"
            >
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-between gap-2 py-3.5"
              >
                <span className="flex items-center gap-2 text-[#5C4534]">
                  <MapPin className="h-4 w-4 text-[#E35A00]" aria-hidden="true" />
                  Location
                </span>
                <span className="text-right font-semibold text-[#1F1610]">{PROFILE.location}</span>
              </motion.div>
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-between gap-2 py-3.5"
              >
                <span className="flex items-center gap-2 text-[#5C4534]">
                  <GraduationCap className="h-4 w-4 text-[#F69100]" aria-hidden="true" />
                  Degree
                </span>
                <span className="text-right font-semibold text-[#1F1610]">B.Sc. IT (2024 – 2027)</span>
              </motion.div>
              <motion.div
                whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-between gap-2 py-3.5"
              >
                <span className="flex items-center gap-2 text-[#5C4534]">
                  <Compass className="h-4 w-4 text-[#E35A00]" aria-hidden="true" />
                  Target Role
                </span>
                <span className="text-right font-semibold text-[#1F1610]">Software Developer Intern</span>
              </motion.div>
            </motion.div>
          </div>

          {/* CENTER CORRIDOR */}
          <div aria-hidden="true" className="hidden min-h-[420px] lg:col-span-4 lg:block" />

          {/* RIGHT COLUMN: Structured Chapters */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-4">
            {ABOUT_CHAPTERS.map((chapter, idx) => (
              <motion.article
                key={chapter.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative rounded-2xl border p-5 shadow-sm transition-colors duration-200 hover:border-[#E35A00] ${
                  idx === 0
                    ? 'border-[#E35A00]/30 bg-[#FBA17E]/45'
                    : 'border-[#E35A00]/20 bg-[#FDF7E7]/94'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#E35A00]">
                    {chapter.index}
                  </span>
                  <span className="h-px w-10 bg-[#E35A00]/30 transition-colors group-hover:bg-[#E35A00]" />
                </div>
                <h3 className="mt-2 text-base font-semibold tracking-tight text-[#1F1610]">
                  {chapter.heading}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A372B]">
                  {chapter.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
