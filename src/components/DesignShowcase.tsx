import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Eye, LayoutGrid, Smartphone, Monitor } from 'lucide-react';

type DesignTabId = 'qr-flow' | 'soc-hierarchy' | 'design-system';

const DESIGN_TABS: {
  id: DesignTabId;
  index: string;
  title: string;
  focus: string;
  description: string;
  principles: string[];
}[] = [
  {
    id: 'qr-flow',
    index: '01',
    title: 'Student QR Check-In Flow',
    focus: 'Mobile-First Usability & Low-Friction Forms',
    description:
      'Designed to cut classroom attendance friction from minutes to seconds. Large scan targets, clear session feedback, and instant confirmation states reduce student drop-off.',
    principles: ['44px+ touch targets', 'High-contrast scan confirmation', 'Single-screen auth flow'],
  },
  {
    id: 'soc-hierarchy',
    index: '02',
    title: 'SOC Firewall Console Layout',
    focus: 'Visual Triage & Information Density',
    description:
      'In security monitoring, visual noise delays decisions. Typography pairs tabular port/IP columns with unmistakable ALLOW/BLOCK indicators paired with explicit text labels.',
    principles: ['Tabular monospace alignment', 'Icon + label status pairing', 'Zero decorative clutter'],
  },
  {
    id: 'design-system',
    index: '03',
    title: 'Editorial Portfolio System',
    focus: '60-30-10 Color Discipline & Type Pairing',
    description:
      'This portfolio itself demonstrates my front-end UI system: balancing Bricolage Grotesque for structured clarity, Playfair Display for editorial warmth, and disciplined Signal Orange accents.',
    principles: ['60% alabaster neutral canvas', '30% hairline structure', '10% Signal Orange focal cues'],
  },
];

export const DesignShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DesignTabId>('qr-flow');
  const [wireframeMode, setWireframeMode] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const shouldReduceMotion = useReducedMotion();

  const current = DESIGN_TABS.find((t) => t.id === activeTab) || DESIGN_TABS[0];

  return (
    <section id="design" className="border-b border-zinc-900/10 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header & Interactive Controls */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
              <span className="font-mono text-[#FF5416]">04.</span>
              <span>UI/UX &amp; Design Craft</span>
            </div>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-3 text-3xl font-bold tracking-tight text-[#0E0E10] md:text-4xl"
            >
              Interface architecture from{' '}
              <span className="font-serif font-medium italic text-[#FF5416]">
                wireframe to visual polish.
              </span>
            </h2>
          </div>

          {/* Wireframe Toggle & Viewport Switcher with spring layoutId pills */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-xl bg-[#F3F3F0] p-1">
              <button
                type="button"
                onClick={() => setWireframeMode(false)}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  !wireframeMode ? 'text-white' : 'text-zinc-600 hover:text-[#0E0E10]'
                }`}
              >
                {!wireframeMode && (
                  <motion.span
                    layoutId="design-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#0E0E10] shadow-sm"
                  />
                )}
                <Eye className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">Visual UI</span>
              </button>
              <button
                type="button"
                onClick={() => setWireframeMode(true)}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  wireframeMode ? 'text-white' : 'text-zinc-600 hover:text-[#0E0E10]'
                }`}
              >
                {wireframeMode && (
                  <motion.span
                    layoutId="design-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#0E0E10] shadow-sm"
                  />
                )}
                <LayoutGrid className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">Wireframe</span>
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-1 rounded-xl bg-[#F3F3F0] p-1">
              <button
                type="button"
                aria-label="Desktop specimen view"
                onClick={() => setViewportMode('desktop')}
                className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                  viewportMode === 'desktop'
                    ? 'text-[#0E0E10]'
                    : 'text-zinc-500 hover:text-[#0E0E10]'
                }`}
              >
                {viewportMode === 'desktop' && (
                  <motion.span
                    layoutId="design-viewport-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-sm"
                  />
                )}
                <Monitor className="relative z-10 h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Mobile specimen view"
                onClick={() => setViewportMode('mobile')}
                className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                  viewportMode === 'mobile'
                    ? 'text-[#0E0E10]'
                    : 'text-zinc-500 hover:text-[#0E0E10]'
                }`}
              >
                {viewportMode === 'mobile' && (
                  <motion.span
                    layoutId="design-viewport-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-sm"
                  />
                )}
                <Smartphone className="relative z-10 h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* 12-Column Interactive Design Studio */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Tab Selectors */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {DESIGN_TABS.map((tab, idx) => {
              const isSelected = tab.id === activeTab;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-2xl border p-6 text-left transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#0E0E10] bg-[#F8F8F6] shadow-sm'
                      : 'border-zinc-900/10 bg-white hover:border-zinc-900/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected ? 'text-[#FF5416]' : 'text-zinc-400'
                      }`}
                    >
                      {tab.index}
                    </span>
                    <span className="text-xs text-zinc-500">{tab.focus}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-[#0E0E10]">
                    {tab.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{tab.description}</p>

                  {isSelected && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-900/10 pt-3 text-xs font-medium text-[#0E0E10]"
                    >
                      {tab.principles.map((p, i) => (
                        <React.Fragment key={p}>
                          <span>{p}</span>
                          {i < tab.principles.length - 1 && (
                            <span aria-hidden="true" className="text-[#FF5416]">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Right Live UI Specimen Canvas */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center rounded-3xl border border-zinc-900/10 bg-[#F4F4F0] p-6 md:p-10 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${current.id}-${wireframeMode}-${viewportMode}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className={`w-full transition-all duration-300 ${
                  viewportMode === 'mobile' ? 'max-w-[330px]' : 'max-w-2xl'
                }`}
              >
                {current.id === 'qr-flow' && (
                  <div
                    className={`rounded-2xl border p-6 transition-colors ${
                      wireframeMode
                        ? 'border-dashed border-zinc-400 bg-white font-mono text-zinc-500'
                        : 'border-zinc-900/12 bg-white shadow-[0_18px_40px_-20px_rgba(14,14,16,0.16)]'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
                      <div>
                        <div className="text-xs text-zinc-400">
                          {wireframeMode ? '[HEADER: MODULE_TITLE]' : 'Student Check-In'}
                        </div>
                        <div className="text-base font-bold text-[#0E0E10]">
                          {wireframeMode ? 'QR_ATTENDANCE_FLOW' : 'B.Sc. IT · Lecture #14'}
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          wireframeMode ? 'text-zinc-500' : 'text-[#FF5416]'
                        }`}
                      >
                        {wireframeMode ? '[STATUS]' : 'Session Active'}
                      </span>
                    </div>

                    <div
                      className={`mt-5 grid gap-5 ${
                        viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      <div
                        className={`flex flex-col items-center justify-center rounded-xl border p-6 ${
                          wireframeMode
                            ? 'border-dashed border-zinc-400 bg-zinc-50'
                            : 'border-zinc-900/10 bg-[#F8F8F6]'
                        }`}
                      >
                        <div
                          className={`flex h-28 w-28 items-center justify-center rounded-xl border ${
                            wireframeMode
                              ? 'border-dashed border-zinc-400 text-xs'
                              : 'border-zinc-900/15 bg-white font-mono text-xs font-bold text-[#0E0E10]'
                          }`}
                        >
                          {wireframeMode ? '[QR_VIEWPORT]' : 'QR MATRIX'}
                        </div>
                        <span className="mt-3 text-xs text-zinc-500">
                          {wireframeMode ? '[LABEL: SCAN_PROMPT]' : 'Align camera within frame'}
                        </span>
                      </div>

                      <div className="flex flex-col justify-between space-y-3">
                        <div
                          className={`rounded-xl border p-3.5 ${
                            wireframeMode ? 'border-dashed border-zinc-400' : 'border-zinc-200'
                          }`}
                        >
                          <div className="text-[11px] text-zinc-400">Student ID</div>
                          <div className="mt-1 text-sm font-semibold text-[#0E0E10]">
                            {wireframeMode ? '[INPUT: ROLL_NO]' : 'IT-2024-041'}
                          </div>
                        </div>
                        <div
                          className={`rounded-xl border p-3.5 ${
                            wireframeMode ? 'border-dashed border-zinc-400' : 'border-zinc-200'
                          }`}
                        >
                          <div className="text-[11px] text-zinc-400">Verification</div>
                          <div className="mt-1 text-sm font-semibold text-[#0E0E10]">
                            {wireframeMode ? '[OUTPUT: DB_COMMIT]' : 'SQLite Timestamp Logged'}
                          </div>
                        </div>
                        <div
                          className={`rounded-xl py-3 text-center text-xs font-semibold ${
                            wireframeMode
                              ? 'border border-dashed border-zinc-500 text-zinc-600'
                              : 'bg-[#FF5416] text-white'
                          }`}
                        >
                          {wireframeMode ? '[PRIMARY_CTA: SUBMIT]' : 'Confirm Attendance'}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {current.id === 'soc-hierarchy' && (
                  <div
                    className={`rounded-2xl border p-6 transition-colors ${
                      wireframeMode
                        ? 'border-dashed border-zinc-400 bg-white font-mono text-zinc-600'
                        : 'border-zinc-800 bg-[#0E0E10] text-zinc-100 shadow-xl'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-current/15 pb-4">
                      <span className="text-sm font-bold">
                        {wireframeMode ? '[CONSOLE: SOC_TRAFFIC_VIEW]' : 'SOC Traffic & Policy Hierarchy'}
                      </span>
                      <span className="font-mono text-xs opacity-70">
                        {wireframeMode ? '[MODE: WIREFRAME]' : 'Rule Engine'}
                      </span>
                    </div>
                    <div className="mt-4 space-y-3">
                      {[
                        { port: '443 / HTTPS', dir: 'Inbound', policy: 'ALLOW' },
                        { port: '22 / SSH', dir: 'Inbound', policy: 'RESTRICT' },
                        { port: '23 / Telnet', dir: 'Inbound', policy: 'BLOCK' },
                      ].map((row) => (
                        <div
                          key={row.port}
                          className={`flex items-center justify-between rounded-xl border px-4 py-3 text-xs ${
                            wireframeMode
                              ? 'border-dashed border-zinc-300 bg-zinc-50'
                              : 'border-zinc-800 bg-zinc-900'
                          }`}
                        >
                          <span className="font-mono tabular-nums">
                            {wireframeMode ? `[PORT: ${row.port}]` : row.port}
                          </span>
                          <span className="opacity-70">{row.dir}</span>
                          <span
                            className={`font-mono font-semibold ${
                              wireframeMode
                                ? 'text-zinc-600'
                                : row.policy === 'BLOCK'
                                  ? 'text-[#FF5416]'
                                  : 'text-emerald-400'
                            }`}
                          >
                            {row.policy}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {current.id === 'design-system' && (
                  <div
                    className={`rounded-2xl border p-6 ${
                      wireframeMode
                        ? 'border-dashed border-zinc-400 bg-white font-mono text-zinc-600'
                        : 'border-zinc-900/12 bg-white shadow-sm'
                    }`}
                  >
                    <div className="text-xs text-zinc-400">
                      {wireframeMode ? '[SPEC: TYPOGRAPHY & COLOR TOKENS]' : 'Visual Language & Tokens'}
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-zinc-900/10 bg-[#F8F8F6] p-3">
                        <div className="h-8 rounded-md border border-zinc-900/10 bg-[#F8F8F6]" />
                        <div className="mt-2 font-mono text-[11px] font-semibold">60% #F8F8F6</div>
                      </div>
                      <div className="rounded-xl border border-zinc-900/10 bg-[#0E0E10] p-3 text-white">
                        <div className="h-8 rounded-md bg-zinc-800" />
                        <div className="mt-2 font-mono text-[11px] font-semibold">30% #0E0E10</div>
                      </div>
                      <div className="rounded-xl border border-zinc-900/10 bg-[#FF5416] p-3 text-white">
                        <div className="h-8 rounded-md bg-white/20" />
                        <div className="mt-2 font-mono text-[11px] font-semibold">10% #FF5416</div>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-zinc-200 pt-4">
                      <div className="text-xl font-bold tracking-tight text-[#0E0E10]">
                        Bricolage Grotesque ·{' '}
                        <span className="font-serif font-medium italic text-[#FF5416]">
                          Playfair Display
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-xs text-zinc-500 tabular-nums">
                        JetBrains Mono · 0123456789 · Tabular Alignment
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
