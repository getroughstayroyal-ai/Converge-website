import React from 'react';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  GraduationCap,
  Link2,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { AuditLedgerTable } from '../components/AuditLedgerTable';
import { BrandIcon } from '../components/IntegrationIconMapper';
import { ConvergeLogo } from '../components/ConvergeLogo';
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
  ROUTES,
  getConfirmedOriginalAppUrl,
  resolveAssetUrl,
  toAppHref,
} from '../types/navigation';

interface PlatformOverviewPageProps {
  onNavigate: (page: PageId) => void;
}

const WORKSPACE_MODULES: { id: PageId; num: string; title: string; summary: string }[] = [
  {
    id: 'social-hub',
    num: '01.',
    title: 'Social Hub',
    summary: 'Compose, preview, and schedule posts across TikTok, Instagram, Facebook, YouTube, X, LinkedIn, Pinterest, and Threads.',
  },
  {
    id: 'business',
    num: '02.',
    title: 'Business',
    summary: 'Manage convergesocial26.com brand identity, team access, and verified API integration statuses.',
  },
  {
    id: 'discover',
    num: '03.',
    title: 'Discover',
    summary: 'Browse proven commercial formats, product launch blueprints, and channel-native campaign ideas.',
  },
  {
    id: 'shop',
    num: '04.',
    title: 'Shop',
    summary: 'Sync product catalogs and fulfillment across Shopify, CJ Dropshipping, and Printify without duplicate stores.',
  },
  {
    id: 'messages',
    num: '05.',
    title: 'Messages',
    summary: 'Review audience comments, creator DMs, and customer storefront questions in one unified inbox.',
  },
  {
    id: 'ad-studio',
    num: '06.',
    title: 'Ad Studio',
    summary: 'Structure paid social ad campaigns linked to live commerce SKUs across Meta, TikTok, and YouTube.',
  },
  {
    id: 'ai-commercial-studio',
    num: '07.',
    title: 'AI Commercial Studio',
    summary: 'Turn catalog items into 9:16, 1:1, and 16:9 commercial video scripts, storyboards, and studio renders.',
  },
  {
    id: 'launch-pad',
    num: '08.',
    title: 'Launch Pad Marketplace',
    summary: 'One centralized marketplace uniting Google Play Store discovery, Apple App Store discovery, and Converge built-in apps with Free, Free Trial, and Paid labels.',
  },
  {
    id: 'learning-center',
    num: '09.',
    title: 'Learning Center',
    summary: 'Free, beginner-friendly, step-by-step training across 13 lessons covering Shopify, Printify, CJ Dropshipping, margins, social marketing, and Launch Pad.',
  },
];

export const PlatformOverviewPage: React.FC<PlatformOverviewPageProps> = ({ onNavigate }) => {
  const confirmedAppUrl = getConfirmedOriginalAppUrl();

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Hero Command Header */}
        <section className="grid grid-cols-1 items-center gap-8 border-b border-white/10 pb-12 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-7">
            <p className="text-base font-medium text-cyan-300 break-words">
              Converge Web Platform · {CONVERGE_DOMAIN}
            </p>
            <h1
              className="mt-3 font-display font-bold tracking-tight text-white [text-wrap:balance] break-words"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3.25rem)', lineHeight: 1.08 }}
            >
              Unified Workspace for{' '}
              <span className="infinity-gradient-text">
                Social Channels, Storefronts, and AI Commercials
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-100">
              Converge mirrors your core application modules—Social Hub, Business, Discover, Shop,
              Messages, Ad Studio, and AI Commercial Studio—while keeping your original accounts,
              database, and integrations as the single source of truth.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {confirmedAppUrl ? (
                <a
                  href={confirmedAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="infinity-cta inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-lg px-5 py-2.5 text-sm sm:text-base font-semibold text-white"
                >
                  <span>Open Original Converge App</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href={toAppHref(ROUTES['app-connection'].path)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('app-connection');
                  }}
                  className="infinity-cta inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-lg px-5 py-2.5 text-sm sm:text-base font-semibold text-white"
                >
                  <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Connect Original Converge App</span>
                </a>
              )}

              <a
                href={toAppHref(ROUTES['learning-center'].path)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('learning-center');
                }}
                className="inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-lg border border-cyan-400/55 bg-[#0b0c16] px-4 py-2.5 text-sm sm:text-base font-semibold text-white transition-colors hover:border-cyan-300"
              >
                <GraduationCap className="h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
                <span>Start Free Training</span>
              </a>

              <a
                href={toAppHref(ROUTES['launch-pad'].path)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('launch-pad');
                }}
                className="inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-lg border border-pink-400/50 bg-[#0b0c16] px-4 py-2.5 text-sm sm:text-base font-semibold text-white transition-colors hover:border-pink-300"
              >
                <Rocket className="h-5 w-5 shrink-0 text-pink-400" aria-hidden="true" />
                <span>Explore Launch Pad</span>
              </a>

              <a
                href={toAppHref(ROUTES['tiktok-verification'].path)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('tiktok-verification');
                }}
                className="inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-lg border border-white/25 bg-[#0b0c16] px-4 py-2.5 text-sm sm:text-base font-semibold text-white transition-colors hover:border-cyan-300"
              >
                <ShieldCheck className="h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
                <span>TikTok Verification</span>
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <MediaFrame
              src={resolveAssetUrl('src/assets/images/hero_converge_infinity_1797497424599.jpg')}
              alt="Converge Neon Infinity studio environment"
              aspectClass="aspect-[1200/670]"
              width={1200}
              height={670}
              priority
            />
          </div>
        </section>

        {/* Mirrored Application Modules Grid */}
        <section className="py-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Converge Platform Modules
              </h2>
              <p className="mt-2 text-lg text-slate-200">
                Select any module to inspect and interact with its workspace directly.
              </p>
            </div>
            <a
              href={toAppHref(ROUTES['app-connection'].path)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('app-connection');
              }}
              className="inline-flex items-center gap-2 text-base font-semibold text-cyan-300 hover:text-white"
            >
              <Link2 className="h-4 w-4" aria-hidden="true" />
              <span>Configure Original App Link</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WORKSPACE_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="infinity-surface infinity-surface-hover flex flex-col justify-between rounded-xl p-6 text-left"
              >
                <div>
                  <p className="text-sm font-semibold text-cyan-300">{mod.num}</p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white">{mod.title}</h3>
                  <p className="mt-2.5 text-base leading-relaxed text-slate-200">{mod.summary}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                  Open {mod.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </section>

        <div className="infinity-hairline" />

        {/* Prominent Launch Pad Centralized Marketplace Spotlight */}
        <section className="py-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-pink-400">Launch Pad · App Marketplace</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                One Centralized Marketplace for Creators, Online Sellers, and Small Businesses
              </h2>
              <p className="mt-2 text-lg text-slate-200">
                Discover companion tools from the Google Play Store and Apple App Store alongside
                Converge’s own built-in apps—every listing clearly labeled{' '}
                <span className="font-semibold text-cyan-300">Free</span>,{' '}
                <span className="font-semibold text-purple-300">Free Trial</span>, or{' '}
                <span className="font-semibold text-pink-400">Paid</span>.
              </p>
            </div>
            <a
              href={toAppHref(ROUTES['launch-pad'].path)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('launch-pad');
              }}
              className="inline-flex items-center gap-2 text-base font-semibold text-cyan-300 hover:text-white whitespace-nowrap shrink-0"
            >
              <span>Open Full Launch Pad</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <button
              type="button"
              onClick={() => onNavigate('launch-pad')}
              className="infinity-surface infinity-surface-hover flex flex-col justify-between rounded-xl p-6 text-left"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#040409]">
                    <BrandIcon id="google-play" className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">Google Play Store</h3>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  Android Discovery · Free · Free Trial · Paid
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-slate-200">
                  Explore official Android apps for Shopify stores, TikTok creation, CJ
                  Dropshipping sourcing, and commercial video editing.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                Browse Play Store Discovery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('launch-pad')}
              className="infinity-surface infinity-surface-hover flex flex-col justify-between rounded-xl p-6 text-left"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#040409]">
                    <BrandIcon id="app-store" className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">Apple App Store</h3>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  iPhone & iPad Discovery · Free · Free Trial · Paid
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-slate-200">
                  Discover official iOS companion tools for Printify merch drops, YouTube Studio,
                  Shopify POS, and commercial creative editing.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                Browse App Store Discovery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('launch-pad')}
              className="infinity-surface infinity-surface-hover flex flex-col justify-between rounded-xl p-6 text-left"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-400/35 bg-[#040409]">
                    <ConvergeLogo size="sm" showWordmark={false} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Converge Built-In Apps
                  </h3>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  Web Workspace · Free · Free Trial · Paid
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-slate-200">
                  Launch Social Hub, Shop, Messages, Discover, Business, Ad Studio, and AI
                  Commercial Studio from one hub.
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                Explore Built-In Apps
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>

          <p className="mt-5 text-sm text-slate-300">
            Note: Converge itself is currently a web platform and is not yet verified as published
            in the Google Play Store or Apple App Store.
          </p>
        </section>

        <div className="infinity-hairline" />

        {/* Dedicated Commerce Providers: Shopify, CJ Dropshipping, Printify */}
        <section className="py-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                E-Commerce & Fulfillment Integrations
              </h2>
              <p className="mt-2 text-lg text-slate-200">
                Dedicated storefront and sourcing connections synced through your original Converge Shop.
              </p>
            </div>
            <a
              href={toAppHref(ROUTES['commerce-integrations'].path)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('commerce-integrations');
              }}
              className="text-base font-semibold text-cyan-300 hover:text-white"
            >
              Inspect All Commerce Providers →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMMERCE_PROVIDERS.map((provider) => (
              <article key={provider.id} className="infinity-surface rounded-xl p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#040409]">
                      <BrandIcon id={provider.id} className="h-7 w-7" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{provider.name}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm font-medium text-amber-300 flex items-center gap-1.5">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{provider.status}</span>
                </p>
                <p className="mt-3 text-base leading-relaxed text-slate-200">
                  {provider.description}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white"
                >
                  Open {provider.name} in Shop
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </section>

        <div className="infinity-hairline" />

        {/* Dedicated Social Channels */}
        <section className="py-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Social Channels
              </h2>
              <p className="mt-2 text-lg text-slate-200">
                Dedicated scopes, formats, and static status placeholders awaiting verification
                (no live API status check).
              </p>
            </div>
            <a
              href={toAppHref(ROUTES['social-channels'].path)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('social-channels');
              }}
              className="text-base font-semibold text-cyan-300 hover:text-white"
            >
              Inspect All 8 Channels →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SOCIAL_CHANNELS.map((channel) => (
              <button
                key={channel.id}
                type="button"
                onClick={() => onNavigate('social-channels')}
                className="infinity-surface infinity-surface-hover flex flex-col justify-between rounded-xl p-5 text-left"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#040409]">
                      <BrandIcon id={channel.id} className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{channel.name}</h3>
                  </div>
                  <p className="mt-3 text-sm font-medium text-amber-300 flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{channel.status}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">{channel.formats}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <div className="infinity-hairline" />

        {/* Unified Messages, Seller Tools, Creative Tools, Training & Proposed Membership Summary */}
        <section className="py-12 space-y-12">
          <div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Unified Messages, Seller Tools & Creative Capabilities
                </h2>
                <p className="mt-1.5 text-lg text-slate-200">
                  Accurate status classifications for every requested feature—no mock claims or
                  duplicate backends.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* Unified Messages */}
              <div className="infinity-surface rounded-xl p-6">
                <h3 className="font-display text-xl font-bold text-white">Unified Messages</h3>
                <ul className="mt-4 space-y-2.5 text-sm sm:text-base">
                  {UNIFIED_MESSAGING_CHANNELS.map((ch) => (
                    <li key={ch.id} className="border-b border-white/10 pb-2 last:border-b-0">
                      <span className="font-semibold text-white">{ch.name}</span>
                      <span aria-hidden="true" className="text-slate-500"> · </span>
                      <span className={`text-sm font-semibold ${STATUS_TEXT_CLASS[ch.status]}`}>
                        {ch.status}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate('messages')}
                  className="mt-4 text-sm font-semibold text-cyan-300 hover:text-white"
                >
                  Open Messages Overview →
                </button>
              </div>

              {/* Seller Tools */}
              <div className="infinity-surface rounded-xl p-6">
                <h3 className="font-display text-xl font-bold text-white">Seller Tools</h3>
                <ul className="mt-4 space-y-2.5 text-sm sm:text-base">
                  {SELLER_TOOLS.map((tool) => (
                    <li key={tool.id} className="border-b border-white/10 pb-2 last:border-b-0">
                      <span className="font-semibold text-white">{tool.name}</span>
                      <span aria-hidden="true" className="text-slate-500"> · </span>
                      <span className={`text-sm font-semibold ${STATUS_TEXT_CLASS[tool.status]}`}>
                        {tool.status}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate('discover')}
                  className="mt-4 text-sm font-semibold text-cyan-300 hover:text-white"
                >
                  Inspect Seller Tools & Training →
                </button>
              </div>

              {/* Creative Studio Capabilities */}
              <div className="infinity-surface rounded-xl p-6">
                <h3 className="font-display text-xl font-bold text-white">Creative Studio Tools</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {CREATIVE_CAPABILITIES.map((cap) => (
                    <li key={cap.id} className="border-b border-white/10 pb-1.5 last:border-b-0">
                      <span className="font-semibold text-white">{cap.name}</span>
                      <span aria-hidden="true" className="text-slate-500"> · </span>
                      <span className={`font-semibold ${STATUS_TEXT_CLASS[cap.status]}`}>
                        {cap.status}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate('ai-commercial-studio')}
                  className="mt-4 text-sm font-semibold text-cyan-300 hover:text-white"
                >
                  Open Creative Studio Overview →
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Seller Training & Education */}
            <div className="infinity-surface rounded-xl p-6 lg:col-span-6">
              <p className="text-sm font-semibold text-cyan-300">
                Free Website Training Live · Original App Courses Planned
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                Seller Training & Interactive Learning Center
              </h3>
              <p className="mt-2 text-base text-slate-200">
                Start 13 free step-by-step practice lessons right now on this website—no paid
                subscription required. Original app-integrated courses remain Planned until
                verified.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-200">
                {SELLER_TRAINING_MODULES.map((m) => (
                  <li key={m.id}>
                    <span className="font-semibold text-white">{m.name}</span>
                    <span aria-hidden="true" className="text-slate-500"> · </span>
                    <span className="text-purple-300">{m.status}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('learning-center')}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white"
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Open Free Learning Center (13 Lessons)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Proposed Membership */}
            <div className="infinity-surface rounded-xl p-6 lg:col-span-6">
              <p className="text-sm font-semibold text-purple-300">
                {MEMBERSHIP_PROPOSAL.status} · Not an Active Offer
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                {MEMBERSHIP_PROPOSAL.name}: {MEMBERSHIP_PROPOSAL.proposedPrice}
              </h3>
              <p className="mt-2 text-base text-slate-200">{MEMBERSHIP_PROPOSAL.summary}</p>
              <p className="mt-3 text-sm text-slate-300">
                <strong className="text-white">Third-party subscriptions are separate.</strong>{' '}
                Shopify, Printify, CJ Dropshipping, ad spend, carriers, and third-party apps are
                billed directly by their respective providers.
              </p>
            </div>
          </div>
        </section>

        <div className="infinity-hairline" />

        {/* Accurate Integration & TikTok Verification Ledger */}
        <section className="pt-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Platform Verification & Feature Audit Ledger
              </h2>
              <p className="mt-2 text-lg text-slate-200">
                Transparent status for TikTok reviewers, Meta reviewers, and connected partners.
              </p>
            </div>
            <a
              href={toAppHref(ROUTES['tiktok-verification'].path)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('tiktok-verification');
              }}
              className="text-base font-semibold text-pink-400 hover:text-white"
            >
              Open TikTok Verification Dossier →
            </a>
          </div>

          <div className="infinity-surface mt-6 rounded-xl overflow-hidden">
            <AuditLedgerTable
              rows={INTEGRATION_LEDGER}
              systemHeader="System / Integration"
              statusHeader="Current Status"
              detailHeader="Notes"
            />
          </div>
        </section>
      </div>
    </div>
  );
};
