import React, { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Compass,
  ExternalLink,
  Film,
  Globe,
  GraduationCap,
  LayoutGrid,
  Link2,
  Mail,
  Megaphone,
  Menu,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Rocket,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Store,
  X,
} from 'lucide-react';
import { ConvergeLogo } from './ConvergeLogo';
import {
  CONVERGE_DOMAIN,
  PageId,
  ROUTES,
  getConfirmedOriginalAppUrl,
  toAppHref,
} from '../types/navigation';

interface WorkspaceShellProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  returnToLesson?: { id: string; title: string } | null;
  onReturnToLesson?: () => void;
  onDismissReturn?: () => void;
  children: React.ReactNode;
}

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const APP_SECTIONS: NavItem[] = [
  { id: 'home', label: 'Platform Overview', icon: LayoutGrid },
  { id: 'social-hub', label: 'Social Hub', icon: Share2 },
  { id: 'business', label: 'Business', icon: Briefcase },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'shop', label: 'Shop', icon: ShoppingBag },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'ad-studio', label: 'Ad Studio', icon: Megaphone },
  { id: 'ai-commercial-studio', label: 'AI Commercial Studio', icon: Film },
  { id: 'launch-pad', label: 'Launch Pad', icon: Rocket },
  { id: 'learning-center', label: 'Learning Center', icon: GraduationCap },
];

const INTEGRATION_SECTIONS: NavItem[] = [
  { id: 'commerce-integrations', label: 'Shopify, CJ & Printify', icon: Store },
  { id: 'social-channels', label: 'All Social Channels', icon: Globe },
  { id: 'tiktok-verification', label: 'TikTok Verification', icon: ShieldCheck },
  { id: 'app-connection', label: 'Original App Link', icon: Link2 },
];

const COMPLIANCE_SECTIONS: NavItem[] = [
  { id: 'privacy-policy', label: 'Privacy Policy', icon: ShieldCheck },
  { id: 'terms', label: 'Terms of Service', icon: ShieldCheck },
  { id: 'data-deletion', label: 'Data Deletion', icon: ShieldCheck },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const SIDEBAR_STORAGE_KEY = 'converge_sidebar_collapsed_v1';

export const WorkspaceShell: React.FC<WorkspaceShellProps> = ({
  currentPage,
  onNavigate,
  returnToLesson,
  onReturnToLesson,
  onDismissReturn,
  children,
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const confirmedAppUrl = getConfirmedOriginalAppUrl();

  const toggleDesktopSidebar = () => {
    setDesktopCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleNav = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    setMobileDrawerOpen(false);
    onNavigate(page);
  };

  const renderNavGroup = (heading: string, items: NavItem[]) => (
    <div className="space-y-1">
      <p className="px-3 pb-1 text-xs font-semibold tracking-wide text-slate-400">{heading}</p>
      {items.map((item) => {
        const Icon = item.icon;
        const active = currentPage === item.id;
        return (
          <a
            key={item.id}
            href={toAppHref(ROUTES[item.id].path)}
            onClick={(e) => handleNav(e, item.id)}
            className={`flex min-h-[42px] items-center gap-3 rounded-lg px-3 py-2 text-sm sm:text-[15px] font-medium transition-colors whitespace-nowrap ${
              active
                ? 'bg-gradient-to-r from-blue-600/25 via-purple-600/20 to-pink-600/15 text-white border border-cyan-400/35'
                : 'text-slate-200 hover:bg-white/5 hover:text-white border border-transparent'
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${active ? 'text-cyan-300' : 'text-slate-400'}`}
            />
            <span className="truncate">{item.label}</span>
          </a>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#040409] text-white">
      {/* Fixed Top Bar on its own GPU compositor layer (eliminates sticky scroll flicker/skipping) */}
      <header className="converge-fixed-header fixed inset-x-0 top-0 z-40 h-[68px] border-b border-white/10 bg-[#040409]">
        <div className="flex h-full items-center justify-between gap-3 px-4 sm:px-6 lg:px-6">
          {/* Zone 1: Mobile drawer toggle / Desktop sidebar toggle + Logo + Breadcrumb */}
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen((prev) => !prev)}
              aria-expanded={mobileDrawerOpen}
              aria-label={mobileDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#0b0c16] text-white hover:border-cyan-400/50 lg:hidden"
            >
              {mobileDrawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={toggleDesktopSidebar}
              aria-expanded={!desktopCollapsed}
              aria-label={desktopCollapsed ? 'Expand sidebar navigation' : 'Collapse sidebar navigation'}
              title={desktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#0b0c16] text-slate-200 hover:border-cyan-400/50 hover:text-white lg:inline-flex"
            >
              {desktopCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>

            <a
              href={toAppHref(ROUTES.home.path)}
              onClick={(e) => handleNav(e, 'home')}
              aria-label="Converge Home"
              className="min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              <ConvergeLogo size="sm" />
            </a>

            <div className="hidden min-w-0 items-center gap-2 text-base lg:flex">
              <span aria-hidden="true" className="text-slate-500 shrink-0">
                /
              </span>
              <span className="min-w-0 truncate font-display font-semibold text-white">
                {ROUTES[currentPage].label}
              </span>
            </div>
          </div>

          {/* Zone 2: Concise Public Reviewer Links (wide screens only to prevent tablet/laptop crowding) */}
          <nav
            aria-label="Verification & Legal Quick Links"
            className="hidden items-center gap-5 xl:flex"
          >
            {(
              [
                ['tiktok-verification', 'TikTok Review'],
                ['privacy-policy', 'Privacy'],
                ['terms', 'Terms'],
                ['data-deletion', 'Data Deletion'],
                ['contact', 'Contact'],
              ] as [PageId, string][]
            ).map(([id, label]) => (
              <a
                key={id}
                href={toAppHref(ROUTES[id].path)}
                onClick={(e) => handleNav(e, id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  currentPage === id ? 'text-cyan-300' : 'text-slate-200 hover:text-white'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={toAppHref(ROUTES['app-connection'].path)}
              onClick={(e) => handleNav(e, 'app-connection')}
              className="infinity-cta inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3 py-2 text-xs sm:px-4 sm:text-sm font-semibold text-white whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Original App</span>
              <span className="sm:hidden">App</span>
              <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay (separate from fixed header so header layer stays compact at 68px) */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-x-0 top-[68px] bottom-0 z-50 overflow-y-auto overscroll-contain border-t border-white/10 bg-[#060711] px-4 py-5 lg:hidden"
          role="dialog"
          aria-label="Mobile Navigation Menu"
        >
          <div className="space-y-6">
            {renderNavGroup('Converge Workspace', APP_SECTIONS)}
            {renderNavGroup('Channels & Commerce', INTEGRATION_SECTIONS)}
            {renderNavGroup('Public & Compliance', COMPLIANCE_SECTIONS)}
          </div>
        </div>
      )}

      {/* Primary Page Scroll Container (single vertical scroll area) */}
      <div className="flex min-h-screen w-full min-w-0 pt-[68px]">
        {/* Desktop Persistent & Collapsible Workspace Sidebar (no width transition on tall column) */}
        <aside
          aria-label="Converge Workspace Navigation"
          className={`hidden shrink-0 flex-col border-r border-white/10 bg-[#060711] lg:flex ${
            desktopCollapsed ? 'w-[76px]' : 'w-[248px] xl:w-[264px]'
          }`}
        >
          <nav className="flex-1 space-y-5 px-2.5 py-4">
            {(
              [
                ['Converge Workspace', APP_SECTIONS],
                ['Channels & Commerce', INTEGRATION_SECTIONS],
                ['Public & Compliance', COMPLIANCE_SECTIONS],
              ] as [string, NavItem[]][]
            ).map(([heading, items]) => (
              <div key={heading} className="space-y-1">
                {!desktopCollapsed && (
                  <p className="px-3 pb-1 text-xs font-semibold tracking-wide text-slate-400">
                    {heading}
                  </p>
                )}
                {items.map((item) => {
                  const Icon = item.icon;
                  const active = currentPage === item.id;
                  return (
                    <a
                      key={item.id}
                      href={toAppHref(ROUTES[item.id].path)}
                      onClick={(e) => handleNav(e, item.id)}
                      title={desktopCollapsed ? item.label : undefined}
                      aria-label={desktopCollapsed ? item.label : undefined}
                      className={`flex min-h-[38px] items-center gap-3 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                        desktopCollapsed ? 'justify-center px-2' : ''
                      } ${
                        active
                          ? 'bg-gradient-to-r from-blue-600/25 via-purple-600/20 to-pink-600/15 text-white border border-cyan-400/35'
                          : 'text-slate-200 hover:bg-white/5 hover:text-white border border-transparent'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${active ? 'text-cyan-300' : 'text-slate-400'}`}
                      />
                      {!desktopCollapsed && <span className="min-w-0 truncate">{item.label}</span>}
                    </a>
                  );
                })}
              </div>
            ))}
          </nav>

          <div className="border-t border-white/10 p-3">
            {confirmedAppUrl ? (
              <a
                href={confirmedAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Original App"
                aria-label="Open Original App"
                className={`infinity-cta flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-white ${
                  desktopCollapsed ? 'px-2' : ''
                }`}
              >
                {!desktopCollapsed && <span className="truncate">Open Original App</span>}
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <a
                href={toAppHref(ROUTES['app-connection'].path)}
                onClick={(e) => handleNav(e, 'app-connection')}
                title="App Link Pending"
                aria-label="App Link Pending"
                className={`flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-amber-400/50 bg-amber-950/25 px-3 py-2 text-sm font-semibold text-amber-200 hover:border-amber-300 ${
                  desktopCollapsed ? 'px-2' : ''
                }`}
              >
                <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!desktopCollapsed && <span className="truncate">App Link Pending</span>}
              </a>
            )}
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex min-w-0 flex-1 flex-col">

        {returnToLesson && currentPage !== 'learning-center' && onReturnToLesson && (
          <div className="border-b border-cyan-400/35 bg-[#0a1228] px-4 py-3 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onReturnToLesson}
                className="inline-flex min-w-0 items-center gap-2 text-left text-sm sm:text-base font-semibold text-cyan-200 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">Return to Training: {returnToLesson.title}</span>
              </button>
              {onDismissReturn && (
                <button
                  type="button"
                  onClick={onDismissReturn}
                  aria-label="Dismiss return to training bar"
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-xs font-semibold text-slate-200 hover:border-white/40 hover:text-white shrink-0"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dismiss</span>
                </button>
              )}
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1">{children}</main>

        {/* Quiet Platform Compliance Footer */}
        <footer className="border-t border-white/10 bg-[#040409] py-10">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                <ConvergeLogo size="sm" />
                <span className="text-sm text-slate-300">
                  {CONVERGE_DOMAIN} · Public Platform & Verification Portal
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-200">
                <a
                  href={toAppHref(ROUTES['tiktok-verification'].path)}
                  onClick={(e) => handleNav(e, 'tiktok-verification')}
                  className="hover:text-cyan-300"
                >
                  TikTok Verification
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={toAppHref(ROUTES['privacy-policy'].path)}
                  onClick={(e) => handleNav(e, 'privacy-policy')}
                  className="hover:text-cyan-300"
                >
                  Privacy Policy
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={toAppHref(ROUTES.terms.path)}
                  onClick={(e) => handleNav(e, 'terms')}
                  className="hover:text-cyan-300"
                >
                  Terms of Service
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={toAppHref(ROUTES['data-deletion'].path)}
                  onClick={(e) => handleNav(e, 'data-deletion')}
                  className="hover:text-cyan-300"
                >
                  Data Deletion
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={toAppHref(ROUTES.contact.path)}
                  onClick={(e) => handleNav(e, 'contact')}
                  className="hover:text-cyan-300"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>
        </footer>
        </div>
      </div>
    </div>
  );
};
