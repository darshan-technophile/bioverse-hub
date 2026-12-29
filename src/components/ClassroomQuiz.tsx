import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  RotateCcw,
  Shuffle,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { QUIZ_BANK_BY_CLASS, QuizQuestion, QuizQuestionType } from '../data/biologyData';
import { GradeLevel } from '../data/ncertModelsData';
import { useFirebase } from '../context/FirebaseContext';

const GRADES: GradeLevel[] = ['10', '11', '12'];
type FormatFilter = 'mixed' | QuizQuestionType;

const FORMAT_TABS: Array<{ value: FormatFilter; label: string }> = [
  { value: 'mixed', label: 'Mixed Round' },
  { value: 'mcq', label: 'MCQs' },
  { value: 'assertion-reason', label: 'Assertion–Reason' },
  { value: 'case-study', label: 'Case Study' },
];

const TIMER_OPTIONS: Array<{ seconds: number; label: string }> = [
  { seconds: 0, label: 'Off' },
  { seconds: 30, label: '30s' },
  { seconds: 60, label: '60s' },
  { seconds: 90, label: '90s' },
];

function pickSetForGrade(
  grade: GradeLevel,
  format: FormatFilter,
  seedOffset: number
): QuizQuestion[] {
  const rawPool = QUIZ_BANK_BY_CLASS[grade];
  const filtered =
    format === 'mixed'
      ? [...rawPool]
      : rawPool.filter((q) => (q.kind ?? 'mcq') === format);
  const pool = filtered.length > 0 ? filtered : [...rawPool];
  const limit = format === 'mixed' ? 6 : Math.min(pool.length, 6);

  if (seedOffset === 0 && format !== 'mixed') {
    return pool.slice(0, limit);
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = (i * 7 + (seedOffset + 1) * 13) % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, limit);
}

function formatLabel(kind?: QuizQuestionType): string {
  if (kind === 'assertion-reason') return 'Assertion–Reason';
  if (kind === 'case-study') return 'Case Study';
  return 'NCERT MCQ';
}

export const ClassroomQuiz: React.FC = () => {
  const { progress, recordQuizResult } = useFirebase();
  const [grade, setGrade] = useState<GradeLevel>('12');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('mixed');
  const [roundSeed, setRoundSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [timedOutIds, setTimedOutIds] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  // Classroom Countdown Timer
  const [timerSetting, setTimerSetting] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  // Smartboard Team Scoreboard
  const [showScoreboard, setShowScoreboard] = useState(false);
  const [teamA, setTeamA] = useState(0);
  const [teamB, setTeamB] = useState(0);

  const questions = useMemo(
    () => pickSetForGrade(grade, formatFilter, roundSeed),
    [grade, formatFilter, roundSeed]
  );
  const activeQuestion = questions[currentIndex];
  const chosenOption = activeQuestion ? selectedAnswers[activeQuestion.id] : undefined;
  const timedOutCurrent = activeQuestion ? Boolean(timedOutIds[activeQuestion.id]) : false;
  const hasAnsweredCurrent = chosenOption !== undefined || timedOutCurrent;

  const score = useMemo(
    () =>
      questions.reduce(
        (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
        0
      ),
    [questions, selectedAnswers]
  );

  const bestForGrade =
    grade === '10'
      ? progress.bestScore10
      : grade === '11'
        ? progress.bestScore11
        : progress.bestScore12;

  // Reset countdown when moving to a new question or changing timer option
  useEffect(() => {
    if (timerSetting === 0 || finished || hasAnsweredCurrent) return;
    setSecondsLeft(timerSetting);
  }, [currentIndex, grade, formatFilter, roundSeed, timerSetting, finished, hasAnsweredCurrent]);

  // Countdown tick
  useEffect(() => {
    if (timerSetting === 0 || finished || hasAnsweredCurrent || !activeQuestion) return;
    if (secondsLeft <= 0) return;

    const timer = window.setTimeout(() => {
      if (secondsLeft <= 1) {
        setSecondsLeft(0);
        setTimedOutIds((prev) => ({ ...prev, [activeQuestion.id]: true }));
      } else {
        setSecondsLeft((s) => s - 1);
      }
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [timerSetting, secondsLeft, finished, hasAnsweredCurrent, activeQuestion]);

  const resetRoundState = () => {
    setSelectedAnswers({});
    setTimedOutIds({});
    setCurrentIndex(0);
    setFinished(false);
    setSecondsLeft(timerSetting);
  };

  const handleGradeSwitch = (nextGrade: GradeLevel) => {
    if (nextGrade === grade) return;
    setGrade(nextGrade);
    setRoundSeed(0);
    resetRoundState();
  };

  const handleFormatSwitch = (nextFormat: FormatFilter) => {
    if (nextFormat === formatFilter) return;
    setFormatFilter(nextFormat);
    setRoundSeed(0);
    resetRoundState();
  };

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent || !activeQuestion) return;
    setSelectedAnswers((prev) => ({ ...prev, [activeQuestion.id]: optionIndex }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      setFinished(true);
      const pct = Math.round((score / Math.max(1, questions.length)) * 100);
      recordQuizResult(grade, pct);
    }
  };

  const handleRetrySame = () => {
    resetRoundState();
  };

  const handleNewSet = () => {
    setRoundSeed((s) => s + 1);
    resetRoundState();
  };

  const optionLetters = ['A', 'B', 'C', 'D'];
  const progressPercent = finished
    ? 100
    : ((currentIndex + (hasAnsweredCurrent ? 1 : 0)) / Math.max(1, questions.length)) * 100;
  const timerPct = timerSetting > 0 ? Math.round((secondsLeft / timerSetting) * 100) : 0;

  return (
    <section
      id="quiz"
      className="relative py-12 lg:py-24 bg-[var(--color-paper)] border-t border-[var(--color-ink)]/10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-5 lg:mb-6">
          <div className="opens">
            <h2 className="text-[1.7rem] sm:text-4xl font-bold text-[var(--color-ink)] leading-tight">
              Daily NCERT check
            </h2>
            <p className="standfirst mt-3 text-[var(--color-ink-2)]">
              Mixed CBSE-style questions for each class, with a timer and a team scoreboard for the smartboard.
            </p>
          </div>

          <div className="flex items-stretch lg:items-center gap-2 lg:gap-2.5">
            {/* Class Selector */}
            <div
              role="tablist"
              aria-label="Choose quiz class"
              className="flex-1 lg:flex-none grid grid-cols-3 lg:inline-flex items-center p-1 rounded-none bg-[var(--color-paper-2)] border border-[var(--color-ink)]/12"
            >
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={grade === g}
                  onClick={() => handleGradeSwitch(g)}
                  className={`px-2 sm:px-3.5 min-h-11 lg:min-h-0 lg:py-1.5 text-[13px] sm:text-sm font-medium rounded-none transition-colors whitespace-nowrap shrink-0 ${
                    grade === g
                      ? 'bg-[var(--color-ink)] text-[var(--color-paper)]'
                      : 'text-[var(--color-ink)] hover:bg-[var(--color-ink)]/8'
                  }`}
                >
                  Class {g}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNewSet}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-12 lg:min-h-0 lg:py-2 text-[13px] sm:text-sm font-medium rounded-none border border-[var(--color-ink)]/25 text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)]/5 transition-colors whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4" />
              Shuffle
            </button>
          </div>
        </div>

        {/* Question Format + Timer + Smartboard Scoreboard Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
          <div className="flex lg:flex-wrap items-center gap-1.5 overflow-x-auto lg:overflow-visible no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0">
            {FORMAT_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => handleFormatSwitch(tab.value)}
                className={`px-3 min-h-11 lg:min-h-0 lg:py-1.5 shrink-0 text-[13px] lg:text-xs font-medium rounded-none border transition-colors whitespace-nowrap ${
                  formatFilter === tab.value
                    ? 'bg-[var(--color-ochre)]/28 border-[var(--color-ochre)] text-[var(--color-ink)]'
                    : 'bg-[var(--color-paper)] border-[var(--color-ink)]/15 text-[var(--color-muted)] hover:border-[var(--color-ink)]/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            {/* Timer selector */}
            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-none bg-[var(--color-paper-2)] border border-[var(--color-ink)]/12">
              <Timer className="w-3.5 h-3.5 text-[var(--color-ink)]" />
              {TIMER_OPTIONS.map((opt) => (
                <button
                  key={opt.seconds}
                  type="button"
                  onClick={() => setTimerSetting(opt.seconds)}
                  className={`px-2.5 min-h-10 lg:min-h-0 lg:py-0.5 rounded font-medium transition-colors ${
                    timerSetting === opt.seconds
                      ? 'bg-[var(--color-ink)] text-[var(--color-paper)]'
                      : 'text-[var(--color-ink)] hover:bg-[var(--color-paper)]/60'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowScoreboard((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3 min-h-11 lg:min-h-0 lg:py-1.5 rounded-none border font-medium transition-colors ${
                showScoreboard
                  ? 'bg-[var(--color-ink)] border-[var(--color-ink)] text-[var(--color-paper)]'
                  : 'border-[var(--color-ink)]/20 text-[var(--color-ink)] hover:bg-[var(--color-ink)]/5'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-[var(--color-ochre)]" />
              Team Scoreboard
            </button>
          </div>
        </div>

        {/* Optional Smartboard Team Scoreboard */}
        {showScoreboard && (
          <div className="mb-5 rounded-none bg-[var(--color-paper-2)] border border-[var(--color-ink)]/16 px-4 py-3.5 flex flex-col sm:flex-row sm:flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-[var(--color-ink)]">Team A</span>
              <button
                type="button"
                aria-label="Subtract point from Team A"
                onClick={() => setTeamA((n) => Math.max(0, n - 1))}
                className="inline-flex items-center justify-center w-11 h-11 lg:w-auto lg:h-auto lg:p-1.5 rounded-none border border-[var(--color-ink)]/20 text-[var(--color-ink)] hover:bg-[var(--color-paper)]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-2xl font-bold text-[var(--color-ink)] w-8 text-center tabular-nums">
                {teamA}
              </span>
              <button
                type="button"
                aria-label="Add point to Team A"
                onClick={() => setTeamA((n) => n + 1)}
                className="inline-flex items-center justify-center w-11 h-11 lg:w-auto lg:h-auto lg:p-1.5 rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setTeamA(0);
                setTeamB(0);
              }}
              className="text-xs font-medium text-[var(--color-muted)] hover:text-[var(--color-ink)] underline"
            >
              Reset Teams
            </button>

            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-[var(--color-ink)]">Team B</span>
              <button
                type="button"
                aria-label="Subtract point from Team B"
                onClick={() => setTeamB((n) => Math.max(0, n - 1))}
                className="inline-flex items-center justify-center w-11 h-11 lg:w-auto lg:h-auto lg:p-1.5 rounded-none border border-[var(--color-ink)]/20 text-[var(--color-ink)] hover:bg-[var(--color-paper)]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-2xl font-bold text-[var(--color-ink)] w-8 text-center tabular-nums">
                {teamB}
              </span>
              <button
                type="button"
                aria-label="Add point to Team B"
                onClick={() => setTeamB((n) => n + 1)}
                className="inline-flex items-center justify-center w-11 h-11 lg:w-auto lg:h-auto lg:p-1.5 rounded-none bg-[var(--color-ochre)] text-[var(--color-ink-deep)] hover:bg-[var(--color-ochre-deep)]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Quiz Card */}
        <div className="rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] overflow-hidden border border-[var(--color-ink)]">
          <div className="h-1.5 bg-[var(--color-ink-deep)] w-full">
            <div
              className="h-full bg-[var(--color-ochre)] transition-[width,background-color] duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {!finished && activeQuestion ? (
            <div className="p-5 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[var(--color-paper)]/75 mb-5 tabular-nums">
                <span>
                  Class {grade}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {formatLabel(activeQuestion.kind)}
                  <span className="mx-2" aria-hidden="true">·</span>
                  Q{currentIndex + 1} / {questions.length}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {activeQuestion.topic}
                </span>
                <div className="flex items-center gap-3">
                  {timerSetting > 0 && !hasAnsweredCurrent && (
                    <span
                      className={`font-bold ${
                        secondsLeft <= 10 ? 'text-[#F0A08A]' : 'text-[var(--color-ochre)]'
                      }`}
                    >
                      {secondsLeft}s
                    </span>
                  )}
                  <span className="text-[var(--color-ochre)] font-medium">
                    Score: {score} / {questions.length}
                  </span>
                </div>
              </div>

              {timerSetting > 0 && !hasAnsweredCurrent && (
                <div className="h-1 rounded-none bg-[var(--color-ink-deep)] mb-5 overflow-hidden">
                  <div
                    className={`h-full transition-[width,background-color] duration-1000 linear ${
                      secondsLeft <= 10 ? 'bg-[#E07A5F]' : 'bg-[var(--color-ochre)]'
                    }`}
                    style={{ width: `${timerPct}%` }}
                  />
                </div>
              )}

              {activeQuestion.passage && (
                <div className="mb-5 p-4 rounded-none bg-[var(--color-ink-deep)]/60 border border-[var(--color-ochre)]/30 text-sm sm:text-base text-[var(--color-paper)]/90 leading-relaxed whitespace-pre-line">
                  {activeQuestion.passage}
                </div>
              )}

              <h3 className="text-[1.35rem] sm:text-3xl font-bold text-[var(--color-paper)] leading-snug mb-6 lg:mb-8">
                {activeQuestion.question}
              </h3>

              <div className="grid grid-cols-1 gap-2.5 lg:gap-3.5">
                {activeQuestion.options.map((opt, idx) => {
                  const isCorrectOpt = idx === activeQuestion.correctIndex;
                  const isPicked = idx === chosenOption;

                  let buttonClasses =
                    'bg-[var(--color-ink-deep)]/55 border-[var(--color-paper)]/18 text-[var(--color-paper)] hover:border-[var(--color-ochre)] hover:bg-[var(--color-accent)]';
                  if (hasAnsweredCurrent) {
                    if (isCorrectOpt) buttonClasses = 'bg-[var(--color-accent)] border-[#89C4AB] text-[var(--color-paper)]';
                    else if (isPicked && !isCorrectOpt) buttonClasses = 'bg-[#54241E] border-[#E07A5F] text-[var(--color-paper)]';
                    else buttonClasses = 'bg-[var(--color-ink-deep)]/35 border-[var(--color-paper)]/10 text-[var(--color-paper)]/55';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left flex items-center justify-between gap-3 sm:gap-4 px-4 sm:px-5 min-h-[3.75rem] py-3.5 sm:py-4 rounded-none border text-base sm:text-lg font-medium transition-colors ${buttonClasses}`}
                    >
                      <span className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <span className="text-sm w-7 h-7 rounded-none bg-[var(--color-paper)]/10 flex items-center justify-center shrink-0">
                          {optionLetters[idx]}
                        </span>
                        <span>{opt}</span>
                      </span>

                      {hasAnsweredCurrent && isCorrectOpt && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#89C4AB] whitespace-nowrap shrink-0">
                          <CheckCircle2 className="w-5 h-5" />
                          Correct
                        </span>
                      )}
                      {hasAnsweredCurrent && isPicked && !isCorrectOpt && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F0A08A] whitespace-nowrap shrink-0">
                          <XCircle className="w-5 h-5" />
                          Incorrect
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredCurrent && (
                <div className="mt-7 pt-6 border-t border-[var(--color-paper)]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                  <div className="max-w-xl">
                    <p className="text-xs font-bold text-[var(--color-ochre)] mb-1">
                      {timedOutCurrent
                        ? 'Time Up · NCERT Explanation'
                        : chosenOption === activeQuestion.correctIndex
                          ? 'Correct Answer · NCERT Explanation'
                          : 'Review · NCERT Explanation'}
                    </p>
                    <p className="text-sm sm:text-base text-[var(--color-paper)]/90 leading-relaxed">
                      {activeQuestion.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-12 py-3 rounded-none bg-[var(--color-ochre)] text-[var(--color-ink-deep)] font-bold text-sm hover:bg-[var(--color-ochre-deep)] transition-colors whitespace-nowrap shrink-0"
                  >
                    {currentIndex + 1 < questions.length ? 'Next Question' : 'View Final Score'}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-5 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[var(--color-paper)]/15">
                <div>
                  <p className="text-xs text-[var(--color-ochre)] font-medium mb-1 tabular-nums">
                    Class {grade} Round Complete
                    {bestForGrade > 0 && ` · Best Recorded: ${bestForGrade}%`}
                  </p>
                  <h3 className="text-4xl sm:text-5xl font-bold text-[var(--color-paper)] tabular-nums">
                    {score} / {questions.length}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[var(--color-paper)]/85 max-w-md">
                    {score === questions.length
                      ? 'Outstanding recall across every question in this set.'
                      : score >= Math.ceil(questions.length * 0.6)
                        ? 'Strong progress. Check any missed explanations below and revise with the 3D Lab.'
                        : 'Good warm-up round. Use the illustrated chapter notes and the labelled 3D models to reinforce these NCERT concepts.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleRetrySame}
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-12 lg:min-h-0 lg:py-2.5 rounded-none bg-[var(--color-ochre)] text-[var(--color-ink-deep)] font-bold text-sm hover:bg-[var(--color-ochre-deep)] transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Retry Quiz
                  </button>
                  <button
                    type="button"
                    onClick={handleNewSet}
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-12 lg:min-h-0 lg:py-2.5 rounded-none border border-[var(--color-paper)]/25 text-[var(--color-paper)] font-medium text-sm hover:border-[var(--color-ochre)] transition-colors whitespace-nowrap"
                  >
                    <Shuffle className="w-4 h-4" />
                    New Set
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-3.5">
                {questions.map((q, i) => {
                  const picked = selectedAnswers[q.id];
                  const ok = picked === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="flex items-start gap-3.5 p-4 rounded-none bg-[var(--color-ink-deep)]/45 border border-[var(--color-paper)]/10"
                    >
                      {ok ? (
                        <CheckCircle2 className="w-5 h-5 text-[#89C4AB] shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-[#E07A5F] shrink-0 mt-0.5" />
                      )}
                      <div className="text-sm leading-relaxed">
                        <p className="font-medium text-[var(--color-paper)] mb-1">
                          {i + 1}. {q.question}
                        </p>
                        <p className="text-xs text-[var(--color-paper)]/75">
                          <span className={ok ? 'text-[#89C4AB]' : 'text-[#F0A08A]'}>
                            {ok
                              ? 'Correct'
                              : timedOutIds[q.id]
                                ? 'Timed out'
                                : `Your answer: ${q.options[picked] ?? '—'}`}
                          </span>
                          {!ok && (
                            <>
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span className="text-[#89C4AB]">
                                Answer: {q.options[q.correctIndex]}
                              </span>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
