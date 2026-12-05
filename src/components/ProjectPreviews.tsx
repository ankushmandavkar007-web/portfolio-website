import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { QrCode, CheckCircle2, ShieldAlert, ShieldCheck, RefreshCw } from 'lucide-react';

interface AttendanceRow {
  id: string;
  roll: string;
  student: string;
  time: string;
  method: string;
}

const INITIAL_ATTENDANCE: AttendanceRow[] = [
  { id: 'init-1', roll: 'IT-014', student: 'Rohan Kulkarni', time: '09:02 AM', method: 'QR Verified' },
  { id: 'init-2', roll: 'IT-027', student: 'Sneha Deshmukh', time: '09:03 AM', method: 'QR Verified' },
  { id: 'init-3', roll: 'IT-041', student: 'Ankush Mandavkar', time: '09:04 AM', method: 'QR Verified' },
];

export const QrAttendancePreview: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [rows, setRows] = useState<AttendanceRow[]>(INITIAL_ATTENDANCE);
  const [scanCount, setScanCount] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const handleSimulateScan = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (scanCount % 3) + 1;
    const sampleStudents = [
      { roll: 'IT-052', student: 'Priya Nair' },
      { roll: 'IT-063', student: 'Siddharth Rao' },
      { roll: 'IT-078', student: 'Tanvi Joshi' },
    ];
    const picked = sampleStudents[nextIndex - 1];
    const now = new Date();
    const formatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setRows((prev) => [
      {
        id: `scan-${scanCount + 1}`,
        roll: picked.roll,
        student: picked.student,
        time: formatted,
        method: 'QR Verified',
      },
      ...prev.slice(0, compact ? 2 : 4),
    ]);
    setScanCount((c) => c + 1);
  };

  return (
    <div className="flex flex-col gap-3.5 rounded-xl border border-[#E35A00]/25 bg-[#FDF7E7] p-4 text-left text-[#1F1610] shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E35A00]/15 pb-3">
        <div>
          <span className="block font-mono text-[11px] text-[#5C4534]">
            Interactive UI Preview · Flask + SQLite
          </span>
          <span className="text-sm font-bold text-[#1F1610]">
            QR Attendance Check-In Console
          </span>
        </div>
        <motion.button
          type="button"
          whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          onClick={handleSimulateScan}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#E35A00] px-3 py-1.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#F69100] transition-colors whitespace-nowrap shrink-0"
        >
          <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Simulate Scan</span>
        </motion.button>
      </div>

      <div className={compact ? 'flex flex-col gap-3' : 'grid grid-cols-1 gap-3 sm:grid-cols-12'}>
        <div
          className={
            compact
              ? 'flex items-center justify-between gap-3 rounded-lg border border-[#E35A00]/20 bg-[#F8E9C2] px-3.5 py-2.5'
              : 'flex flex-col items-center justify-center rounded-lg border border-[#E35A00]/20 bg-[#F8E9C2] p-3 sm:col-span-4'
          }
        >
          <motion.div
            key={scanCount}
            initial={shouldReduceMotion ? false : { scale: 0.9, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid shrink-0 grid-cols-4 gap-1 rounded border border-[#E35A00]/30 bg-[#FDF7E7] p-1.5"
          >
            {[1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1].map((cell, idx) => (
              <span
                key={idx}
                className={`h-2 w-2 rounded-[1px] ${
                  (cell + (scanCount % 2 === 1 && idx % 3 === 0 ? 1 : 0)) % 2 === 1
                    ? 'bg-[#1F1610]'
                    : 'bg-[#F1D694]'
                }`}
              />
            ))}
          </motion.div>

          {compact ? (
            <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-mono text-[11px] font-bold text-[#E35A00] tabular-nums">
                  TOKEN #{104 + scanCount}
                </div>
                <div className="truncate text-[11px] font-medium text-[#5C4534]">
                  Flask Session · Authenticated
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-[#FBA17E]/45 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1F1610]">
                READY
              </span>
            </div>
          ) : (
            <span className="mt-2 font-mono text-[10px] font-semibold text-[#E35A00] tabular-nums">
              TOKEN #{104 + scanCount}
            </span>
          )}
        </div>

        <div className={compact ? 'w-full' : 'sm:col-span-8'}>
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-[#5C4534]">
            <span>Recent SQLite Records</span>
            <span className="font-mono font-semibold text-[#E35A00] tabular-nums">
              {rows.length} logged
            </span>
          </div>
          <div className="divide-y divide-[#1F1610]/10 overflow-hidden rounded-lg border border-[#E35A00]/20 bg-[#FFFDF9]">
            <AnimatePresence initial={false}>
              {rows.slice(0, compact ? 3 : 4).map((row) => (
                <motion.div
                  key={row.id}
                  layout
                  initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-between px-2.5 py-2 text-xs"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-[#F69100]"
                      aria-hidden="true"
                    />
                    <span className="shrink-0 font-mono text-[11px] text-[#5C4534] tabular-nums whitespace-nowrap">
                      {row.roll}
                    </span>
                    <span className="truncate font-medium text-[#1F1610]">{row.student}</span>
                  </div>
                  <span className="ml-2 shrink-0 font-mono text-[11px] text-[#5C4534] tabular-nums whitespace-nowrap">
                    {row.time}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

interface FirewallRule {
  id: string;
  port: string;
  protocol: string;
  direction: 'Inbound' | 'Outbound';
  action: 'ALLOW' | 'BLOCK';
  note: string;
}

const INITIAL_RULES: FirewallRule[] = [
  {
    id: 'r1',
    port: '443',
    protocol: 'HTTPS',
    direction: 'Inbound',
    action: 'ALLOW',
    note: 'Encrypted web traffic',
  },
  {
    id: 'r2',
    port: '23',
    protocol: 'Telnet',
    direction: 'Inbound',
    action: 'BLOCK',
    note: 'Unencrypted legacy shell',
  },
  {
    id: 'r3',
    port: '4444',
    protocol: 'TCP',
    direction: 'Outbound',
    action: 'BLOCK',
    note: 'Suspicious reverse port',
  },
];

export const SocFirewallPreview: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [rules, setRules] = useState<FirewallRule[]>(INITIAL_RULES);
  const shouldReduceMotion = useReducedMotion();

  const toggleRule = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setRules((prev) =>
      prev.map((rule) =>
        rule.id === id
          ? { ...rule, action: rule.action === 'ALLOW' ? 'BLOCK' : 'ALLOW' }
          : rule
      )
    );
  };

  const resetRules = (e: React.MouseEvent) => {
    e.stopPropagation();
    setRules(INITIAL_RULES);
  };

  const blockedCount = rules.filter((r) => r.action === 'BLOCK').length;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E35A00]/30 bg-[#1F1610] p-4 text-left text-[#FFFDF9] shadow-sm">
      <div className="flex items-center justify-between border-b border-[#F1D694]/15 pb-3">
        <div>
          <span className="block font-mono text-[11px] text-[#FBA17E]">
            Interactive Simulation · SOC Policy Model
          </span>
          <span className="text-sm font-bold text-[#FFFDF9]">
            Firewall Rule &amp; Traffic Filter
          </span>
        </div>
        <motion.button
          type="button"
          whileTap={shouldReduceMotion ? undefined : { rotate: -90, scale: 0.95 }}
          onClick={resetRules}
          className="inline-flex items-center gap-1 rounded-lg border border-[#FBA17E]/30 bg-[#2E2118] px-2.5 py-1.5 text-xs font-medium text-[#F8E9C2] hover:border-[#F69100] transition-colors whitespace-nowrap shrink-0"
        >
          <RefreshCw className="h-3 w-3" aria-hidden="true" />
          <span>Reset</span>
        </motion.button>
      </div>

      <div className="mt-3 space-y-2">
        {rules.slice(0, compact ? 3 : 3).map((rule) => {
          const isBlocked = rule.action === 'BLOCK';
          return (
            <motion.div
              key={rule.id}
              layout
              className="flex items-center justify-between rounded-lg border border-[#F1D694]/15 bg-[#2A1E16] px-3 py-2 text-xs"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {isBlocked ? (
                  <ShieldAlert className="h-4 w-4 shrink-0 text-[#E35A00]" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#F1D694]" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#FFFDF9] tabular-nums">
                    <span>
                      {rule.protocol} :{rule.port}
                    </span>
                    <span className="text-[#FBA17E]/50">·</span>
                    <span className="text-[#F8E9C2]/80">{rule.direction}</span>
                  </div>
                  <div className="truncate text-[11px] text-[#FBA17E]/85">{rule.note}</div>
                </div>
              </div>

              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                onClick={(e) => toggleRule(e, rule.id)}
                className={`ml-2 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isBlocked
                    ? 'bg-[#E35A00] text-[#FFFDF9] hover:bg-[#F69100]'
                    : 'border border-[#F1D694]/45 bg-[#F1D694]/15 text-[#F1D694] hover:bg-[#F1D694]/25'
                }`}
              >
                {rule.action}
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#F8E9C2]/80 tabular-nums">
        <span>Active Policies: {rules.length}</span>
        <span className="text-[#FBA17E]">Filtered / Blocked: {blockedCount}</span>
      </div>
    </div>
  );
};
