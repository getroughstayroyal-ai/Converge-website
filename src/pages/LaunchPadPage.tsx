import React, { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Info, Search } from 'lucide-react';
import { ConvergeLogo } from '../components/ConvergeLogo';
import { BrandIcon } from '../components/IntegrationIconMapper';
import {
  APPLE_APP_STORE_URL,
  AudienceSegment,
  GOOGLE_PLAY_STORE_URL,
  LAUNCH_PAD_APPS,
  LaunchPadSource,
  PricingTier,
} from '../data/launchPadCatalog';
import { PageId } from '../types/navigation';

interface LaunchPadPageProps {
  onNavigate: (page: PageId) => void;
}

const PRICING_COLOR: Record<PricingTier, string> = {
  Free: 'text-cyan-300',
  'Free Trial': 'text-purple-300',
  Paid: 'text-pink-400',
};

export const LaunchPadPage: React.FC<LaunchPadPageProps> = ({ onNavigate }) => {
  const [sourceFilter, setSourceFilter] = useState<'all' | LaunchPadSource>('all');
  const [pricingFilter, setPricingFilter] = useState<'all' | PricingTier>('all');
  const [audienceFilter, setAudienceFilter] = useState<'all' | AudienceSegment>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => Array.from(new Set(LAUNCH_PAD_APPS.map((app) => app.category))).sort(),
    []
  );

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LAUNCH_PAD_APPS.filter((app) => {
      if (sourceFilter !== 'all' && app.source !== sourceFilter) return false;
      if (pricingFilter !== 'all' && app.pricingTier !== pricingFilter) return false;
      if (audienceFilter !== 'all' && !app.audiences.includes(audienceFilter)) return false;
      if (categoryFilter !== 'all' && app.category !== categoryFilter) return false;
      if (q) {
        const hay = `${app.name} ${app.description} ${app.category} ${app.sourceLabel} ${app.pricingTier} ${app.audiences.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [sourceFilter, pricingFilter, audienceFilter, categoryFilter, query]);

  const resetFilters = () => {
    setSourceFilter('all');
    setPricingFilter('all');
    setAudienceFilter('all');
    setCategoryFilter('all');
    setQuery('');
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <section className="border-b border-white/10 pb-10">
          <p className="text-base font-medium text-cyan-300">
            Launch Pad · Centralized Marketplace
          </p>
          <h1
            className="mt-3 max-w-4xl font-display font-bold tracking-tight text-white [text-wrap:balance]"
            style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)', lineHeight: 1.08 }}
          >
            One Centralized Marketplace for{' '}
            <span className="infinity-gradient-text">
              Creators, Online Sellers, and Small Businesses
            </span>
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-100">
            Discover companion apps from the <strong>Google Play Store</strong> and{' '}
            <strong>Apple App Store</strong> alongside{' '}
            <strong>Converge’s own built-in applications</strong>—clearly labeled as{' '}
            <span className="font-semibold text-cyan-300">Free</span>,{' '}
            <span className="font-semibold text-purple-300">Free Trial</span>, or{' '}
            <span className="font-semibold text-pink-400">Paid</span> so you can pick the right
            tools without leaving Launch Pad.
          </p>

          {/* Honest App Store Publication Disclosure */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-cyan-400/30 bg-[#0b0c16] p-4 text-sm sm:text-base text-slate-200">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
            <p>
              <strong className="text-white">Store Availability Notice:</strong> Converge itself is
              currently available as a web platform and is{' '}
              <strong className="text-white">not yet verified as published</strong> on the Google
              Play Store or Apple App Store. Launch Pad’s store discovery links connect you to
              official third-party companion listings on Google Play and the Apple App Store.
            </p>
          </div>
        </section>

        {/* Three Prominent Discovery Pillars */}
        <section className="py-10">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Google Play Store Discovery */}
            <article className="infinity-surface infinity-surface-hover flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#040409]">
                    <BrandIcon id="google-play" className="h-7 w-7" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      Google Play Store
                    </h2>
                    <p className="text-sm text-slate-300">Android App Discovery</p>
                  </div>
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-200">
                  Browse official Android tools for storefront management, short-form video, and
                  supplier fulfillment—labeled Free, Free Trial, or Paid.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setSourceFilter('google-play')}
                  className="text-sm font-semibold text-cyan-300 hover:text-white"
                >
                  Filter Play Store Apps →
                </button>
                <a
                  href={GOOGLE_PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
                >
                  <span>Open Play Store</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Apple App Store Discovery */}
            <article className="infinity-surface infinity-surface-hover flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#040409]">
                    <BrandIcon id="app-store" className="h-7 w-7" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">Apple App Store</h2>
                    <p className="text-sm text-slate-300">iPhone & iPad Discovery</p>
                  </div>
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-200">
                  Discover official iOS companion apps for creators, print-on-demand sellers, and
                  retail teams—clearly tagged by pricing tier.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setSourceFilter('app-store')}
                  className="text-sm font-semibold text-cyan-300 hover:text-white"
                >
                  Filter App Store Apps →
                </button>
                <a
                  href={APPLE_APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
                >
                  <span>Open App Store</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Converge Built-In Applications */}
            <article className="infinity-surface infinity-surface-hover flex flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-[#040409]">
                    <ConvergeLogo size="sm" showWordmark={false} />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      Converge Built-In Apps
                    </h2>
                    <p className="text-sm text-slate-300">Web Workspace Modules</p>
                  </div>
                </div>
                <p className="mt-4 text-base leading-relaxed text-slate-200">
                  Launch Social Hub, Shop, Messages, Discover, Business, Ad Studio, and AI
                  Commercial Studio directly from one place.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setSourceFilter('converge')}
                  className="text-sm font-semibold text-cyan-300 hover:text-white"
                >
                  Filter Built-In Apps →
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('app-connection')}
                  className="text-sm font-medium text-slate-300 hover:text-white"
                >
                  Original App Link
                </button>
              </div>
            </article>
          </div>
        </section>

        <div className="infinity-hairline" />

        {/* Interactive Marketplace Filters & Search */}
        <section className="py-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-4">
              {/* Source Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-semibold text-slate-300">Source:</span>
                {(
                  [
                    ['all', 'All Sources'],
                    ['converge', 'Converge Built-In'],
                    ['google-play', 'Google Play Store'],
                    ['app-store', 'Apple App Store'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSourceFilter(id)}
                    className={`min-h-[40px] max-w-full rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      sourceFilter === id
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                        : 'border border-white/15 bg-[#0b0c16] text-slate-200 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Pricing Tier Filter (Free / Free Trial / Paid) */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-semibold text-slate-300">Pricing:</span>
                {(
                  [
                    ['all', 'All Pricing'],
                    ['Free', 'Free'],
                    ['Free Trial', 'Free Trial'],
                    ['Paid', 'Paid'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPricingFilter(id)}
                    className={`min-h-[40px] max-w-full rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      pricingFilter === id
                        ? 'bg-gradient-to-r from-cyan-600 via-blue-600 to-pink-600 text-white'
                        : 'border border-white/15 bg-[#0b0c16] text-slate-200 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Audience Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-sm font-semibold text-slate-300">Built For:</span>
                {(
                  [
                    ['all', 'All Audiences'],
                    ['Creators', 'Creators'],
                    ['Online Sellers', 'Online Sellers'],
                    ['Small Businesses', 'Small Businesses'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setAudienceFilter(id)}
                    className={`min-h-[40px] max-w-full rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      audienceFilter === id
                        ? 'bg-white/15 text-white border border-cyan-400/50'
                        : 'border border-white/15 bg-[#0b0c16] text-slate-200 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category & Search Controls */}
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
              <div className="w-full sm:w-64 lg:w-80">
                <label htmlFor="launchpad-category" className="block text-sm font-semibold text-slate-300 mb-1.5">
                  Category
                </label>
                <select
                  id="launchpad-category"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="min-h-[46px] w-full rounded-lg border border-white/20 bg-[#0b0c16] px-4 py-2.5 text-base text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="w-full sm:flex-1 lg:w-80">
                <label htmlFor="launchpad-search" className="sr-only">
                  Search Launch Pad apps
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="launchpad-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search apps, stores, or pricing..."
                    className="min-h-[46px] w-full rounded-lg border border-white/20 bg-[#0b0c16] pl-10 pr-4 py-2.5 text-base text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-6 flex items-center justify-between text-sm text-slate-300">
            <p className="tabular-nums">
              Showing <strong className="text-white">{filteredApps.length}</strong> of{' '}
              <strong className="text-white">{LAUNCH_PAD_APPS.length}</strong> listings
            </p>
            {(sourceFilter !== 'all' ||
              pricingFilter !== 'all' ||
              audienceFilter !== 'all' ||
              categoryFilter !== 'all' ||
              query.trim() !== '') && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold text-cyan-300 hover:text-white"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* App Cards Grid */}
          {filteredApps.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredApps.map((app) => (
                <article
                  key={app.id}
                  className="infinity-surface infinity-surface-hover flex flex-col justify-between rounded-xl p-6"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#040409]">
                        {app.icon === 'converge' ? (
                          <ConvergeLogo size="sm" showWordmark={false} />
                        ) : (
                          <BrandIcon id={app.icon} className="h-6 w-6" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-white leading-snug">
                          {app.name}
                        </h3>
                        <p className="mt-1 text-sm text-slate-300">
                          <span>{app.sourceLabel}</span>
                          <span aria-hidden="true"> · </span>
                          <span className={`font-semibold ${PRICING_COLOR[app.pricingTier]}`}>
                            {app.pricingTier}
                          </span>
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-slate-200">
                      {app.description}
                    </p>

                    <div className="mt-4 space-y-1 text-sm text-slate-300">
                      <p>
                        Category: <span className="text-white">{app.category}</span>
                      </p>
                      <p>
                        For: <span className="text-white">{app.audiences.join(' · ')}</span>
                      </p>
                      <p className="text-slate-400">{app.pricingNote}</p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    {app.internalRoute ? (
                      <button
                        type="button"
                        onClick={() => onNavigate(app.internalRoute!)}
                        className="inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white"
                      >
                        <span>{app.actionLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <a
                        href={app.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-cyan-300 hover:text-white"
                      >
                        <span>{app.actionLabel}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="infinity-surface mt-6 rounded-2xl p-10 text-center">
              <p className="font-display text-xl font-bold text-white">
                No marketplace listings match those filters
              </p>
              <p className="mt-2 text-base text-slate-300">
                Try clearing a pricing tier, source, or search term to view all apps.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="infinity-cta mt-5 min-h-[44px] rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
