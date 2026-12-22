import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CONVERGE_DOMAIN, PageId, ROUTES, toAppHref } from '../types/navigation';

interface LegalPageProps {
  onNavigate: (page: PageId) => void;
}

const EFFECTIVE_DATE = 'December 17, 2026';

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <p className="text-base font-semibold text-cyan-300">Legal & Compliance</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
          Converge Privacy Policy
        </h1>
        <p className="mt-3 text-base text-slate-300">
          Effective Date: {EFFECTIVE_DATE} · Domain: {CONVERGE_DOMAIN}
        </p>

        <div className="my-8 infinity-hairline" />

        <div className="space-y-8 text-lg leading-relaxed text-slate-100">
          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              1. Scope and Public Accessibility
            </h2>
            <p className="mt-3">
              Converge (“we,” “our,” or “us”) operates the Converge web platform at{' '}
              <span className="font-semibold text-white">{CONVERGE_DOMAIN}</span> and the connected
              Converge application suite (Social Hub, Business, Discover, Shop, Messages, Ad Studio,
              and AI Commercial Studio). This Privacy Policy is publicly accessible without login for
              all visitors, merchants, creators, and platform reviewers including TikTok, Meta,
              Google, and Shopify review teams.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              2. Information We Process
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pl-6 text-slate-100">
              <li>
                <strong className="text-white">Account & Workspace Data:</strong> Name, business
                email, brand identity, and team role managed in your original Converge application
                account.
              </li>
              <li>
                <strong className="text-white">TikTok & Social Platform OAuth Data:</strong> Only
                after explicit user authorization via official OAuth consent screens (such as TikTok
                Login Kit / Content Posting API scopes <code className="text-cyan-300">user.info.basic</code>,{' '}
                <code className="text-cyan-300">video.upload</code>, <code className="text-cyan-300">video.publish</code>,
                Meta Instagram/Facebook Graph API, YouTube, X, LinkedIn, Pinterest, and Threads), we
                process scoped access tokens, account display identifiers, and publishing status.
              </li>
              <li>
                <strong className="text-white">E-Commerce Storefront Data:</strong> Product titles,
                SKUs, pricing, inventory counts, and order/fulfillment references from Shopify, CJ
                Dropshipping, or Printify when authorized by the merchant.
              </li>
              <li>
                <strong className="text-white">Commercial & Media Assets:</strong> Product media,
                scripts, storyboards, and rendered video exports created in Ad Studio or AI
                Commercial Studio.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              3. How We Use Information
            </h2>
            <p className="mt-3">
              Information is used exclusively to perform user-initiated workflows: publishing or
              staging authorized video and social posts (including TikTok draft/feed publishing),
              synchronizing Shopify, CJ Dropshipping, and Printify product catalogs, generating AI
              Commercial Studio assets, displaying workspace analytics, and responding to support or
              compliance inquiries. Converge never sells personal data or social API data to data
              brokers or third-party ad networks.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              4. Third-Party API Compliance & Limited Use
            </h2>
            <p className="mt-3">
              Converge complies with TikTok Developer Terms, Meta Platform Terms, Google API
              Services User Data Policy (including Limited Use requirements), and commerce partner
              API agreements. OAuth tokens are encrypted at rest inside the original Converge
              application and are never accessed by unauthorized personnel.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              5. Data Retention & User Deletion Rights
            </h2>
            <p className="mt-3">
              You may disconnect TikTok, Meta, Google, Shopify, CJ Dropshipping, or Printify at any
              time or request full permanent deletion via our{' '}
              <a
                href={toAppHref(ROUTES['data-deletion'].path)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('data-deletion');
                }}
                className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-white"
              >
                Data Deletion Instructions
              </a>{' '}
              or by emailing{' '}
              <a
                href="mailto:privacy@convergesocial26.com"
                className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-white"
              >
                privacy@convergesocial26.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export const TermsPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <p className="text-base font-semibold text-purple-300">Legal & Compliance</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
          Converge Terms of Service
        </h1>
        <p className="mt-3 text-base text-slate-300">
          Effective Date: {EFFECTIVE_DATE} · Domain: {CONVERGE_DOMAIN}
        </p>

        <div className="my-8 infinity-hairline" />

        <div className="space-y-8 text-lg leading-relaxed text-slate-100">
          <section>
            <h2 className="font-display text-2xl font-bold text-white">1. Acceptance of Terms</h2>
            <p className="mt-3">
              By accessing Converge at{' '}
              <span className="font-semibold text-white">{CONVERGE_DOMAIN}</span> or using any
              Converge module (Social Hub, Business, Discover, Shop, Messages, Ad Studio, or AI
              Commercial Studio), you agree to these Terms of Service and our{' '}
              <a
                href={toAppHref(ROUTES['privacy-policy'].path)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('privacy-policy');
                }}
                className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-white"
              >
                Privacy Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              2. Connected Social Channels & Commerce Providers
            </h2>
            <p className="mt-3">
              You represent that you hold proper authorization for any TikTok, Instagram, Facebook,
              YouTube, X, LinkedIn, Pinterest, Threads, Shopify, CJ Dropshipping, or Printify
              accounts connected to Converge. You agree to follow each platform’s respective Terms of
              Service, Community Guidelines, and commercial advertising policies.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              3. Content Ownership & Commercial Studio Rights
            </h2>
            <p className="mt-3">
              Merchants and creators retain full ownership of uploaded product catalogs, brand assets,
              and videos produced in AI Commercial Studio. Converge receives only the technical rights
              necessary to process, format, and publish content according to your instructions.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              4. Pending Integrations & Service Availability
            </h2>
            <p className="mt-3">
              Certain third-party platform features (such as TikTok Content Posting API publishing)
              remain marked as Pending Verification until approved by the respective platform
              developer program. No unauthorized paid API actions or billing occur without explicit
              user authorization.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">5. Contact</h2>
            <p className="mt-3">
              Questions regarding these Terms may be directed to{' '}
              <a
                href="mailto:support@convergesocial26.com"
                className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-white"
              >
                support@convergesocial26.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export const DataDeletionPage: React.FC<LegalPageProps> = ({ onNavigate }) => {
  const [accountEmail, setAccountEmail] = useState('');
  const [platformScope, setPlatformScope] = useState('All Converge Workspace & OAuth Data');
  const [error, setError] = useState('');
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const handleDeletionRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(accountEmail.trim())) {
      setError('Please enter the email address associated with your Converge account.');
      return;
    }
    const code = `DEL-${Date.now().toString(36).toUpperCase()}`;
    setConfirmationCode(code);
    setAccountEmail('');
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
        <p className="text-base font-semibold text-pink-400">User Privacy & Platform Compliance</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
          Converge Data Deletion Instructions
        </h1>
        <p className="mt-3 text-base text-slate-300">
          Effective Date: {EFFECTIVE_DATE} · Domain: {CONVERGE_DOMAIN}
        </p>

        <div className="my-8 infinity-hairline" />

        <div className="space-y-8 text-lg leading-relaxed text-slate-100">
          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              Option A: Revoke Access Directly Inside Connected Platforms
            </h2>
            <ol className="mt-4 list-decimal space-y-3 pl-6">
              <li>
                <strong className="text-white">TikTok:</strong> Open the TikTok app → Profile → Menu
                → Settings and privacy → Security and permissions → Apps and services permissions →
                select <strong className="text-white">Converge</strong> → tap{' '}
                <strong className="text-white">Remove access</strong> to revoke Login Kit and
                Content Posting API permissions immediately.
              </li>
              <li>
                <strong className="text-white">Facebook & Instagram (Meta):</strong> Open Facebook
                Settings → Security and Login → Business Integrations → select{' '}
                <strong className="text-white">Converge</strong> → click{' '}
                <strong className="text-white">Remove</strong>.
              </li>
              <li>
                <strong className="text-white">Google / YouTube:</strong> Visit Google Account
                Security → Third-party apps & services → select{' '}
                <strong className="text-white">Converge</strong> → click{' '}
                <strong className="text-white">Delete all connections</strong>.
              </li>
              <li>
                <strong className="text-white">Shopify, CJ Dropshipping & Printify:</strong> Uninstall
                or revoke the Converge connection inside your merchant app settings.
              </li>
            </ol>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-white">
              Option B: Permanent Converge Account & Data Removal Request
            </h2>
            <p className="mt-3">
              Submit the form below or email{' '}
              <a
                href="mailto:privacy@convergesocial26.com"
                className="font-semibold text-cyan-300 underline underline-offset-4 hover:text-white"
              >
                privacy@convergesocial26.com
              </a>{' '}
              to permanently delete your Converge profile, encrypted OAuth tokens, shop caches, and
              AI Commercial Studio assets within 72 hours.
            </p>

            <div className="infinity-surface mt-6 rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Generate Data Deletion Request Reference
              </h3>

              {confirmationCode && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-cyan-400/40 bg-cyan-950/30 p-5 text-base text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">
                      Deletion Confirmation Code:{' '}
                      <span className="font-mono-data text-cyan-300">{confirmationCode}</span>
                    </p>
                    <p className="mt-1 text-slate-200">
                      Reference this code when emailing{' '}
                      <a href="mailto:privacy@convergesocial26.com" className="text-cyan-300 underline">
                        privacy@convergesocial26.com
                      </a>{' '}
                      for platform audit confirmation.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleDeletionRequest} noValidate className="mt-5 space-y-4">
                <div>
                  <label htmlFor="del-email" className="block text-base font-medium text-white">
                    Converge Account Email
                  </label>
                  <input
                    id="del-email"
                    type="email"
                    value={accountEmail}
                    onChange={(e) => setAccountEmail(e.target.value)}
                    placeholder="account@yourbrand.com"
                    required
                    className="mt-2 min-h-[48px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="del-scope" className="block text-base font-medium text-white">
                    Deletion Scope
                  </label>
                  <select
                    id="del-scope"
                    value={platformScope}
                    onChange={(e) => setPlatformScope(e.target.value)}
                    className="mt-2 min-h-[48px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-3 text-base text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="All Converge Workspace & OAuth Data">
                      All Converge Workspace & OAuth Data
                    </option>
                    <option value="TikTok Integration & Video Data Only">
                      TikTok Integration & Video Data Only
                    </option>
                    <option value="Meta (Facebook / Instagram) Integration Data Only">
                      Meta (Facebook / Instagram) Integration Data Only
                    </option>
                    <option value="Shopify / CJ Dropshipping / Printify Data Only">
                      Shopify / CJ Dropshipping / Printify Data Only
                    </option>
                  </select>
                </div>

                {error && (
                  <p role="alert" className="text-base font-medium text-pink-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="infinity-cta min-h-[48px] rounded-lg px-6 py-3 text-base font-semibold text-white"
                >
                  Generate Deletion Request
                </button>
              </form>
            </div>
          </section>

          <p className="text-base text-slate-300">
            Need help with a pending request? Visit{' '}
            <a
              href={toAppHref(ROUTES.contact.path)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="text-cyan-300 underline hover:text-white"
            >
              Contact Support
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};
