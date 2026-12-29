import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, ExternalLink, FileText, LogIn, Presentation, Search, X } from 'lucide-react';
import { CHAPTERS, CLASS_11_UNIT_LABELS, ChapterData, ChapterResource } from '../data/biologyData';
import { CHAPTER_NOTES_BY_ID } from '../data/chapterNotesData';
import { BANK_OF_BIOLOGY_PPT } from '../data/bankOfBiologyLinks';
import { useFirebase } from '../context/FirebaseContext';
import { ChapterNotesReader } from './ChapterNotesReader';

type ClassFilter = 'All Classes' | '10' | '11' | '12';

const CLASS_FILTERS: Array<{ value: ClassFilter; label: string }> = [
  { value: 'All Classes', label: 'All Classes' },
  { value: '10', label: 'Class 10' },
  { value: '11', label: 'Class 11' },
  { value: '12', label: 'Class 12' }
];

interface ResourceVaultProps {
  onNotify: (message: string) => void;
}

export const ResourceVault: React.FC<ResourceVaultProps> = ({ onNotify }) => {
  const { user, syncing, progress, signInWithGoogle } = useFirebase();
  const [activeClass, setActiveClass] = useState<ClassFilter>('All Classes');
  const [activeUnit, setActiveUnit] = useState<string>('All Units');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChapter, setActiveChapter] = useState<ChapterData | null>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const totalSelfChecks = useMemo(
    () => Object.values(CHAPTER_NOTES_BY_ID).reduce((sum, n) => sum + n.selfChecks.length, 0),
    []
  );

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CHAPTERS.filter((ch) => {
      const matchesClass = activeClass === 'All Classes' || ch.grade === activeClass;
      if (!matchesClass) return false;
      if (activeClass === '11' && activeUnit !== 'All Units' && ch.unit !== activeUnit) return false;
      if (!q) return true;
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.summary.toLowerCase().includes(q) ||
        (ch.unit?.toLowerCase().includes(q) ?? false) ||
        ch.keyTopics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeClass, activeUnit, searchQuery]);

  const renderChapterCard = (chapter: ChapterData, index = 0) => {
    const chChecks = CHAPTER_NOTES_BY_ID[chapter.id]?.selfChecks ?? [];
    const chChecksDone = chChecks.filter((sc) =>
      progress.completedSelfChecks.includes(sc.id)
    ).length;
    const pct = chChecks.length > 0 ? Math.round((chChecksDone / chChecks.length) * 100) : 0;

    return (
      <article
        key={chapter.id}
        className={`group bg-[var(--color-paper)] border border-[var(--color-rule)] p-5 lg:p-6 flex-col justify-between transition-colors duration-200 hover:border-[var(--color-ink)] ${!showAllMobile && index >= 8 ? 'hidden lg:flex' : 'flex'}`}
      >
        <div>
          <div className="flex items-center justify-between text-xs text-[var(--color-muted)] mb-3 tabular-nums">
            <span className="font-medium text-[var(--color-ink)]">
              Chapter {chapter.number}
            </span>
            <span>Class {chapter.grade}</span>
          </div>

          <h3 className="text-lg sm:text-2xl font-bold text-[var(--color-ink)] mb-2 lg:mb-2.5 leading-snug">
            {chapter.title}
          </h3>
          <p className="text-sm text-[var(--color-ink-2)] leading-relaxed mb-3 lg:mb-4 line-clamp-3 lg:line-clamp-none">
            {chapter.summary}
          </p>
          <p className="hidden lg:block text-xs text-[var(--color-muted)] leading-relaxed mb-5">
            {chapter.keyTopics.join(', ')}
          </p>
        </div>

        <div>
          <div className="mb-4">
            <div className="flex items-center justify-between text-[11px] text-[var(--color-muted)] mb-1 tabular-nums">
              <span>Self-checks confident</span>
              <span className="font-medium text-[var(--color-ink)]">{pct}%</span>
            </div>
            <div className="h-1 bg-[var(--color-paper-3)] overflow-hidden">
              <div
                className="h-full bg-[var(--color-accent)] transition-[width] duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-muted)] mb-4 tabular-nums">
            <span>{chChecks.length} self-checks</span>
            <span>{chapter.reviewTime} read</span>
          </div>

          <button
            type="button"
            onClick={() => setActiveChapter(chapter)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 min-h-12 py-2.5 text-sm font-bold lg:font-medium bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)] transition-colors whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            Read chapter notes
          </button>

          {BANK_OF_BIOLOGY_PPT[chapter.id] && (
            <a
              href={BANK_OF_BIOLOGY_PPT[chapter.id]}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-3 min-h-12 py-2.5 text-[13px] sm:text-sm font-medium border border-[var(--color-rule-2)] text-[var(--color-ink)] hover:border-[var(--color-ink)] transition-colors whitespace-nowrap"
            >
              <Presentation className="w-4 h-4" />
              PPT slides on Bank of Biology
              <ExternalLink className="w-3.5 h-3.5 text-[var(--color-muted)]" />
            </a>
          )}
        </div>
      </article>
    );
  };

  const closeChapter = () => setActiveChapter(null);

  useEffect(() => {
    if (!activeChapter) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeChapter();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChapter]);

  useEffect(() => {
    if (!activeChapter) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [activeChapter]);

  const handleDownloadResource = (res: ChapterResource) => {
    const blob = new Blob([res.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = res.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify(`Downloaded "${res.filename}" to your device.`);
  };

  return (
    <section id="chapters" className="relative py-12 lg:py-20 bg-[var(--color-paper-2)] border-t border-[var(--color-rule)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="opens flex flex-col lg:flex-row lg:items-end justify-between gap-5 lg:gap-6 mb-6 lg:mb-9">
          <div className="max-w-xl">
            <h2 className="text-[1.7rem] sm:text-4xl font-bold text-[var(--color-ink)] leading-tight">
              Chapter notes for every class
            </h2>
            <p className="standfirst mt-3 text-[var(--color-ink-2)]">
              Illustrated NCERT notes for all {CHAPTERS.length} chapters, every Class 10, 11 and 12 chapter, with self-checks at the end of each one and PPT slides via Bank of Biology.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[var(--color-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setShowAllMobile(false); }}
              placeholder="Search chapters or NCERT terms"
              aria-label="Search chapters or biology terms"
              className="w-full pl-10 pr-4 min-h-12 py-3 text-base lg:text-sm bg-[var(--color-paper)] border border-[var(--color-muted)] text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-ink)]"
            />
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 lg:gap-4 mb-6 lg:mb-8">
          <div
            role="tablist"
            aria-label="Filter chapters by class"
            className="grid grid-cols-4 md:inline-flex md:flex-wrap items-center gap-1 sticky top-[3.75rem] lg:static z-30 bg-[var(--color-paper-2)] py-2 -my-2 md:py-0 md:my-0"
          >
            {CLASS_FILTERS.map((item) => {
              const active = activeClass === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveClass(item.value);
                    setActiveUnit('All Units');
                    setShowAllMobile(false);
                  }}
                  className={`px-1 sm:px-4 min-h-11 lg:min-h-0 py-2 text-[13px] sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[var(--color-ink)] border-[var(--color-ink)] text-[var(--color-paper)]'
                      : 'bg-[var(--color-paper)] border-[var(--color-rule-2)] text-[var(--color-ink)] hover:border-[var(--color-ink)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--color-muted)] tabular-nums">
            <span>
              <strong className="text-[var(--color-ink)] font-bold">
                {progress.completedSelfChecks.length}/{totalSelfChecks}
              </strong>{' '}
              self-checks confident
            </span>
            {user ? (
              <span className="text-[var(--color-accent)] font-medium">
                {syncing ? 'Syncing' : 'Synced to account'}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => signInWithGoogle().catch(() => {})}
                className="inline-flex items-center gap-1 min-h-11 lg:min-h-0 text-[var(--color-ink)] font-bold underline underline-offset-4 decoration-[var(--color-rule-2)] hover:decoration-[var(--color-accent)]"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign in to sync progress
              </button>
            )}
          </div>
        </div>

        {activeClass === '11' && (
          <div className="mb-6 lg:mb-8 flex lg:flex-wrap items-center gap-2 overflow-x-auto lg:overflow-visible no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
            {['All Units', ...CLASS_11_UNIT_LABELS].map((unitLabel) => {
              const isSelected = activeUnit === unitLabel;
              const shortText = unitLabel === 'All Units' ? 'All 5 units (19 chapters)' : unitLabel.split('–')[0].trim();
              return (
                <button
                  key={unitLabel}
                  type="button"
                  title={unitLabel}
                  onClick={() => setActiveUnit(unitLabel)}
                  className={`px-3 min-h-11 lg:min-h-0 lg:py-1.5 shrink-0 text-xs font-medium border transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-[var(--color-accent)] border-[var(--color-accent)] text-[var(--color-accent-ink)] font-bold'
                      : 'bg-[var(--color-paper)] border-[var(--color-rule-2)] text-[var(--color-ink)] hover:border-[var(--color-ink)]'
                  }`}
                >
                  {shortText}
                </button>
              );
            })}
          </div>
        )}

        {filteredChapters.length === 0 ? (
          <div className="bg-[var(--color-paper)] border border-[var(--color-rule)] p-12 text-center">
            <p className="text-xl font-bold text-[var(--color-ink)] mb-2">No chapters match that search</p>
            <p className="text-sm text-[var(--color-muted)] mb-4">Try a term like nephron, mitosis, or pBR322.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveClass('All Classes');
                setActiveUnit('All Units');
              }}
              className="px-4 py-2 text-sm font-medium bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)] transition-colors"
            >
              Show all chapters
            </button>
          </div>
        ) : activeClass === '11' ? (
          <div className="space-y-10">
            {CLASS_11_UNIT_LABELS.map((unitLabel) => {
              const unitChapters = filteredChapters.filter((ch) => ch.unit === unitLabel);
              if (unitChapters.length === 0) return null;
              return (
                <div key={unitLabel}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 mb-5 border-b border-[var(--color-rule-2)]">
                    <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)]">
                      {unitLabel}
                    </h3>
                    <span className="text-xs text-[var(--color-muted)] tabular-nums">
                      {unitChapters.length} {unitChapters.length === 1 ? 'chapter' : 'chapters'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
                    {unitChapters.map((ch) => renderChapterCard(ch, filteredChapters.indexOf(ch)))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {filteredChapters.map((ch, i) => renderChapterCard(ch, i))}
          </div>
        )}

        {!showAllMobile && filteredChapters.length > 8 && (
          <button
            type="button"
            onClick={() => setShowAllMobile(true)}
            className="lg:hidden mt-5 w-full min-h-12 inline-flex items-center justify-center px-4 py-3 text-sm font-bold border border-[var(--color-ink)] text-[var(--color-ink)] bg-[var(--color-paper)] active:bg-[var(--color-ink)] active:text-[var(--color-paper)] transition-colors"
          >
            Show all {filteredChapters.length} chapters
          </button>
        )}
      </div>

      {activeChapter && (
        <div
          className="fixed inset-0 z-50 flex items-stretch sm:items-center justify-center p-0 sm:p-6 bg-[var(--color-ink)]/70"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chapter-modal-title"
          onClick={closeChapter}
        >
          <div
            className="w-full max-w-2xl h-full sm:h-auto max-h-full sm:max-h-[90vh] overflow-y-auto overscroll-contain bg-[var(--color-paper)] border border-[var(--color-ink)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[var(--color-paper)] flex items-start justify-between gap-4 px-5 sm:px-6 pt-5 sm:pt-6 pb-4 border-b border-[var(--color-rule)]">
              <div>
                <p className="text-xs text-[var(--color-muted)] mb-1 tabular-nums">
                  Class {activeChapter.grade}, Chapter {activeChapter.number}
                  {activeChapter.unit ? `, ${activeChapter.unit}` : ''}
                </p>
                <h3 id="chapter-modal-title" className="text-[1.45rem] sm:text-3xl font-bold text-[var(--color-ink)] leading-tight">
                  {activeChapter.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeChapter}
                aria-label="Close chapter notes"
                className="inline-flex items-center justify-center w-11 h-11 shrink-0 -mr-2 text-[var(--color-ink)] hover:bg-[var(--color-paper-2)] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-6">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent)] mb-4">
                <FileText className="w-3.5 h-3.5" />
                Illustrated notes with self-checks
              </p>
              <ChapterNotesReader
                chapterId={activeChapter.id}
                resources={activeChapter.resources}
                onDownload={handleDownloadResource}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
