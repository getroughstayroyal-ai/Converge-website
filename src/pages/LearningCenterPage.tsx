import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  GraduationCap,
  Info,
  Link2,
  RotateCcw,
  Search,
  Wrench,
} from 'lucide-react';
import { STATUS_TEXT_CLASS } from '../data/convergeCatalog';
import {
  LEARNING_LESSONS,
  LEARNING_TRACKS,
  LearningLesson,
  LearningTrack,
} from '../data/learningCenterCatalog';
import { PageId, getConfirmedOriginalAppUrl } from '../types/navigation';

interface LearningCenterPageProps {
  onNavigate: (page: PageId) => void;
  onOpenPreviewWithReturn: (route: PageId, lessonId: string, lessonTitle: string) => void;
  initialLessonId?: string | null;
}

interface LearningProgressState {
  completedLessonIds: string[];
  checkedItems: Record<string, Record<number, boolean>>;
}

const PROGRESS_STORAGE_KEY = 'converge_learning_center_progress_v1';

const EMPTY_PROGRESS: LearningProgressState = {
  completedLessonIds: [],
  checkedItems: {},
};

function loadProgress(): LearningProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds.filter((id): id is string => typeof id === 'string')
        : [],
      checkedItems:
        parsed.checkedItems && typeof parsed.checkedItems === 'object' ? parsed.checkedItems : {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function saveProgress(progress: LearningProgressState): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export const LearningCenterPage: React.FC<LearningCenterPageProps> = ({
  onNavigate,
  onOpenPreviewWithReturn,
  initialLessonId,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<'All Tracks' | LearningTrack>('All Tracks');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLessonId, setActiveLessonId] = useState<string>(() => {
    if (initialLessonId && LEARNING_LESSONS.some((l) => l.id === initialLessonId)) {
      return initialLessonId;
    }
    return LEARNING_LESSONS[0].id;
  });
  const [progress, setProgress] = useState<LearningProgressState>(() => loadProgress());
  const [resetMessage, setResetMessage] = useState(false);

  const confirmedAppUrl = getConfirmedOriginalAppUrl();

  useEffect(() => {
    if (initialLessonId && LEARNING_LESSONS.some((l) => l.id === initialLessonId)) {
      setActiveLessonId(initialLessonId);
    }
  }, [initialLessonId]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEARNING_LESSONS.filter((lesson) => {
      const matchesTrack = selectedTrack === 'All Tracks' || lesson.track === selectedTrack;
      if (!matchesTrack) return false;
      if (!q) return true;
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.track.toLowerCase().includes(q) ||
        lesson.goal.toLowerCase().includes(q) ||
        lesson.number.includes(q) ||
        lesson.status.toLowerCase().includes(q)
      );
    });
  }, [selectedTrack, searchQuery]);

  const activeLesson: LearningLesson = useMemo(() => {
    const found = LEARNING_LESSONS.find((l) => l.id === activeLessonId);
    return found || LEARNING_LESSONS[0];
  }, [activeLessonId]);

  const activeIndex = LEARNING_LESSONS.findIndex((l) => l.id === activeLesson.id);
  const previousLesson = activeIndex > 0 ? LEARNING_LESSONS[activeIndex - 1] : null;
  const nextLesson =
    activeIndex >= 0 && activeIndex < LEARNING_LESSONS.length - 1
      ? LEARNING_LESSONS[activeIndex + 1]
      : null;

  const totalLessons = LEARNING_LESSONS.length;
  const completedCount = progress.completedLessonIds.filter((id) =>
    LEARNING_LESSONS.some((lesson) => lesson.id === id)
  ).length;
  const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const isLessonComplete = progress.completedLessonIds.includes(activeLesson.id);
  const lessonChecklistState = progress.checkedItems[activeLesson.id] || {};
  const checkedCountForActive = activeLesson.checklist.filter(
    (_, idx) => Boolean(lessonChecklistState[idx])
  ).length;

  const toggleChecklistItem = (lessonId: string, itemIndex: number) => {
    setResetMessage(false);
    setProgress((prev) => {
      const currentMap = prev.checkedItems[lessonId] || {};
      const nextMap = { ...currentMap, [itemIndex]: !currentMap[itemIndex] };
      return {
        ...prev,
        checkedItems: {
          ...prev.checkedItems,
          [lessonId]: nextMap,
        },
      };
    });
  };

  const toggleLessonComplete = (lessonId: string) => {
    setResetMessage(false);
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      return { ...prev, completedLessonIds };
    });
  };

  const handleResetProgress = () => {
    setProgress(EMPTY_PROGRESS);
    setResetMessage(true);
  };

  const handleSelectLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setResetMessage(false);
    const readerEl = document.getElementById('lesson-reader-panel');
    if (readerEl && window.innerWidth < 1024) {
      readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <section className="border-b border-white/10 pb-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Free Interactive Training · No Paid Subscription Required</span>
              </p>
              <h1
                className="mt-2 font-display font-bold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.1 }}
              >
                Converge Interactive{' '}
                <span className="infinity-gradient-text">Learning Center</span>
              </h1>
              <p className="mt-3 text-lg leading-relaxed text-slate-100">
                Step-by-step, beginner-friendly lessons built to help creators, online sellers, and
                small businesses prepare real workflows for the original Converge app—prioritizing
                free methods first and clearly disclosing every separate third-party cost.
              </p>
            </div>

            {/* Local Progress Summary Box */}
            <div className="infinity-surface w-full shrink-0 rounded-xl p-5 lg:w-[320px]">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold text-slate-200">Local Browser Progress</span>
                <span className="font-mono-data text-sm font-bold text-cyan-300">
                  {completedCount} / {totalLessons} completed
                </span>
              </div>

              <div
                className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Training lesson completion progress"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 transition-[width] duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 text-xs text-slate-300">
                <span className="font-mono-data">{progressPercent}% complete · Saved locally</span>
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="inline-flex items-center gap-1 font-semibold text-slate-300 hover:text-pink-300 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
              {resetMessage && (
                <p role="status" className="mt-2 text-xs font-medium text-cyan-300">
                  Local training progress cleared.
                </p>
              )}
            </div>
          </div>

          {/* Transparent Status & App Link Notice */}
          <div className="mt-6 rounded-xl border border-amber-400/35 bg-amber-950/20 px-5 py-4 text-sm sm:text-base text-slate-100">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold text-white">
                  Honest Live Status & Safe Practice Notice
                </p>
                <p className="text-sm leading-relaxed text-slate-200">
                  All 13 lessons use safe practice examples and never charge money, connect
                  accounts, or publish posts automatically. Only{' '}
                  <strong className="text-cyan-300">Lesson 13 (Launch Pad Discovery)</strong> is{' '}
                  <strong className="text-emerald-300">Verified Available</strong> live on this
                  public website.{' '}
                  {confirmedAppUrl ? (
                    <>
                      Direct original app links open your configured HTTPS URL:{' '}
                      <span className="font-mono-data text-cyan-300">{confirmedAppUrl}</span> (no
                      guessed deep-link paths).
                    </>
                  ) : (
                    <>
                      Because <span className="font-mono-data">VITE_CONVERGE_APP_URL</span> is not
                      configured yet, direct &ldquo;Open in Converge&rdquo; buttons are honestly
                      marked pending until you enter the confirmed public HTTPS URL of the original
                      Converge app.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Track Filters & Search */}
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter training lessons by track"
            >
              {(['All Tracks', ...LEARNING_TRACKS] as const).map((track) => {
                const active = selectedTrack === track;
                return (
                  <button
                    key={track}
                    type="button"
                    onClick={() => setSelectedTrack(track)}
                    className={`min-h-[42px] max-w-full rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white'
                        : 'border border-white/15 bg-[#0b0c16] text-slate-200 hover:border-cyan-400/50 hover:text-white'
                    }`}
                  >
                    {track}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="lesson-search" className="sr-only">
                Search lessons
              </label>
              <input
                id="lesson-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Shopify, Printify, profit..."
                className="min-h-[42px] w-full rounded-lg border border-white/20 bg-[#0b0c16] pl-10 pr-4 py-2 text-base text-white placeholder:text-slate-400 focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Two-Column Responsive Curriculum + Active Lesson Reader (single page scroll) */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Lesson Index */}
          <aside
            aria-label="Lesson Directory"
            className="min-w-0 space-y-2.5 lg:col-span-4"
          >
            <div className="flex items-center justify-between px-1 pb-1">
              <h2 className="font-display text-lg font-bold text-white">
                Lessons ({filteredLessons.length})
              </h2>
              {(selectedTrack !== 'All Tracks' || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTrack('All Tracks');
                    setSearchQuery('');
                  }}
                  className="text-xs font-semibold text-cyan-300 hover:text-white"
                >
                  Clear filters
                </button>
              )}
            </div>

            {filteredLessons.length === 0 ? (
              <div className="infinity-surface rounded-xl p-5 text-sm text-slate-200">
                No lessons match that filter. Try clearing your search or selecting All Tracks.
              </div>
            ) : (
              filteredLessons.map((lesson) => {
                const isSelected = lesson.id === activeLesson.id;
                const isDone = progress.completedLessonIds.includes(lesson.id);
                const checkedCount = lesson.checklist.filter(
                  (_, idx) => Boolean(progress.checkedItems[lesson.id]?.[idx])
                ).length;

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleSelectLesson(lesson.id)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`w-full rounded-xl border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-cyan-400 bg-gradient-to-br from-blue-950/55 via-purple-950/40 to-[#0b0c16] text-white'
                        : 'border-white/10 bg-[#0b0c16] text-slate-200 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold">
                          <span className="font-mono-data text-cyan-300">
                            Lesson {lesson.number}
                          </span>
                          <span aria-hidden="true" className="text-slate-500">
                            ·
                          </span>
                          <span className="text-slate-300">{lesson.track}</span>
                        </p>
                        <p className="mt-1 font-display text-base font-bold leading-snug text-white">
                          {lesson.title}
                        </p>
                        <p className="mt-1.5 text-xs font-medium">
                          <span className={STATUS_TEXT_CLASS[lesson.status]}>{lesson.status}</span>
                          {checkedCount > 0 && (
                            <span className="text-slate-400">
                              {' '}
                              · {checkedCount}/{lesson.checklist.length} checked
                            </span>
                          )}
                        </p>
                      </div>
                      <span className="mt-0.5 shrink-0" aria-label={isDone ? 'Completed' : 'Not completed'}>
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-500" aria-hidden="true" />
                        )}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </aside>

          {/* Right Column: Active Lesson Reader */}
          <article
            id="lesson-reader-panel"
            className="infinity-surface min-w-0 rounded-2xl p-5 sm:p-8 lg:col-span-8 scroll-mt-24"
          >
            {/* Lesson Header Meta */}
            <div className="border-b border-white/10 pb-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold">
                <span className="font-mono-data text-cyan-300">
                  Lesson {activeLesson.number} of {totalLessons}
                </span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className="text-purple-300">{activeLesson.track}</span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-slate-300">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {activeLesson.durationLabel}
                </span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span className={STATUS_TEXT_CLASS[activeLesson.status]}>
                  {activeLesson.status}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {activeLesson.title}
              </h2>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleLessonComplete(activeLesson.id)}
                  className={`inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isLessonComplete
                      ? 'border border-emerald-400/50 bg-emerald-950/35 text-emerald-200 hover:border-emerald-300'
                      : 'infinity-cta text-white'
                  }`}
                >
                  {isLessonComplete ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Completed (Click to Undo)</span>
                    </>
                  ) : (
                    <>
                      <Circle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Mark Lesson Complete</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onOpenPreviewWithReturn(
                      activeLesson.verifiedWebRoute,
                      activeLesson.id,
                      activeLesson.title
                    )
                  }
                  className="inline-flex min-h-[44px] max-w-full items-center gap-2 rounded-lg border border-cyan-400/50 bg-[#040409] px-4 py-2.5 text-sm font-semibold text-white hover:border-cyan-300"
                >
                  <BookOpen className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span>{activeLesson.verifiedWebLabel}</span>
                </button>
              </div>
            </div>

            {/* Free Training & Cost Disclosure */}
            <section className="mt-6 rounded-xl border border-purple-400/35 bg-purple-950/20 p-5">
              <p className="text-sm font-semibold text-purple-300">
                Free Training & Honest Cost Disclosure
              </p>
              <p className="mt-2 text-base leading-relaxed text-white">
                {activeLesson.costDisclosure}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-cyan-200">
                <strong>Start Free:</strong> {activeLesson.freeApproachNote}
              </p>
            </section>

            {/* Goal & Prerequisites */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <section className="min-w-0 rounded-xl border border-white/10 bg-[#040409] p-5">
                <h3 className="font-display text-lg font-bold text-white">Lesson Goal</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-100 break-words">{activeLesson.goal}</p>
              </section>

              <section className="min-w-0 rounded-xl border border-white/10 bg-[#040409] p-5">
                <h3 className="font-display text-lg font-bold text-white">Prerequisites</h3>
                <ul className="mt-2 space-y-2 text-base leading-relaxed text-slate-200">
                  {activeLesson.prerequisites.map((req) => (
                    <li key={req} className="flex min-w-0 items-start gap-2.5">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words">{req}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Step-by-Step Instructions */}
            <section className="mt-8">
              <h3 className="font-display text-xl font-bold text-white">
                Step-by-Step Instructions
              </h3>
              <ol className="mt-4 space-y-4">
                {activeLesson.steps.map((step, idx) => (
                  <li
                    key={step.title}
                    className="rounded-xl border border-white/10 bg-[#040409] p-5"
                  >
                    <p className="text-xs font-mono-data font-semibold text-cyan-300">
                      STEP {String(idx + 1).padStart(2, '0')}
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-white">{step.title}</h4>
                    <p className="mt-2 text-base leading-relaxed text-slate-200">
                      {step.instruction}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Open in Converge Action Box (Honest Pending State if Unset) */}
            <section className="mt-8 rounded-xl border border-cyan-400/35 bg-gradient-to-br from-blue-950/35 to-[#040409] p-6">
              <h3 className="font-display text-xl font-bold text-white">
                Open in Original Converge App
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate-200">
                {activeLesson.originalAppNavGuide}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                {confirmedAppUrl ? (
                  <a
                    href={confirmedAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="infinity-cta inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-lg px-5 py-2.5 text-sm sm:text-base font-semibold text-white"
                  >
                    <span>Open in Converge</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('app-connection')}
                    className="inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-lg border border-amber-400/60 bg-amber-950/30 px-4 py-2.5 text-left text-sm sm:text-base font-semibold text-amber-200 hover:border-amber-300"
                  >
                    <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 break-words">Direct Link Pending — Configure URL</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onOpenPreviewWithReturn(
                      activeLesson.verifiedWebRoute,
                      activeLesson.id,
                      activeLesson.title
                    )
                  }
                  className="inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-lg border border-white/25 bg-[#0b0c16] px-4 py-2.5 text-left text-sm sm:text-base font-semibold text-white hover:border-cyan-400"
                >
                  <span className="min-w-0 break-words">{activeLesson.verifiedWebLabel} (With Return Bar)</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
              {!confirmedAppUrl && (
                <p className="mt-3 text-sm text-amber-200">
                  No deep-link URL is guessed. Once you confirm the live HTTPS URL of the original
                  Converge app in <span className="font-mono-data">/connect</span> or{' '}
                  <span className="font-mono-data">VITE_CONVERGE_APP_URL</span>, the button above
                  will launch it directly.
                </p>
              )}
            </section>

            {/* Practical Example (Practice Only) */}
            <section className="mt-8 rounded-xl border border-white/15 bg-[#040409] p-6">
              <h3 className="font-display text-xl font-bold text-white">
                {activeLesson.practiceExample.heading}
              </h3>
              <ul className="mt-3 space-y-2 text-base leading-relaxed text-slate-100">
                {activeLesson.practiceExample.details.map((line) => (
                  <li key={line} className="border-b border-white/10 pb-2 last:border-b-0">
                    {line}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm font-medium text-slate-300">
                {activeLesson.practiceExample.disclaimer}
              </p>
            </section>

            {/* Interactive Checklist */}
            <section className="mt-8 rounded-xl border border-white/15 bg-[#040409] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-white">
                  Interactive Action Checklist
                </h3>
                <span className="font-mono-data text-sm font-semibold text-cyan-300">
                  {checkedCountForActive} / {activeLesson.checklist.length} checked
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-300">
                Check off each item as you complete it. Saved automatically in your browser only.
              </p>

              <ul className="mt-4 space-y-3">
                {activeLesson.checklist.map((item, idx) => {
                  const checked = Boolean(lessonChecklistState[idx]);
                  const inputId = `${activeLesson.id}-check-${idx}`;
                  return (
                    <li key={item}>
                      <label
                        htmlFor={inputId}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                          checked
                            ? 'border-emerald-400/45 bg-emerald-950/20 text-white'
                            : 'border-white/10 bg-[#0b0c16] text-slate-100 hover:border-cyan-400/40'
                        }`}
                      >
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleChecklistItem(activeLesson.id, idx)}
                          className="mt-1 h-5 w-5 shrink-0 accent-cyan-400"
                        />
                        <span
                          className={`text-base leading-relaxed ${
                            checked ? 'line-through text-slate-300' : 'text-white'
                          }`}
                        >
                          {item}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* Troubleshooting */}
            <section className="mt-8 rounded-xl border border-white/15 bg-[#040409] p-6">
              <div className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-pink-400" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-white">Troubleshooting</h3>
              </div>
              <div className="mt-4 space-y-4">
                {activeLesson.troubleshooting.map((tip) => (
                  <div
                    key={tip.issue}
                    className="rounded-lg border border-white/10 bg-[#0b0c16] p-4"
                  >
                    <p className="flex items-start gap-2 text-base font-semibold text-amber-200">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{tip.issue}</span>
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-slate-200">{tip.fix}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Bottom Mark Complete + Prev / Next Navigation */}
            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 xl:flex-row xl:items-center xl:justify-between">
              <div className="min-w-0">
                {previousLesson ? (
                  <button
                    type="button"
                    onClick={() => handleSelectLesson(previousLesson.id)}
                    className="inline-flex min-h-[44px] w-full xl:w-auto max-w-full items-center gap-2 rounded-lg border border-white/20 bg-[#040409] px-4 py-2.5 text-left text-sm font-semibold text-white hover:border-cyan-400/60"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 truncate xl:max-w-[200px]">
                      {previousLesson.number}. {previousLesson.title}
                    </span>
                  </button>
                ) : (
                  <span className="text-sm text-slate-400">Start of training curriculum</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleLessonComplete(activeLesson.id)}
                className={`inline-flex min-h-[44px] w-full xl:w-auto items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold shrink-0 ${
                  isLessonComplete
                    ? 'border border-emerald-400/50 bg-emerald-950/35 text-emerald-200'
                    : 'infinity-cta text-white'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isLessonComplete ? 'Lesson Completed' : 'Mark Complete'}</span>
              </button>

              <div className="min-w-0 flex xl:justify-end">
                {nextLesson ? (
                  <button
                    type="button"
                    onClick={() => handleSelectLesson(nextLesson.id)}
                    className="inline-flex min-h-[44px] w-full xl:w-auto max-w-full items-center justify-between xl:justify-start gap-2 rounded-lg border border-cyan-400/50 bg-[#040409] px-4 py-2.5 text-left text-sm font-semibold text-white hover:border-cyan-300"
                  >
                    <span className="min-w-0 truncate xl:max-w-[200px]">
                      {nextLesson.number}. {nextLesson.title}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="text-sm font-semibold text-emerald-300">
                    End of all 13 lessons
                  </span>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
