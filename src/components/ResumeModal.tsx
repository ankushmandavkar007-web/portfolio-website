import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1610]/65 p-4 md:p-8"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#E35A00]/30 bg-[#FDF7E7] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E35A00]/20 bg-[#FDF7E7] px-6 py-4">
              <div>
                <h3 id="resume-modal-title" className="text-base font-bold text-[#1F1610]">
                  {PROFILE.name} — Curriculum Vitae
                </h3>
                <p className="text-xs text-[#5C4534]">B.Sc. Information Technology · Mumbai, India</p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#E35A00] px-4 py-2 text-xs font-semibold text-[#FFFDF9] hover:bg-[#F69100] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E35A00]/30 bg-[#F8E9C2] text-[#1F1610] hover:border-[#E35A00] hover:bg-[#FBA17E]/50 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-[#F8E9C2]">
              <iframe
                src={PROFILE.resumeUrl}
                title="Ankush Mandavkar Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
