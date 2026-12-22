import { useCallback, useEffect, useState } from 'react';
import { WorkspaceShell } from './components/WorkspaceShell';
import { PlatformOverviewPage } from './pages/PlatformOverviewPage';
import {
  AICommercialStudioPage,
  AdStudioPage,
  BusinessPage,
  DiscoverPage,
  MessagesPage,
  ShopPage,
  SocialHubPage,
} from './pages/MirroredModulesPages';
import {
  CommerceIntegrationsPage,
  OriginalAppConnectionPage,
  SocialChannelsPage,
  TikTokVerificationPage,
} from './pages/IntegrationsDirectoryPages';
import { ContactPage } from './pages/ContactPage';
import { LaunchPadPage } from './pages/LaunchPadPage';
import { LearningCenterPage } from './pages/LearningCenterPage';
import { DataDeletionPage, PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { PageId, ROUTES, resolvePageFromPath, toAppHref } from './types/navigation';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    resolvePageFromPath(window.location.pathname)
  );
  const [returnToLesson, setReturnToLesson] = useState<{ id: string; title: string } | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const navigate = useCallback((page: PageId) => {
    const targetPath = toAppHref(ROUTES[page].path);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenPreviewWithReturn = useCallback(
    (route: PageId, lessonId: string, lessonTitle: string) => {
      setSelectedLessonId(lessonId);
      setReturnToLesson({ id: lessonId, title: lessonTitle });
      navigate(route);
    },
    [navigate]
  );

  const handleReturnToLesson = useCallback(() => {
    if (returnToLesson) {
      setSelectedLessonId(returnToLesson.id);
    }
    navigate('learning-center');
  }, [navigate, returnToLesson]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolvePageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTES[currentPage];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'social-hub':
        return <SocialHubPage onNavigate={navigate} />;
      case 'business':
        return <BusinessPage onNavigate={navigate} />;
      case 'discover':
        return <DiscoverPage onNavigate={navigate} />;
      case 'shop':
        return <ShopPage onNavigate={navigate} />;
      case 'messages':
        return <MessagesPage onNavigate={navigate} />;
      case 'ad-studio':
        return <AdStudioPage onNavigate={navigate} />;
      case 'ai-commercial-studio':
        return <AICommercialStudioPage onNavigate={navigate} />;
      case 'launch-pad':
        return <LaunchPadPage onNavigate={navigate} />;
      case 'learning-center':
        return (
          <LearningCenterPage
            onNavigate={navigate}
            onOpenPreviewWithReturn={handleOpenPreviewWithReturn}
            initialLessonId={selectedLessonId}
          />
        );
      case 'commerce-integrations':
        return <CommerceIntegrationsPage onNavigate={navigate} />;
      case 'social-channels':
        return <SocialChannelsPage onNavigate={navigate} />;
      case 'tiktok-verification':
        return <TikTokVerificationPage onNavigate={navigate} />;
      case 'app-connection':
        return <OriginalAppConnectionPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigate} />;
      case 'terms':
        return <TermsPage onNavigate={navigate} />;
      case 'data-deletion':
        return <DataDeletionPage onNavigate={navigate} />;
      case 'home':
      default:
        return <PlatformOverviewPage onNavigate={navigate} />;
    }
  };

  return (
    <WorkspaceShell
      currentPage={currentPage}
      onNavigate={navigate}
      returnToLesson={returnToLesson}
      onReturnToLesson={handleReturnToLesson}
      onDismissReturn={() => setReturnToLesson(null)}
    >
      {renderPage()}
    </WorkspaceShell>
  );
}
