/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { DesignShowcase } from './components/DesignShowcase';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { RobotCanvas } from './components/robot/RobotCanvas';

function PortfolioShell() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen bg-[#F1D694] bg-architectural-grid text-[#1F1610]">
      {/* Fixed Architectural Vertical Guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-[17%] z-0 hidden w-px bg-[#1F1610]/[0.08] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 z-0 hidden w-px bg-[#1F1610]/[0.08] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-[83%] z-0 hidden w-px bg-[#1F1610]/[0.08] lg:block"
      />

      {/* Soft Warm Cream & Coral Center Spotlight Behind Robot */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_46%,rgba(253,247,231,0.52)_0%,rgba(251,161,126,0.16)_34%,rgba(241,214,148,0)_70%)]"
      />

      {/* Fixed Center 3D Background Design */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <RobotCanvas reducedMotion={Boolean(shouldReduceMotion)} />
      </div>

      <CustomCursor />
      <Navbar />
      <main className="relative z-10">
        <Hero onOpenResumePreview={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <DesignShowcase />
        <Experience />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioShell />
    </MotionConfig>
  );
}
