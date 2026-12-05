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
    focus: 'Warm Sand Canvas & Sunset Accents',
    description:
      'Built on a Warm Sand (#F1D694) backdrop with Bricolage Grotesque for structured clarity, Playfair Display for warmth, and Coral Peach, Marigold & Burnt Orange highlights.',
    principles: ['Warm Sand #F1D694', 'Burnt Orange #E35A00', 'Espresso #1F1610 ink'],
  },
];

export const DesignShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DesignTabId>('qr-flow');
  const [wireframeMode, setWireframeMode] = useState(false);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const shouldReduceMotion = useReducedMotion();

  const current = DESIGN_TABS.find((t) => t.id === activeTab) || DESIGN_TABS[0];

  return (
    <section id="design" className="border-b border-[#E35A00]/20 bg-transparent py-20 lg:py-28">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        {/* Top Split Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
        >
          <div className="rounded-3xl border border-[#E35A00]/25 bg-[#FDF7E7]/94 p-6 lg:col-span-4 lg:p-7">
            <div className="flex items-center gap-3 text-xs font-medium text-[#5C4534]">
              <span className="font-mono font-bold text-[#E35A00]">04.</span>
              <span>UI/UX &amp; Design Craft</span>
            </div>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-3 text-2xl font-bold tracking-tight text-[#1F1610] md:text-3xl"
            >
              Interface architecture from{' '}
              <span className="font-serif font-medium italic text-[#E35A00]">
                wireframe to visual polish.
              </span>
            </h2>
          </div>

          <div aria-hidden="true" className="hidden lg:col-span-4 lg:block" />

          <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
            <div className="flex items-center gap-1 rounded-xl border border-[#E35A00]/25 bg-[#FDF7E7]/95 p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setWireframeMode(false)}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  !wireframeMode ? 'text-[#FFFDF9]' : 'text-[#4A372B] hover:text-[#E35A00]'
                }`}
              >
                {!wireframeMode && (
                  <motion.span
                    layoutId="design-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#E35A00] shadow-sm"
                  />
                )}
                <Eye className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">Visual UI</span>
              </button>
              <button
                type="button"
                onClick={() => setWireframeMode(true)}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  wireframeMode ? 'text-[#FFFDF9]' : 'text-[#4A372B] hover:text-[#E35A00]'
                }`}
              >
                {wireframeMode && (
                  <motion.span
                    layoutId="design-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#E35A00] shadow-sm"
                  />
                )}
                <LayoutGrid className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">Wireframe</span>
              </button>
            </div>

            <div className="hidden items-center gap-1 rounded-xl border border-[#E35A00]/25 bg-[#FDF7E7]/95 p-1 shadow-sm sm:flex">
              <button
                type="button"
                aria-label="Desktop specimen view"
                onClick={() => setViewportMode('desktop')}
                className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                  viewportMode === 'desktop'
                    ? 'text-[#1F1610]'
                    : 'text-[#5C4534] hover:text-[#E35A00]'
                }`}
              >
                {viewportMode === 'desktop' && (
                  <motion.span
                    layoutId="design-viewport-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#FBA17E]"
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
                    ? 'text-[#1F1610]'
                    : 'text-[#5C4534] hover:text-[#E35A00]'
                }`}
              >
                {viewportMode === 'mobile' && (
                  <motion.span
                    layoutId="design-viewport-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#FBA17E]"
                  />
                )}
                <Smartphone className="relative z-10 h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Left Tab Cards | Open Center Corridor | Right Live Specimen Canvas */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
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
                  className={`rounded-2xl border p-5 text-left transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#E35A00] bg-[#FBA17E]/45 shadow-sm'
                      : 'border-[#E35A00]/20 bg-[#FDF7E7]/94 hover:border-[#E35A00]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected ? 'text-[#E35A00]' : 'text-[#5C4534]'
                      }`}
                    >
                      {tab.index}
                    </span>
                    <span className="text-[11px] font-medium text-[#5C4534]">{tab.focus}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold tracking-tight text-[#1F1610]">
                    {tab.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A372B] sm:text-sm">
                    {tab.description}
                  </p>

                  {isSelected && (
                    <motion.div
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-[#E35A00]/20 pt-3 text-[11px] font-semibold text-[#1F1610]"
                    >
                      {tab.principles.map((p, i) => (
                        <React.Fragment key={p}>
                          <span>{p}</span>
                          {i < tab.principles.length - 1 && (
                            <span aria-hidden="true" className="text-[#E35A00]">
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

          <div aria-hidden="true" className="hidden min-h-[420px] lg:col-span-4 lg:block" />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center rounded-3xl border border-[#E35A00]/25 bg-[#F8E9C2]/95 p-5 shadow-sm md:p-7 lg:col-span-4"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${current.id}-${wireframeMode}-${viewportMode}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.985 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className={`w-full transition-all duration-300 ${
                  viewportMode === 'mobile' ? 'max-w-[300px]' : 'max-w-full'
                }`}
              >
                {current.id === 'qr-flow' && (
                  <div
                    className={`rounded-2xl border p-5 transition-colors ${
                      wireframeMode
                        ? 'border-dashed border-[#E35A00]/60 bg-[#FDF7E7] font-mono text-[#4A372B]'
                        : 'border-[#E35A00]/25 bg-[#FDF7E7] shadow-lg'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-[#E35A00]/15 pb-3.5">
                      <div>
                        <div className="text-[11px] text-[#5C4534]">
                          {wireframeMode ? '[HEADER: MODULE]' : 'Student Check-In'}
                        </div>
                        <div className="text-sm font-bold text-[#1F1610]">
                          {wireframeMode ? 'QR_ATTENDANCE' : 'B.Sc. IT · Lecture #14'}
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          wireframeMode
                            ? 'text-[#5C4534]'
                            : 'bg-[#F69100]/20 text-[#E35A00]'
                        }`}
                      >
                        {wireframeMode ? '[STATUS]' : 'Active'}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div
                        className={`flex flex-col items-center justify-center rounded-xl border p-5 ${
                          wireframeMode
                            ? 'border-dashed border-[#E35A00]/50 bg-[#F8E9C2]'
                            : 'border-[#E35A00]/20 bg-[#F8E9C2]'
                        }`}
                      >
                        <div
                          className={`flex h-24 w-24 items-center justify-center rounded-xl border ${
                            wireframeMode
                              ? 'border-dashed border-[#E35A00]/60 text-[11px]'
                              : 'border-[#E35A00] bg-[#FFFDF9] font-mono text-xs font-bold text-[#1F1610]'
                          }`}
                        >
                          {wireframeMode ? '[QR_BOX]' : 'QR MATRIX'}
                        </div>
                        <span className="mt-2.5 text-xs text-[#5C4534]">
                          {wireframeMode ? '[SCAN_PROMPT]' : 'Align camera within frame'}
                        </span>
                      </div>

                      <div
                        className={`rounded-xl border p-3 ${
                          wireframeMode
                            ? 'border-dashed border-[#E35A00]/50'
                            : 'border-[#E35A00]/20 bg-[#F8E9C2]/70'
                        }`}
                      >
                        <div className="text-[11px] text-[#5C4534]">Verification</div>
                        <div className="mt-0.5 text-xs font-semibold text-[#1F1610]">
                          {wireframeMode ? '[DB_COMMIT]' : 'IT-2024-041 · SQLite Logged'}
                        </div>
                      </div>

                      <div
                        className={`rounded-xl py-2.5 text-center text-xs font-semibold ${
                          wireframeMode
                            ? 'border border-dashed border-[#E35A00]/60 text-[#4A372B]'
                            : 'bg-[#E35A00] text-[#FFFDF9]'
                        }`}
                      >
                        {wireframeMode ? '[CTA: SUBMIT]' : 'Confirm Attendance'}
                      </div>
                    </div>
                  </div>
                )}

                {current.id === 'soc-hierarchy' && (
                  <div
                    className={`rounded-2xl border p-5 transition-colors ${
                      wireframeMode
                        ? 'border-dashed border-[#E35A00]/60 bg-[#FDF7E7] font-mono text-[#4A372B]'
                        : 'border-[#E35A00]/35 bg-[#1F1610] text-[#FFFDF9] shadow-lg'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-[#F1D694]/20 pb-3.5">
                      <span className="text-xs font-bold sm:text-sm">
                        {wireframeMode ? '[SOC_TRAFFIC_VIEW]' : 'SOC Traffic & Policy'}
                      </span>
                      <span className="font-mono text-[11px] text-[#FBA17E]">
                        {wireframeMode ? '[WIREFRAME]' : 'Rule Engine'}
                      </span>
                    </div>
                    <div className="mt-4 space-y-2.5">
                      {[
                        { port: '443 / HTTPS', dir: 'Inbound', policy: 'ALLOW' },
                        { port: '22 / SSH', dir: 'Inbound', policy: 'RESTRICT' },
                        { port: '23 / Telnet', dir: 'Inbound', policy: 'BLOCK' },
                      ].map((row) => (
                        <div
                          key={row.port}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs ${
                            wireframeMode
                              ? 'border-dashed border-[#E35A00]/45 bg-[#F8E9C2]'
                              : 'border-[#F1D694]/15 bg-[#2A1E16]'
                          }`}
                        >
                          <span className="font-mono tabular-nums">
                            {wireframeMode ? `[${row.port}]` : row.port}
                          </span>
                          <span className="opacity-70">{row.dir}</span>
                          <span
                            className={`font-mono font-semibold ${
                              wireframeMode
                                ? 'text-[#4A372B]'
                                : row.policy === 'BLOCK'
                                  ? 'text-[#E35A00]'
                                  : row.policy === 'RESTRICT'
                                    ? 'text-[#F69100]'
                                    : 'text-[#F1D694]'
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
                    className={`rounded-2xl border p-5 ${
                      wireframeMode
                        ? 'border-dashed border-[#E35A00]/60 bg-[#FDF7E7] font-mono text-[#4A372B]'
                        : 'border-[#E35A00]/25 bg-[#FDF7E7] shadow-lg'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#5C4534]">
                      {wireframeMode ? '[TOKENS]' : 'Warm Sunset Color System'}
                    </div>
                    <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      <div className="rounded-xl border border-[#E35A00]/20 bg-[#FFFDF9] p-2">
                        <div className="h-7 rounded-md bg-[#FBA17E]" />
                        <div className="mt-1.5 font-mono text-[10px] font-semibold text-[#1F1610]">#FBA17E</div>
                      </div>
                      <div className="rounded-xl border border-[#E35A00]/20 bg-[#FFFDF9] p-2">
                        <div className="h-7 rounded-md bg-[#F1D694]" />
                        <div className="mt-1.5 font-mono text-[10px] font-semibold text-[#1F1610]">#F1D694</div>
                      </div>
                      <div className="rounded-xl border border-[#E35A00]/20 bg-[#FFFDF9] p-2">
                        <div className="h-7 rounded-md bg-[#F69100]" />
                        <div className="mt-1.5 font-mono text-[10px] font-semibold text-[#1F1610]">#F69100</div>
                      </div>
                      <div className="rounded-xl border border-[#E35A00]/20 bg-[#FFFDF9] p-2">
                        <div className="h-7 rounded-md bg-[#E35A00]" />
                        <div className="mt-1.5 font-mono text-[10px] font-semibold text-[#E35A00]">#E35A00</div>
                      </div>
                    </div>

                    <div className="mt-4 border-t border-[#E35A00]/20 pt-3.5">
                      <div className="text-base font-bold tracking-tight text-[#1F1610]">
                        Bricolage Grotesque ·{' '}
                        <span className="font-serif font-medium italic text-[#E35A00]">
                          Playfair Display
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-[#5C4534] tabular-nums">
                        JetBrains Mono · #1F1610 &amp; #FFFDF9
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
