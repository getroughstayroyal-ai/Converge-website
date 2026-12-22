import React, { useState } from 'react';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { CONVERGE_DOMAIN, PageId, ROUTES, toAppHref } from '../types/navigation';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState('General Business Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please provide at least a short description of your inquiry.');
      return;
    }

    const refId = `CNV-${Date.now().toString(36).toUpperCase()}`;
    setConfirmationRef(refId);
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
  };

  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-base font-semibold text-cyan-300">Contact Converge</p>
          <h1
            className="mt-3 font-display font-bold tracking-tight text-white [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.1 }}
          >
            Connect With Our Team, Support, and Platform Review Desk
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-100 sm:text-xl">
            Whether you are onboarding a brand storefront, inquiring about AI Commercial Studio, or
            verifying integration compliance for <span className="font-semibold text-white">{CONVERGE_DOMAIN}</span>,
            reach us directly below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="infinity-surface rounded-2xl p-7">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-white">Direct Email Channels</h2>
              </div>
              <dl className="mt-5 space-y-5 text-base">
                <div>
                  <dt className="text-sm font-medium text-slate-300">General & Customer Support</dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:support@convergesocial26.com"
                      className="font-semibold text-white underline decoration-cyan-400/50 underline-offset-4 hover:text-cyan-300"
                    >
                      support@convergesocial26.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-300">Privacy & Data Deletion</dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:privacy@convergesocial26.com"
                      className="font-semibold text-white underline decoration-cyan-400/50 underline-offset-4 hover:text-cyan-300"
                    >
                      privacy@convergesocial26.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-300">Platform & App Review Verification</dt>
                  <dd className="mt-1">
                    <a
                      href="mailto:reviews@convergesocial26.com"
                      className="font-semibold text-white underline decoration-cyan-400/50 underline-offset-4 hover:text-cyan-300"
                    >
                      reviews@convergesocial26.com
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="infinity-surface rounded-2xl p-7">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-purple-400" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-white">Public Compliance Links</h2>
              </div>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                All compliance documents are publicly accessible without sign-in:
              </p>
              <div className="mt-4 flex flex-col gap-2.5 text-base font-medium">
                <a
                  href={toAppHref(ROUTES['privacy-policy'].path)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy-policy');
                  }}
                  className="text-cyan-300 hover:text-white"
                >
                  Privacy Policy (/privacy-policy)
                </a>
                <a
                  href={toAppHref(ROUTES.terms.path)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('terms');
                  }}
                  className="text-cyan-300 hover:text-white"
                >
                  Terms of Service (/terms)
                </a>
                <a
                  href={toAppHref(ROUTES['data-deletion'].path)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('data-deletion');
                  }}
                  className="text-cyan-300 hover:text-white"
                >
                  Data Deletion Instructions (/data-deletion)
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="infinity-surface rounded-2xl p-7 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-white">Send an Inquiry</h2>
            <p className="mt-2 text-base text-slate-200">
              Complete the form below and our team will respond within one business day.
            </p>

            {confirmationRef && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-cyan-400/40 bg-cyan-950/30 p-5 text-base text-white"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">
                    Inquiry logged (Reference: <span className="font-mono-data">{confirmationRef}</span>)
                  </p>
                  <p className="mt-1 text-slate-200">
                    For urgent platform review or compliance requests, you may also email{' '}
                    <a
                      href="mailto:support@convergesocial26.com"
                      className="text-cyan-300 underline"
                    >
                      support@convergesocial26.com
                    </a>{' '}
                    with your reference ID.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-base font-medium text-white">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Taylor"
                    required
                    className="mt-2 min-h-[48px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-base font-medium text-white">
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@brand.com"
                    required
                    className="mt-2 min-h-[48px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-company" className="block text-base font-medium text-white">
                    Company or Storefront (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your Brand LLC"
                    className="mt-2 min-h-[48px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-topic" className="block text-base font-medium text-white">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 min-h-[48px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-3 text-base text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="General Business Inquiry">General Business Inquiry</option>
                    <option value="Social Media & E-Commerce Onboarding">
                      Social Media & E-Commerce Onboarding
                    </option>
                    <option value="AI Commercial Studio">AI Commercial Studio</option>
                    <option value="Platform Review / App Compliance">
                      Platform Review / App Compliance
                    </option>
                    <option value="Privacy or Data Deletion">Privacy or Data Deletion</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-base font-medium text-white">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your storefront, social channels, or review question..."
                  required
                  className="mt-2 w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-base font-medium text-pink-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="infinity-cta min-h-[48px] rounded-lg px-7 py-3 text-base font-semibold text-white"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
