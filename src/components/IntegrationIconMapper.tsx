import React from 'react';
import {
  AppleAppStoreIcon,
  CJDropshippingIcon,
  FacebookIcon,
  GooglePlayIcon,
  InstagramIcon,
  LinkedInIcon,
  PinterestIcon,
  PrintifyIcon,
  ShopifyIcon,
  ThreadsIcon,
  TikTokIcon,
  XTwitterIcon,
  YouTubeIcon,
} from './BrandIcons';

export type BrandIconId =
  | 'shopify'
  | 'cj-dropshipping'
  | 'printify'
  | 'tiktok'
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'x'
  | 'linkedin'
  | 'pinterest'
  | 'threads'
  | 'google-play'
  | 'app-store';

export const BrandIcon: React.FC<{ id: BrandIconId; className?: string }> = ({
  id,
  className = 'h-6 w-6',
}) => {
  switch (id) {
    case 'shopify':
      return <ShopifyIcon className={className} />;
    case 'cj-dropshipping':
      return <CJDropshippingIcon className={className} />;
    case 'printify':
      return <PrintifyIcon className={className} />;
    case 'tiktok':
      return <TikTokIcon className={className} />;
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'facebook':
      return <FacebookIcon className={className} />;
    case 'youtube':
      return <YouTubeIcon className={className} />;
    case 'x':
      return <XTwitterIcon className={className} />;
    case 'linkedin':
      return <LinkedInIcon className={className} />;
    case 'pinterest':
      return <PinterestIcon className={className} />;
    case 'threads':
      return <ThreadsIcon className={className} />;
    case 'google-play':
      return <GooglePlayIcon className={className} />;
    case 'app-store':
      return <AppleAppStoreIcon className={className} />;
  }
};
