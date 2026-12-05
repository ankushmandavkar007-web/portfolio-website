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

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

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
      className="relative border-b border-[#E35A00]/20 bg-transparent pt-8 pb-16 md:pt-12 lg:min-h-[calc(100vh-4rem)] lg:py-16"
    >
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-5 xl:gap-8">
          {/* LEFT COLUMN: Identity, Headline, Summary & CTAs */}
          <div className="rounded-3xl border border-[#E35A00]/25 bg-[#FDF7E7]/94 p-6 shadow-sm sm:p-8 lg:col-span-4 lg:bg-[#FDF7E7]/88 lg:p-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C4534]"
            >
              <span className="rounded-full bg-[#FBA17E]/55 px-2.5 py-0.5 font-semibold text-[#1F1610]">
                B.Sc. IT Undergraduate
              </span>
              <span aria-hidden="true" className="text-[#E35A00]/60">
                /
              </span>
              <span>Mumbai, India</span>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mb-2.5 text-base font-bold tracking-tight text-[#E35A00]"
            >
              {PROFILE.name}
            </motion.p>

            <h1
              style={{ textWrap: 'balance' }}
              className="text-[clamp(2.05rem,3vw,3.35rem)] font-bold leading-[1.06] tracking-tight text-[#1F1610]"
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  Software Engineer,
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="font-serif font-medium italic text-[#E35A00]">
                    Web Developer
                  </span>{' '}
                  &amp;
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  UI/UX Designer.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 text-sm leading-relaxed text-[#4A372B] md:text-[15px]"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E35A00] px-5 py-2.5 text-sm font-semibold text-[#FFFDF9] shadow-[0_12px_26px_-8px_rgba(227,90,0,0.48)] hover:bg-[#F69100] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </MagneticWrapper>

              <motion.a
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.16 }}
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E35A00]/40 bg-[#F8E9C2] px-4 py-2.5 text-sm font-semibold text-[#1F1610] hover:border-[#E35A00] hover:bg-[#FBA17E]/45 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#E35A00]" aria-hidden="true" />
                <span>Download Resume</span>
              </motion.a>

              <div className="flex w-full flex-wrap items-center gap-4 pt-1">
                <a
                  href="#contact"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#1F1610] hover:text-[#E35A00] transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4 text-[#E35A00]" aria-hidden="true" />
                  <span>Let&apos;s Connect</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenResumePreview}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#5C4534] underline decoration-[#E35A00]/50 underline-offset-4 hover:text-[#E35A00] hover:decoration-[#E35A00] transition-colors whitespace-nowrap shrink-0"
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview CV</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* CENTER CORRIDOR: Open Window for Background 3D Subject */}
          <div aria-hidden="true" className="hidden min-h-[480px] lg:col-span-4 lg:block" />

          {/* RIGHT COLUMN: Editorial Portrait Split Card, Stack Highlights & Key Facts */}
          <div
            ref={stageRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="flex flex-col gap-5 lg:col-span-4"
          >
            {/* Editorial Split Portrait Card */}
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
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="grid w-full grid-cols-1 overflow-hidden rounded-3xl border border-[#E35A00]/25 bg-[#FDF7E7] shadow-[0_24px_48px_-20px_rgba(31,22,16,0.2)] sm:grid-cols-[1.16fr_0.84fr]"
            >
              {/* Left Typography & Location Split */}
              <div className="flex flex-col justify-between gap-4 border-b border-[#E35A00]/15 bg-[#FDF7E7] p-4 sm:border-r sm:border-b-0 sm:py-5 sm:pl-5 sm:pr-4">
                <h2 className="text-[clamp(1.7rem,2.2vw,2.4rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#1F1610]">
                  <span className="block">Ankush</span>
                  <span className="block">Mandavkar</span>
                </h2>

                <div className="grid grid-cols-2 gap-3 text-[11px] font-bold leading-snug text-[#1F1610] xl:text-xs">
                  <div>
                    <span className="block">Software</span>
                    <span className="block text-[#E35A00]">Developer</span>
                  </div>
                  <div>
                    <span className="block">Based in</span>
                    <span className="block text-[#5C4534]">Mumbai</span>
                  </div>
                </div>
              </div>

              {/* Right Clean Compact Portrait */}
              <div className="relative h-[200px] w-full overflow-hidden bg-[#F8E9C2] sm:h-[185px] xl:h-[205px]">
                {!imgError ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt="Portrait of Ankush Mandavkar, Software Engineer and UI/UX Designer"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1F1610] to-[#3B281B] p-6 text-center text-[#FFFDF9]">
                    <span className="font-serif text-3xl italic text-[#FBA17E]">AM</span>
                    <span className="mt-2 text-sm text-[#F8E9C2]">{PROFILE.name}</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Compact Capability Summary Cards */}
            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-[#E35A00]/30 bg-[#FBA17E]/40 p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1F1610]">Full-Stack &amp; OOP</span>
                  <span className="rounded-md bg-[#E35A00] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FFFDF9]">
                    01
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A372B]">
                  Java · Python · C++ · C# · TypeScript · Flask · Node.js
                </p>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-[#E35A00]/25 bg-[#F8E9C2]/95 p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1F1610]">Security &amp; UI/UX</span>
                  <span className="rounded-md bg-[#F69100] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FFFDF9]">
                    02
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4A372B]">
                  SOC Firewall Monitoring · QR Attendance · SQLite
                </p>
              </motion.div>
            </div>

            {/* Key Facts 2x2 Grid */}
            <div className="grid w-full grid-cols-2 gap-3 rounded-2xl border border-[#E35A00]/25 bg-[#FDF7E7]/95 p-4 shadow-sm">
              {HERO_METRICS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.32 + idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col border-b border-[#1F1610]/10 pb-2.5 last:border-b-0 [&:nth-last-child(2)]:border-b-0"
                >
                  <span className="font-sans text-base font-bold tracking-tight text-[#E35A00] tabular-nums">
                    {item.value}
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-[#5C4534]">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
