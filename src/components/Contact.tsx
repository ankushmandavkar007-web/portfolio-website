import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  Download,
  Send,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticWrapper } from './MagneticButton';

const WEB3FORMS_ACCESS_KEY = '63bca013-9f08-4ba7-b22c-a2a26ca795e1';

export const Contact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [opportunityType, setOpportunityType] = useState('Software Developer Internship');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setFormNotice(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFormError(null);
    setFormNotice(null);

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (botcheck) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: trimmedName,
          email: trimmedEmail,
          replyto: trimmedEmail,
          from_name: 'Ankush Mandavkar Portfolio',
          subject: `[Portfolio Inquiry] ${opportunityType} — ${trimmedName}`,
          opportunity: opportunityType,
          message: trimmedMessage,
          botcheck,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setFormNotice(
          "Message sent successfully! Thank you for reaching out — I'll get back to you soon."
        );
        setName('');
        setSenderEmail('');
        setOpportunityType('Software Developer Internship');
        setMessage('');
      } else {
        setFormError(
          data?.message || 'Unable to send your message right now. Please try again or email directly.'
        );
      }
    } catch {
      setFormError(
        'Network error while sending your message. Please check your connection or use direct email.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    setFormError(null);
    if (!name.trim() || !message.trim()) {
      setFormError('Enter your name and message first to copy the formatted note.');
      return;
    }
    const formatted = `To: ${PROFILE.email}\nSubject: ${opportunityType} — ${name.trim()}\nFrom: ${name.trim()} (${senderEmail.trim() || 'No email provided'})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setFormNotice('Formatted message copied to clipboard. You can paste it into any email app.');
    } catch {
      setFormError('Clipboard access unavailable — please use the Direct Email button.');
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0E0E10] py-20 text-white lg:py-28">
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.6, 0.85, 0.6],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-32 left-[-8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,84,22,0.14)_0%,rgba(255,84,22,0)_70%)]"
      />
      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Headline & Direct Channels */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 text-xs font-medium text-zinc-400"
              >
                <span className="font-mono text-[#FF5416]">06.</span>
                <span>Get In Touch</span>
              </motion.div>

              <motion.h2
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                style={{ textWrap: 'balance' }}
                className="mt-4 text-3xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl"
              >
                Have an opportunity?{' '}
                <span className="font-serif font-medium italic text-[#FF5416]">
                  Let&apos;s build something great.
                </span>
              </motion.h2>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 max-w-lg text-base leading-relaxed text-zinc-300"
              >
                I am actively seeking a Software Developer Internship and open to web development
                and UI/UX collaborations. Reach out directly via email or LinkedIn.
              </motion.p>

              {/* Direct Contact Channels */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 divide-y divide-zinc-800 border-y border-zinc-800"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#FF5416]" aria-hidden="true" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-white hover:text-[#FF5416] transition-colors md:text-base"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#FF5416]" aria-hidden="true" />
                    <a
                      href="tel:+918779942203"
                      className="font-mono text-sm font-medium text-white hover:text-[#FF5416] transition-colors tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <span className="text-xs text-zinc-400">Mobile</span>
                </div>

                <div className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#FF5416]" aria-hidden="true" />
                    <span className="text-sm font-medium text-zinc-200">{PROFILE.location}</span>
                  </div>
                  <span className="text-xs text-zinc-400">Location</span>
                </div>
              </motion.div>
            </div>

            {/* External Profile & Resume Actions */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrapper>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF5416] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E2440A] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-3 text-sm font-semibold text-white hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-[#FF5416]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive Recruiter Message Composer */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-zinc-800 bg-[#151518] p-7 md:p-9 lg:col-span-6"
          >
            <h3 className="text-xl font-bold tracking-tight text-white">Send an Inquiry</h3>
            <p className="mt-1.5 text-sm text-zinc-400">
              Send a direct message for internships, web development roles, or UI/UX collaborations.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Hiring Manager"
                    className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#FF5416] focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#FF5416] focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-role" className="block text-xs font-medium text-zinc-300">
                  Opportunity Focus
                </label>
                <select
                  id="contact-role"
                  name="opportunity"
                  disabled={isSubmitting}
                  value={opportunityType}
                  onChange={(e) => setOpportunityType(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white focus:border-[#FF5416] focus:outline-none disabled:opacity-60"
                >
                  <option value="Software Developer Internship">Software Developer Internship</option>
                  <option value="Web Development Role">Web Development Role</option>
                  <option value="UI/UX Design Collaboration">UI/UX Design Collaboration</option>
                  <option value="Project Code Walkthrough">Project Code Walkthrough</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  disabled={isSubmitting}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, team, or interview availability..."
                  className="mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#FF5416] focus:outline-none disabled:opacity-60"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#FF7A4D]">
                  {formError}
                </p>
              )}

              {formNotice && (
                <p role="status" className="text-xs font-medium text-emerald-400">
                  {formNotice}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF5416] px-6 py-3 text-sm font-semibold text-white hover:bg-[#E2440A] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 hover:border-zinc-500 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Formatted Note</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
