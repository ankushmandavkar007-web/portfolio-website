import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Code2, Globe, Database, Cpu, ShieldCheck, Layers } from 'lucide-react';
import { SKILL_GROUPS, SkillGroup } from '../data/portfolioData';

type FilterOption = 'all' | SkillGroup['filterKey'];

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & Data' },
  { id: 'cs-security', label: 'CS & Security' },
  { id: 'design-tools', label: 'UI/UX & Ops' },
];

const GROUP_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="h-5 w-5 text-[#E35A00]" aria-hidden="true" />,
  'web-technologies': <Globe className="h-5 w-5 text-[#E35A00]" aria-hidden="true" />,
  'frameworks-backend': <Database className="h-5 w-5 text-[#E35A00]" aria-hidden="true" />,
  'cs-fundamentals': <Cpu className="h-5 w-5 text-[#E35A00]" aria-hidden="true" />,
  'security-networking': <ShieldCheck className="h-5 w-5 text-[#E35A00]" aria-hidden="true" />,
  'design-collaboration': <Layers className="h-5 w-5 text-[#E35A00]" aria-hidden="true" />,
};

export const Skills: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const shouldReduceMotion = useReducedMotion();

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.filterKey === activeFilter);

  const leftGroups = visibleGroups.filter((_, i) => i % 2 === 0);
  const rightGroups = visibleGroups.filter((_, i) => i % 2 === 1);

  const renderSkillCard = (group: SkillGroup, idx: number) => (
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
      className="group flex flex-col justify-between rounded-2xl border border-[#E35A00]/25 bg-[#FDF7E7]/95 p-6 shadow-sm transition-colors duration-200 hover:border-[#E35A00] hover:shadow-[0_18px_38px_-22px_rgba(227,90,0,0.28)]"
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E35A00]/25 bg-[#FBA17E]/45 transition-transform duration-200 group-hover:scale-105">
            {GROUP_ICONS[group.id]}
          </div>
          <span className="rounded-full bg-[#F8E9C2] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#1F1610] tabular-nums">
            {group.items.length} skills
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold tracking-tight text-[#1F1610]">{group.title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-[#5C4534]">{group.context}</p>

        <ul className="mt-5 divide-y divide-[#1F1610]/10 border-t border-[#1F1610]/10">
          {group.items.map((item) => (
            <li
              key={item.name}
              className="py-2.5 transition-transform duration-150 group-hover:translate-x-0.5"
            >
              <div className="text-sm font-semibold text-[#1F1610]">{item.name}</div>
              <div className="mt-0.5 text-xs text-[#5C4534]">{item.application}</div>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="border-b border-[#E35A00]/20 bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        {/* Top Row: Title on Left, Filter Tabs on Right, Open Center */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <div className="rounded-3xl border border-[#E35A00]/25 bg-[#FDF7E7]/94 p-6 lg:col-span-4 lg:p-7">
            <div className="flex items-center gap-3 text-xs font-medium text-[#5C4534]">
              <span className="font-mono font-bold text-[#E35A00]">02.</span>
              <span>Technical Stack</span>
            </div>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-3 text-2xl font-bold tracking-tight text-[#1F1610] md:text-3xl"
            >
              Languages, web technologies &amp;{' '}
              <span className="font-serif font-medium italic text-[#E35A00]">
                engineering foundations.
              </span>
            </h2>
          </div>

          <div aria-hidden="true" className="hidden lg:col-span-4 lg:block" />

          <div className="flex lg:col-span-4 lg:justify-end">
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E35A00]/25 bg-[#FDF7E7]/95 p-1.5 shadow-sm"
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
                    className={`relative min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isSelected ? 'text-[#FFFDF9]' : 'text-[#4A372B] hover:text-[#E35A00]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="skills-filter-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#E35A00] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Skills Matrix Split Left & Right */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <motion.div layout className="space-y-6 lg:col-span-4">
            <AnimatePresence mode="popLayout">
              {leftGroups.map((group, idx) => renderSkillCard(group, idx))}
            </AnimatePresence>
          </motion.div>

          <div aria-hidden="true" className="hidden min-h-[420px] lg:col-span-4 lg:block" />

          <motion.div layout className="space-y-6 lg:col-span-4">
            <AnimatePresence mode="popLayout">
              {rightGroups.map((group, idx) => renderSkillCard(group, idx))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
