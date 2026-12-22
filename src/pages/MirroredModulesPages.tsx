import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Film,
  MessageSquare,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { AppLinkAction } from '../components/AppLinkAction';
import { AuditLedgerTable } from '../components/AuditLedgerTable';
import { BrandIcon, BrandIconId } from '../components/IntegrationIconMapper';
import { MediaFrame } from '../components/MediaFrame';
import {
  COMMERCE_PROVIDERS,
  CREATIVE_CAPABILITIES,
  INTEGRATION_LEDGER,
  MEMBERSHIP_PROPOSAL,
  SELLER_TOOLS,
  SELLER_TRAINING_MODULES,
  SOCIAL_CHANNELS,
  STATUS_TEXT_CLASS,
  UNIFIED_MESSAGING_CHANNELS,
} from '../data/convergeCatalog';
import {
  CONVERGE_DOMAIN,
  PageId,
  getConfirmedOriginalAppUrl,
  resolveAssetUrl,
} from '../types/navigation';

interface ModuleProps {
  onNavigate: (page: PageId) => void;
}

const SOCIAL_DRAFTS_STORAGE_KEY = 'converge_social_drafts_v1';

interface LocalSocialDraft {
  caption: string;
  aspectRatio: '9:16' | '1:1' | '16:9';
  scheduleDate: string;
  savedAt: string;
}

const DEFAULT_DRAFT: Omit<LocalSocialDraft, 'savedAt'> = {
  caption: 'New neon drop is live on Converge Shop. Synced directly from our storefront catalog.',
  aspectRatio: '9:16',
  scheduleDate: '2026-12-20T14:00',
};

function readSocialDrafts(): Partial<Record<string, LocalSocialDraft>> {
  try {
    const raw = localStorage.getItem(SOCIAL_DRAFTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeSocialDrafts(drafts: Partial<Record<string, LocalSocialDraft>>): boolean {
  try {
    localStorage.setItem(SOCIAL_DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
    return true;
  } catch {
    return false;
  }
}

/* ---------------- 1. SOCIAL HUB ---------------- */
export const SocialHubPage: React.FC<ModuleProps> = ({ onNavigate }) => {
  const [selectedChannel, setSelectedChannel] = useState<BrandIconId>('tiktok');
  const [drafts, setDrafts] = useState<Partial<Record<string, LocalSocialDraft>>>(() =>
    readSocialDrafts()
  );
  const savedForChannel = drafts[selectedChannel];
  const [caption, setCaption] = useState(savedForChannel?.caption ?? DEFAULT_DRAFT.caption);
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '1:1' | '16:9'>(
    savedForChannel?.aspectRatio ?? DEFAULT_DRAFT.aspectRatio
  );
  const [scheduleDate, setScheduleDate] = useState(
    savedForChannel?.scheduleDate ?? DEFAULT_DRAFT.scheduleDate
  );
  const [stagedMessage, setStagedMessage] = useState('');

  const activeChannel =
    SOCIAL_CHANNELS.find((ch) => ch.id === selectedChannel) || SOCIAL_CHANNELS[0];
  const confirmedAppUrl = getConfirmedOriginalAppUrl();

  const handleSelectChannel = (channelId: BrandIconId) => {
    setSelectedChannel(channelId);
    const existing = drafts[channelId];
    setCaption(existing?.caption ?? DEFAULT_DRAFT.caption);
    setAspectRatio(existing?.aspectRatio ?? DEFAULT_DRAFT.aspectRatio);
    setScheduleDate(existing?.scheduleDate ?? DEFAULT_DRAFT.scheduleDate);
    setStagedMessage('');
  };

  const handleSaveLocalDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const savedAt = new Date().toLocaleString();
    const next: Partial<Record<string, LocalSocialDraft>> = {
      ...drafts,
      [activeChannel.id]: { caption, aspectRatio, scheduleDate, savedAt },
    };
    setDrafts(next);
    const ok = writeSocialDrafts(next);
    setStagedMessage(
      ok
        ? `Local preview draft saved in this browser for ${activeChannel.name} (${aspectRatio}) at ${savedAt}. Nothing was transferred to the original Converge app, scheduled, or published.`
        : `Draft preview updated for ${activeChannel.name} (${aspectRatio}), but browser storage is unavailable. Nothing was transferred or published.`
    );
  };

  const handleClearLocalDraft = () => {
    const next = { ...drafts };
    delete next[activeChannel.id];
    setDrafts(next);
    writeSocialDrafts(next);
    setCaption(DEFAULT_DRAFT.caption);
    setAspectRatio(DEFAULT_DRAFT.aspectRatio);
    setScheduleDate(DEFAULT_DRAFT.scheduleDate);
    setStagedMessage(`Cleared saved local draft for ${activeChannel.name}.`);
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-cyan-300">Converge Workspace · Social Hub</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Social Hub & Unified Posting (Stories & Reels)
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-slate-200">
              Review unified social posting concepts across 8 channels. Status labels below are{' '}
              <span className="font-semibold text-amber-300">static / awaiting verification</span>{' '}
              — no live status API is connected, so they do not auto-update after platform approval
              or account authorization.
            </p>
          </div>
          <AppLinkAction
            onNavigate={onNavigate}
            label="Open Social Hub in Original App"
            pendingLabel="App Link Pending — Confirm URL"
            className="whitespace-nowrap shrink-0"
          />
        </div>

        {/* Dedicated Channel Selector with Icons */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
          {SOCIAL_CHANNELS.map((ch) => {
            const active = ch.id === selectedChannel;
            const hasDraft = Boolean(drafts[ch.id]);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleSelectChannel(ch.id)}
                className={`flex min-w-0 flex-col items-center gap-2 rounded-xl border p-3 transition-colors ${
                  active
                    ? 'border-cyan-400 bg-blue-950/40 text-white'
                    : 'border-white/10 bg-[#0b0c16] text-slate-200 hover:border-white/30'
                }`}
              >
                <BrandIcon id={ch.id} className="h-7 w-7 shrink-0" />
                <span className="text-center text-sm font-semibold leading-tight break-words">
                  {ch.name}
                </span>
                {hasDraft && (
                  <span className="text-[11px] font-medium text-cyan-300">Draft saved</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Channel Workspace & Post Composer */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="infinity-surface rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <BrandIcon id={activeChannel.id} className="h-9 w-9" />
              <div>
                <h2 className="font-display text-2xl font-bold text-white">{activeChannel.name}</h2>
                <p className="text-sm font-medium text-amber-300 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{activeChannel.status}</span>
                </p>
                <p className="mt-1 text-xs text-slate-400">{activeChannel.statusNote}</p>
              </div>
            </div>

            <p className="mt-4 text-base leading-relaxed text-slate-100">
              {activeChannel.description}
            </p>

            <div className="mt-5 border-t border-white/10 pt-5 space-y-3 text-sm">
              <div>
                <p className="font-semibold text-slate-300">Supported Formats</p>
                <p className="mt-1 text-white">{activeChannel.formats}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-300">OAuth Scopes</p>
                <p className="mt-1 font-mono-data text-cyan-300 break-all">{activeChannel.scopes}</p>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-base text-slate-200">
              {activeChannel.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="infinity-surface rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <p className="text-sm font-semibold text-amber-300">
              Local Preview Only · No Automated App Transfer
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Local Draft Preview for {activeChannel.name}
            </h2>
            <p className="mt-2 text-base text-slate-200">
              Draft your caption, frame, and target time locally in this browser. Saved drafts are{' '}
              <strong className="text-white">not</strong> transferred to the original Converge app,
              scheduled, or published. Direct handoff requires a confirmed{' '}
              <span className="font-mono-data text-cyan-300">VITE_CONVERGE_APP_URL</span> and a
              verified target route/payload contract on the original app.
            </p>

            <form onSubmit={handleSaveLocalDraft} className="mt-6 space-y-5">
              <div>
                <label htmlFor="hub-caption" className="block text-sm font-semibold text-white">
                  Post Caption
                </label>
                <textarea
                  id="hub-caption"
                  rows={4}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-3 text-base text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="hub-aspect" className="block text-sm font-semibold text-white">
                    Media Aspect Ratio
                  </label>
                  <select
                    id="hub-aspect"
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value as '9:16' | '1:1' | '16:9')}
                    className="mt-2 min-h-[46px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-2.5 text-base text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="9:16">9:16 Vertical (Stories / Reels / TikTok / Shorts)</option>
                    <option value="1:1">1:1 Square (Feed / Carousel)</option>
                    <option value="16:9">16:9 Widescreen (YouTube / LinkedIn)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="hub-schedule" className="block text-sm font-semibold text-white">
                    Target Schedule Time (Local Note)
                  </label>
                  <input
                    id="hub-schedule"
                    type="datetime-local"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="mt-2 min-h-[46px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-2.5 text-base text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="infinity-cta inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-base font-semibold text-white"
                >
                  <Save className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Save Local Draft Preview</span>
                </button>
                {drafts[activeChannel.id] && (
                  <button
                    type="button"
                    onClick={handleClearLocalDraft}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/20 bg-[#040409] px-4 py-2.5 text-base font-medium text-slate-200 hover:border-pink-400/60 hover:text-white"
                  >
                    <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Clear Draft</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('tiktok-verification')}
                  className="inline-flex min-h-[46px] items-center rounded-lg border border-white/20 bg-[#040409] px-5 py-2.5 text-base font-medium text-slate-200 hover:border-cyan-400/60 hover:text-white"
                >
                  Check Verification Status
                </button>
              </div>

              {drafts[activeChannel.id] && !stagedMessage && (
                <p className="text-sm text-cyan-300">
                  Local draft stored in this browser ({drafts[activeChannel.id]?.savedAt}) — not
                  transferred or published.
                </p>
              )}

              {stagedMessage && (
                <div
                  role="status"
                  className="rounded-xl border border-amber-400/40 bg-amber-950/25 p-4 text-base text-white"
                >
                  {stagedMessage}
                </div>
              )}

              {!confirmedAppUrl && (
                <p className="text-sm text-slate-300">
                  Original Converge app handoff is currently unavailable because{' '}
                  <span className="font-mono-data text-amber-300">VITE_CONVERGE_APP_URL</span> has
                  not been confirmed.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 2. BUSINESS ---------------- */
export const BusinessPage: React.FC<ModuleProps> = ({ onNavigate }) => {
  const confirmedAppUrl = getConfirmedOriginalAppUrl();
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-cyan-300">Converge Workspace · Business</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Business Identity, Integrations & Governance
        </h1>
        <p className="mt-3 max-w-3xl text-lg text-slate-200">
          Central business record for <span className="font-semibold text-white">{CONVERGE_DOMAIN}</span>,
          built for brand teams and platform compliance reviewers.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="infinity-surface min-w-0 rounded-xl p-6">
            <p className="text-sm font-medium text-slate-300">Official Business Domain</p>
            <p className="mt-2 break-all font-mono-data text-lg xl:text-xl font-bold text-white">
              {CONVERGE_DOMAIN}
            </p>
            <p className="mt-2 text-base text-slate-200 break-words">
              Publicly accessible website with open Privacy Policy, Terms, Data Deletion, and Contact pages.
            </p>
          </div>
          <div className="infinity-surface min-w-0 rounded-xl p-6">
            <p className="text-sm font-medium text-slate-300">Original Converge Application</p>
            {confirmedAppUrl ? (
              <p className="mt-2 break-all font-mono-data text-sm xl:text-base font-bold text-cyan-300">
                {confirmedAppUrl}
              </p>
            ) : (
              <p className="mt-2 break-words font-mono-data text-sm xl:text-base font-bold text-amber-300">
                Pending URL Confirmation
              </p>
            )}
            <p className="mt-2 text-base text-slate-200 break-words">
              {confirmedAppUrl
                ? 'Houses existing user accounts, database records, OAuth tokens, and Commercial Studio execution.'
                : 'VITE_CONVERGE_APP_URL is unset. Configure the verified HTTPS URL on /connect or in build settings.'}
            </p>
          </div>
          <div className="infinity-surface min-w-0 rounded-xl p-6">
            <p className="text-sm font-medium text-slate-300">Review & Compliance Desk</p>
            <p className="mt-2 break-all font-mono-data text-sm xl:text-base font-bold text-white">
              reviews@convergesocial26.com
            </p>
            <p className="mt-2 text-base text-slate-200 break-words">
              Direct inbox for TikTok, Meta, Google, and Shopify partner verification inquiries.
            </p>
          </div>
        </div>

        <div className="infinity-surface mt-10 overflow-hidden rounded-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 sm:px-6 py-4">
            <h2 className="font-display text-xl font-bold text-white">
              Integration & Verification Ledger
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('tiktok-verification')}
              className="text-sm font-semibold text-cyan-300 hover:text-white"
            >
              TikTok Verification Details →
            </button>
          </div>
          <AuditLedgerTable
            rows={INTEGRATION_LEDGER}
            systemHeader="System"
            statusHeader="Status"
            detailHeader="Details"
          />
        </div>

        {/* Proposed Membership Section (Not an Active Offer) */}
        <section className="infinity-surface mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-purple-300">
                {MEMBERSHIP_PROPOSAL.status} · Pricing Pending Owner Verification
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                {MEMBERSHIP_PROPOSAL.name}: {MEMBERSHIP_PROPOSAL.proposedPrice}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-100">
                {MEMBERSHIP_PROPOSAL.summary}
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                <strong className="text-white">Third-Party Subscriptions Separate:</strong>{' '}
                {MEMBERSHIP_PROPOSAL.thirdPartyNotice}
              </p>
              <p className="mt-2 text-sm text-amber-300">
                {MEMBERSHIP_PROPOSAL.verificationRequired}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[44px] rounded-lg border border-white/25 bg-[#040409] px-5 py-2.5 text-sm font-semibold text-white hover:border-cyan-400/60 whitespace-nowrap shrink-0"
            >
              Inquire About Membership
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

/* ---------------- 3. DISCOVER ---------------- */
const DISCOVER_PLAYBOOKS = [
  {
    id: 'p1',
    niche: 'TikTok + Shopify',
    icon: 'tiktok' as BrandIconId,
    title: '15-Second Product Problem-Solution Hook',
    format: '9:16 Vertical Commercial',
    summary:
      'Open with a 2-second visual contrast, showcase Shopify hero SKU benefits, and end with a shoppable link CTA.',
  },
  {
    id: 'p2',
    niche: 'Printify Merch Drops',
    icon: 'printify' as BrandIconId,
    title: 'Limited Apparel Drop Countdown Sequence',
    format: 'Instagram Reels · Threads · TikTok',
    summary:
      'Three-part teaser, mockup reveal, and launch-day reminder synced directly to Printify product variants.',
  },
  {
    id: 'p3',
    niche: 'CJ Dropshipping',
    icon: 'cj-dropshipping' as BrandIconId,
    title: 'Fast-Dispatch Unboxing & Feature Breakdown',
    format: 'YouTube Shorts · Pinterest Idea Pin',
    summary:
      'Highlight US/EU local warehouse shipping speed alongside clear three-step product demonstration scenes.',
  },
  {
    id: 'p4',
    niche: 'Omnichannel Brand',
    icon: 'youtube' as BrandIconId,
    title: 'Widescreen Commercial + Vertical Cutdown',
    format: '16:9 YouTube + 9:16 Reels',
    summary:
      'Build one master product commercial in AI Commercial Studio and export simultaneous widescreen and vertical versions.',
  },
];

export const DiscoverPage: React.FC<ModuleProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const filtered = DISCOVER_PLAYBOOKS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.niche.toLowerCase().includes(query.toLowerCase()) ||
      p.summary.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-cyan-300">Converge Workspace · Discover</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Discover Commercial & Social Playbooks
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-slate-200">
              Explore structured templates built for Shopify, CJ Dropshipping, Printify, and every
              social channel inside Converge.
            </p>
          </div>
          <div className="w-full md:w-72">
            <label htmlFor="discover-search" className="sr-only">
              Search playbooks
            </label>
            <input
              id="discover-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by channel or store..."
              className="min-h-[44px] w-full rounded-lg border border-white/20 bg-[#0b0c16] px-4 py-2 text-base text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <article key={item.id} className="infinity-surface rounded-2xl p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <BrandIcon id={item.icon} className="h-7 w-7" />
                <div className="text-sm text-slate-300">
                  <span className="font-semibold text-cyan-300">{item.niche}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.format}</span>
                </div>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-white">{item.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">{item.summary}</p>
              <button
                type="button"
                onClick={() => onNavigate('ai-commercial-studio')}
                className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-cyan-300 hover:text-white"
              >
                Load Concept in AI Commercial Studio →
              </button>
            </article>
          ))}
        </div>

        {/* Seller Tools Section (Unverified in Original App) */}
        <section className="mt-14 border-t border-white/10 pt-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-pink-300">
              Seller Tools · Unverified — Owner Confirmation Required
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
              Seller Productivity & Store Tools
            </h2>
            <p className="mt-2 text-base text-slate-200">
              Planned/unverified companion utilities belonging in the original Converge app (not
              duplicated as separate backends on this public website).
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SELLER_TOOLS.map((tool) => (
              <article key={tool.id} className="infinity-surface rounded-xl p-6">
                <p className={`text-sm font-semibold ${STATUS_TEXT_CLASS[tool.status]}`}>
                  {tool.status}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">{tool.name}</h3>
                <p className="mt-2 text-base text-slate-200">{tool.description}</p>
                <p className="mt-3 text-sm text-slate-400">{tool.verificationNote}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Seller Training & Education Section */}
        <section className="mt-14 border-t border-white/10 pt-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-cyan-300">
                Free Website Training Live · Original App Courses Planned
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                Creator & Seller Learning Library
              </h2>
              <p className="mt-2 text-base text-slate-200">
                13 free, beginner-friendly practice lessons are now live in our{' '}
                <strong>Interactive Learning Center</strong> with no paid subscription required.
                Original in-app training modules listed below remain marked <strong>Planned</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('learning-center')}
              className="infinity-cta inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0"
            >
              Open Free Learning Center →
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SELLER_TRAINING_MODULES.map((mod) => (
              <article key={mod.id} className="infinity-surface rounded-xl p-6">
                <p className={`text-sm font-semibold ${STATUS_TEXT_CLASS[mod.status]}`}>
                  {mod.status}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">{mod.name}</h3>
                <p className="mt-2 text-base text-slate-200">{mod.description}</p>
                <p className="mt-3 text-sm text-slate-400">{mod.verificationNote}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

/* ---------------- 4. SHOP (Shopify, CJ Dropshipping, Printify) ---------------- */
export const ShopPage: React.FC<ModuleProps> = ({ onNavigate }) => {
  const [activeStore, setActiveStore] = useState<'shopify' | 'cj-dropshipping' | 'printify'>(
    'shopify'
  );
  const current =
    COMMERCE_PROVIDERS.find((p) => p.id === activeStore) || COMMERCE_PROVIDERS[0];

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-pink-400">Converge Workspace · Shop</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Shop, Multi-Store Commerce & Product Advertising
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-slate-200">
              Dedicated overview for Shopify multi-store management, CJ Dropshipping, Printify,
              product showcases, and product advertising—all linked to the original Converge app
              (<span className="font-semibold text-amber-300">Pending Integration / Approval</span>).
            </p>
          </div>
          <AppLinkAction
            onNavigate={onNavigate}
            label="Manage Storefronts in Original App"
            pendingLabel="App Link Pending — Confirm URL"
            className="whitespace-nowrap shrink-0"
          />
        </div>

        {/* Dedicated Provider Tabs */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {COMMERCE_PROVIDERS.map((provider) => {
            const active = provider.id === activeStore;
            return (
              <button
                key={provider.id}
                type="button"
                onClick={() => setActiveStore(provider.id)}
                className={`flex items-center gap-4 rounded-xl border p-5 text-left transition-colors ${
                  active
                    ? 'border-cyan-400 bg-blue-950/35 text-white'
                    : 'border-white/10 bg-[#0b0c16] text-slate-200 hover:border-white/30'
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#040409]">
                  <BrandIcon id={provider.id} className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white">{provider.name}</p>
                  <p className="text-sm font-medium text-amber-300">{provider.status}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dedicated Provider Detail Panel */}
        <div className="infinity-surface mt-8 rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3.5">
                <BrandIcon id={current.id} className="h-9 w-9" />
                <div>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {current.name} Integration
                  </h2>
                  <p className="text-sm font-medium text-cyan-300">{current.tagline}</p>
                </div>
              </div>

              <p className="mt-5 text-lg leading-relaxed text-slate-100">{current.description}</p>

              <p className="mt-5 text-sm font-semibold text-slate-300">
                Synchronized Data Scope:{' '}
                <span className="font-normal text-white">{current.syncScope}</span>
              </p>

              <ul className="mt-5 space-y-3">
                {current.workflows.map((wf) => (
                  <li key={wf} className="flex items-start gap-3 text-base text-white">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>{wf}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <AppLinkAction
                  onNavigate={onNavigate}
                  label={`Authorize ${current.name} in Original App`}
                  pendingLabel={`App Link Pending for ${current.name}`}
                  className="text-base"
                />
                <button
                  type="button"
                  onClick={() => onNavigate('ai-commercial-studio')}
                  className="inline-flex min-h-[46px] items-center rounded-lg border border-white/25 bg-[#040409] px-5 py-2.5 text-base font-semibold text-white hover:border-cyan-400/60"
                >
                  Create {current.name} Commercial
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MediaFrame
                src={resolveAssetUrl('src/assets/images/showcase_ecommerce_hub_1797497424557.jpg')}
                alt={`${current.name} commerce catalog showcase`}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 5. MESSAGES ---------------- */
const SAMPLE_THREADS = [
  {
    id: 'm1',
    channel: 'tiktok' as BrandIconId,
    channelName: 'TikTok',
    sender: 'Creator & Shopper Inquiries',
    subject: 'Product availability and sizing question on 9:16 drop reel',
    status: 'Routed via Original Converge App',
  },
  {
    id: 'm2',
    channel: 'instagram' as BrandIconId,
    channelName: 'Instagram',
    sender: 'Direct Messages & Story Replies',
    subject: 'Restock inquiry for Shopify storefront collection',
    status: 'Routed via Original Converge App',
  },
  {
    id: 'm3',
    channel: 'shopify' as BrandIconId,
    channelName: 'Shopify',
    sender: 'Order & Fulfillment Notifications',
    subject: 'Merchant catalog & customer support inbox bridge',
    status: 'Pending Storefront Link',
  },
];

export const MessagesPage: React.FC<ModuleProps> = ({ onNavigate }) => {
  const [filterChannel, setFilterChannel] = useState<string>('all');

  const threads =
    filterChannel === 'all'
      ? SAMPLE_THREADS
      : SAMPLE_THREADS.filter((t) => t.channel === filterChannel);

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-cyan-300">Converge Workspace · Messages</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Unified Social & Storefront Messages
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-slate-200">
              Live customer threads and comment replies are retrieved securely inside your original
              Converge application using approved platform OAuth scopes. Status cards below are
              static and awaiting owner verification.
            </p>
          </div>
          <AppLinkAction
            onNavigate={onNavigate}
            label="Open Live Inbox in Original App"
            pendingLabel="App Link Pending — Confirm URL"
            className="whitespace-nowrap shrink-0"
          />
        </div>

        {/* Unified Messaging Channel Statuses (Social, Email, SMS/MMS, WhatsApp) */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {UNIFIED_MESSAGING_CHANNELS.map((ch) => (
            <article key={ch.id} className="infinity-surface rounded-xl p-5">
              <p className={`text-sm font-semibold ${STATUS_TEXT_CLASS[ch.status]}`}>
                {ch.status}
              </p>
              <h2 className="mt-1.5 font-display text-lg font-bold text-white">{ch.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">{ch.description}</p>
              <p className="mt-3 text-xs text-slate-400">{ch.verificationNote}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Sample Rows' },
            { id: 'tiktok', label: 'TikTok' },
            { id: 'instagram', label: 'Instagram' },
            { id: 'shopify', label: 'Shopify' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterChannel(tab.id)}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                filterChannel === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'border border-white/15 bg-[#0b0c16] text-slate-200 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          {threads.map((thread) => (
            <div
              key={thread.id}
              className="infinity-surface flex flex-col justify-between gap-4 rounded-xl p-6 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#040409]">
                  <BrandIcon id={thread.channel} className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-semibold text-white">{thread.channelName}</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span className="text-slate-300">{thread.sender}</span>
                  </div>
                  <p className="mt-1 text-lg font-medium text-white">{thread.subject}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <MessageSquare className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span className="text-sm font-medium text-amber-300">{thread.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------------- 6. AD STUDIO ---------------- */
export const AdStudioPage: React.FC<ModuleProps> = ({ onNavigate }) => {
  const [objective, setObjective] = useState('Storefront Conversions');
  const [channel, setChannel] = useState<BrandIconId>('tiktok');
  const [sourceStore, setSourceStore] = useState<'shopify' | 'cj-dropshipping' | 'printify'>(
    'shopify'
  );
  const [savedBrief, setSavedBrief] = useState(false);

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-pink-300">
              Converge Workspace · Ad Studio · Unverified (Original App Confirmation Required)
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Ad Studio & Product Advertising
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-slate-200">
              Blueprint preview pairing Shopify, CJ Dropshipping, or Printify products with
              cross-channel stories, reels, and ad placements. Live campaigns and ad spend remain
              gated in the original Converge app.
            </p>
          </div>
          <AppLinkAction
            onNavigate={onNavigate}
            label="Open Ad Studio in Original App"
            pendingLabel="App Link Pending — Confirm URL"
            className="whitespace-nowrap shrink-0"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="infinity-surface rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-white">
              Configure Ad Campaign Blueprint
            </h2>

            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="ad-objective" className="block text-sm font-semibold text-white">
                  Campaign Objective
                </label>
                <select
                  id="ad-objective"
                  value={objective}
                  onChange={(e) => setObjective(e.target.value)}
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-2.5 text-base text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="Storefront Conversions">Storefront Conversions</option>
                  <option value="Product Video Views (9:16)">Product Video Views (9:16)</option>
                  <option value="Catalog Retargeting">Catalog Retargeting</option>
                  <option value="Brand Launch Reach">Brand Launch Reach</option>
                </select>
              </div>

              <div>
                <p className="block text-sm font-semibold text-white">Target Placement Channel</p>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {(['tiktok', 'instagram', 'facebook', 'youtube', 'linkedin'] as BrandIconId[]).map(
                    (id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setChannel(id)}
                        className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold capitalize ${
                          channel === id
                            ? 'border-cyan-400 bg-blue-950/40 text-white'
                            : 'border-white/15 bg-[#040409] text-slate-200 hover:border-white/30'
                        }`}
                      >
                        <BrandIcon id={id} className="h-5 w-5" />
                        <span>{id}</span>
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <p className="block text-sm font-semibold text-white">Product Catalog Source</p>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {COMMERCE_PROVIDERS.map((prov) => (
                    <button
                      key={prov.id}
                      type="button"
                      onClick={() => setSourceStore(prov.id)}
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold ${
                        sourceStore === prov.id
                          ? 'border-cyan-400 bg-blue-950/40 text-white'
                          : 'border-white/15 bg-[#040409] text-slate-200 hover:border-white/30'
                      }`}
                    >
                      <BrandIcon id={prov.id} className="h-5 w-5" />
                      <span>{prov.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSavedBrief(true)}
                  className="infinity-cta min-h-[46px] rounded-lg px-6 py-2.5 text-base font-semibold text-white"
                >
                  Prepare Blueprint for Original App
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('ai-commercial-studio')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/25 bg-[#040409] px-5 py-2.5 text-base font-semibold text-white hover:border-cyan-400/60"
                >
                  <Film className="h-4 w-4 text-pink-400" aria-hidden="true" />
                  <span>Generate Video in Commercial Studio</span>
                </button>
              </div>

              {savedBrief && (
                <div
                  role="status"
                  className="rounded-xl border border-cyan-400/40 bg-cyan-950/30 p-4 text-base text-white"
                >
                  Blueprint staged: <strong className="text-cyan-300">{objective}</strong> via{' '}
                  <strong className="capitalize">{channel}</strong> linked to{' '}
                  <strong className="capitalize">{sourceStore.replace('-', ' ')}</strong>. Launch
                  your Original Converge App to authorize ad spend and publish.
                </div>
              )}
            </div>
          </div>

          <div className="infinity-surface rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <MediaFrame
              src={resolveAssetUrl('src/assets/images/showcase_social_studio_1797497425744.jpg')}
              alt="Converge Ad Studio multi-channel campaign desk"
              aspectClass="aspect-[4/3]"
            />
            <h3 className="mt-5 font-display text-xl font-bold text-white">
              Zero Unauthorized Spending
            </h3>
            <p className="mt-2 text-base leading-relaxed text-slate-200">
              This public web platform never triggers paid ad placements or API billing. All live
              ad budgets remain strictly gated inside your authenticated Converge account.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- 7. AI COMMERCIAL STUDIO ---------------- */
export const AICommercialStudioPage: React.FC<ModuleProps> = ({ onNavigate }) => {
  const [productName, setProductName] = useState('Midnight Neon Studio Headphones');
  const [storeOrigin, setStoreOrigin] = useState<'shopify' | 'cj-dropshipping' | 'printify'>(
    'shopify'
  );
  const [duration, setDuration] = useState<'15s' | '30s' | '60s'>('30s');
  const [aspect, setAspect] = useState<'9:16' | '1:1' | '16:9'>('9:16');
  const [storyboardReady, setStoryboardReady] = useState(true);

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-pink-300">
              Converge Workspace · AI Commercial Studio · Unverified
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              AI Commercial Studio & Creative Tools
            </h1>
            <p className="mt-2 max-w-2xl text-lg text-slate-200">
              Preview commercial briefs here—do not treat Commercial Studio as fully operational
              until live backend capabilities are verified by the owner in the original Converge
              app.
            </p>
          </div>
          <AppLinkAction
            onNavigate={onNavigate}
            label="Launch Original Commercial Studio"
            pendingLabel="App Link Pending — Confirm URL"
            className="whitespace-nowrap shrink-0"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="infinity-surface rounded-2xl p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-white">Commercial Brief</h2>
            <div className="mt-5 space-y-5">
              <div>
                <label htmlFor="cs-product" className="block text-sm font-semibold text-white">
                  Product / Campaign Name
                </label>
                <input
                  id="cs-product"
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="mt-2 min-h-[46px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-2.5 text-base text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <p className="block text-sm font-semibold text-white">Catalog Provider</p>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {COMMERCE_PROVIDERS.map((prov) => (
                    <button
                      key={prov.id}
                      type="button"
                      onClick={() => setStoreOrigin(prov.id)}
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold ${
                        storeOrigin === prov.id
                          ? 'border-cyan-400 bg-blue-950/40 text-white'
                          : 'border-white/15 bg-[#040409] text-slate-200'
                      }`}
                    >
                      <BrandIcon id={prov.id} className="h-5 w-5" />
                      <span>{prov.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="cs-duration" className="block text-sm font-semibold text-white">
                    Spot Duration
                  </label>
                  <select
                    id="cs-duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value as '15s' | '30s' | '60s')}
                    className="mt-2 min-h-[46px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-2.5 text-base text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="15s">15 Seconds (Hook Cut)</option>
                    <option value="30s">30 Seconds (Standard Spot)</option>
                    <option value="60s">60 Seconds (Feature Film)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="cs-aspect" className="block text-sm font-semibold text-white">
                    Output Frame
                  </label>
                  <select
                    id="cs-aspect"
                    value={aspect}
                    onChange={(e) => setAspect(e.target.value as '9:16' | '1:1' | '16:9')}
                    className="mt-2 min-h-[46px] w-full rounded-lg border border-white/20 bg-[#040409] px-4 py-2.5 text-base text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="9:16">9:16 (TikTok / Reels)</option>
                    <option value="1:1">1:1 (Social Feed)</option>
                    <option value="16:9">16:9 (YouTube / Web)</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStoryboardReady(true)}
                className="infinity-cta inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-base font-semibold text-white"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Update Storyboard Outline</span>
              </button>
            </div>
          </div>

          <div className="infinity-surface rounded-2xl p-6 sm:p-8 lg:col-span-6">
            <MediaFrame
              src={resolveAssetUrl('src/assets/images/showcase_ai_commercial_1797497425632.jpg')}
              alt="Converge AI Commercial Studio stage"
              aspectClass="aspect-[16/9]"
            />

            {storyboardReady && (
              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-white">
                    Commercial Storyboard Preview
                  </h3>
                  <span className="font-mono-data text-sm text-cyan-300">
                    {duration} · {aspect} · {storeOrigin}
                  </span>
                </div>

                <div className="space-y-3 text-base text-slate-200">
                  <div className="rounded-lg border border-white/10 bg-[#040409] p-3.5">
                    <p className="text-sm font-semibold text-cyan-300">01. Opening Hook (0–3s)</p>
                    <p className="mt-1 text-white">
                      Hero macro reveal of {productName || 'featured product'} under electric blue
                      and neon purple rim lighting.
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#040409] p-3.5">
                    <p className="text-sm font-semibold text-purple-300">
                      02. Core Value Sequence
                    </p>
                    <p className="mt-1 text-white">
                      Three-beat feature showcase pulled from {storeOrigin} product specifications
                      with crisp white caption callouts.
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#040409] p-3.5">
                    <p className="text-sm font-semibold text-pink-400">03. End Card & Shop CTA</p>
                    <p className="mt-1 text-white">
                      Converge Neon Infinity lockup directing viewers to {CONVERGE_DOMAIN} storefront
                      checkout.
                    </p>
                  </div>
                </div>

                <AppLinkAction
                  onNavigate={onNavigate}
                  variant="link"
                  label="Render Final Video Inside Original Converge Commercial Studio"
                  pendingLabel="App Link Pending — Confirm Original App URL"
                />
              </div>
            )}
          </div>
        </div>

        {/* Creative Capabilities Audit Matrix (Avatars, Photo-to-Video, Voiceovers, Stories/Reels, Commercial Creation) */}
        <section className="mt-12 border-t border-white/10 pt-10">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Creative Tools Capability Status
          </h2>
          <p className="mt-2 text-base text-slate-200">
            Status for stories/reels creation, AI avatars, photo-to-video, voiceovers, and
            commercial creation pending owner verification in the original Converge app.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CREATIVE_CAPABILITIES.map((cap) => (
              <article key={cap.id} className="infinity-surface rounded-xl p-5">
                <p className={`text-sm font-semibold ${STATUS_TEXT_CLASS[cap.status]}`}>
                  {cap.status}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-white">{cap.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{cap.description}</p>
                <p className="mt-3 text-xs text-slate-400">{cap.verificationNote}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
