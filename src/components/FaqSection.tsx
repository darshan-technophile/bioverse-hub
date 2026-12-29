import React from 'react';

const FAQS = [
  {
    q: 'Is BioVerse Hub free?',
    a: 'Yes. The 3D models, chapter notes, quizzes and textbook downloads are free in the browser, with no paywall.'
  },
  {
    q: 'Which classes does BioVerse Hub cover?',
    a: 'CBSE/NCERT Biology for Classes 10, 11 and 12 — notes for all 37 chapters across the three classes, with 38 labelled 3D models matched to NCERT textbook figures.'
  },
  {
    q: 'Can teachers use BioVerse Hub on a smartboard?',
    a: 'Yes. Smartboard Mode opens every model fullscreen with large labels, exploded view, phase scrubbing and a hide-the-labels quiz mode for live teaching.'
  },
  {
    q: 'Is BioVerse Hub useful for NEET and board exams?',
    a: 'The models are matched to NCERT textbook figures and the notes follow the NCERT chapters, so it works for board revision and NEET diagram practice.'
  },
  {
    q: 'Who built BioVerse Hub?',
    a: 'Hashim Amaan is the builder. Darshan Saravanan co-created certain modules and the notes.'
  }
];

export const FaqSection: React.FC = () => {
  return (
    <section id="faq" className="relative py-12 lg:py-20 bg-[var(--color-paper)] border-t border-[var(--color-rule)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-xl mb-7 lg:mb-9">
          <h2 className="text-[1.7rem] sm:text-4xl font-bold text-[var(--color-ink)] leading-tight">
            Questions, answered
          </h2>
          <p className="standfirst mt-3 text-[var(--color-ink-2)]">
            NCERT Biology for Classes 10, 11 and 12 — 3D models, chapter notes, quizzes and
            textbook downloads, free for students and teachers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          {FAQS.map((item) => (
            <article
              key={item.q}
              className="bg-[var(--color-paper-2)] border border-[var(--color-rule)] p-5 sm:p-8 transition-colors duration-200 hover:border-[var(--color-ink)]"
            >
              <h3 className="text-lg sm:text-2xl font-bold text-[var(--color-ink)] leading-snug mb-3">
                {item.q}
              </h3>
              <p className="text-[var(--color-ink-2)] leading-relaxed">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
