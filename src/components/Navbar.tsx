import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 180;
      let current = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          isScrolled
            ? 'bg-[#F8F8F6]/90 backdrop-blur-md border-b border-zinc-900/10'
            : 'bg-[#F8F8F6]/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        {/* Scroll progress indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#FF5416]"
        />

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
          {/* Zone 1: Single-element wordmark */}
          <a
            href="#home"
            className="font-sans text-lg font-bold tracking-tight text-[#0E0E10] whitespace-nowrap shrink-0 hover:text-[#FF5416] transition-colors"
          >
            {PROFILE.shortName}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive ? 'text-[#0E0E10]' : 'hover:text-[#0E0E10]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF5416]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action on desktop + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#0E0E10] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#FF5416] transition-colors duration-200"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border border-zinc-900/12 bg-white text-[#0E0E10]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-16 z-30 border-b border-zinc-900/10 bg-[#F8F8F6] px-6 py-6 shadow-xl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              <a
                href="#home"
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center justify-between border-b border-zinc-900/8 py-2 text-base font-medium text-[#0E0E10]"
              >
                Home
              </a>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleNavClick}
                  className="flex min-h-[44px] items-center justify-between border-b border-zinc-900/8 py-2 text-base font-medium text-[#0E0E10]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                onClick={handleNavClick}
                className="mt-3 flex min-h-[44px] items-center justify-center rounded-full bg-[#FF5416] px-5 py-3 text-sm font-semibold text-white"
              >
                Download Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
