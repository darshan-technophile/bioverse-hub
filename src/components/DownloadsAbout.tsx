import React from 'react';
import { Download, FileDown, Github, Globe, Instagram, Linkedin } from 'lucide-react';
import { BIO_MODELS } from '../data/ncertModelsData';
import { CHAPTERS } from '../data/biologyData';

const TEXTBOOKS = [
  {
    grade: 'Class 11',
    title: 'NCERT Biology Class 11, complete',
    detail: 'All 19 chapters in one PDF, with a clickable chapter index on page 1 and bookmarks throughout.',
    pages: '265 pages',
    size: '25 MB',
    href: 'https://drive.google.com/file/d/1cardxnbTi2b90dE9YuwNVtq73lLXPCg7/view?usp=sharing',
    filename: 'NCERT-Biology-Class-11-Complete.pdf'
  },
  {
    grade: 'Class 12',
    title: 'NCERT Biology Class 12, complete',
    detail: 'All 13 chapters in one PDF, with a clickable chapter index on page 1 and bookmarks throughout.',
    pages: '241 pages',
    size: '34 MB',
    href: 'https://drive.google.com/file/d/1DvqugEyASbU1hyPyC_A8aO4asvYnUED3/view?usp=sharing',
    filename: 'NCERT-Biology-Class-12-Complete.pdf'
  }
];

const DARSHAN_SOCIALS = [
  { label: 'Instagram, @darsh.ml', href: 'https://www.instagram.com/darsh.ml', Icon: Instagram },
  { label: 'GitHub, darshan-technophile', href: 'https://github.com/darshan-technophile', Icon: Github },
  { label: 'LinkedIn, Darshan Saravanan', href: 'https://www.linkedin.com/in/darshan-saravanan', Icon: Linkedin },
  { label: 'Portfolio, whoisdarshan.vercel.app', href: 'https://whoisdarshan.vercel.app', Icon: Globe }
];

export const DownloadsAbout: React.FC = () => {
  const labelledParts = BIO_MODELS.reduce((sum, m) => sum + m.parts.length, 0);
  return (
    <>
      <section id="downloads" className="relative py-12 lg:py-20 bg-[var(--color-paper)] border-t border-[var(--color-rule)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="opens max-w-xl mb-7 lg:mb-9">
            <h2 className="text-[1.7rem] sm:text-4xl font-bold text-[var(--color-ink)] leading-tight">
              The whole textbook, one file
            </h2>
            <p className="standfirst mt-3 text-[var(--color-ink-2)]">
              The complete NCERT Biology textbooks for Classes 11 and 12, merged into a single PDF each. Tap a chapter in the index and you land on it, no hunting through thirteen separate files.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {TEXTBOOKS.map((book) => (
              <article
                key={book.grade}
                className="bg-[var(--color-paper-2)] border border-[var(--color-rule)] p-5 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[var(--color-ink)]"
              >
                <div>
                  <p className="text-xs font-medium text-[var(--color-muted)] mb-3 tabular-nums">
                    {book.grade} · {book.pages} · {book.size}
                  </p>
                  <h3 className="text-[1.4rem] sm:text-3xl font-bold text-[var(--color-ink)] leading-snug mb-3">
                    {book.title}
                  </h3>
                  <p className="text-sm text-[var(--color-ink-2)] leading-relaxed mb-6">
                    {book.detail}
                  </p>
                </div>
                <a
                  href={book.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-12 py-3 text-sm font-bold bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  Download {book.grade} PDF
                </a>
              </article>
            ))}
          </div>

          <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-[var(--color-muted)]">
            <FileDown className="w-3.5 h-3.5" />
            Official NCERT text (Reprint 2026–27), compiled and indexed for BioVerse Hub. Chapter PPT slides are linked from each chapter card above, via Bank of Biology.
          </p>
        </div>
      </section>

      <section id="about" className="relative py-12 lg:py-20 bg-[var(--color-paper-2)] border-t border-[var(--color-rule)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="opens max-w-xl mb-7 lg:mb-9">
            <h2 className="text-[1.7rem] sm:text-4xl font-bold text-[var(--color-ink)] leading-tight">
              About BioVerse Hub
            </h2>
            <p className="standfirst mt-3 text-[var(--color-ink-2)]">
              A classroom hub for NCERT Biology, Classes 10 to 12: {BIO_MODELS.length} labelled 3D models with {labelledParts} parts you can tap, explode and quiz on the smartboard, illustrated notes for all {CHAPTERS.length} chapters of Classes 10, 11 and 12, and the full textbooks as single downloads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            <article className="bg-[var(--color-paper)] border border-[var(--color-rule)] p-5 sm:p-8">
              <p className="text-xs font-medium text-[var(--color-muted)] mb-2">Builder</p>
              <h3 className="text-[1.4rem] sm:text-3xl font-bold text-[var(--color-ink)] leading-snug">
                Hashim Amaan
              </h3>
              <p className="text-sm text-[var(--color-ink-2)] leading-relaxed mt-3">
                Builder of BioVerse Hub.
              </p>
            </article>

            <article className="bg-[var(--color-paper)] border border-[var(--color-rule)] p-5 sm:p-8">
              <p className="text-xs font-medium text-[var(--color-muted)] mb-2">Co-creator</p>
              <h3 className="text-[1.4rem] sm:text-3xl font-bold text-[var(--color-ink)] leading-snug">
                Darshan Saravanan
              </h3>
              <p className="text-sm text-[var(--color-ink-2)] leading-relaxed mt-3 mb-6">
                Co-creator of certain modules and the notes, and compiler of the merged NCERT textbook PDFs. More of his work, apps, games and AI tools, lives at the links below.
              </p>
              <div className="flex items-center gap-2">
                {DARSHAN_SOCIALS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="inline-flex items-center justify-center w-11 h-11 border border-[var(--color-rule-2)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] hover:border-[var(--color-ink)] transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};
