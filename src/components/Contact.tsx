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
    <section id="contact" className="relative bg-transparent py-20 lg:py-28">
      <div className="relative mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN: Coral Peach Highlight Card & Direct Channels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-3xl border border-[#E35A00]/35 bg-[#FBA17E]/85 p-7 text-[#1F1610] shadow-sm lg:col-span-4"
          >
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold text-[#4A372B]">
                <span className="font-mono font-bold text-[#E35A00]">06.</span>
                <span>Get In Touch</span>
              </div>

              <h2
                style={{ textWrap: 'balance' }}
                className="mt-4 text-2xl font-bold leading-[1.1] tracking-tight text-[#1F1610] md:text-3xl"
              >
                Have an opportunity?{' '}
                <span className="font-serif font-medium italic text-[#FFFDF9] drop-shadow-[0_1px_2px_rgba(31,22,16,0.28)]">
                  Let&apos;s build something great.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#2F2117]">
                I am actively seeking a Software Developer Internship and open to web development
                and UI/UX collaborations. Reach out directly via email or LinkedIn.
              </p>

              {/* Direct Contact Channels */}
              <div className="mt-7 divide-y divide-[#1F1610]/15 border-y border-[#1F1610]/15">
                <div className="flex flex-wrap items-center justify-between gap-2 py-3.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#E35A00]" aria-hidden="true" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate text-xs font-semibold text-[#1F1610] hover:text-[#FFFDF9] transition-colors sm:text-sm"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#1F1610]/20 bg-[#FDF7E7]/85 px-2.5 py-1 text-[11px] font-semibold text-[#1F1610] hover:border-[#E35A00] hover:bg-[#FDF7E7] transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#E35A00]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#E35A00]" aria-hidden="true" />
                    <a
                      href="tel:+918779942203"
                      className="font-mono text-xs font-semibold text-[#1F1610] hover:text-[#FFFDF9] transition-colors tabular-nums sm:text-sm"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <span className="text-xs font-medium text-[#4A372B]">Mobile</span>
                </div>

                <div className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-[#E35A00]" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#1F1610] sm:text-sm">
                      {PROFILE.location}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#4A372B]">Location</span>
                </div>
              </div>
            </div>

            {/* External Profile & Resume Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticWrapper>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#E35A00] px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#F69100] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </MagneticWrapper>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#1F1610]/20 bg-[#FDF7E7] px-4 py-2.5 text-xs font-semibold text-[#1F1610] hover:border-[#E35A00] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5 text-[#E35A00]" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>

          {/* CENTER CORRIDOR */}
          <div aria-hidden="true" className="hidden min-h-[420px] lg:col-span-4 lg:block" />

          {/* RIGHT COLUMN: Web3Forms Interactive Inquiry Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl border border-[#E35A00]/25 bg-[#FDF7E7]/96 p-7 text-[#1F1610] shadow-sm lg:col-span-4"
          >
            <h3 className="text-xl font-bold tracking-tight text-[#1F1610]">Send an Inquiry</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C4534] sm:text-sm">
              Send a direct message for internships, web development roles, or UI/UX collaborations.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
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

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1F1610]">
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
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[#E35A00]/25 bg-[#F8E9C2]/65 px-3.5 py-2.5 text-sm text-[#1F1610] placeholder:text-[#7A614F] focus:border-[#E35A00] focus:bg-[#FFFDF9] focus:outline-none disabled:opacity-60"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1F1610]">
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
                    className="mt-1.5 w-full rounded-xl border border-[#E35A00]/25 bg-[#F8E9C2]/65 px-3.5 py-2.5 text-sm text-[#1F1610] placeholder:text-[#7A614F] focus:border-[#E35A00] focus:bg-[#FFFDF9] focus:outline-none disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-role" className="block text-xs font-semibold text-[#1F1610]">
                  Opportunity Focus
                </label>
                <select
                  id="contact-role"
                  name="opportunity"
                  disabled={isSubmitting}
                  value={opportunityType}
                  onChange={(e) => setOpportunityType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E35A00]/25 bg-[#F8E9C2]/65 px-3.5 py-2.5 text-sm text-[#1F1610] focus:border-[#E35A00] focus:bg-[#FFFDF9] focus:outline-none disabled:opacity-60"
                >
                  <option value="Software Developer Internship">Software Developer Internship</option>
                  <option value="Web Development Role">Web Development Role</option>
                  <option value="UI/UX Design Collaboration">UI/UX Design Collaboration</option>
                  <option value="Project Code Walkthrough">Project Code Walkthrough</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1F1610]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  disabled={isSubmitting}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role or interview availability..."
                  className="mt-1.5 w-full rounded-xl border border-[#E35A00]/25 bg-[#F8E9C2]/65 px-3.5 py-2.5 text-sm text-[#1F1610] placeholder:text-[#7A614F] focus:border-[#E35A00] focus:bg-[#FFFDF9] focus:outline-none disabled:opacity-60"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-semibold text-[#E35A00]">
                  {formError}
                </p>
              )}

              {formNotice && (
                <p role="status" className="text-xs font-semibold text-[#1F1610] rounded-lg bg-[#F1D694] px-3 py-2 border border-[#F69100]/40">
                  {formNotice}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#E35A00] px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] hover:bg-[#F69100] transition-colors whitespace-nowrap shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleCopyMessage}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#E35A00]/35 bg-[#F8E9C2] px-4 py-2.5 text-xs font-semibold text-[#1F1610] hover:border-[#E35A00] hover:bg-[#FBA17E]/45 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
                >
                  <Copy className="h-3.5 w-3.5 text-[#E35A00]" aria-hidden="true" />
                  <span>Copy Note</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
