/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Menu,
  X
} from 'lucide-react';
import { BIO_FACTS, CHAPTERS, QUIZ_BANK_BY_CLASS } from './data/biologyData';
import { BIO_MODELS } from './data/ncertModelsData';
import { ResourceVault } from './components/ResourceVault';
import { ClassroomQuiz } from './components/ClassroomQuiz';
import { SiteFooter } from './components/SiteFooter';
import { DownloadsAbout } from './components/DownloadsAbout';
import { FaqSection } from './components/FaqSection';

const BioLab3D = lazy(() =>
  import('./components/BioLab3D').then((m) => ({ default: m.BioLab3D }))
);

export default function App() {
  const [factIndex, setFactIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const currentFact = BIO_FACTS[factIndex];
  const totalModels = BIO_MODELS.length;
  const totalChapters = CHAPTERS.length;
  const totalLabelledParts = BIO_MODELS.reduce((sum, m) => sum + m.parts.length, 0);
  const totalQuizQuestions =
    QUIZ_BANK_BY_CLASS['10'].length +
    QUIZ_BANK_BY_CLASS['11'].length +
    QUIZ_BANK_BY_CLASS['12'].length;

  return (
    <div id="top" className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)] flex flex-col">
      {/* Top Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[var(--color-paper)] border-b-4 border-[var(--color-ink)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 lg:h-16 flex items-center justify-between gap-4 lg:gap-8">
          <a
            href="#top"
            className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[var(--color-ink)] whitespace-nowrap shrink-0"
          >
            BioVerse Hub
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--color-ink)]/85"
          >
            <a
              href="#lab"
              className="hover:text-[var(--color-ink)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              3D Lab
            </a>
            <a
              href="#chapters"
              className="hover:text-[var(--color-ink)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Chapters
            </a>
            <a
              href="#quiz"
              className="hover:text-[var(--color-ink)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Quiz
            </a>
            <a
              href="#downloads"
              className="hover:text-[var(--color-ink)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Downloads
            </a>
            <a
              href="#about"
              className="hover:text-[var(--color-ink)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#quiz"
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs sm:text-sm font-bold rounded-none bg-[var(--color-ochre)] text-[var(--color-ink-deep)] hover:bg-[var(--color-ochre-deep)] transition-colors whitespace-nowrap shrink-0"
            >
              Daily Quiz
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-none text-[var(--color-ink)] hover:bg-[var(--color-ink)]/10 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[var(--color-ink)]/12 bg-[var(--color-paper)] px-4 py-2 flex flex-col text-base font-medium text-[var(--color-ink)]"
          >
            <a href="#lab" onClick={() => setMobileMenuOpen(false)} className="flex items-center min-h-12 border-b border-[var(--color-ink)]/8">3D Lab</a>
            <a href="#chapters" onClick={() => setMobileMenuOpen(false)} className="flex items-center min-h-12 border-b border-[var(--color-ink)]/8">Chapters</a>
            <a href="#quiz" onClick={() => setMobileMenuOpen(false)} className="flex items-center min-h-12 border-b border-[var(--color-ink)]/8">Daily Quiz</a>
            <a href="#downloads" onClick={() => setMobileMenuOpen(false)} className="flex items-center min-h-12 border-b border-[var(--color-ink)]/8">Downloads</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="flex items-center min-h-12">About</a>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-10 sm:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <h1 className="font-serif text-[2.55rem] sm:text-6xl lg:text-7xl font-bold text-[var(--color-ink)] leading-[1.02] lg:leading-[0.95] max-w-2xl">
                  Biology you can turn in your hands
                </h1>

                <p className="standfirst mt-4 lg:mt-6 text-[var(--color-ink-2)] max-w-xl">
                  NCERT Biology for Classes 10, 11 and 12, built around {totalModels} labelled 3D models. Explode them, scrub their phases, read the chapter notes, then test the class, on a phone or the smartboard.
                </p>

                <div className="mt-6 lg:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 lg:gap-3">
                  <a
                    href="#lab"
                    className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 px-5 min-h-12 py-3 rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] text-sm font-bold hover:bg-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Box className="w-4 h-4 text-[var(--color-ochre)]" />
                    Open the 3D lab
                  </a>
                  <a
                    href="#chapters"
                    className="inline-flex items-center justify-center gap-2 px-3 sm:px-5 min-h-12 py-3 rounded-none border border-[var(--color-ink)]/25 text-[var(--color-ink)] text-sm font-bold hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)]/5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-4 h-4" />
                    Chapter notes
                  </a>
                  <a
                    href="#quiz"
                    className="inline-flex items-center justify-center gap-2 px-3 sm:px-5 min-h-12 py-3 rounded-none bg-[var(--color-ochre)]/25 border border-[var(--color-ochre)]/60 text-[var(--color-ink)] text-sm font-bold hover:bg-[var(--color-ochre)]/40 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    Daily quiz
                  </a>
                </div>
              </div>

              {/* Bio-Fact of the Day */}
              <div className="lg:col-span-5 flex">
                <div className="w-full rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] p-5 sm:p-8 flex flex-col justify-between border border-[var(--color-ink)]">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--color-ochre)] mb-4 lg:mb-6 tabular-nums">
                      <span className="font-medium">Bio-fact of the day</span>
                      <span>
                        {String(factIndex + 1).padStart(2, '0')} / {String(BIO_FACTS.length).padStart(2, '0')}
                      </span>
                    </div>

                    <p className="text-xs text-[var(--color-paper)]/70 mb-3">
                      {currentFact.grade}, {currentFact.category}
                    </p>

                    <p className="notes-prose text-lg sm:text-2xl text-[var(--color-paper)] leading-snug mb-3 lg:mb-4">
                      {currentFact.fact}
                    </p>

                    <p className="text-sm text-[var(--color-paper)]/80 leading-relaxed">
                      {currentFact.detail}
                    </p>
                  </div>

                  <div className="mt-6 lg:mt-8 pt-4 lg:pt-5 border-t border-[var(--color-paper)]/15 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setFactIndex((i) => (i - 1 + BIO_FACTS.length) % BIO_FACTS.length)}
                      aria-label="Previous biology fact"
                      className="inline-flex items-center gap-1.5 px-3 min-h-11 py-2 text-xs sm:text-sm font-medium rounded-none border border-[var(--color-paper)]/20 text-[var(--color-paper)] hover:border-[var(--color-ochre)] transition-colors whitespace-nowrap"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Previous
                    </button>

                    <button
                      type="button"
                      onClick={() => setFactIndex((i) => (i + 1) % BIO_FACTS.length)}
                      className="inline-flex items-center gap-1.5 px-4 min-h-11 py-2 text-xs sm:text-sm font-bold rounded-none bg-[var(--color-ochre)] text-[var(--color-ink-deep)] hover:bg-[var(--color-ochre-deep)] transition-colors whitespace-nowrap"
                    >
                      Next bio-fact
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Classroom Overview Strip */}
            <div className="mt-10 lg:mt-14 pt-5 lg:pt-6 border-t-4 border-[var(--color-ink)] grid grid-cols-4 lg:grid-cols-4 gap-3 lg:gap-6 text-[var(--color-ink)]">
              <div>
                <p className="font-serif text-[1.65rem] sm:text-5xl font-bold tabular-nums leading-none">{totalModels}</p>
                <p className="text-[11px] sm:text-sm text-[var(--color-muted)] mt-1 leading-tight">Labelled 3D models</p>
              </div>
              <div>
                <p className="font-serif text-[1.65rem] sm:text-5xl font-bold tabular-nums leading-none">{totalChapters}</p>
                <p className="text-[11px] sm:text-sm text-[var(--color-muted)] mt-1 leading-tight">NCERT chapters</p>
              </div>
              <div>
                <p className="font-serif text-[1.65rem] sm:text-5xl font-bold tabular-nums leading-none">{totalLabelledParts}</p>
                <p className="text-[11px] sm:text-sm text-[var(--color-muted)] mt-1 leading-tight">Labelled parts</p>
              </div>
              <div>
                <p className="font-serif text-[1.65rem] sm:text-5xl font-bold tabular-nums leading-none">{totalQuizQuestions}</p>
                <p className="text-[11px] sm:text-sm text-[var(--color-muted)] mt-1 leading-tight">Quiz questions</p>
              </div>
            </div>
          </div>
        </section>

        <Suspense
          fallback={
            <section
              id="lab"
              className="py-12 lg:py-24 bg-[var(--color-paper)] border-t border-[var(--color-ink)]/10"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-8">
                <div className="rounded-none bg-[var(--color-ink-deep)] text-[var(--color-paper)] min-h-[420px] flex items-center justify-center border border-[var(--color-ink)]/20">
                  <p className="text-sm text-[var(--color-ochre)]">Loading interactive 3D lab…</p>
                </div>
              </div>
            </section>
          }
        >
          <BioLab3D />
        </Suspense>
        <ResourceVault onNotify={showToast} />
        <ClassroomQuiz />
        <DownloadsAbout />
        <FaqSection />
        <SiteFooter />
      </main>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-5 left-4 right-4 sm:left-auto sm:right-5 z-50 max-w-sm flex items-center gap-3 px-4 py-3 rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] border border-[var(--color-ochre)]/60 shadow-none text-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[var(--color-ochre)] shrink-0" />
          <span className="leading-snug">{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="p-1 text-[var(--color-paper)]/70 hover:text-[var(--color-paper)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Mobile sections"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--color-paper)] border-t-2 border-[var(--color-ink)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-4">
          <a href="#lab" className="flex flex-col items-center justify-center gap-0.5 min-h-[3.75rem] text-[11px] font-bold text-[var(--color-ink)] active:bg-[var(--color-ink)]/8">
            <Box className="w-5 h-5" />
            3D Lab
          </a>
          <a href="#chapters" className="flex flex-col items-center justify-center gap-0.5 min-h-[3.75rem] text-[11px] font-bold text-[var(--color-ink)] active:bg-[var(--color-ink)]/8">
            <BookOpen className="w-5 h-5" />
            Chapters
          </a>
          <a href="#quiz" className="flex flex-col items-center justify-center gap-0.5 min-h-[3.75rem] text-[11px] font-bold text-[var(--color-ink)] active:bg-[var(--color-ink)]/8">
            <ClipboardCheck className="w-5 h-5" />
            Quiz
          </a>
          <a href="#downloads" className="flex flex-col items-center justify-center gap-0.5 min-h-[3.75rem] text-[11px] font-bold text-[var(--color-ink)] active:bg-[var(--color-ink)]/8">
            <Download className="w-5 h-5" />
            Downloads
          </a>
        </div>
      </nav>
    </div>
  );
}
