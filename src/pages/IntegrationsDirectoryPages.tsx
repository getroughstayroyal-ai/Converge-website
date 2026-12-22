import React, { useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Globe, Link2, ShieldCheck } from 'lucide-react';
import { AppLinkAction } from '../components/AppLinkAction';
import { AuditLedgerTable } from '../components/AuditLedgerTable';
import { BrandIcon } from '../components/IntegrationIconMapper';
import {
  COMMERCE_PROVIDERS,
  INTEGRATION_LEDGER,
  SOCIAL_CHANNELS,
} from '../data/convergeCatalog';
import {
  CONVERGE_DOMAIN,
  PageId,
  ROUTES,
  clearOriginalAppUrl,
  getConfirmedOriginalAppUrl,
  getEnvOriginalAppUrl,
  getOriginalAppUrlSource,
  isPublicWebsiteUrl,
  setOriginalAppUrl,
  toAppHref,
} from '../types/navigation';

interface DirectoryProps {
  onNavigate: (page: PageId) => void;
}

/* ---------------- DEDICATED COMMERCE PROVIDERS (Shopify, CJ Dropshipping, Printify) ---------------- */
export const CommerceIntegrationsPage: React.FC<DirectoryProps> = ({ onNavigate }) => {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-pink-400">E-Commerce Connectors</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Shopify, CJ Dropshipping & Printify Integrations
        </h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-200">
          Each e-commerce and fulfillment provider connects through your original Converge Shop
          database—never creating duplicate catalogs or separate storefront accounts.
        </p>

        <div className="mt-10 space-y-8">
          {COMMERCE_PROVIDERS.map((provider, idx) => (
            <section
              key={provider.id}
              id={provider.id}
              className="infinity-surface rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#040409]">
                    <BrandIcon id={provider.id} className="h-9 w-9" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-cyan-300">
                      0{idx + 1}. Storefront Provider
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                      {provider.name}
                    </h2>
                    <p className="mt-1 text-base text-slate-300">{provider.tagline}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="break-words">{provider.status}</span>
                </div>
              </div>

              <p className="mt-5 text-lg leading-relaxed text-slate-100">{provider.description}</p>

              <p className="mt-4 text-sm font-semibold text-slate-300">
                Sync Scope: <span className="font-normal text-white">{provider.syncScope}</span>
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                {provider.workflows.map((wf) => (
                  <li
                    key={wf}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#040409] p-4 text-base text-slate-100"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>{wf}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <AppLinkAction
                  onNavigate={onNavigate}
                  label={`Connect ${provider.name} in Original App`}
                  pendingLabel={`App Link Pending for ${provider.name}`}
                />
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-white/20 bg-[#040409] px-5 py-2.5 text-sm font-semibold text-white hover:border-cyan-400/60"
                >
                  Preview in Converge Shop
                </button>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- DEDICATED SOCIAL CHANNELS DIRECTORY ---------------- */
export const SocialChannelsPage: React.FC<DirectoryProps> = ({ onNavigate }) => {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-cyan-300">Social Network Integrations</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Dedicated Sections for Every Social Channel
            </h1>
            <p className="mt-3 max-w-3xl text-lg text-slate-200">
              All 8 social platform statuses below are{' '}
              <span className="font-semibold text-amber-300">static / awaiting verification</span>.
              No live read-only status endpoint is connected, so statuses will not update
              automatically after platform approval or account authorization.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('tiktok-verification')}
            className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg border border-cyan-400/45 bg-[#0b0c16] px-4 py-2.5 text-sm font-semibold text-white hover:border-cyan-300"
          >
            <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
            <span>View TikTok Verification Dossier</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SOCIAL_CHANNELS.map((channel) => (
            <section
              key={channel.id}
              id={channel.id}
              className="infinity-surface flex min-w-0 flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#040409]">
                      <BrandIcon id={channel.id} className="h-7 w-7" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-display text-2xl font-bold text-white break-words">
                        {channel.name}
                      </h2>
                      {channel.priorityBadge && (
                        <p className="text-sm font-semibold text-pink-400">
                          {channel.priorityBadge}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-sm font-semibold text-amber-300">
                      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="break-words">{channel.status}</span>
                    </span>
                    <span className="text-xs text-slate-400 sm:text-right max-w-[260px]">
                      {channel.statusNote}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-base leading-relaxed text-slate-100 break-words">
                  {channel.description}
                </p>

                <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm">
                  <p className="text-slate-300 break-words">
                    Formats: <span className="text-white">{channel.formats}</span>
                  </p>
                  <p className="text-slate-300 break-words">
                    Requested Scopes:{' '}
                    <span className="font-mono-data text-cyan-300 break-all">{channel.scopes}</span>
                  </p>
                </div>

                <ul className="mt-4 space-y-2 text-base text-slate-200">
                  {channel.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('social-hub')}
                  className="inline-flex min-h-[42px] items-center rounded-lg border border-white/20 bg-[#040409] px-4 py-2 text-sm font-semibold text-white hover:border-cyan-400/60"
                >
                  Open Local Draft Preview
                </button>
                <AppLinkAction
                  onNavigate={onNavigate}
                  variant="link"
                  label="Authorize in Original App"
                  pendingLabel="App Link Pending — Confirm URL"
                />
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- TIKTOK VERIFICATION & PENDING INTEGRATIONS PAGE ---------------- */
export const TikTokVerificationPage: React.FC<DirectoryProps> = ({ onNavigate }) => {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#0b0c16]">
            <BrandIcon id="tiktok" className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm font-semibold text-pink-400">
              Platform Review & Compliance Dossier
            </p>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              TikTok App Verification & Integration Status
            </h1>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-100">
          This page provides TikTok Developer Reviewers and platform compliance teams with direct,
          unauthenticated access to Converge’s business identity, requested TikTok API scopes,
          end-to-end data handling practices, and accurate pending integration statuses.
        </p>

        {/* Reviewer Checklist Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="infinity-surface rounded-2xl p-6 sm:p-7">
            <h2 className="font-display text-xl font-bold text-white">
              Verified Business & Public URLs
            </h2>
            <dl className="mt-4 space-y-3 text-base">
              <div className="flex flex-wrap justify-between gap-2 border-b border-white/10 pb-2.5">
                <dt className="text-slate-300">Application Name</dt>
                <dd className="font-semibold text-white">Converge</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-b border-white/10 pb-2.5">
                <dt className="text-slate-300">Official Domain</dt>
                <dd className="font-mono-data text-cyan-300">{CONVERGE_DOMAIN}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-b border-white/10 pb-2.5">
                <dt className="text-slate-300">Privacy Policy URL</dt>
                <dd>
                  <a
                    href={toAppHref(ROUTES['privacy-policy'].path)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('privacy-policy');
                    }}
                    className="font-mono-data text-cyan-300 underline hover:text-white"
                  >
                    /privacy-policy
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-b border-white/10 pb-2.5">
                <dt className="text-slate-300">Terms of Service URL</dt>
                <dd>
                  <a
                    href={toAppHref(ROUTES.terms.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('terms');
                    }}
                    className="font-mono-data text-cyan-300 underline hover:text-white"
                  >
                    /terms
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-b border-white/10 pb-2.5">
                <dt className="text-slate-300">Data Deletion URL</dt>
                <dd>
                  <a
                    href={toAppHref(ROUTES['data-deletion'].path)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('data-deletion');
                    }}
                    className="font-mono-data text-cyan-300 underline hover:text-white"
                  >
                    /data-deletion
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-slate-300">Reviewer Contact</dt>
                <dd>
                  <a
                    href={toAppHref(ROUTES.contact.path)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="font-mono-data text-cyan-300 underline hover:text-white break-all"
                  >
                    /contact (reviews@convergesocial26.com)
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section className="infinity-surface rounded-2xl p-6 sm:p-7">
            <h2 className="font-display text-xl font-bold text-white">
              TikTok Products & Requested Scopes
            </h2>
            <p className="mt-2 text-sm font-semibold text-amber-300 flex items-center gap-1.5">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Status: Pending TikTok Developer Verification (Static — no live API check)</span>
            </p>
            <ul className="mt-4 space-y-3 text-base text-slate-100">
              <li className="rounded-lg border border-white/10 bg-[#040409] p-3.5">
                <p className="font-mono-data text-sm font-semibold text-cyan-300">
                  Login Kit (user.info.basic)
                </p>
                <p className="mt-1 text-slate-200">
                  Identifies the creator’s authorized TikTok profile inside their existing Converge
                  Social Hub workspace.
                </p>
              </li>
              <li className="rounded-lg border border-white/10 bg-[#040409] p-3.5">
                <p className="font-mono-data text-sm font-semibold text-cyan-300">
                  Content Posting API (video.upload · video.publish)
                </p>
                <p className="mt-1 text-slate-200">
                  Allows merchants to send user-approved 9:16 commercial videos from AI Commercial
                  Studio directly to TikTok drafts or scheduled posts.
                </p>
              </li>
            </ul>
          </section>
        </div>

        {/* Full Accurate Pending Integration Matrix */}
        <section className="infinity-surface mt-10 overflow-hidden rounded-2xl">
          <div className="border-b border-white/10 px-5 sm:px-6 py-4">
            <h2 className="font-display text-xl font-bold text-white">
              Accurate Pending & Active Integration Matrix
            </h2>
          </div>
          <AuditLedgerTable
            rows={INTEGRATION_LEDGER}
            systemHeader="Integration / System"
            statusHeader="Verified Status"
            detailHeader="Implementation Note"
          />
        </section>
      </div>
    </div>
  );
};

/* ---------------- ORIGINAL CONVERGE APPLICATION BRIDGE PAGE ---------------- */
export const OriginalAppConnectionPage: React.FC<DirectoryProps> = ({ onNavigate }) => {
  const [appUrlInput, setAppUrlInput] = useState(() => getConfirmedOriginalAppUrl() || '');
  const [savedNotice, setSavedNotice] = useState('');
  const [error, setError] = useState('');
  const confirmedUrl = getConfirmedOriginalAppUrl();
  const envUrl = getEnvOriginalAppUrl();
  const source = getOriginalAppUrlSource();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSavedNotice('');
    if (isPublicWebsiteUrl(appUrlInput)) {
      setError(
        'Do not use convergesocial26.com (this public website). Enter the separate deployed HTTPS URL of the original Converge app.'
      );
      return;
    }
    if (!setOriginalAppUrl(appUrlInput)) {
      setError('Please enter a valid https:// URL for your original Converge application.');
      return;
    }
    setSavedNotice(
      'Saved in this browser only (localStorage). For all visitors, set VITE_CONVERGE_APP_URL in your build settings.'
    );
  };

  const handleClear = () => {
    clearOriginalAppUrl();
    const fallbackEnv = getEnvOriginalAppUrl();
    setAppUrlInput(fallbackEnv || '');
    setError('');
    setSavedNotice(
      fallbackEnv
        ? 'Cleared browser override; reverted to VITE_CONVERGE_APP_URL.'
        : 'Cleared saved URL. App links now show an honest Pending state.'
    );
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-cyan-300">Single-System Architecture</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Connect to Original Converge App, Accounts & Database
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-slate-100">
            This public platform mirrors your Converge workspace without duplicating databases,
            creating shadow user tables, or modifying your existing Commercial Studio backend.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="infinity-surface rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <Link2 className="h-6 w-6 text-cyan-400" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-white">
                Original Application Endpoint
              </h2>
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-[#040409] p-4 text-sm">
              <p className="font-semibold text-slate-300">Current Configuration Status</p>
              {source === 'env' && envUrl && (
                <p className="mt-1 text-cyan-300 break-all">
                  Confirmed via <span className="font-mono-data">VITE_CONVERGE_APP_URL</span>:{' '}
                  <span className="font-mono-data">{envUrl}</span>
                </p>
              )}
              {source === 'localStorage' && confirmedUrl && (
                <p className="mt-1 text-cyan-300 break-all">
                  Browser-only override (<span className="font-mono-data">localStorage</span>):{' '}
                  <span className="font-mono-data">{confirmedUrl}</span>
                </p>
              )}
              {source === 'none' && (
                <p className="mt-1 text-amber-300">
                  Not configured — <span className="font-mono-data">VITE_CONVERGE_APP_URL</span> is
                  unset. All outbound app buttons safely show a Pending state instead of guessing a
                  URL.
                </p>
              )}
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label htmlFor="orig-app-url" className="block text-sm font-semibold text-white">
                  Original Converge App HTTPS URL (Accounts, Database & Commercial Studio)
                </label>
                <input
                  id="orig-app-url"
                  type="url"
                  value={appUrlInput}
                  onChange={(e) => setAppUrlInput(e.target.value)}
                  placeholder="https://<confirmed-original-app-url>"
                  className="mt-2 min-h-[48px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-3 font-mono-data text-base text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-base font-medium text-pink-400">
                  {error}
                </p>
              )}
              {savedNotice && (
                <p role="status" className="text-base font-medium text-cyan-300">
                  {savedNotice}
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="infinity-cta min-h-[46px] rounded-lg px-5 py-2.5 text-base font-semibold text-white"
                >
                  Save Browser Override
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="min-h-[46px] rounded-lg border border-white/20 bg-[#040409] px-5 py-2.5 text-base font-medium text-slate-200 hover:border-white/40"
                >
                  Clear Saved URL
                </button>
                {confirmedUrl ? (
                  <a
                    href={confirmedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-cyan-400/50 bg-blue-950/30 px-5 py-2.5 text-base font-semibold text-white hover:border-cyan-300"
                  >
                    <span>Open Original App Now</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-950/20 px-5 py-2.5 text-base font-semibold text-amber-200">
                    <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>App URL Not Yet Verified</span>
                  </span>
                )}
              </div>
            </form>
          </section>

          <section className="infinity-surface rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <Globe className="h-6 w-6 text-purple-400" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-white">
                {CONVERGE_DOMAIN} Ready
              </h2>
            </div>
            <ul className="mt-5 space-y-3 text-base text-slate-100">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <span>Zero duplicate user accounts or shadow databases created here.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <span>Zero paid APIs or unauthorized billing triggers active.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <span>
                  Public compliance pages ready for{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('tiktok-verification')}
                    className="text-cyan-300 underline hover:text-white"
                  >
                    TikTok verification
                  </button>
                  .
                </span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};
