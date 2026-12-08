import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { sendContactEmail } from '../lib/emailjs';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setIsSending(true);
    try {
      await sendContactEmail({
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      });
      setSubmitted(true);
    } catch (error) {
      setErrorMsg(
        error instanceof Error ? error.message : 'The message could not be sent. Please try again.',
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    setName('');
    setSenderEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close contact modal"
        onClick={handleResetAndClose}
        className="fixed inset-0 bg-black/80"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-white/12 bg-[#0b0b12] p-6 text-zinc-100 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-medium text-rose-400">Direct Contact</p>
            <h2
              id="contact-modal-title"
              className="font-display mt-1 text-xl font-semibold text-white sm:text-2xl"
            >
              Get in touch with {PROFILE.name.split(' ')[0]}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close contact dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/10 hover:text-white transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* One-click Copy Email Row */}
        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/45 px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Mail className="h-4 w-4 text-rose-400 shrink-0" />
            <span className="truncate text-xs text-zinc-200 sm:text-sm">{PROFILE.email}</span>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white shrink-0 hover:bg-white/10 transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-5 text-center">
            <p className="font-display text-base font-semibold text-white">
              Message sent
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
              Thanks for reaching out. Your message has been sent successfully. You can also connect on LinkedIn or GitHub below.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 inline-flex min-h-[38px] items-center rounded-lg border border-white/15 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/10 transition-colors"
            >
              Send another note
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a role, project, or collaboration detail..."
                className="mt-1.5 w-full resize-none rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-rose-500 focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-medium text-rose-400">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-3 text-xs text-zinc-300">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-zinc-950 transition-transform duration-150 hover:bg-zinc-100 active:scale-[0.98]"
              >
                <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                <Send className="h-3.5 w-3.5 text-rose-600" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
