import React from 'react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 bg-[#0E0E10] py-10 text-zinc-400">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center lg:px-12">
        <div>
          <span className="font-sans text-base font-bold text-white">{PROFILE.name}</span>
          <p className="mt-1 text-xs text-zinc-500">
            Software Engineer · Web Developer · UI/UX Designer · Mumbai, India
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a href="#home" className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-white transition-colors">
            Experience
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 hover:text-[#FF5416] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-zinc-300 hover:text-[#FF5416] transition-colors"
          >
            Email
          </a>
          <span className="text-zinc-600 tabular-nums">© {year} {PROFILE.name}</span>
        </div>
      </div>
    </footer>
  );
};
