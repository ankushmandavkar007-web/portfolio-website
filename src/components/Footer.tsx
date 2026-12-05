import React from 'react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E35A00]/25 bg-[#F8E9C2]/92 py-8 text-[#4A372B]">
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-6 px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <span className="font-sans text-base font-bold text-[#1F1610]">{PROFILE.name}</span>
          <p className="mt-1 text-xs text-[#5C4534]">
            Software Engineer · Web Developer · UI/UX Designer · Mumbai, India
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-5 text-xs font-medium lg:col-span-4 lg:justify-center"
        >
          <a href="#home" className="hover:text-[#E35A00] transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-[#E35A00] transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-[#E35A00] transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-[#E35A00] transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-[#E35A00] transition-colors">
            Experience
          </a>
          <a href="#contact" className="hover:text-[#E35A00] transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-5 text-xs lg:col-span-4 lg:justify-end">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#1F1610] hover:text-[#E35A00] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-medium text-[#1F1610] hover:text-[#E35A00] transition-colors"
          >
            Email
          </a>
          <span className="text-[#5C4534] tabular-nums">
            © {year} {PROFILE.name}
          </span>
        </div>
      </div>
    </footer>
  );
};
