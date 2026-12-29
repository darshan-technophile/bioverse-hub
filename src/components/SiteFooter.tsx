import React from 'react';
import { MonitorPlay } from 'lucide-react';
import { BIO_MODELS } from '../data/ncertModelsData';

export const SiteFooter: React.FC = () => {
  const labelledParts = BIO_MODELS.reduce((sum, m) => sum + m.parts.length, 0);
  return (
    <footer className="bg-[var(--color-ink)] text-[var(--color-paper)] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-8 lg:pb-10 border-b border-[var(--color-paper)]/20">
          <div className="md:col-span-5">
            <a href="#top" className="text-2xl font-bold tracking-tight">
              BioVerse Hub
            </a>
            <p className="mt-3 text-sm text-[var(--color-paper)]/75 leading-relaxed max-w-sm">
              CBSE and NCERT Biology for Classes 10, 11 and 12: {BIO_MODELS.length} interactive 3D models with {labelledParts} labelled parts, illustrated chapter notes and timed quizzes.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-bold mb-3">Contents</p>
            <ul className="text-sm text-[var(--color-paper)]/85 [&_a]:flex [&_a]:items-center [&_a]:min-h-11 lg:[&_a]:min-h-0 lg:space-y-2">
              <li><a href="#lab" className="underline-offset-4 hover:underline">3D model lab</a></li>
              <li><a href="#chapters" className="underline-offset-4 hover:underline">Chapter notes</a></li>
              <li><a href="#quiz" className="underline-offset-4 hover:underline">Daily quiz</a></li>
              <li><a href="#downloads" className="underline-offset-4 hover:underline">Textbook downloads</a></li>
              <li><a href="#about" className="underline-offset-4 hover:underline">About</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-bold mb-3 inline-flex items-center gap-2">
              <MonitorPlay className="w-4 h-4" />
              On the smartboard
            </p>
            <p className="text-sm text-[var(--color-paper)]/75 leading-relaxed max-w-sm">
              Open any model in Smartboard Mode for a fullscreen stage with large labels, exploded view, phase scrubbing and a hide-the-labels quiz mode for the whole class.
            </p>
            <p className="mt-3 text-sm">
              <a href="/diagnose.html" className="underline underline-offset-4 hover:no-underline">
                Display looks broken on your board? Run the smartboard check
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--color-paper)]/60">
          <p>BioVerse Hub, built by Hashim Amaan, co-created by Darshan Saravanan</p>
          <p>Built for classroom smartboards, laptops and mobile study.</p>
        </div>
      </div>
    </footer>
  );
};
