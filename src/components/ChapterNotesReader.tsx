import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Download } from 'lucide-react';
import { ChapterResource } from '../data/biologyData';
import { CHAPTER_NOTES_BY_ID } from '../data/chapterNotesData';
import { useFirebase } from '../context/FirebaseContext';

const SchematicDiagram: React.FC<{ chapterId: string }> = ({ chapterId }) => {
  switch (chapterId) {
    case 'c10-life-processes':
      return (
        <svg viewBox="0 0 420 150" className="w-full h-36 sm:h-40" aria-label="Double circulation schematic">
          <rect x="20" y="45" width="90" height="60" rx="12" fill="#5A8FBD" fillOpacity="0.18" stroke="#5A8FBD" strokeWidth="2" />
          <text x="65" y="72" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1B4332">Body Organs</text>
          <text x="65" y="88" textAnchor="middle" fontSize="9" fill="#4B5E54">Deoxygenated</text>

          <rect x="165" y="25" width="90" height="100" rx="14" fill="#1B4332" />
          <line x1="210" y1="25" x2="210" y2="125" stroke="#D4A373" strokeWidth="2" strokeDasharray="4 3" />
          <text x="188" y="62" textAnchor="middle" fontSize="10" fontWeight="600" fill="#A9C8E4">RA / RV</text>
          <text x="232" y="62" textAnchor="middle" fontSize="10" fontWeight="600" fill="#F0A08A">LA / LV</text>
          <text x="210" y="102" textAnchor="middle" fontSize="9" fill="#FAF9F6">Septum</text>

          <rect x="310" y="45" width="90" height="60" rx="12" fill="#C85A53" fillOpacity="0.16" stroke="#C85A53" strokeWidth="2" />
          <text x="355" y="72" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1B4332">Lungs</text>
          <text x="355" y="88" textAnchor="middle" fontSize="9" fill="#4B5E54">Oxygenation</text>

          <path d="M110 60 H165" stroke="#5A8FBD" strokeWidth="2.5" markerEnd="url(#arrB)" />
          <path d="M255 60 H310" stroke="#5A8FBD" strokeWidth="2.5" markerEnd="url(#arrB)" />
          <path d="M310 92 H255" stroke="#C85A53" strokeWidth="2.5" markerEnd="url(#arrR)" />
          <path d="M165 92 H110" stroke="#C85A53" strokeWidth="2.5" markerEnd="url(#arrR)" />
          <text x="137" y="52" textAnchor="middle" fontSize="8" fill="#4B5E54">Vena Cava</text>
          <text x="282" y="52" textAnchor="middle" fontSize="8" fill="#4B5E54">Pulm. Art.</text>
          <text x="282" y="108" textAnchor="middle" fontSize="8" fill="#9A3424">Pulm. Vein</text>
          <text x="137" y="108" textAnchor="middle" fontSize="8" fill="#9A3424">Aorta</text>
          <defs>
            <marker id="arrB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#5A8FBD" />
            </marker>
            <marker id="arrR" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#C85A53" />
            </marker>
          </defs>
        </svg>
      );
    case 'c10-control':
      return (
        <svg viewBox="0 0 420 120" className="w-full h-32" aria-label="Reflex arc diagram">
          {[
            { x: 18, label: 'Receptor', sub: 'Heat / Pain', color: '#E07A5F' },
            { x: 102, label: 'Sensory', sub: 'Neuron', color: '#5A8FBD' },
            { x: 186, label: 'Spinal Cord', sub: 'Relay', color: '#1B4332' },
            { x: 270, label: 'Motor', sub: 'Neuron', color: '#D4A373' },
            { x: 354, label: 'Effector', sub: 'Muscle', color: '#6BA38A' },
          ].map((node, i) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y={34}
                width={66}
                height={52}
                rx={10}
                fill={node.color}
                fillOpacity={i === 2 ? 1 : 0.16}
                stroke={node.color}
                strokeWidth="2"
              />
              <text x={node.x + 33} y={56} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={i === 2 ? '#FAF9F6' : '#1B4332'}>
                {node.label}
              </text>
              <text x={node.x + 33} y={71} textAnchor="middle" fontSize="8" fill={i === 2 ? '#D4A373' : '#4B5E54'}>
                {node.sub}
              </text>
              {i < 4 && (
                <path d={`M${node.x + 66} 60 H${node.x + 84}`} stroke="#1B4332" strokeWidth="2" />
              )}
            </g>
          ))}
        </svg>
      );
    case 'c10-heredity':
      return (
        <svg viewBox="0 0 360 150" className="w-full h-36" aria-label="Punnett square Tt by Tt">
          <text x="155" y="20" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1B4332">T</text>
          <text x="245" y="20" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1B4332">t</text>
          <text x="90" y="60" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1B4332">T</text>
          <text x="90" y="114" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1B4332">t</text>
          <rect x="112" y="30" width="88" height="52" rx="6" fill="#1B4332" fillOpacity="0.14" stroke="#1B4332" strokeWidth="1.5" />
          <text x="156" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1B4332">TT</text>
          <text x="156" y="70" textAnchor="middle" fontSize="9" fill="#4B5E54">Tall</text>
          <rect x="202" y="30" width="88" height="52" rx="6" fill="#1B4332" fillOpacity="0.09" stroke="#1B4332" strokeWidth="1.5" />
          <text x="246" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1B4332">Tt</text>
          <text x="246" y="70" textAnchor="middle" fontSize="9" fill="#4B5E54">Tall</text>
          <rect x="112" y="84" width="88" height="52" rx="6" fill="#1B4332" fillOpacity="0.09" stroke="#1B4332" strokeWidth="1.5" />
          <text x="156" y="108" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1B4332">Tt</text>
          <text x="156" y="124" textAnchor="middle" fontSize="9" fill="#4B5E54">Tall</text>
          <rect x="202" y="84" width="88" height="52" rx="6" fill="#D4A373" fillOpacity="0.3" stroke="#D4A373" strokeWidth="1.5" />
          <text x="246" y="108" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1B4332">tt</text>
          <text x="246" y="124" textAnchor="middle" fontSize="9" fill="#4B5E54">Dwarf</text>
        </svg>
      );
    case 'c12-biotech':
      return (
        <svg viewBox="0 0 380 155" className="w-full h-36" aria-label="pBR322 plasmid ring diagram">
          <circle cx="190" cy="78" r="54" fill="none" stroke="#1B4332" strokeWidth="5" />
          <path d="M136 78 A54 54 0 0 1 180 25" fill="none" stroke="#E07A5F" strokeWidth="9" strokeLinecap="round" />
          <path d="M200 25 A54 54 0 0 1 244 78" fill="none" stroke="#5A8FBD" strokeWidth="9" strokeLinecap="round" />
          <path d="M228 116 A54 54 0 0 1 152 116" fill="none" stroke="#D4A373" strokeWidth="9" strokeLinecap="round" />
          <text x="190" y="75" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1B4332">pBR322</text>
          <text x="190" y="90" textAnchor="middle" fontSize="8.5" fill="#4B5E54">4361 bp</text>
          <text x="96" y="48" textAnchor="middle" fontSize="10" fontWeight="600" fill="#9A3424">ampᴿ (PstI)</text>
          <text x="292" y="48" textAnchor="middle" fontSize="10" fontWeight="600" fill="#366287">tetᴿ (BamHI)</text>
          <text x="190" y="148" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1B4332">ori (Replication Origin)</text>
        </svg>
      );
    case 'c12-plants':
      return (
        <svg viewBox="0 0 380 155" className="w-full h-36" aria-label="Mature embryo sac diagram">
          <ellipse cx="190" cy="78" rx="66" ry="64" fill="#1B4332" fillOpacity="0.06" stroke="#1B4332" strokeWidth="2" />
          {/* 3 Antipodals */}
          <circle cx="164" cy="36" r="10" fill="#5A8FBD" />
          <circle cx="190" cy="32" r="10" fill="#5A8FBD" />
          <circle cx="216" cy="36" r="10" fill="#5A8FBD" />
          {/* Central Polar Nuclei */}
          <circle cx="182" cy="78" r="8" fill="#8D7BB8" />
          <circle cx="198" cy="78" r="8" fill="#8D7BB8" />
          {/* Egg + Synergids */}
          <circle cx="165" cy="118" r="10" fill="#D4A373" />
          <circle cx="190" cy="112" r="12" fill="#E07A5F" />
          <circle cx="215" cy="118" r="10" fill="#D4A373" />
          <text x="298" y="38" fontSize="9.5" fill="#1B4332" fontWeight="600">3 Antipodals (Chalazal)</text>
          <text x="298" y="81" fontSize="9.5" fill="#1B4332" fontWeight="600">2 Polar Nuclei (n + n)</text>
          <text x="298" y="118" fontSize="9.5" fill="#1B4332" fontWeight="600">Egg + 2 Synergids</text>
          <text x="82" y="81" textAnchor="middle" fontSize="9" fill="#4B5E54">7 Cells</text>
          <text x="82" y="94" textAnchor="middle" fontSize="9" fill="#4B5E54">8 Nuclei</text>
        </svg>
      );
    case 'c12-human-health':
      return (
        <svg viewBox="0 0 380 150" className="w-full h-36" aria-label="IgG Antibody H2L2 diagram">
          <path d="M182 128 V76 L142 36" fill="none" stroke="#1B4332" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M198 128 V76 L238 36" fill="none" stroke="#1B4332" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M150 64 L126 40" fill="none" stroke="#D4A373" strokeWidth="8" strokeLinecap="round" />
          <path d="M230 64 L254 40" fill="none" stroke="#D4A373" strokeWidth="8" strokeLinecap="round" />
          <line x1="184" y1="86" x2="196" y2="86" stroke="#E9C46A" strokeWidth="4" />
          <line x1="184" y1="96" x2="196" y2="96" stroke="#E9C46A" strokeWidth="4" />
          <text x="84" y="34" fontSize="9.5" fontWeight="600" fill="#9A5B25">Light Chain</text>
          <text x="274" y="34" fontSize="9.5" fontWeight="600" fill="#1B4332">Antigen Site</text>
          <text x="240" y="95" fontSize="9" fill="#4B5E54">–S–S– Bridge</text>
          <text x="234" y="128" fontSize="9.5" fontWeight="600" fill="#1B4332">Heavy Chains (Fc)</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 420 120" className="w-full h-32" aria-label="Conceptual biology flow diagram">
          <rect x="24" y="34" width="106" height="52" rx="12" fill="#1B4332" />
          <text x="77" y="57" textAnchor="middle" fontSize="10" fontWeight="600" fill="#FAF9F6">Input / Stage 1</text>
          <text x="77" y="71" textAnchor="middle" fontSize="8.5" fill="#D4A373">Structure</text>
          <path d="M130 60 H156" stroke="#D4A373" strokeWidth="2.5" />
          <rect x="157" y="34" width="106" height="52" rx="12" fill="#D4A373" fillOpacity="0.28" stroke="#D4A373" strokeWidth="2" />
          <text x="210" y="57" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1B4332">Mechanism</text>
          <text x="210" y="71" textAnchor="middle" fontSize="8.5" fill="#4B5E54">Key Process</text>
          <path d="M263 60 H289" stroke="#D4A373" strokeWidth="2.5" />
          <rect x="290" y="34" width="106" height="52" rx="12" fill="#6BA38A" fillOpacity="0.22" stroke="#1B4332" strokeWidth="2" />
          <text x="343" y="57" textAnchor="middle" fontSize="10" fontWeight="600" fill="#1B4332">Outcome</text>
          <text x="343" y="71" textAnchor="middle" fontSize="8.5" fill="#4B5E54">Board Concept</text>
        </svg>
      );
  }
};

interface ChapterNotesReaderProps {
  chapterId: string;
  resources: ChapterResource[];
  onDownload: (res: ChapterResource) => void;
}

export const ChapterNotesReader: React.FC<ChapterNotesReaderProps> = ({
  chapterId,
  resources,
  onDownload,
}) => {
  const note = CHAPTER_NOTES_BY_ID[chapterId];
  const { progress, toggleSelfCheck } = useFirebase();
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  if (!note) return null;

  const toggleAnswer = (id: string) => {
    setOpenAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 notes-prose text-base lg:text-[1.0625rem]">
      {/* Illustrated Schematic Box */}
      <div className="rounded-none bg-[var(--color-paper-2)] border border-[var(--color-ink)]/14 p-4">
        <p className="text-xs font-bold text-[var(--color-ink)] mb-2">{note.diagramTitle}</p>
        <SchematicDiagram chapterId={chapterId} />
        <p className="text-xs text-[var(--color-muted)] mt-2 leading-relaxed">{note.diagramCaption}</p>
      </div>

      {/* Key Takeaways */}
      <div>
        <h4 className="font-serif text-lg font-bold text-[var(--color-ink)] mb-2.5">
          Key NCERT Takeaways
        </h4>
        <ul className="space-y-2">
          {note.keyTakeaways.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm text-[var(--color-ink)] leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-none bg-[var(--color-ochre)] shrink-0 mt-2" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Comparison Table */}
      <div>
        <h4 className="font-serif text-lg font-bold text-[var(--color-ink)] mb-2.5">
          {note.comparison.title}
        </h4>
        <div className="overflow-x-auto no-scrollbar rounded-none border border-[var(--color-ink)]/15 -mx-1 px-0">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[var(--color-ink)] text-[var(--color-paper)]">
                {note.comparison.headers.map((h) => (
                  <th key={h} className="px-3.5 py-2.5 font-bold whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-ink)]/10 bg-[var(--color-paper)]">
              {note.comparison.rows.map((row) => (
                <tr key={row[0]}>
                  <td className="px-3.5 py-2.5 font-medium text-[var(--color-ink)]">{row[0]}</td>
                  <td className="px-3.5 py-2.5 text-[var(--color-muted)]">{row[1]}</td>
                  <td className="px-3.5 py-2.5 text-[var(--color-muted)]">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Self-Check Prompts */}
      <div>
        <h4 className="font-serif text-lg font-bold text-[var(--color-ink)] mb-2.5">
          Self-Check Prompts
        </h4>
        <div className="space-y-3">
          {note.selfChecks.map((item) => {
            const revealed = Boolean(openAnswers[item.id]);
            const mastered = progress.completedSelfChecks.includes(item.id);
            return (
              <div
                key={item.id}
                className="rounded-none bg-[var(--color-paper-2)] border border-[var(--color-ink)]/14 p-4"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="text-sm font-medium text-[var(--color-ink)] leading-snug">
                    {item.prompt}
                  </p>
                  <span className="text-[11px] text-[var(--color-ink)]/75 whitespace-nowrap shrink-0">
                    {item.marks}
                  </span>
                </div>

                {revealed && (
                  <p className="text-xs sm:text-sm text-[#2D4A3B] bg-[var(--color-paper)] border border-[var(--color-ink)]/12 rounded-none p-3 mb-3 leading-relaxed">
                    <span className="font-bold text-[var(--color-ink)]">Model Answer: </span>
                    {item.answer}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => toggleAnswer(item.id)}
                    className="inline-flex items-center gap-1 min-h-11 lg:min-h-0 text-[13px] lg:text-xs font-bold text-[var(--color-ink)] hover:underline"
                  >
                    {revealed ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        Hide Answer
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        Reveal Model Answer
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleSelfCheck(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 min-h-11 lg:min-h-0 lg:py-1 rounded-none text-[13px] lg:text-xs font-medium transition-colors ${
                      mastered
                        ? 'bg-[var(--color-ochre)] text-[var(--color-ink-deep)]'
                        : 'border border-[var(--color-ink)]/25 text-[var(--color-ink)] hover:bg-[var(--color-paper)]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {mastered ? 'Confident' : 'Mark Confident'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Offline Study Sheets */}
      <div className="pt-4 border-t border-[var(--color-ink)]/12">
        <p className="text-xs font-bold text-[var(--color-ink)] mb-2.5">
          Downloadable Offline Sheets
        </p>
        <div className="space-y-2">
          {resources.map((res) => (
            <div
              key={res.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-none bg-[var(--color-paper-2)] border border-[var(--color-ink)]/12"
            >
              <div>
                <p className="text-[11px] text-[var(--color-muted)]">
                  {res.type} · {res.pages}
                </p>
                <p className="text-sm font-medium text-[var(--color-ink)]">{res.title}</p>
              </div>
              <button
                type="button"
                onClick={() => onDownload(res)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-11 lg:min-h-0 lg:py-1.5 text-[13px] lg:text-xs font-bold rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
