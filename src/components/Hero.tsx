import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { ArrowDownRight, Download, Eye, Mail } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticButton';

interface HeroProps {
  onOpenResumePreview: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumePreview }) => {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  // Subtle 3D tilt tracking for the right-hand visual composition
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const floatCardX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const floatCardY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const floatCardOppositeX = useTransform(smoothX, [-0.5, 0.5], [8, -8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F8F6] bg-architectural-grid pt-8 pb-0 md:pt-14"
    >
      {/* Subtle radial warmth inspired by reference 1 without muddy gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,84,22,0.12)_0%,rgba(255,84,22,0)_70%)]"
      />

      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Split-Screen Editorial + 3D Depth Hero */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography, Role Framing, Concise Bio & CTAs */}
          <div className="flex flex-col justify-between py-2 lg:col-span-7 lg:py-6">
            <div>
              {/* Clean unboxed editorial metadata kicker */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mb-6 flex flex-wrap items-center gap-2.5 text-sm font-medium text-zinc-600"
              >
                <span className="text-[#FF5416] font-semibold">B.Sc. IT Undergraduate</span>
                <span aria-hidden="true" className="text-zinc-300">
                  /
                </span>
                <span>University of Mumbai</span>
                <span aria-hidden="true" className="text-zinc-300">
                  ·
                </span>
                <span>Mumbai, India</span>
              </motion.div>

              {/* Prominent Name + Dual-Font Editorial Display Headline */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="mb-3 font-mono text-xs font-medium tracking-wider text-zinc-500">
                  {PROFILE.name}
                </p>
                <h1
                  style={{ textWrap: 'balance' }}
                  className="max-w-3xl text-[clamp(2.45rem,4.6vw,4.35rem)] font-bold leading-[1.03] tracking-tight text-[#0E0E10]"
                >
                  Software Engineer,{' '}
                  <span className="font-serif font-medium italic text-[#FF5416]">
                    Web Developer
                  </span>{' '}
                  &amp; UI/UX Designer.
                </h1>
              </motion.div>

              {/* Concise Resume-Derived Intro */}
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 md:text-lg"
              >
                {PROFILE.summary}
              </motion.p>
            </div>

            {/* Action Hierarchy */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF5416] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#E2440A] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-zinc-900/15 bg-white px-5 py-3 text-sm font-semibold text-[#0E0E10] hover:border-zinc-900/40 hover:bg-zinc-50 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#FF5416]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-[#0E0E10] hover:text-[#FF5416] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </a>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 text-xs font-medium text-zinc-500 underline decoration-zinc-300 underline-offset-4 hover:text-[#0E0E10] hover:decoration-[#FF5416] transition-colors whitespace-nowrap shrink-0"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Preview CV</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Asymmetric Portrait Showcase + Orange Ribbon + Floating Info Cards */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative flex min-h-[420px] items-center justify-center lg:col-span-5 lg:min-h-[540px]"
          >
            {/* Dynamic SVG Orbital Orange Ribbon Motif inspired by Reference 1 */}
            <svg
              aria-hidden="true"
              viewBox="0 0 560 560"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF7A2F" />
                  <stop offset="55%" stopColor="#FF5416" />
                  <stop offset="100%" stopColor="#D93D04" />
                </linearGradient>
              </defs>
              {/* Back orbital ring */}
              <motion.ellipse
                cx="280"
                cy="300"
                rx="235"
                ry="88"
                transform="rotate(-14 280 300)"
                fill="none"
                stroke="url(#ribbonGrad)"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray="1100"
                initial={shouldReduceMotion ? false : { strokeDashoffset: 1100, opacity: 0.2 }}
                animate={{ strokeDashoffset: 0, opacity: 0.9 }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Fine technical orbital hairline */}
              <ellipse
                cx="280"
                cy="275"
                rx="215"
                ry="190"
                transform="rotate(10 280 275)"
                fill="none"
                stroke="rgba(14,14,16,0.08)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            </svg>

            {/* 3D Interactive Portrait Frame */}
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotateX,
                      rotateY,
                      transformPerspective: 1000,
                    }
              }
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 h-[390px] w-full max-w-[350px] overflow-hidden rounded-[2rem] border border-zinc-900/12 bg-white shadow-[0_24px_60px_-20px_rgba(14,14,16,0.22)] sm:h-[440px] sm:max-w-[380px] lg:h-full lg:max-h-[520px]"
            >
              {!imgError ? (
                <img
                  src={PROFILE.photoUrl}
                  alt="Portrait of Ankush Mandavkar, Software Engineer and UI/UX Designer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 text-center text-white">
                  <span className="font-serif text-3xl italic">AM</span>
                  <span className="mt-2 text-sm text-zinc-300">{PROFILE.name}</span>
                </div>
              )}

              {/* Subtle bottom scrim with clean caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 pt-16 text-white">
                <p className="text-xs font-medium text-orange-300">
                  {PROFILE.seekingRole}
                </p>
                <p className="mt-0.5 text-base font-semibold tracking-tight">
                  {PROFILE.name}
                </p>
              </div>
            </motion.div>

            {/* Floating Info Card 1 (Top Left/Right — Inspired by Reference 1) */}
            <motion.div
              style={shouldReduceMotion ? undefined : { x: floatCardX, y: floatCardY }}
              initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-6 right-0 z-20 hidden w-56 rounded-2xl border border-zinc-900/10 bg-white/95 p-4 shadow-[0_14px_34px_-12px_rgba(14,14,16,0.16)] backdrop-blur-sm sm:block lg:-right-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#FF5416]">Full-Stack &amp; OOP</span>
                <span className="font-mono text-[11px] text-zinc-400">01</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                Java · Python · C++ · C# · TypeScript · Flask · Node.js
              </p>
            </motion.div>

            {/* Floating Info Card 2 (Bottom Left — Inspired by Reference 1) */}
            <motion.div
              style={shouldReduceMotion ? undefined : { x: floatCardOppositeX, y: floatCardY }}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-10 left-0 z-20 hidden w-56 rounded-2xl border border-zinc-900/10 bg-white/95 p-4 shadow-[0_14px_34px_-12px_rgba(14,14,16,0.16)] backdrop-blur-sm sm:block lg:-left-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#0E0E10]">Security &amp; UI/UX</span>
                <span className="font-mono text-[11px] text-zinc-400">02</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                SOC Firewall Monitoring · QR Attendance Systems · SQLite
              </p>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Key Facts Strip Below Hero Split */}
        <div className="mt-12 border-t border-zinc-900/10 py-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
            {HERO_METRICS.map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="font-sans text-xl font-bold tracking-tight text-[#0E0E10] tabular-nums md:text-2xl">
                  {item.value}
                </span>
                <span className="mt-1 text-xs font-medium text-zinc-500 md:text-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Marquee Divider */}
      <div className="overflow-hidden border-y border-zinc-900/10 bg-[#0E0E10] py-3.5 text-[#F8F8F6]">
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wider md:text-sm">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 whitespace-nowrap">
              <span>Software Engineering</span>
              <span className="text-[#FF5416]" aria-hidden="true">
                /
              </span>
              <span className="font-serif italic">Web Development</span>
              <span className="text-[#FF5416]" aria-hidden="true">
                /
              </span>
              <span>UI/UX Design</span>
              <span className="text-[#FF5416]" aria-hidden="true">
                /
              </span>
              <span className="font-serif italic">Cybersecurity &amp; SOC</span>
              <span className="text-[#FF5416]" aria-hidden="true">
                /
              </span>
              <span>Object-Oriented Architecture</span>
              <span className="text-[#FF5416]" aria-hidden="true">
                /
              </span>
              <span>Data Structures &amp; Algorithms</span>
              <span className="text-[#FF5416]" aria-hidden="true">
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
