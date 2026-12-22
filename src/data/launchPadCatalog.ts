import { BrandIconId } from '../components/IntegrationIconMapper';
import { PageId } from '../types/navigation';

export type LaunchPadSource = 'converge' | 'google-play' | 'app-store';
export type PricingTier = 'Free' | 'Free Trial' | 'Paid';
export type AudienceSegment = 'Creators' | 'Online Sellers' | 'Small Businesses';

export interface LaunchPadAppItem {
  id: string;
  name: string;
  source: LaunchPadSource;
  sourceLabel: string;
  pricingTier: PricingTier;
  pricingNote: string;
  audiences: AudienceSegment[];
  category: string;
  description: string;
  icon: BrandIconId | 'converge';
  internalRoute?: PageId;
  externalUrl?: string;
  actionLabel: string;
}

export const GOOGLE_PLAY_STORE_URL = 'https://play.google.com/store/apps';
export const APPLE_APP_STORE_URL = 'https://apps.apple.com/';

export const LAUNCH_PAD_APPS: LaunchPadAppItem[] = [
  /* -------- Converge Built-In Web Applications -------- */
  {
    id: 'converge-social-hub',
    name: 'Converge Social Hub',
    source: 'converge',
    sourceLabel: 'Converge Built-In',
    pricingTier: 'Free',
    pricingNote: 'Public web preview included',
    audiences: ['Creators', 'Online Sellers', 'Small Businesses'],
    category: 'Social Publishing',
    description:
      'Stage posts, inspect OAuth scopes, and coordinate calendars across TikTok, Instagram, Facebook, YouTube, X, LinkedIn, Pinterest, and Threads.',
    icon: 'converge',
    internalRoute: 'social-hub',
    actionLabel: 'Open Social Hub',
  },
  {
    id: 'converge-shop',
    name: 'Converge Shop',
    source: 'converge',
    sourceLabel: 'Converge Built-In',
    pricingTier: 'Free',
    pricingNote: 'Connect existing store accounts',
    audiences: ['Online Sellers', 'Small Businesses'],
    category: 'E-Commerce Sync',
    description:
      'Dedicated storefront hub for Shopify, CJ Dropshipping, and Printify synchronized through your original Converge application.',
    icon: 'converge',
    internalRoute: 'shop',
    actionLabel: 'Open Shop',
  },
  {
    id: 'converge-ai-commercial-studio',
    name: 'AI Commercial Studio',
    source: 'converge',
    sourceLabel: 'Converge Built-In',
    pricingTier: 'Free Trial',
    pricingNote: 'Public brief preview only; live studio status & pricing pending owner verification',
    audiences: ['Creators', 'Online Sellers', 'Small Businesses'],
    category: 'Video Production',
    description:
      'Plan product commercial scripts, storyboards, and 9:16, 1:1, or 16:9 briefs for the original Commercial Studio backend (live rendering unverified from this repo).',
    icon: 'converge',
    internalRoute: 'ai-commercial-studio',
    actionLabel: 'Open Commercial Studio',
  },
  {
    id: 'converge-ad-studio',
    name: 'Converge Ad Studio',
    source: 'converge',
    sourceLabel: 'Converge Built-In',
    pricingTier: 'Paid',
    pricingNote: 'Proposed paid/ad-spend workflows; no billing active on this public site',
    audiences: ['Online Sellers', 'Small Businesses'],
    category: 'Paid Campaigns',
    description:
      'Structure multi-channel ad blueprints tied to storefront SKUs across TikTok, Meta, YouTube, and LinkedIn (live spend stays in the original app).',
    icon: 'converge',
    internalRoute: 'ad-studio',
    actionLabel: 'Open Ad Studio',
  },
  {
    id: 'converge-messages',
    name: 'Converge Messages',
    source: 'converge',
    sourceLabel: 'Converge Built-In',
    pricingTier: 'Free',
    pricingNote: 'Public overview; Email, SMS/MMS & WhatsApp live status unverified',
    audiences: ['Creators', 'Small Businesses'],
    category: 'Customer Messaging',
    description:
      'Unified inbox preview covering social comments/DMs plus Email, SMS/MMS, and WhatsApp capabilities pending owner verification.',
    icon: 'converge',
    internalRoute: 'messages',
    actionLabel: 'Open Messages',
  },
  {
    id: 'converge-discover',
    name: 'Converge Discover',
    source: 'converge',
    sourceLabel: 'Converge Built-In',
    pricingTier: 'Free',
    pricingNote: 'Open template, seller-tool & planned training discovery',
    audiences: ['Creators', 'Online Sellers', 'Small Businesses'],
    category: 'Campaign Playbooks',
    description:
      'Explore commercial video hooks, Seller Tools (unverified in original app), and planned Seller Training & Education playbooks.',
    icon: 'converge',
    internalRoute: 'discover',
    actionLabel: 'Open Discover',
  },
  {
    id: 'converge-business',
    name: 'Converge Business',
    source: 'converge',
    sourceLabel: 'Converge Built-In',
    pricingTier: 'Free',
    pricingNote: 'Compliance & governance center',
    audiences: ['Small Businesses', 'Online Sellers'],
    category: 'Workspace Management',
    description:
      'Centralize domain details, integration verification statuses, and direct bridge controls for your original Converge app.',
    icon: 'converge',
    internalRoute: 'business',
    actionLabel: 'Open Business',
  },

  /* -------- Google Play Store App Discovery -------- */
  {
    id: 'play-shopify-mobile',
    name: 'Shopify Mobile',
    source: 'google-play',
    sourceLabel: 'Google Play Store',
    pricingTier: 'Free Trial',
    pricingNote: 'Free app download · Store plan after trial',
    audiences: ['Online Sellers', 'Small Businesses'],
    category: 'Store Management',
    description:
      'Track orders, manage products, and check storefront analytics on Android alongside your Converge Shop catalog.',
    icon: 'shopify',
    externalUrl: 'https://play.google.com/store/search?q=Shopify&c=apps',
    actionLabel: 'View on Google Play',
  },
  {
    id: 'play-tiktok-studio',
    name: 'TikTok for Business & Creator',
    source: 'google-play',
    sourceLabel: 'Google Play Store',
    pricingTier: 'Free',
    pricingNote: 'Free on Google Play Store',
    audiences: ['Creators', 'Online Sellers'],
    category: 'Short-Form Video',
    description:
      'Discover official TikTok Android tools for mobile video editing, audience analytics, and creator shop management.',
    icon: 'tiktok',
    externalUrl: 'https://play.google.com/store/search?q=TikTok+Studio&c=apps',
    actionLabel: 'View on Google Play',
  },
  {
    id: 'play-cj-dropshipping',
    name: 'CJ Dropshipping Mobile',
    source: 'google-play',
    sourceLabel: 'Google Play Store',
    pricingTier: 'Free',
    pricingNote: 'Free to browse · Pay per fulfilled order',
    audiences: ['Online Sellers', 'Small Businesses'],
    category: 'Product Sourcing',
    description:
      'Search supplier inventory, compare local warehouse shipping times, and monitor fulfillment orders from Android.',
    icon: 'cj-dropshipping',
    externalUrl: 'https://play.google.com/store/search?q=CJ+Dropshipping&c=apps',
    actionLabel: 'View on Google Play',
  },
  {
    id: 'play-pro-editor',
    name: 'Mobile Video & Caption Suites',
    source: 'google-play',
    sourceLabel: 'Google Play Store',
    pricingTier: 'Paid',
    pricingNote: 'Optional paid tiers on Google Play',
    audiences: ['Creators', 'Small Businesses'],
    category: 'Commercial Editing',
    description:
      'Browse premium Android editing and commercial color-grading apps to polish clips before publishing via Converge.',
    icon: 'google-play',
    externalUrl: 'https://play.google.com/store/search?q=video+editor+for+business&c=apps',
    actionLabel: 'Discover on Google Play',
  },

  /* -------- Apple App Store Discovery -------- */
  {
    id: 'apple-printify-app',
    name: 'Printify Companion & Merch Tools',
    source: 'app-store',
    sourceLabel: 'Apple App Store',
    pricingTier: 'Free',
    pricingNote: 'Free to browse · Pay per printed order',
    audiences: ['Creators', 'Online Sellers', 'Small Businesses'],
    category: 'Print on Demand',
    description:
      'Explore iOS merch mockup, design, and Printify fulfillment apps suited for creator apparel drops.',
    icon: 'printify',
    externalUrl: 'https://apps.apple.com/us/search?term=Printify',
    actionLabel: 'View on App Store',
  },
  {
    id: 'apple-youtube-studio',
    name: 'YouTube Studio for iOS',
    source: 'app-store',
    sourceLabel: 'Apple App Store',
    pricingTier: 'Free',
    pricingNote: 'Free on Apple App Store',
    audiences: ['Creators', 'Small Businesses'],
    category: 'Channel Analytics',
    description:
      'Monitor Shorts and 16:9 commercial video performance, respond to comments, and adjust thumbnails on iPhone or iPad.',
    icon: 'youtube',
    externalUrl: 'https://apps.apple.com/us/search?term=YouTube+Studio',
    actionLabel: 'View on App Store',
  },
  {
    id: 'apple-shopify-pos',
    name: 'Shopify POS & Store Suite',
    source: 'app-store',
    sourceLabel: 'Apple App Store',
    pricingTier: 'Free Trial',
    pricingNote: 'Trial available · Paid plans for retail scale',
    audiences: ['Online Sellers', 'Small Businesses'],
    category: 'Omnichannel Retail',
    description:
      'Pair in-person pop-up sales with online storefronts on iPhone and iPad using official Apple App Store listings.',
    icon: 'shopify',
    externalUrl: 'https://apps.apple.com/us/search?term=Shopify+POS',
    actionLabel: 'View on App Store',
  },
  {
    id: 'apple-creative-pro',
    name: 'iOS Commercial Video & Design Apps',
    source: 'app-store',
    sourceLabel: 'Apple App Store',
    pricingTier: 'Paid',
    pricingNote: 'Paid apps & subscriptions via App Store',
    audiences: ['Creators', 'Small Businesses'],
    category: 'Creative Production',
    description:
      'Discover pro-grade iOS camera, audio mastering, and brand design tools for high-contrast product commercials.',
    icon: 'app-store',
    externalUrl: 'https://apps.apple.com/us/search?term=commercial+video+editor',
    actionLabel: 'Discover on App Store',
  },
];
