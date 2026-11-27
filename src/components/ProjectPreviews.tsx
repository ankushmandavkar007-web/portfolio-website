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
    <div className="flex h-full flex-col justify-between rounded-xl border border-zinc-900/12 bg-white p-4 text-left shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-900/8 pb-3">
        <div>
          <span className="block font-mono text-[11px] text-zinc-400">
            Interactive UI Preview · Flask + SQLite
          </span>
          <span className="text-sm font-bold text-[#0E0E10]">
            QR Attendance Check-In Console
          </span>
        </div>
        <motion.button
          type="button"
          whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          onClick={handleSimulateScan}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF5416] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#E2440A] transition-colors whitespace-nowrap shrink-0"
        >
          <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Simulate Scan</span>
        </motion.button>
      </div>

      {/* Mini QR Token + Live SQLite Log */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-lg border border-zinc-900/8 bg-[#F8F8F6] p-3 sm:col-span-4">
          <motion.div
            key={scanCount}
            initial={shouldReduceMotion ? false : { scale: 0.9, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-4 gap-1 rounded bg-white p-2 border border-zinc-900/10"
          >
            {[1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1].map((cell, idx) => (
              <span
                key={idx}
                className={`h-2.5 w-2.5 rounded-[1px] ${
                  (cell + (scanCount % 2 === 1 && idx % 3 === 0 ? 1 : 0)) % 2 === 1
                    ? 'bg-[#0E0E10]'
                    : 'bg-zinc-200'
                }`}
              />
            ))}
          </motion.div>
          <span className="mt-2 font-mono text-[10px] text-zinc-500 tabular-nums">
            TOKEN #{104 + scanCount}
          </span>
        </div>

        <div className="sm:col-span-8">
          <div className="flex items-center justify-between text-[11px] font-medium text-zinc-500 mb-1.5">
            <span>Recent SQLite Records</span>
            <span className="font-mono tabular-nums">{rows.length} logged</span>
          </div>
          <div className="divide-y divide-zinc-900/6 overflow-hidden rounded-lg border border-zinc-900/8 bg-[#F8F8F6]/60">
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
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span className="font-mono text-[11px] text-zinc-500 tabular-nums">{row.roll}</span>
                    <span className="truncate font-medium text-[#0E0E10]">{row.student}</span>
                  </div>
                  <span className="ml-2 font-mono text-[11px] text-zinc-500 tabular-nums shrink-0">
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
    <div className="flex h-full flex-col justify-between rounded-xl border border-zinc-800 bg-[#141417] p-4 text-left text-zinc-100 shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <div>
          <span className="block font-mono text-[11px] text-zinc-400">
            Interactive Simulation · SOC Policy Model
          </span>
          <span className="text-sm font-bold text-white">
            Firewall Rule &amp; Traffic Filter
          </span>
        </div>
        <motion.button
          type="button"
          whileTap={shouldReduceMotion ? undefined : { rotate: -90, scale: 0.95 }}
          onClick={resetRules}
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0"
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
              className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {isBlocked ? (
                  <ShieldAlert className="h-4 w-4 shrink-0 text-[#FF5416]" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-200 tabular-nums">
                    <span>
                      {rule.protocol} :{rule.port}
                    </span>
                    <span className="text-zinc-500">·</span>
                    <span className="text-zinc-400">{rule.direction}</span>
                  </div>
                  <div className="truncate text-[11px] text-zinc-400">{rule.note}</div>
                </div>
              </div>

              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                onClick={(e) => toggleRule(e, rule.id)}
                className={`ml-2 rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isBlocked
                    ? 'bg-[#FF5416]/15 text-[#FF7A4D] border border-[#FF5416]/40 hover:bg-[#FF5416]/25'
                    : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35 hover:bg-emerald-500/25'
                }`}
              >
                {rule.action}
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-400 font-mono tabular-nums">
        <span>Active Policies: {rules.length}</span>
        <span>Filtered / Blocked: {blockedCount}</span>
      </div>
    </div>
  );
};
