export type FeatureStatus =
  | 'Verified Available'
  | 'Beta / Testing'
  | 'Pending Integration / Approval'
  | 'Planned'
  | 'Unverified';

export type IntegrationStatus = FeatureStatus;

export interface CommerceProvider {
  id: 'shopify' | 'cj-dropshipping' | 'printify';
  name: string;
  tagline: string;
  status: FeatureStatus;
  accentColor: string;
  syncScope: string;
  description: string;
  workflows: string[];
  originalAppRoute: string;
}

export interface SocialChannelSpec {
  id:
    | 'tiktok'
    | 'instagram'
    | 'facebook'
    | 'youtube'
    | 'x'
    | 'linkedin'
    | 'pinterest'
    | 'threads';
  name: string;
  status: FeatureStatus;
  statusNote: string;
  priorityBadge?: string;
  formats: string;
  scopes: string;
  description: string;
  capabilities: string[];
}

export interface AuditedFeatureItem {
  id: string;
  name: string;
  status: FeatureStatus;
  description: string;
  verificationNote: string;
}

export const STATUS_TEXT_CLASS: Record<FeatureStatus, string> = {
  'Verified Available': 'text-cyan-300',
  'Beta / Testing': 'text-blue-300',
  'Pending Integration / Approval': 'text-amber-300',
  Planned: 'text-purple-300',
  Unverified: 'text-pink-300',
};

export const COMMERCE_PROVIDERS: CommerceProvider[] = [
  {
    id: 'shopify',
    name: 'Shopify',
    tagline: 'Multi-Store Catalog, Inventory, Product Showcases & Advertising Handoff',
    status: 'Pending Integration / Approval',
    accentColor: 'text-[#95BF47]',
    syncScope: 'Multi-Store SKUs · Variants · Pricing · Inventory · Product Showcases · Ad Links',
    description:
      'Designed to manage multiple Shopify storefronts inside the original Converge application—supporting product showcases, catalog sync, and product advertising links without duplicating your store database.',
    workflows: [
      'Multi-store Shopify catalog management and SKU synchronization (owner verification required)',
      'Product showcase formatting for social posts, stories, reels, and commercial briefs',
      'Product advertising link preparation handing off directly to your original Converge app',
    ],
    originalAppRoute: '/shop/shopify',
  },
  {
    id: 'cj-dropshipping',
    name: 'CJ Dropshipping',
    tagline: 'Global Sourcing, Warehouse Availability & Fulfillment Sync',
    status: 'Pending Integration / Approval',
    accentColor: 'text-orange-400',
    syncScope: 'Supplier SKUs · Shipping Tiers · Warehouse Stock · Order Tracking',
    description:
      'Designed to link your CJ Dropshipping catalog via the original Converge workspace to browse sourced products, review warehouse shipping options, and prepare product showcases and ads.',
    workflows: [
      'Import CJ Dropshipping product specs and supplier imagery into Shop (pending store link)',
      'Review supplier warehouse dispatch options before launching product advertising',
      'Stage sourced products for video commercial scripts inside AI Commercial Studio',
    ],
    originalAppRoute: '/shop/cj-dropshipping',
  },
  {
    id: 'printify',
    name: 'Printify',
    tagline: 'Print-on-Demand Apparel, Merch Drops & Mockup Publishing',
    status: 'Pending Integration / Approval',
    accentColor: 'text-emerald-400',
    syncScope: 'POD Blueprints · Mockups · Print Providers · Order Webhooks',
    description:
      'Designed to synchronize Printify print-on-demand apparel, accessories, and creator merch mockups inside the original Converge Shop module for showcases and social drops.',
    workflows: [
      'Organize Printify mockups and variant sizing matrices in Converge Shop (pending store link)',
      'Stage apparel and merch launch posts across social channels and stories/reels',
      'Coordinate product advertising concepts directly from Printify catalog items',
    ],
    originalAppRoute: '/shop/printify',
  },
];

export const SOCIAL_CHANNELS: SocialChannelSpec[] = [
  {
    id: 'tiktok',
    name: 'TikTok',
    status: 'Pending Integration / Approval',
    statusNote:
      'Static status · Awaiting TikTok developer review & owner verification (no live API status check).',
    priorityBadge: 'Priority Verification Target',
    formats: '9:16 Reels / Short-Form Video · Stories · Photo Carousels',
    scopes: 'user.info.basic · video.upload · video.publish',
    description:
      'Short-form vertical video publishing, draft staging, and creator analytics via official TikTok Login Kit and Content Posting API. Not yet operational until TikTok app verification is approved.',
    capabilities: [
      'Intended 9:16 video export from AI Commercial Studio to TikTok Creator Inbox or Feed',
      'Explicit creator consent screen before requesting video.upload and video.publish scopes',
      'Caption, disclosure, and shoppable product link attachment (pending TikTok review)',
    ],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    status: 'Pending Integration / Approval',
    statusNote:
      'Static status · Awaiting Meta app review & owner verification (no live API status check).',
    formats: 'Reels · Stories · Carousel Posts · Product Tags',
    scopes: 'instagram_basic · instagram_content_publish · pages_show_list',
    description:
      'Publish Reels, visual carousels, and story sequences to connected Instagram Professional accounts managed inside Converge once Meta app verification is approved.',
    capabilities: [
      'Native Reels, Stories, and Carousel previewing with safe-zone crop guides',
      'Comment and DM routing concept for Unified Messages',
      'Product showcase tagging for Shopify and Printify storefronts',
    ],
  },
  {
    id: 'facebook',
    name: 'Facebook',
    status: 'Pending Integration / Approval',
    statusNote:
      'Static status · Awaiting Meta app review & owner verification (no live API status check).',
    formats: 'Page Video · Reels · Stories · Feed Posts',
    scopes: 'pages_manage_posts · pages_read_engagement · catalog_management',
    description:
      'Manage Facebook Business Pages, cross-post commercial video cuts, and monitor page inbox conversations from one workspace after Meta verification.',
    capabilities: [
      'Scheduled Page video, Reels, Stories, and link post publishing',
      'Comment and Page Messenger triage inside Unified Messages',
      'Shared Meta Commerce catalog verification readiness',
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube',
    status: 'Pending Integration / Approval',
    statusNote:
      'Static status · Awaiting Google OAuth verification & owner confirmation (no live API status check).',
    formats: 'YouTube Shorts · 16:9 Commercials · Channel Playlists',
    scopes: 'youtube.upload · youtube.readonly',
    description:
      'Publish 9:16 Shorts and 16:9 widescreen product commercials to verified YouTube channels via the original Converge app once Google OAuth approval is complete.',
    capabilities: [
      'Dual Shorts (9:16) and widescreen (16:9) upload metadata templates',
      'Chapter timestamps and shoppable pinned description links',
      'Channel performance review inside Converge Business',
    ],
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    status: 'Pending Integration / Approval',
    statusNote:
      'Static status · Awaiting X developer portal approval & owner confirmation (no live API status check).',
    formats: 'Video Clips · Product Launch Threads · Media Cards',
    scopes: 'tweet.read · tweet.write · users.read',
    description:
      'Schedule launch announcements, customer updates, and commercial video clips for product drops via authorized X API credentials.',
    capabilities: [
      'Multi-post launch thread builder with scheduled release intervals',
      'Direct video card attachment for 16:9 and 1:1 studio exports',
      'Mention tracking planned for Unified Messages',
    ],
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    status: 'Pending Integration / Approval',
    statusNote:
      'Static status · Awaiting LinkedIn app approval & owner confirmation (no live API status check).',
    formats: 'Company Page Video · B2B Case Posts · Document Carousels',
    scopes: 'w_organization_social · r_organization_social',
    description:
      'Publish brand announcements, B2B e-commerce milestones, and executive updates to LinkedIn Company Pages once approved.',
    capabilities: [
      'Company Page scheduling with brand compliance approval',
      'Widescreen brand film distribution from AI Commercial Studio',
      'Organization engagement tracking inside Converge Business',
    ],
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    status: 'Pending Integration / Approval',
    statusNote:
      'Static status · Awaiting Pinterest app approval & owner confirmation (no live API status check).',
    formats: 'Product Pins · Idea Pins · Shoppable Boards',
    scopes: 'pins:read · pins:write · boards:read',
    description:
      'Distribute product pins and vertical video pins linked straight to your Shopify, CJ Dropshipping, or Printify store URLs once approved.',
    capabilities: [
      'Pin board mapping by product category',
      'Direct destination URL tagging for shopping traffic',
      'Vertical 9:16 commercial clip publishing',
    ],
  },
  {
    id: 'threads',
    name: 'Threads',
    status: 'Pending Integration / Approval',
    statusNote:
      'Static status · Awaiting Meta Threads API review & owner confirmation (no live API status check).',
    formats: 'Text & Media Posts · Product Drop Updates',
    scopes: 'threads_basic · threads_content_publish',
    description:
      'Share conversational launch updates and short clips synchronized with your Instagram calendar after Meta API approval.',
    capabilities: [
      'Cross-scheduling alongside Instagram Reels and Stories drops',
      'Media carousel and short clip attachments',
      'Consistent brand voice across conversational channels',
    ],
  },
];

export const UNIFIED_MESSAGING_CHANNELS: AuditedFeatureItem[] = [
  {
    id: 'msg-social',
    name: 'Social Comments & Direct Messages',
    status: 'Pending Integration / Approval',
    description:
      'Centralized triage concept for TikTok, Instagram, Facebook, and Shopify storefront inquiries routed through the original Converge app.',
    verificationNote: 'Requires platform OAuth approvals and owner verification in the original app.',
  },
  {
    id: 'msg-email',
    name: 'Email Messaging',
    status: 'Unverified',
    description:
      'Unified brand email inbox and customer reply workflows inside Converge Messages.',
    verificationNote: 'Owner confirmation required on connected email provider and live status in the original app.',
  },
  {
    id: 'msg-sms-mms',
    name: 'SMS / MMS Messaging',
    status: 'Unverified',
    description:
      'Two-way text and multimedia customer communication workflows for drops and order updates.',
    verificationNote: 'Owner confirmation required on SMS/MMS provider, carrier registration, and live availability.',
  },
  {
    id: 'msg-whatsapp',
    name: 'WhatsApp Business Messaging',
    status: 'Unverified',
    description:
      'WhatsApp customer inquiry and order-support message routing inside Unified Messages.',
    verificationNote: 'Owner confirmation required on WhatsApp Business API approval and live connection status.',
  },
];

export const SELLER_TOOLS: AuditedFeatureItem[] = [
  {
    id: 'tool-product-research',
    name: 'Product Research',
    status: 'Unverified',
    description:
      'Evaluate trending SKUs, demand angles, and supplier fit for Shopify, CJ Dropshipping, and Printify stores.',
    verificationNote: 'Not inspectable from this web workspace; confirm live status in the original Converge app.',
  },
  {
    id: 'tool-profit-calculator',
    name: 'Profit Calculator',
    status: 'Unverified',
    description:
      'Estimate unit margins after product cost, shipping, platform fees, and ad spend targets.',
    verificationNote: 'Confirm whether live calculator is active inside the original Converge app.',
  },
  {
    id: 'tool-store-health',
    name: 'Store Health Checker',
    status: 'Unverified',
    description:
      'Review storefront readiness, catalog gaps, broken links, and conversion fundamentals across connected stores.',
    verificationNote: 'Owner verification required to confirm active checks and supported store platforms.',
  },
  {
    id: 'tool-bg-remover',
    name: 'AI Background Remover',
    status: 'Unverified',
    description:
      'Clean up product photography for Shopify showcases, Printify mockups, and commercial video scenes.',
    verificationNote: 'Owner verification required to confirm model backend, usage limits, and live availability.',
  },
];

export const CREATIVE_CAPABILITIES: AuditedFeatureItem[] = [
  {
    id: 'creative-ad-studio',
    name: 'Ad Studio',
    status: 'Unverified',
    description:
      'Campaign brief builder pairing product catalogs from Shopify, CJ Dropshipping, or Printify with target social ad channels.',
    verificationNote: 'Interactive preview lives here; live ad creation/spend requires owner verification in original app.',
  },
  {
    id: 'creative-stories-reels',
    name: 'Stories & Reels Creation',
    status: 'Pending Integration / Approval',
    description:
      '9:16 vertical framing, caption pacing, and launch-ready templates for Instagram Stories/Reels, TikTok, and YouTube Shorts.',
    verificationNote: 'Live cross-channel publishing depends on Meta and TikTok developer approvals.',
  },
  {
    id: 'creative-commercial-studio',
    name: 'AI Commercial Studio',
    status: 'Unverified',
    description:
      'Storyboard and brief staging for 15s, 30s, and 60s product commercials exporting to 9:16, 1:1, and 16:9 formats.',
    verificationNote: 'Not confirmed as fully operational from this isolated repo; owner verification required in original app.',
  },
  {
    id: 'creative-avatars',
    name: 'AI Avatars',
    status: 'Unverified',
    description:
      'Presenter-style commercial spokesperson workflows for product explainers and brand ads.',
    verificationNote: 'Owner verification required to confirm live provider, consent safeguards, and availability.',
  },
  {
    id: 'creative-photo-to-video',
    name: 'Photo-to-Video',
    status: 'Unverified',
    description:
      'Animate product images and storefront photography into short-form commercial clips.',
    verificationNote: 'Owner verification required to confirm active rendering pipeline in the original Converge app.',
  },
  {
    id: 'creative-voiceovers',
    name: 'AI Voiceovers',
    status: 'Unverified',
    description:
      'Timed narration scripts and commercial voice tracks paired with scene storyboards.',
    verificationNote: 'Owner verification required to confirm supported languages, voices, and live status.',
  },
  {
    id: 'creative-commercial-creation',
    name: 'Commercial Creation & Export',
    status: 'Unverified',
    description:
      'End-to-end commercial video assembly linking product SKU specs, callouts, and brand end cards.',
    verificationNote: 'Final video rendering occurs only in the original Converge app (not duplicated here).',
  },
];

export const SELLER_TRAINING_MODULES: AuditedFeatureItem[] = [
  {
    id: 'train-launch',
    name: 'Storefront & Product Launch Playbooks',
    status: 'Planned',
    description:
      'Step-by-step guides for connecting Shopify, CJ Dropshipping, and Printify catalogs and preparing first product showcases.',
    verificationNote: 'Planned curriculum — not yet launched as an active training portal.',
  },
  {
    id: 'train-creative',
    name: 'Short-Form Commercial & Reels Workshops',
    status: 'Planned',
    description:
      'Practical tutorials covering 9:16 hooks, storytelling structure, product lighting, and ad compliance basics.',
    verificationNote: 'Planned curriculum — scheduled for future Converge release.',
  },
  {
    id: 'train-growth',
    name: 'Social Commerce Compliance & Growth Guides',
    status: 'Planned',
    description:
      'Clear walkthroughs for TikTok, Meta, and YouTube creator policies, margins, and sustainable customer messaging.',
    verificationNote: 'Planned curriculum — owner confirmation required before publishing launch dates.',
  },
];

export const MEMBERSHIP_PROPOSAL = {
  name: 'Converge Membership (Proposed)',
  proposedPrice: '$11.99 / month',
  status: 'Planned' as FeatureStatus,
  isActiveOffer: false,
  summary:
    'A proposed $11.99/month Converge membership concept for unified workspace access. Pricing, included tool limits, billing terms, and launch availability are NOT yet finalized or verified as an active offer.',
  thirdPartyNotice:
    'Third-party subscriptions and platform costs (such as Shopify, Printify, CJ Dropshipping, paid mobile apps, ad spend, SMS/email carriers, or external AI providers) are completely separate and billed directly by those providers.',
  verificationRequired:
    'Owner confirmation required on final price, billing provider, trial terms, and exact included features before accepting payments or presenting this as an active offer.',
};

export const INTEGRATION_LEDGER = [
  {
    system: 'Converge Neon Web Public Website & Legal Routes',
    category: 'Web & Legal',
    status: 'Verified Available' as FeatureStatus,
    detail: 'All public pages, Launch Pad marketplace preview, Privacy Policy, Terms, Data Deletion, TikTok Verification, and Contact routes return HTTP 200 without login.',
  },
  {
    system: 'Original Converge Application, Accounts & Database',
    category: 'Core Backend',
    status: 'Unverified' as FeatureStatus,
    detail: 'Lives in a separate project; no duplicate DB created here. Connects via VITE_CONVERGE_APP_URL (currently unset; owner must confirm deployed URL).',
  },
  {
    system: 'TikTok Developer App (Login Kit & Content Posting API)',
    category: 'Social Hub',
    status: 'Pending Integration / Approval' as FeatureStatus,
    detail: 'Static status — awaiting verification (no live API check). Not yet operational; awaits TikTok developer review of convergesocial26.com compliance URLs and video scopes.',
  },
  {
    system: 'Meta (Instagram, Facebook, Threads) Graph API',
    category: 'Social Hub',
    status: 'Pending Integration / Approval' as FeatureStatus,
    detail: 'Static status — awaiting verification (no live API check). App review and business verification tied to convergesocial26.com compliance URLs.',
  },
  {
    system: 'YouTube, X, LinkedIn & Pinterest OAuth Apps',
    category: 'Social Hub',
    status: 'Pending Integration / Approval' as FeatureStatus,
    detail: 'Static status — awaiting verification (no live API check). OAuth handoff belongs in original Converge app; statuses do not auto-update here.',
  },
  {
    system: 'Unified Messages (Email, SMS/MMS & WhatsApp)',
    category: 'Messaging',
    status: 'Unverified' as FeatureStatus,
    detail: 'Not inspectable from this website repo; owner must confirm live providers and carrier/Meta approvals in original app.',
  },
  {
    system: 'Shopify Multi-Store, Printify & CJ Dropshipping',
    category: 'Commerce',
    status: 'Pending Integration / Approval' as FeatureStatus,
    detail: 'Store authorization, multi-store sync, showcases, and ad handoff occur in the original Converge Shop module.',
  },
  {
    system: 'Seller Tools (Research, Profit, Health, BG Remover)',
    category: 'Seller Tools',
    status: 'Unverified' as FeatureStatus,
    detail: 'Owner confirmation required to verify which tools are live in the original Converge app.',
  },
  {
    system: 'AI Commercial Studio & Creative Capabilities',
    category: 'Creative',
    status: 'Unverified' as FeatureStatus,
    detail: 'Commercial creation, avatars, photo-to-video, and voiceovers are not confirmed operational from this repo; owner verification required.',
  },
  {
    system: 'Seller Training & Education',
    category: 'Education',
    status: 'Planned' as FeatureStatus,
    detail: 'Clearly marked as planned until curriculum and delivery portal are launched.',
  },
  {
    system: 'Converge Membership (Proposed $11.99/month)',
    category: 'Membership',
    status: 'Planned' as FeatureStatus,
    detail: 'Not an active offer yet. Pricing, availability, and included features require owner confirmation; third-party subscriptions are separate.',
  },
];
