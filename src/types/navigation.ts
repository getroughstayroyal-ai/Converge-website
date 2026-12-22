export type PageId =
  | 'home'
  | 'social-hub'
  | 'business'
  | 'discover'
  | 'shop'
  | 'messages'
  | 'ad-studio'
  | 'ai-commercial-studio'
  | 'launch-pad'
  | 'learning-center'
  | 'commerce-integrations'
  | 'social-channels'
  | 'tiktok-verification'
  | 'app-connection'
  | 'contact'
  | 'privacy-policy'
  | 'terms'
  | 'data-deletion';

export interface RouteMeta {
  id: PageId;
  path: string;
  label: string;
  title: string;
  description: string;
}

export const ROUTES: Record<PageId, RouteMeta> = {
  home: {
    id: 'home',
    path: '/',
    label: 'Overview',
    title: 'Converge – Social, E-Commerce & AI Commercial Platform',
    description:
      'Converge functional web platform connecting Social Hub, Business, Discover, Shop, Messages, Ad Studio, and AI Commercial Studio at convergesocial26.com.',
  },
  'social-hub': {
    id: 'social-hub',
    path: '/social-hub',
    label: 'Social Hub',
    title: 'Social Hub – Converge Platform',
    description:
      'Unified multi-channel publishing, scheduling, and channel readiness across TikTok, Instagram, Facebook, YouTube, X, LinkedIn, Pinterest, and Threads.',
  },
  business: {
    id: 'business',
    path: '/business',
    label: 'Business',
    title: 'Business – Converge Platform',
    description:
      'Business workspace profile, integration verification status, and original Converge application bridge for convergesocial26.com.',
  },
  discover: {
    id: 'discover',
    path: '/discover',
    label: 'Discover',
    title: 'Discover – Converge Platform',
    description:
      'Explore trending commercial formats, social commerce playbooks, and multi-channel campaign templates.',
  },
  shop: {
    id: 'shop',
    path: '/shop',
    label: 'Shop',
    title: 'Shop & Commerce Providers – Converge Platform',
    description:
      'Dedicated e-commerce storefront management for Shopify, CJ Dropshipping, and Printify synchronized with Converge.',
  },
  messages: {
    id: 'messages',
    path: '/messages',
    label: 'Messages',
    title: 'Messages – Converge Platform',
    description:
      'Centralized audience comments, creator inquiries, and storefront support workflows connected to Converge.',
  },
  'ad-studio': {
    id: 'ad-studio',
    path: '/ad-studio',
    label: 'Ad Studio',
    title: 'Ad Studio – Converge Platform',
    description:
      'Plan cross-channel social ad campaigns across TikTok, Meta, YouTube, and LinkedIn with transparent budget and SKU linking.',
  },
  'ai-commercial-studio': {
    id: 'ai-commercial-studio',
    path: '/ai-commercial-studio',
    label: 'AI Commercial Studio',
    title: 'AI Commercial Studio – Converge Platform',
    description:
      'Build product commercial scripts, storyboards, and 9:16, 1:1, and 16:9 campaign assets connected to your original Converge studio.',
  },
  'launch-pad': {
    id: 'launch-pad',
    path: '/launch-pad',
    label: 'Launch Pad',
    title: 'Launch Pad Marketplace – Converge Platform',
    description:
      'One centralized marketplace for creators, online sellers, and small businesses featuring Google Play Store discovery, Apple App Store discovery, and Converge built-in apps labeled Free, Free Trial, and Paid.',
  },
  'learning-center': {
    id: 'learning-center',
    path: '/learning-center',
    label: 'Learning Center',
    title: 'Converge Interactive Learning Center – Free Step-by-Step Training',
    description:
      'Free, beginner-friendly, step-by-step training lessons covering Shopify, Printify, CJ Dropshipping, product research, profit margins, social marketing, stories/reels, messaging, and Launch Pad discovery.',
  },
  'commerce-integrations': {
    id: 'commerce-integrations',
    path: '/integrations/commerce',
    label: 'Commerce Providers',
    title: 'Shopify, CJ Dropshipping & Printify – Converge',
    description:
      'Dedicated integration details and sync architecture for Shopify, CJ Dropshipping, and Printify on Converge.',
  },
  'social-channels': {
    id: 'social-channels',
    path: '/integrations/social',
    label: 'Social Channels',
    title: 'Social Channels – Converge Platform',
    description:
      'Dedicated integration sections for TikTok, Instagram, Facebook, YouTube, X, LinkedIn, Pinterest, and Threads.',
  },
  'tiktok-verification': {
    id: 'tiktok-verification',
    path: '/tiktok-verification',
    label: 'TikTok Verification',
    title: 'TikTok App Verification & Pending Integrations – Converge',
    description:
      'Public verification dossier for TikTok Developer Review, requested scopes, pending integrations, and legal links.',
  },
  'app-connection': {
    id: 'app-connection',
    path: '/connect',
    label: 'Original App Link',
    title: 'Connect Original Converge Application – convergesocial26.com',
    description:
      'Connect this public web platform directly to your existing Converge application, user accounts, and database without creating duplicate systems.',
  },
  contact: {
    id: 'contact',
    path: '/contact',
    label: 'Contact',
    title: 'Contact Converge – Support & Platform Review Desk',
    description:
      'Contact Converge support, privacy officers, and platform verification reviewers at convergesocial26.com.',
  },
  'privacy-policy': {
    id: 'privacy-policy',
    path: '/privacy-policy',
    label: 'Privacy Policy',
    title: 'Privacy Policy – Converge',
    description:
      'Converge Privacy Policy covering TikTok, Meta, Google, Shopify, CJ Dropshipping, and Printify integrations.',
  },
  terms: {
    id: 'terms',
    path: '/terms',
    label: 'Terms of Service',
    title: 'Terms of Service – Converge',
    description:
      'Converge Terms of Service governing public website access, connected social accounts, commerce stores, and AI Commercial Studio.',
  },
  'data-deletion': {
    id: 'data-deletion',
    path: '/data-deletion',
    label: 'Data Deletion',
    title: 'Data Deletion Instructions – Converge',
    description:
      'Instructions for revoking TikTok, Meta, Google, and commerce integrations and permanently deleting Converge account data.',
  },
};

function normalizeBase(raw: string): string {
  const trimmed = (raw || '/').trim();
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export const APP_BASE_URL = normalizeBase(import.meta.env.BASE_URL || '/');

export function toAppHref(routePath: string): string {
  const clean = routePath.startsWith('/') ? routePath.slice(1) : routePath;
  if (!clean) return APP_BASE_URL;
  return `${APP_BASE_URL}${clean}`;
}

export function resolveAssetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${APP_BASE_URL}${clean}`;
}

export function stripBasePath(pathname: string): string {
  const baseNoTrailing = APP_BASE_URL === '/' ? '' : APP_BASE_URL.slice(0, -1);
  if (baseNoTrailing && pathname.toLowerCase().startsWith(baseNoTrailing.toLowerCase())) {
    const rest = pathname.slice(baseNoTrailing.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname || '/';
}

/**
 * Restores deep-link paths redirected by dist/404.html on GitHub Pages static hosting.
 * Must run once before React initializes route state.
 */
export function restoreSpaRedirectPath(): void {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const redirected = params.get('p');
  if (!redirected) return;

  const originalQuery = params.get('q') || '';
  const decodedPath = redirected.startsWith('/') ? redirected : `/${redirected}`;
  const targetUrl = `${toAppHref(decodedPath)}${originalQuery}${window.location.hash}`;
  window.history.replaceState(null, '', targetUrl);
}

export function resolvePageFromPath(pathname: string): PageId {
  const stripped = stripBasePath(pathname);
  const normalized = stripped.toLowerCase().replace(/\/+$/, '') || '/';
  const match = Object.values(ROUTES).find((route) => route.path === normalized);
  if (match) return match.id;
  if (normalized === '/privacy') return 'privacy-policy';
  if (normalized === '/terms-of-service') return 'terms';
  if (normalized === '/deletion' || normalized === '/user-data-deletion') return 'data-deletion';
  if (normalized === '/app') return 'app-connection';
  if (normalized === '/features') return 'social-hub';
  if (normalized === '/about') return 'business';
  if (normalized === '/launchpad' || normalized === '/marketplace') return 'launch-pad';
  if (
    normalized === '/training' ||
    normalized === '/learn' ||
    normalized === '/academy' ||
    normalized === '/learning'
  ) {
    return 'learning-center';
  }
  return 'home';
}

export const CONVERGE_DOMAIN = 'convergesocial26.com';
const ENV_CONVERGE_APP_URL = (import.meta.env.VITE_CONVERGE_APP_URL || '').trim();
const APP_URL_STORAGE_KEY = 'converge_original_app_url';

export type OriginalAppUrlSource = 'env' | 'localStorage' | 'none';

export function getEnvOriginalAppUrl(): string | null {
  if (ENV_CONVERGE_APP_URL && /^https:\/\//i.test(ENV_CONVERGE_APP_URL)) {
    return ENV_CONVERGE_APP_URL.replace(/\/+$/, '');
  }
  return null;
}

export function getOriginalAppUrlSource(): OriginalAppUrlSource {
  try {
    const stored = localStorage.getItem(APP_URL_STORAGE_KEY);
    if (stored && /^https:\/\//i.test(stored.trim())) {
      return 'localStorage';
    }
  } catch {
    // Ignore storage access errors
  }
  if (getEnvOriginalAppUrl()) return 'env';
  return 'none';
}

export function getConfirmedOriginalAppUrl(): string | null {
  try {
    const stored = localStorage.getItem(APP_URL_STORAGE_KEY);
    if (stored && /^https:\/\//i.test(stored.trim())) {
      return stored.trim().replace(/\/+$/, '');
    }
  } catch {
    // Ignore storage access errors
  }
  return getEnvOriginalAppUrl();
}

export function isOriginalAppUrlConfigured(): boolean {
  return getConfirmedOriginalAppUrl() !== null;
}

export function isPublicWebsiteUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();
    return host === CONVERGE_DOMAIN || host === `www.${CONVERGE_DOMAIN}`;
  } catch {
    return false;
  }
}

export function setOriginalAppUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!/^https:\/\//i.test(trimmed)) return false;
  try {
    new URL(trimmed);
    localStorage.setItem(APP_URL_STORAGE_KEY, trimmed.replace(/\/+$/, ''));
    return true;
  } catch {
    return false;
  }
}

export function clearOriginalAppUrl(): void {
  try {
    localStorage.removeItem(APP_URL_STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}
