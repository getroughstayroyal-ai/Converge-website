import React from 'react';
import { Clock, ExternalLink } from 'lucide-react';
import {
  PageId,
  ROUTES,
  getConfirmedOriginalAppUrl,
  toAppHref,
} from '../types/navigation';

interface AppLinkActionProps {
  onNavigate: (page: PageId) => void;
  label: string;
  pendingLabel?: string;
  variant?: 'primary' | 'secondary' | 'link';
  className?: string;
}

/**
 * Renders an external link ONLY when a confirmed HTTPS original Converge app URL
 * is configured via VITE_CONVERGE_APP_URL or saved locally on /connect.
 * Otherwise renders an honest pending state linking to /connect.
 */
export const AppLinkAction: React.FC<AppLinkActionProps> = ({
  onNavigate,
  label,
  pendingLabel = 'App Link Pending — Confirm URL',
  variant = 'primary',
  className = '',
}) => {
  const confirmedUrl = getConfirmedOriginalAppUrl();

  const variantClasses: Record<'primary' | 'secondary' | 'link', string> = {
    primary:
      'infinity-cta inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white',
    secondary:
      'inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg border border-white/25 bg-[#040409] px-5 py-2.5 text-sm font-semibold text-white hover:border-cyan-400/60',
    link: 'inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white px-1',
  };

  const pendingClasses: Record<'primary' | 'secondary' | 'link', string> = {
    primary:
      'inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg border border-amber-400/50 bg-amber-950/30 px-5 py-2.5 text-sm font-semibold text-amber-200 hover:border-amber-300',
    secondary:
      'inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-950/20 px-5 py-2.5 text-sm font-semibold text-amber-200 hover:border-amber-300',
    link: 'inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 px-1',
  };

  if (confirmedUrl) {
    return (
      <a
        href={confirmedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${variantClasses[variant]} ${className}`}
      >
        <span>{label}</span>
        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <a
      href={toAppHref(ROUTES['app-connection'].path)}
      onClick={(e) => {
        e.preventDefault();
        onNavigate('app-connection');
      }}
      title="Original Converge app URL is not yet confirmed. Configure VITE_CONVERGE_APP_URL or save it on /connect."
      className={`${pendingClasses[variant]} ${className}`}
    >
      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{pendingLabel}</span>
    </a>
  );
};
