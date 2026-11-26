import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MapPin, GraduationCap, Compass } from 'lucide-react';
import { ABOUT_CHAPTERS, PROFILE } from '../data/portfolioData';

export const About: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-zinc-900/10 bg-[#F8F8F6] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Index Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
              <span className="font-mono text-[#FF5416]">01.</span>
              <span>About Me</span>
            </div>

            <h2
              style={{ textWrap: 'balance' }}
              className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-[#0E0E10] md:text-4xl"
            >
              Bridging engineering fundamentals with{' '}
              <span className="font-serif font-medium italic text-[#FF5416]">
                thoughtful user experience.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-600">
              I am an Information Technology undergraduate focused on writing structured, maintainable
              code while designing digital interfaces that remain clear and effortless to navigate.
            </p>

            {/* Clean unboxed profile facts separated by hairline dividers */}
            <div className="mt-8 divide-y divide-zinc-900/10 border-y border-zinc-900/10 text-sm">
              <div className="flex items-center justify-between py-3.5">
                <span className="flex items-center gap-2 text-zinc-500">
                  <MapPin className="h-4 w-4 text-[#FF5416]" aria-hidden="true" />
                  Location
                </span>
                <span className="font-medium text-[#0E0E10]">{PROFILE.location}</span>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <span className="flex items-center gap-2 text-zinc-500">
                  <GraduationCap className="h-4 w-4 text-[#FF5416]" aria-hidden="true" />
                  Degree
                </span>
                <span className="font-medium text-[#0E0E10]">B.Sc. IT (2024 – 2027)</span>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <span className="flex items-center gap-2 text-zinc-500">
                  <Compass className="h-4 w-4 text-[#FF5416]" aria-hidden="true" />
                  Target Role
                </span>
                <span className="font-medium text-[#0E0E10]">Software Developer Intern</span>
              </div>
            </div>
          </motion.div>

          {/* Right Structured Chapters (Whitespace + Hairlines, no nested cards-in-cards) */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_CHAPTERS.map((chapter, idx) => (
              <motion.article
                key={chapter.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-zinc-900/12 pt-5"
              >
                <span className="font-mono text-xs font-medium text-[#FF5416]">
                  {chapter.index}
                </span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#0E0E10]">
                  {chapter.heading}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 md:text-[15px]">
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
