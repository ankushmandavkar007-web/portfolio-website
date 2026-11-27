import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Code2, Globe, Database, Cpu, ShieldCheck, Layers } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';

type FilterOption = 'all' | SkillGroup['filterKey'];

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & Data' },
  { id: 'cs-security', label: 'CS & Security' },
  { id: 'design-tools', label: 'UI/UX & Ops' },
];

const GROUP_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="h-5 w-5 text-[#FF5416]" aria-hidden="true" />,
  'web-technologies': <Globe className="h-5 w-5 text-[#FF5416]" aria-hidden="true" />,
  'frameworks-backend': <Database className="h-5 w-5 text-[#FF5416]" aria-hidden="true" />,
  'cs-fundamentals': <Cpu className="h-5 w-5 text-[#FF5416]" aria-hidden="true" />,
  'security-networking': <ShieldCheck className="h-5 w-5 text-[#FF5416]" aria-hidden="true" />,
  'design-collaboration': <Layers className="h-5 w-5 text-[#FF5416]" aria-hidden="true" />,
};

export const Skills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const shouldReduceMotion = useReducedMotion();

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.filterKey === activeFilter);

  return (
    <section id="skills" className="border-b border-zinc-900/10 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section Header + Interactive Filter Segmented Control */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
              <span className="font-mono text-[#FF5416]">02.</span>
              <span>Technical Stack</span>
            </div>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-3 text-3xl font-bold tracking-tight text-[#0E0E10] md:text-4xl"
            >
              Languages, web technologies &amp;{' '}
              <span className="font-serif font-medium italic text-[#FF5416]">
                engineering foundations.
              </span>
            </h2>
          </div>

          {/* Interactive Filter Tabs with spring-gliding active pill */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F3F3F0] p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative min-h-[38px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isSelected ? 'text-white' : 'text-zinc-600 hover:text-[#0E0E10]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-filter-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#0E0E10] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Skills Matrix Grid with whileInView reveal */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, idx) => (
              <motion.div
                key={group.id}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-900/10 bg-[#F8F8F6] p-7 transition-colors duration-200 hover:border-zinc-900/25 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(14,14,16,0.16)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-900/10 bg-white transition-transform duration-200 group-hover:scale-105">
                      {GROUP_ICONS[group.id]}
                    </div>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {group.items.length} skills
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0E0E10]">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">{group.context}</p>

                  {/* Unboxed skill rows with clear practical application */}
                  <ul className="mt-6 divide-y divide-zinc-900/8 border-t border-zinc-900/8">
                    {group.items.map((item) => (
                      <li key={item.name} className="py-3 transition-transform duration-150 group-hover:translate-x-0.5">
                        <div className="text-sm font-semibold text-[#0E0E10]">{item.name}</div>
                        <div className="mt-0.5 text-xs text-zinc-500">{item.application}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
