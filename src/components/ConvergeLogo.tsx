import React, { useId } from 'react';

interface ConvergeLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export const ConvergeLogo: React.FC<ConvergeLogoProps> = ({
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const gradId = `converge-grad-${uid}`;

  const dimensions =
    size === 'sm'
      ? { width: 32, height: 18, text: 'text-xl' }
      : size === 'lg'
        ? { width: 52, height: 28, text: 'text-3xl' }
        : { width: 40, height: 22, text: 'text-2xl' };

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={dimensions.width}
        height={dimensions.height}
        viewBox="-4 -4 128 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 overflow-hidden"
      >
        <defs>
          <linearGradient id={gradId} x1="6" y1="32" x2="114" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="32%" stopColor="#2563EB" />
            <stop offset="68%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        {/* Fast Vector Ambient Neon Halo (avoids expensive feGaussianBlur raster passes) */}
        <path
          d="M32 12C18.745 12 8 20.954 8 32C8 43.046 18.745 52 32 52C44.5 52 53.5 41.2 60 32C66.5 22.8 75.5 12 88 12C101.255 12 112 20.954 112 32C112 43.046 101.255 52 88 52C75.5 52 66.5 41.2 60 32C53.5 22.8 44.5 12 32 12Z"
          stroke={`url(#${gradId})`}
          strokeWidth="16"
          strokeOpacity="0.24"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Outer Neon Infinity Loop */}
        <path
          d="M32 12C18.745 12 8 20.954 8 32C8 43.046 18.745 52 32 52C44.5 52 53.5 41.2 60 32C66.5 22.8 75.5 12 88 12C101.255 12 112 20.954 112 32C112 43.046 101.255 52 88 52C75.5 52 66.5 41.2 60 32C53.5 22.8 44.5 12 32 12Z"
          stroke={`url(#${gradId})`}
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Crisp White Inner Energy Core */}
        <path
          d="M32 12C18.745 12 8 20.954 8 32C8 43.046 18.745 52 32 52C44.5 52 53.5 41.2 60 32C66.5 22.8 75.5 12 88 12C101.255 12 112 20.954 112 32C112 43.046 101.255 52 88 52C75.5 52 66.5 41.2 60 32C53.5 22.8 44.5 12 32 12Z"
          stroke="rgba(255,255,255,0.68)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight text-white whitespace-nowrap shrink-0 ${dimensions.text}`}
        >
          Converge
        </span>
      )}
    </span>
  );
};
