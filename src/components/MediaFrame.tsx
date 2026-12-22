import React, { useState } from 'react';
import { Infinity as InfinityIcon } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  overlayScrim?: boolean;
  priority?: boolean;
  width?: number;
  height?: number;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  aspectClass = 'aspect-video',
  className = '',
  overlayScrim = false,
  priority = false,
  width = 1200,
  height = 896,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative w-full min-w-0 max-w-full overflow-hidden rounded-xl border border-white/15 bg-[#090b16] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="sync"
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setHasError(true)}
          className="block h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-blue-950/80 via-[#0b0c16] to-fuchsia-950/70 p-6 text-center">
          <InfinityIcon className="h-10 w-10 text-cyan-400" aria-hidden="true" />
          <p className="text-base font-medium text-white">{alt}</p>
        </div>
      )}
      {overlayScrim && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040409]/85 via-[#040409]/25 to-transparent"
        />
      )}
    </div>
  );
};
