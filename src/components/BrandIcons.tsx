import React, { useId } from 'react';

interface IconProps {
  className?: string;
}

/* ---------------- Commerce Provider Icons ---------------- */

export const ShopifyIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M16.6 5.2c-.1-.5-.5-.8-.9-.8-.4 0-.8-.1-.8-.1s-.6-.6-.8-.8c-.2-.2-.6-.1-.8-.1 0 0-.4.1-1 .3-.2-.8-.7-1.6-1.5-1.6-.1 0-.2 0-.3.1-.3-.4-.8-.6-1.2-.6-1.6 0-2.4 2-2.7 3l-1.9.6c-.6.2-.6.2-.7.8L2.2 19.3l11.2 2.1 6.4-1.4L16.6 5.2z"
      fill="#95BF47"
    />
    <path
      d="M15.7 4.4c-.4 0-.8-.1-.8-.1s-.6-.6-.8-.8c-.1-.1-.2-.1-.4-.1v17.9l6.1-1.3L16.6 5.2c-.1-.5-.5-.8-.9-.8z"
      fill="#5E8E3E"
    />
    <path
      d="M10.7 8.8l-.6 1.8s-.6-.3-1.3-.3c-1.1 0-1.1.7-1.1.8 0 .9 2.4 1.3 2.4 3.4 0 1.7-1.1 2.8-2.6 2.8-1.8 0-2.7-1.1-2.7-1.1l.5-1.6s.9.8 1.7.8c.5 0 .7-.4.7-.7 0-1.2-2-1.2-2-3.2 0-1.6 1.2-3.2 3.6-3.2.9 0 1.4.5 1.4.5z"
      fill="#FFFFFF"
    />
  </svg>
);

export const CJDropshippingIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="3" width="20" height="18" rx="4" fill="#FF6B00" />
    <path
      d="M9.6 8.3c-1.8 0-3.1 1.4-3.1 3.7 0 2.3 1.3 3.7 3.1 3.7 1 0 1.7-.4 2.2-1l1.2 1.2c-.8.9-1.9 1.5-3.4 1.5-2.9 0-5-2.1-5-5.4 0-3.3 2.1-5.4 5-5.4 1.5 0 2.6.6 3.4 1.5l-1.2 1.2c-.5-.6-1.2-1-2.2-1z"
      fill="#FFFFFF"
    />
    <path
      d="M14.3 7h2v6.9c0 2.2-1.2 3.5-3.2 3.5-.7 0-1.3-.2-1.8-.4l.5-1.6c.3.2.7.3 1.1.3.9 0 1.4-.6 1.4-1.8V7z"
      fill="#FFFFFF"
    />
  </svg>
);

export const PrintifyIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" fill="#29AB51" />
    <path
      d="M8.5 17.5V7h4.3c2.4 0 4 1.4 4 3.5s-1.6 3.5-4 3.5h-2.1v3.5H8.5zm2.2-5.4h2c1.1 0 1.9-.6 1.9-1.6s-.8-1.6-1.9-1.6h-2v3.2z"
      fill="#FFFFFF"
    />
  </svg>
);

/* ---------------- Social Channel Icons ---------------- */

export const TikTokIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M16.5 3h-2.6v11.1a2.6 2.6 0 1 1-1.9-2.5V8.9a5.3 5.3 0 1 0 4.5 5.2V8.4a6.6 6.6 0 0 0 3.8 1.2V7A4 4 0 0 1 16.5 3z"
      fill="#25F4EE"
      transform="translate(-0.7,-0.5)"
    />
    <path
      d="M16.5 3h-2.6v11.1a2.6 2.6 0 1 1-1.9-2.5V8.9a5.3 5.3 0 1 0 4.5 5.2V8.4a6.6 6.6 0 0 0 3.8 1.2V7A4 4 0 0 1 16.5 3z"
      fill="#FE2C55"
      transform="translate(0.7,0.5)"
    />
    <path
      d="M16.5 3h-2.6v11.1a2.6 2.6 0 1 1-1.9-2.5V8.9a5.3 5.3 0 1 0 4.5 5.2V8.4a6.6 6.6 0 0 0 3.8 1.2V7A4 4 0 0 1 16.5 3z"
      fill="#FFFFFF"
    />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => {
  const gradId = `ig-grad-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="45%" stopColor="#DD2A7B" />
          <stop offset="100%" stopColor="#8134AF" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke={`url(#${gradId})`} strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.2" stroke={`url(#${gradId})`} strokeWidth="2.2" />
      <circle cx="17.4" cy="6.6" r="1.3" fill="#EC4899" />
    </svg>
  );
};

export const FacebookIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#1877F2" />
    <path
      d="M15.4 12.8l.4-2.8h-2.7V8.2c0-.8.4-1.5 1.6-1.5h1.2V4.3s-1.1-.2-2.2-.2c-2.2 0-3.7 1.3-3.7 3.8V10H7.5v2.8H10v6.9c.5.1 1 .1 1.6.1.5 0 1 0 1.5-.1v-6.9h2.3z"
      fill="#FFFFFF"
    />
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000" />
    <path d="M10 9.2l5.5 2.8-5.5 2.8V9.2z" fill="#FFFFFF" />
  </svg>
);

export const XTwitterIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" fill="#11131C" stroke="rgba(255,255,255,0.25)" />
    <path
      d="M16.9 6.2h2.1l-4.6 5.3 5.4 6.3h-4.2l-3.3-4.3-3.8 4.3H6.4l4.9-5.6L6.1 6.2h4.3l3 3.9 3.5-3.9zm-.7 10.4h1.2L9.9 7.3H8.6l7.6 9.3z"
      fill="#FFFFFF"
    />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#0A66C2" />
    <path
      d="M7.6 10.1v7.2H5.2v-7.2h2.4zm-1.2-3.8c.8 0 1.4.6 1.4 1.4 0 .8-.6 1.4-1.4 1.4-.8 0-1.4-.6-1.4-1.4 0-.8.6-1.4 1.4-1.4zM18.8 13.1v4.2h-2.4v-3.9c0-1-.4-1.7-1.3-1.7-.7 0-1.1.5-1.3 1-.1.2-.1.4-.1.6v4h-2.4v-7.2h2.3v1c.3-.5 1-1.2 2.2-1.2 1.6 0 2.9 1.1 2.9 3.2z"
      fill="#FFFFFF"
    />
  </svg>
);

export const PinterestIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#E60023" />
    <path
      d="M12.2 6.5c-3.1 0-4.9 2.1-4.9 4.4 0 1.1.6 2.4 1.5 2.8.2.1.3 0 .3-.2l.3-1c0-.1 0-.2-.1-.3-.3-.4-.5-.9-.5-1.5 0-1.5 1.1-2.8 3-2.8 1.7 0 2.8 1.1 2.8 2.6 0 1.8-.9 3.1-2 3.1-.6 0-1.1-.5-.9-1.2.2-.8.5-1.6.5-2.1 0-.5-.3-.9-.8-.9-.7 0-1.2.7-1.2 1.6 0 .6.2 1 .2 1l-.8 3.5c-.2.9 0 2 0 2.1.1.1.2.1.2 0 .1-.1.8-1 1-1.8l.4-1.5c.3.5 1 .9 1.8.9 2.3 0 3.9-2.1 3.9-4.9 0-2.6-2.2-4.8-5.1-4.8z"
      fill="#FFFFFF"
    />
  </svg>
);

export const ThreadsIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" fill="#10121D" stroke="rgba(255,255,255,0.25)" />
    <path
      d="M12.4 7c2.4 0 4.2 1.4 4.6 3.7.2 1.2-.1 2.6-1 3.5-.8.8-2 1.2-3.3 1.2-1.5 0-2.7-.8-2.7-2 0-1.2 1-2 2.5-2 .8 0 1.4.2 1.9.5-.1-1.4-.9-2.2-2.2-2.2-1.3 0-2.3.7-2.7 1.7l-1.5-.7C8.7 8.1 10.4 7 12.4 7zm-.1 5.9c-.6 0-1 .3-1 .7 0 .5.5.8 1.2.8 1 0 1.7-.5 1.8-1.3-.5-.1-1.2-.2-2-.2z"
      fill="#FFFFFF"
    />
  </svg>
);

/* ---------------- App Store Discovery Icons ---------------- */

export const GooglePlayIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M4.2 2.8c-.3.3-.5.8-.5 1.4v15.6c0 .6.2 1.1.5 1.4l.1.1 8.8-8.8v-.2L4.3 2.7l-.1.1z" fill="#00D2FF" />
    <path d="M16 15.2l-2.9-2.9v-.2l2.9-2.9.1.1 3.4 1.9c1 .6 1 1.5 0 2l-3.4 2h-.1z" fill="#FFCE00" />
    <path d="M16.1 15.1L13.1 12 4.2 20.9c.3.3.9.4 1.5 0l10.4-5.8z" fill="#F04438" />
    <path d="M16.1 8.9L5.7 3.1c-.6-.4-1.2-.3-1.5 0L13.1 12l3-3.1z" fill="#00E676" />
  </svg>
);

export const AppleAppStoreIcon: React.FC<IconProps> = ({ className = 'h-6 w-6' }) => {
  const gradId = `appstore-grad-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D9BF0" />
          <stop offset="100%" stopColor="#0055D4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5" fill={`url(#${gradId})`} />
      <path
        d="M12.9 6.6l-1.1 1.9L10.7 6.6a1 1 0 1 0-1.7 1l1.8 3.1-3.1 5.3H6.2a1 1 0 1 0 0 2h1.6l-.8 1.3a1 1 0 1 0 1.7 1l1.3-2.3h4.2l1.3 2.3a1 1 0 1 0 1.7-1l-.8-1.3h1.6a1 1 0 1 0 0-2h-1.5l-3.1-5.3 1.8-3.1a1 1 0 0 0-1.7-1zM9.8 16l2.2-3.8 2.2 3.8H9.8z"
        fill="#FFFFFF"
      />
    </svg>
  );
};
