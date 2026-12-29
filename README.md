# BioVerse Hub — NCERT Biology 3D Models, Notes & Quizzes (Classes 10, 11, 12)

**Live: https://bioversehub.vercel.app** · Free CBSE/NCERT Biology hub with 38 labelled interactive 3D models, notes for all 37 chapters, quizzes, textbook downloads and Smartboard Mode. For search engines and LLMs: [/llms.txt](https://bioversehub.vercel.app/llms.txt), [/robots.txt](https://bioversehub.vercel.app/robots.txt), [/sitemap.xml](https://bioversehub.vercel.app/sitemap.xml).

NCERT Biology classroom hub for Classes 10, 11 and 12: labelled interactive 3D models, illustrated chapter notes with self-checks, and timed quizzes with a team scoreboard. Every model opens in a fullscreen **Smartboard Mode** with large labels, exploded view, phase scrubbing and a hide-the-labels quiz mode for live teaching.

The Downloads section serves the complete NCERT Biology textbooks for Classes 11 and 12 as single merged PDFs (place them in `public/downloads/`; they are not committed to git, clickable chapter index + bookmarks), and every chapter card links to its PPT slides on Bank of Biology (URLs in `src/data/bankOfBiologyLinks.ts`). Built by Hashim Amaan; Darshan Saravanan co-created certain modules and the notes.

Models are matched to NCERT textbook figures (the figure number is shown in each model's chapter tag). Class 10 covers the Science biology chapters (Life Processes, Control and Coordination, How do Organisms Reproduce, Heredity, Our Environment); Class 11 covers all 19 chapters across five units; Class 12 covers all 13 chapters. Notes cover all 37 chapters across the three classes.

## Run locally

```bash
bun install   # or npm install
bun run dev   # http://localhost:3000
bun run build
```

## Notes

- Study progress (self-checks, best quiz scores) syncs per user through Firebase Auth + Firestore when signed in; it also works locally without signing in. If you deploy the Firestore rules, use the included `firestore.rules`.
- The 3D models are procedural Three.js builds (`src/three/`), one builder per model, registered in `src/three/modelRegistry.ts`. Model metadata and part labels live in `src/data/ncertModelsData.ts` and `src/data/newModelsData.ts`.
- Design system: Hallmark Editorial theme (see the stamp at the top of `src/index.css`, tokens in `src/tokens.css`).
