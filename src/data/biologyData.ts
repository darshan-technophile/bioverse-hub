import { GradeLevel } from './ncertModelsData';
import { CLASS_11_EXTRA_CHAPTERS, CLASS_11_UNIT_LABELS } from './class11NcertChapters';

export { CLASS_11_UNIT_LABELS };
import { EXTRA_CHAPTERS } from './extraChaptersData';

export interface BioFact {
  id: number;
  grade: string;
  category: string;
  fact: string;
  detail: string;
}

export interface ChapterResource {
  id: string;
  title: string;
  type: 'Revision Notes' | 'Diagram Guide' | 'Board & NEET PYQs';
  pages: string;
  filename: string;
  content: string;
}

export interface ChapterData {
  id: string;
  grade: GradeLevel;
  unit?: string;
  number: string;
  title: string;
  summary: string;
  reviewTime: string;
  keyTopics: string[];
  resources: ChapterResource[];
}

export type QuizQuestionType = 'mcq' | 'assertion-reason' | 'case-study';

export interface QuizQuestion {
  id: string;
  grade: GradeLevel;
  topic: string;
  kind?: QuizQuestionType;
  passage?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const BIO_FACTS: BioFact[] = [
  {
    id: 1,
    grade: 'Class 12',
    category: 'Molecular Genetics',
    fact: 'If you uncoiled all the DNA inside a single human body and laid it end to end, it would stretch to Pluto and back multiple times.',
    detail: 'Each diploid human cell packs roughly 2.2 meters of DNA around histone octamers inside a nucleus barely 6 micrometers wide.'
  },
  {
    id: 2,
    grade: 'Class 10',
    category: 'Life Processes',
    fact: 'Every human kidney contains approximately one million microscopic filtration units called nephrons.',
    detail: 'Together they filter roughly 180 liters of blood plasma daily, reabsorbing 99% to produce only 1–2 liters of urine.'
  },
  {
    id: 3,
    grade: 'Class 11',
    category: 'Cell Biology',
    fact: 'Mitochondria and chloroplasts both carry their own circular DNA and 70S ribosomes separate from the cell nucleus.',
    detail: 'Because of this, they are called semi-autonomous organelles and support the endosymbiotic theory.'
  },
  {
    id: 4,
    grade: 'Class 10',
    category: 'Control & Coordination',
    fact: 'A myelin-wrapped motor neuron impulse can travel up to 120 meters per second down an axon.',
    detail: 'Saltatory conduction allows the electrical wave to leap rapidly between Nodes of Ranvier.'
  },
  {
    id: 5,
    grade: 'Class 12',
    category: 'Flowering Plants',
    fact: 'Over 80% of flowering plants have an inverted anatropous ovule containing a 7-celled, 8-nucleate embryo sac.',
    detail: 'This arrangement enables double fertilization — syngamy plus triple fusion — unique to angiosperms.'
  },
  {
    id: 6,
    grade: 'Class 11',
    category: 'Biotechnology Origin',
    fact: 'The heat-stable Taq polymerase used in PCR labs was discovered in bacteria living inside boiling Yellowstone hot springs.',
    detail: 'Thermus aquaticus enzymes endure 95°C denaturation steps without losing catalytic activity.'
  },
  {
    id: 7,
    grade: 'Class 10',
    category: 'Life Processes',
    fact: 'The total gas-exchange surface area across all tiny alveoli in both human lungs is roughly 80 square meters.',
    detail: 'That is almost the size of a badminton court packed neatly inside your rib cage.'
  },
  {
    id: 8,
    grade: 'Class 12',
    category: 'Human Health',
    fact: 'A single activated B-lymphocyte plasma cell can secrete up to 2,000 identical Y-shaped antibodies every second.',
    detail: 'Each IgG antibody (H₂L₂) carries two variable antigen-binding tips joined by disulfide bridges.'
  },
  {
    id: 9,
    grade: 'Class 11',
    category: 'Cell Division',
    fact: 'Metaphase is the optimal stage to photograph and count chromosomes under a microscope because DNA is maximally condensed.',
    detail: 'All chromosomes align cleanly along the equatorial metaphase plate pulled from opposite spindle poles.'
  },
  {
    id: 10,
    grade: 'Class 12',
    category: 'Biotechnology',
    fact: 'In pBR322, inserting foreign DNA at the BamHI site knocks out tetracycline resistance — a trick called insertional inactivation.',
    detail: 'It lets students and scientists visually screen recombinant colonies using replica plating.'
  }
];

export const CHAPTERS: ChapterData[] = [
  // ===================== CLASS 10 =====================
  {
    id: 'c10-life-processes',
    grade: '10',
    number: '10.1',
    title: 'Life Processes',
    summary: 'Nutrition, respiration, human double circulation, heart valves, nephron filtration, and transpiration pull.',
    reviewTime: '45 min review',
    keyTopics: ['Heart & Vessels', 'Alveolar Exchange', 'Nephron Filtration', 'Xylem & Phloem'],
    resources: [
      {
        id: 'c10lp-r1',
        title: 'Life Processes — Complete NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class10_Life_Processes_Notes.txt',
        content: `BIOVERSE HUB — CLASS 10: LIFE PROCESSES\n=======================================\n- Heart: 4 chambers. Left ventricle wall thickest (systemic pumping).\n- Pulmonary artery: ONLY artery carrying deoxygenated blood.\n- Trachea: C-shaped rings of cartilage prevent airway collapse.\n- Nephron: Glomerulus + Bowman's capsule -> PCT -> Loop of Henle -> DCT -> Collecting Duct.\n- Xylem transports water/minerals upward; Phloem translocates sucrose bidirectionally.`
      },
      {
        id: 'c10lp-r2',
        title: 'Heart, Nephron & Respiratory Diagrams Checklist',
        type: 'Diagram Guide',
        pages: '3 diagrams',
        filename: 'BioVerse_Class10_Life_Processes_Diagrams.txt',
        content: `DIAGRAM PRACTICE CHECKLIST\n[ ] Label vena cava, aorta, septum, pulmonary vessels on Human Heart.\n[ ] Trace filtrate path through Bowman's capsule to collecting duct.\n[ ] Mark alveoli grape clusters inside the translucent lung cutaway.`
      },
      {
        id: 'c10lp-r3',
        title: 'Life Processes Board PYQ Set',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class10_Life_Processes_PYQs.txt',
        content: `BOARD PRACTICE QUESTIONS\n1. Why is it necessary to separate oxygenated and deoxygenated blood in mammals?\n2. State the role of rings of cartilage present in the throat.\n3. Explain two ways in which plants get rid of excretory products.`
      }
    ]
  },
  {
    id: 'c10-control',
    grade: '10',
    number: '10.2',
    title: 'Control & Coordination',
    summary: 'Neuron impulse conduction, synapses, reflex arcs, human brain regions, plant tropisms, and endocrine hormones.',
    reviewTime: '35 min review',
    keyTopics: ['Neuron & Synapse', 'Reflex Arc', 'Brain Regions', 'Plant Hormones'],
    resources: [
      {
        id: 'c10cc-r1',
        title: 'Nervous System & Hormones Quick Sheet',
        type: 'Revision Notes',
        pages: '5 sections',
        filename: 'BioVerse_Class10_Control_Notes.txt',
        content: `CLASS 10: CONTROL & COORDINATION\n================================\n- Forebrain (Cerebrum): Thinking, memory, sensory interpretation.\n- Midbrain: Visual/auditory reflex relay.\n- Hindbrain: Cerebellum (balance), Pons (breathing relay), Medulla (involuntary actions).\n- Neuron path: Dendrite -> Cell Body -> Axon -> Nerve Ending.`
      },
      {
        id: 'c10cc-r2',
        title: 'Brain & Neuron Labeling Sheet',
        type: 'Diagram Guide',
        pages: '2 diagrams',
        filename: 'BioVerse_Class10_Control_Diagrams.txt',
        content: `[ ] Label dendrites, cell body, nucleus, axon, myelin sheath, and nerve endings.\n[ ] Identify cerebrum, hypothalamus, midbrain, pons, cerebellum, and medulla.`
      },
      {
        id: 'c10cc-r3',
        title: 'Control & Coordination PYQs',
        type: 'Board & NEET PYQs',
        pages: '6 questions',
        filename: 'BioVerse_Class10_Control_PYQs.txt',
        content: `1. What happens at the synapse between two neurons?\n2. Distinguish between involuntary actions controlled by medulla and reflex actions.\n3. How do auxins promote the growth of a tendril around a support?`
      }
    ]
  },
  {
    id: 'c10-reproduction',
    grade: '10',
    number: '10.3',
    title: 'How Do Organisms Reproduce?',
    summary: 'Asexual modes, longitudinal section of a flower, pollination, fertilization, seed formation, and human reproduction.',
    reviewTime: '40 min review',
    keyTopics: ['Flower L.S.', 'Pollination', 'Ovary vs Ovule', 'Asexual Modes'],
    resources: [
      {
        id: 'c10rp-r1',
        title: 'Floral Reproduction Revision Notes',
        type: 'Revision Notes',
        pages: '5 sections',
        filename: 'BioVerse_Class10_Reproduction_Notes.txt',
        content: `CLASS 10: REPRODUCTION NOTES\n============================\n- Accessory whorls: Sepals (protect bud), Petals (attract pollinators).\n- Essential whorls: Stamen (anther + filament) & Pistil (stigma + style + ovary).\n- Post-fertilization: Ovary -> Fruit, Ovule -> Seed, Zygote -> Embryo.`
      },
      {
        id: 'c10rp-r2',
        title: 'L.S. of Flower Diagram Practice',
        type: 'Diagram Guide',
        pages: '1 diagram',
        filename: 'BioVerse_Class10_Flower_Guide.txt',
        content: `[ ] Draw receptacle, green sepals, broad petals, stamens, and central pistil cutaway.\n[ ] Show ovules inside ovary chamber clearly.`
      },
      {
        id: 'c10rp-r3',
        title: 'Reproduction Board PYQs',
        type: 'Board & NEET PYQs',
        pages: '6 questions',
        filename: 'BioVerse_Class10_Reproduction_PYQs.txt',
        content: `1. Distinguish between unisexual and bisexual flowers with two examples each.\n2. Trace the fate of ovary and ovule following fertilization.`
      }
    ]
  },
  {
    id: 'c10-heredity',
    grade: '10',
    number: '10.4',
    title: 'Heredity',
    summary: 'Mendel’s monohybrid and dihybrid pea crosses, dominant vs recessive alleles, and human sex determination.',
    reviewTime: '30 min review',
    keyTopics: ['Mendel Ratios', 'Dominance', 'F1 & F2 Generations', 'XX / XY System'],
    resources: [
      {
        id: 'c10hr-r1',
        title: 'Heredity & Punnett Cross Summary',
        type: 'Revision Notes',
        pages: '4 sections',
        filename: 'BioVerse_Class10_Heredity_Notes.txt',
        content: `CLASS 10: HEREDITY\n==================\n- Monohybrid F2: 3:1 phenotypic | 1:2:1 genotypic.\n- Dihybrid F2: 9:3:3:1 phenotypic.\n- Sex determination: Female XX, Male XY.`
      },
      {
        id: 'c10hr-r2',
        title: 'Punnett Square Flow Checklist',
        type: 'Diagram Guide',
        pages: '2 charts',
        filename: 'BioVerse_Class10_Punnett_Guide.txt',
        content: `[ ] Draw cross TT x tt -> all Tt -> F2 TT, Tt, Tt, tt.\n[ ] Show XX x XY probability tree (50% XX, 50% XY).`
      },
      {
        id: 'c10hr-r3',
        title: 'Heredity Practice PYQs',
        type: 'Board & NEET PYQs',
        pages: '5 questions',
        filename: 'BioVerse_Class10_Heredity_PYQs.txt',
        content: `1. How do Mendel's experiments show traits may be dominant or recessive?\n2. Explain why the father determines the sex of the child in humans.`
      }
    ]
  },

  // ===================== CLASS 11 =====================
  {
    id: 'c11-cell-unit',
    grade: '11',
    unit: 'Unit III – Cell: Structure and Functions',
    number: '11.8',
    title: 'Cell: The Unit of Life',
    summary: 'Prokaryotic vs eukaryotic cells, fluid mosaic membrane, endomembrane system, mitochondria, and plastids.',
    reviewTime: '50 min review',
    keyTopics: ['Plant vs Animal Cell', 'Prokaryotic Envelope', 'Cristae & Grana', 'Endomembrane'],
    resources: [
      {
        id: 'c11cu-r1',
        title: 'Cell: Unit of Life NCERT Notes',
        type: 'Revision Notes',
        pages: '7 sections',
        filename: 'BioVerse_Class11_Cell_Unit_Notes.txt',
        content: `CLASS 11: CELL — THE UNIT OF LIFE\n=================================\n- Prokaryotes: Glycocalyx -> Cell wall -> Plasma membrane. Naked circular DNA + plasmids.\n- Animal vs Plant: Plant cells have cellulose cell wall, central vacuole, plastids; lack centrioles.\n- Mitochondria: Double membrane, cristae folds, matrix Krebs cycle, circular mtDNA.`
      },
      {
        id: 'c11cu-r2',
        title: 'Mitochondria & Chloroplast Cutaway Guide',
        type: 'Diagram Guide',
        pages: '3 diagrams',
        filename: 'BioVerse_Class11_Organelles_Guide.txt',
        content: `[ ] Compare folded cristae (mitochondria) vs stacked thylakoid grana (chloroplast).\n[ ] Locate plasmids, nucleoid, pili, and flagellum on prokaryotic cell.`
      },
      {
        id: 'c11cu-r3',
        title: 'Cell Biology NEET PYQs',
        type: 'Board & NEET PYQs',
        pages: '10 questions',
        filename: 'BioVerse_Class11_Cell_Unit_PYQs.txt',
        content: `1. Which organelles are excluded from the endomembrane system and why?\n2. Describe the 9+0 cartwheel structure of centrioles.`
      }
    ]
  },
  {
    id: 'c11-cell-cycle',
    grade: '11',
    unit: 'Unit III – Cell: Structure and Functions',
    number: '11.10',
    title: 'Cell Cycle and Cell Division',
    summary: 'Interphase checkpoints (G1, S, G2), detailed mitosis stages, cytokinesis furrow vs cell plate, and meiosis overview.',
    reviewTime: '40 min review',
    keyTopics: ['S-Phase DNA', 'Metaphase Plate', 'Anaphase Split', 'Cytokinesis'],
    resources: [
      {
        id: 'c11cd-r1',
        title: 'Mitosis & Interphase Revision Sheet',
        type: 'Revision Notes',
        pages: '5 sections',
        filename: 'BioVerse_Class11_Cell_Cycle_Notes.txt',
        content: `CLASS 11: CELL CYCLE & DIVISION\n===============================\n- G1: Cell grows metabolically.\n- S: DNA doubles (2C -> 4C), chromosome count unchanged.\n- G2: Proteins prepared for mitosis.\n- Mitosis: Prophase -> Metaphase -> Anaphase -> Telophase -> Cytokinesis.`
      },
      {
        id: 'c11cd-r2',
        title: 'Mitosis Stage Visual Checklist',
        type: 'Diagram Guide',
        pages: '4 stages',
        filename: 'BioVerse_Class11_Mitosis_Guide.txt',
        content: `[ ] Pair the live 3D Mitosis Lab with phase identification.\n[ ] Contrast animal cleavage furrow vs plant cell plate formation.`
      },
      {
        id: 'c11cd-r3',
        title: 'Cell Cycle PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class11_Cell_Cycle_PYQs.txt',
        content: `1. What is the difference in DNA content vs chromosome number at the end of S-phase?\n2. Why is mitosis called equational division?`
      }
    ]
  },
  {
    id: 'c11-photosynthesis',
    grade: '11',
    unit: 'Unit IV – Plant Physiology',
    number: '11.11',
    title: 'Photosynthesis in Higher Plants',
    summary: 'Light-dependent reactions inside thylakoids, chemiosmosis, cyclic vs non-cyclic electron flow, and Calvin cycle.',
    reviewTime: '45 min review',
    keyTopics: ['PSII & PSI', 'Grana vs Stroma', 'RuBisCO', 'C3 vs C4 Pathway'],
    resources: [
      {
        id: 'c11ph-r1',
        title: 'Photosynthesis & Calvin Cycle Notes',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class11_Photosynthesis_Notes.txt',
        content: `CLASS 11: PHOTOSYNTHESIS NOTES\n==============================\n- Light reaction (Thylakoid grana): produces ATP, NADPH, O2.\n- Dark reaction / Calvin Cycle (Stroma): Carboxylation -> Reduction -> Regeneration.\n- 1 glucose synthesis consumes 18 ATP + 12 NADPH.`
      },
      {
        id: 'c11ph-r2',
        title: 'Chloroplast Structure Guide',
        type: 'Diagram Guide',
        pages: '2 diagrams',
        filename: 'BioVerse_Class11_Chloroplast_Guide.txt',
        content: `[ ] Label double envelope, grana stacks, stroma lamellae, stroma, starch granules.`
      },
      {
        id: 'c11ph-r3',
        title: 'Photosynthesis PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class11_Photosynthesis_PYQs.txt',
        content: `1. Distinguish between cyclic and non-cyclic photophosphorylation.\n2. Why are C4 plants more productive in hot tropical climates?`
      }
    ]
  },
  {
    id: 'c11-respiration',
    grade: '11',
    unit: 'Unit IV – Plant Physiology',
    number: '11.12',
    title: 'Respiration in Plants',
    summary: 'Glycolysis in cytoplasm, link reaction, Krebs cycle inside mitochondrial matrix, and cristae electron transport chain.',
    reviewTime: '35 min review',
    keyTopics: ['Glycolysis', 'Krebs Cycle', 'Cristae ETC', 'Respiratory Quotient'],
    resources: [
      {
        id: 'c11rp-r1',
        title: 'Glycolysis, Krebs & ETC Summary',
        type: 'Revision Notes',
        pages: '5 sections',
        filename: 'BioVerse_Class11_Respiration_Notes.txt',
        content: `CLASS 11: CELLULAR RESPIRATION\n==============================\n- Glycolysis: Cytosol (no O2 needed).\n- Krebs Cycle: Mitochondrial matrix.\n- Electron Transport Chain: Inner membrane cristae.`
      },
      {
        id: 'c11rp-r2',
        title: 'Mitochondrial Compartments Map',
        type: 'Diagram Guide',
        pages: '2 diagrams',
        filename: 'BioVerse_Class11_Mito_Guide.txt',
        content: `[ ] Map outer membrane, intermembrane space (high H+), inner cristae, matrix.`
      },
      {
        id: 'c11rp-r3',
        title: 'Respiration PYQs',
        type: 'Board & NEET PYQs',
        pages: '6 questions',
        filename: 'BioVerse_Class11_Respiration_PYQs.txt',
        content: `1. Calculate RQ for pure carbohydrates vs fatty acids.\n2. Why is respiration considered an amphibolic pathway?`
      }
    ]
  },

  // ===================== CLASS 12 =====================
  {
    id: 'c12-molecular',
    grade: '12',
    number: '12.5',
    title: 'Molecular Basis of Inheritance',
    summary: 'DNA double helix geometry, Hershey–Chase bacteriophage proof, semiconservative replication, and genetic code.',
    reviewTime: '55 min review',
    keyTopics: ['DNA Double Helix', 'Hershey–Chase Experiment', 'Replication Fork', 'Lac Operon'],
    resources: [
      {
        id: 'c12mb-r1',
        title: 'Molecular Basis Complete Notes',
        type: 'Revision Notes',
        pages: '8 sections',
        filename: 'BioVerse_Class12_Molecular_Notes.txt',
        content: `CLASS 12: MOLECULAR BASIS OF INHERITANCE\n========================================\n- DNA Helix: Antiparallel 5'->3' & 3'->5'; A=T (2 H-bonds), G≡C (3 H-bonds).\n- Bacteriophage (Hershey & Chase): 32P DNA entered cells; 35S capsid stayed out.\n- DNA Polymerase works exclusively in 5'->3' direction.`
      },
      {
        id: 'c12mb-r2',
        title: 'DNA & Bacteriophage Diagram Guide',
        type: 'Diagram Guide',
        pages: '3 diagrams',
        filename: 'BioVerse_Class12_Molecular_Diagrams.txt',
        content: `[ ] Distinguish purine vs pyrimidine ring widths inside 3D DNA.\n[ ] Label icosahedral capsid, collar, tail sheath, base plate, and 6 tail fibers.`
      },
      {
        id: 'c12mb-r3',
        title: 'Molecular Basis Board & NEET PYQs',
        type: 'Board & NEET PYQs',
        pages: '10 questions',
        filename: 'BioVerse_Class12_Molecular_PYQs.txt',
        content: `1. Why did Hershey and Chase use radioactive sulfur and phosphorus instead of carbon?\n2. Calculate the length of a DNA molecule with 6.6 x 10^9 base pairs.`
      }
    ]
  },
  {
    id: 'c12-plants',
    grade: '12',
    number: '12.1',
    title: 'Sexual Reproduction in Flowering Plants',
    summary: 'Anatropous ovule anatomy, megasporogenesis, 7-celled 8-nucleate embryo sac, and double fertilization.',
    reviewTime: '45 min review',
    keyTopics: ['Anatropous Ovule', 'Embryo Sac', 'Double Fertilization', 'Endosperm'],
    resources: [
      {
        id: 'c12fp-r1',
        title: 'Flowering Plants NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Flowering_Plants_Notes.txt',
        content: `CLASS 12: SEXUAL REPRODUCTION IN FLOWERING PLANTS\n=================================================\n- Anatropous ovule: Funicle, hilum, outer & inner integuments, nucellus, micropyle.\n- Double fertilization = Syngamy (zygote 2n) + Triple fusion (PEN 3n).`
      },
      {
        id: 'c12fp-r2',
        title: 'Anatropous Ovule Labeling Guide',
        type: 'Diagram Guide',
        pages: '2 diagrams',
        filename: 'BioVerse_Class12_Ovule_Guide.txt',
        content: `[ ] Label funicle, hilum, micropyle, chalaza, 3 antipodals, 2 polar nuclei, 2 synergids, 1 egg.`
      },
      {
        id: 'c12fp-r3',
        title: 'Flowering Plants PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Flowering_PYQs.txt',
        content: `1. Explain why a typical angiosperm embryo sac is 8-nucleate but 7-celled.\n2. Differentiate between endospermous and non-endospermous seeds.`
      }
    ]
  },
  {
    id: 'c12-biotech',
    grade: '12',
    number: '12.9',
    title: 'Biotechnology: Principles and Processes',
    summary: 'pBR322 plasmid cloning vector architecture, selectable markers, restriction enzymes, PCR, and bioreactors.',
    reviewTime: '45 min review',
    keyTopics: ['pBR322 Vector', 'Insertional Inactivation', 'EcoRI & BamHI', 'PCR Cycling'],
    resources: [
      {
        id: 'c12bt-r1',
        title: 'Biotechnology & pBR322 Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Biotech_Notes.txt',
        content: `CLASS 12: BIOTECHNOLOGY NOTES\n=============================\n- pBR322 markers: ampR (PstI, PvuI) & tetR (BamHI, SalI).\n- ori: Copy number control | rop: replication proteins (PvuII site).\n- PCR Steps: Denaturation (95 C) -> Annealing (~55 C) -> Extension (72 C).`
      },
      {
        id: 'c12bt-r2',
        title: 'pBR322 Circular Map Guide',
        type: 'Diagram Guide',
        pages: '1 map',
        filename: 'BioVerse_Class12_pBR322_Guide.txt',
        content: `[ ] Locate ampR, tetR, ori, rop, EcoRI, HindIII, BamHI, SalI, PstI, PvuII around the 3D ring.`
      },
      {
        id: 'c12bt-r3',
        title: 'Biotechnology Board & NEET PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Biotech_PYQs.txt',
        content: `1. Explain insertional inactivation with BamHI on plasmid pBR322.\n2. Name the three features required to facilitate cloning into a vector.`
      }
    ]
  },
  ...CLASS_11_EXTRA_CHAPTERS,
  ...EXTRA_CHAPTERS
];

// Keep chapters ordered by class, then NCERT chapter number
CHAPTERS.sort((a, b) => {
  if (a.grade !== b.grade) return Number(a.grade) - Number(b.grade);
  const numA = parseFloat(a.number.split('.')[1] ?? '0');
  const numB = parseFloat(b.number.split('.')[1] ?? '0');
  return numA - numB;
});

export const QUIZ_BANK_BY_CLASS: Record<GradeLevel, QuizQuestion[]> = {
  '10': [
    {
      id: 'q10-1', grade: '10', topic: 'Life Processes', kind: 'mcq',
      question: 'Which blood vessel is the ONLY artery in the human body that carries deoxygenated blood?',
      options: ['Aorta', 'Pulmonary artery', 'Coronary artery', 'Renal artery'],
      correctIndex: 1,
      explanation: 'The pulmonary artery carries deoxygenated blood away from the right ventricle to the lungs for oxygenation.'
    },
    {
      id: 'q10-2', grade: '10', topic: 'Life Processes', kind: 'mcq',
      question: 'Why are C-shaped rings of cartilage present along the walls of the human trachea?',
      options: ['To produce digestive mucus', 'To prevent the air passage from collapsing', 'To absorb oxygen directly', 'To pump blood upward'],
      correctIndex: 1,
      explanation: 'Cartilage rings provide rigid support ensuring the trachea stays open even when air pressure drops during exhalation.'
    },
    {
      id: 'q10-3', grade: '10', topic: 'Control & Coordination', kind: 'mcq',
      question: 'Which part of the human hindbrain maintains posture, balance, and precision of voluntary actions like riding a bicycle?',
      options: ['Medulla oblongata', 'Cerebrum', 'Cerebellum', 'Midbrain'],
      correctIndex: 2,
      explanation: 'The cerebellum coordinates muscle balance and fine posture during voluntary movements.'
    },
    {
      id: 'q10-4', grade: '10', topic: 'Reproduction', kind: 'mcq',
      question: 'In a flowering plant, after fertilization takes place, what do the ovary and ovule develop into respectively?',
      options: ['Seed and fruit', 'Fruit and seed', 'Petal and pollen', 'Embryo and stigma'],
      correctIndex: 1,
      explanation: 'The ripened ovary develops into the fruit while each fertilized ovule develops into a seed.'
    },
    {
      id: 'q10-5', grade: '10', topic: 'Life Processes', kind: 'mcq',
      question: 'Inside a nephron, which cup-shaped structure surrounds the tangled capillary tuft called the glomerulus?',
      options: ['Loop of Henle', "Bowman's capsule", 'Collecting duct', 'Ureter'],
      correctIndex: 1,
      explanation: "Bowman's capsule collects the initial filtrate forced out from glomerular capillaries."
    },
    {
      id: 'q10-6', grade: '10', topic: 'Heredity', kind: 'mcq',
      question: 'What is the phenotypic ratio observed in the F₂ generation of a Mendelian monohybrid cross (Tt × Tt)?',
      options: ['1 : 1', '9 : 3 : 3 : 1', '3 : 1', '1 : 2 : 1'],
      correctIndex: 2,
      explanation: 'Phenotypically, 3 plants display the dominant tall trait and 1 displays the recessive short trait (3 : 1).'
    },
    {
      id: 'q10-7', grade: '10', topic: 'Life Processes', kind: 'mcq',
      question: 'Which enzyme present in human saliva begins the breakdown of dietary starch into simple sugars?',
      options: ['Pepsin', 'Salivary amylase', 'Lipase', 'Trypsin'],
      correctIndex: 1,
      explanation: 'Salivary amylase (ptyalin) hydrolyzes complex starch into maltose inside the buccal cavity.'
    },
    {
      id: 'q10-8', grade: '10', topic: 'Life Processes', kind: 'mcq',
      question: 'Which plant vascular tissue transports soluble photosynthetic food actively using ATP from leaves to roots and fruits?',
      options: ['Xylem vessels', 'Phloem sieve tubes', 'Guard cells', 'Root cortex'],
      correctIndex: 1,
      explanation: 'Translocation of sucrose and amino acids occurs bidirectionally through phloem sieve tubes with companion cells.'
    },
    {
      id: 'q10-9', grade: '10', topic: 'Control & Coordination', kind: 'mcq',
      question: 'Which plant hormone diffuses toward the shaded side of a growing shoot tip, causing bending toward light?',
      options: ['Abscisic acid', 'Cytokinin', 'Auxin', 'Gibberellin'],
      correctIndex: 2,
      explanation: 'Auxin accumulates on the shady side, stimulating cell elongation there and creating positive phototropism.'
    },
    {
      id: 'q10-10', grade: '10', topic: 'Heredity', kind: 'mcq',
      question: 'In humans, which parent determines the biological sex of a newborn child?',
      options: ['Mother via X or Y ovum', 'Father via X or Y sperm', 'Both equally via autosomes', 'Environmental temperature'],
      correctIndex: 1,
      explanation: 'Mothers always donate an X chromosome; fathers donate either X (XX girl) or Y (XY boy).'
    },
    {
      id: 'q10-11', grade: '10', topic: 'Life Processes', kind: 'assertion-reason',
      passage: 'Assertion (A): The inner lining of the small intestine has numerous finger-like projections called villi.\nReason (R): Villi increase surface area to allow rapid absorption of digested nutrients into blood vessels.',
      question: 'Choose the correct option evaluating Assertion (A) and Reason (R):',
      options: [
        'Both A and R are true, and R correctly explains A',
        'Both A and R are true, but R does not explain A',
        'A is true, but R is false',
        'A is false, but R is true'
      ],
      correctIndex: 0,
      explanation: 'Villi are richly vascularized microscopic projections whose exact function is maximizing nutrient absorption area.'
    },
    {
      id: 'q10-12', grade: '10', topic: 'Life Processes', kind: 'assertion-reason',
      passage: 'Assertion (A): Bile juice secreted by the liver contains powerful fat-digesting enzymes.\nReason (R): Bile salts emulsify large fat globules into smaller droplets and make chyme alkaline.',
      question: 'Choose the correct option evaluating Assertion (A) and Reason (R):',
      options: [
        'Both A and R are true, and R correctly explains A',
        'Both A and R are true, but R does not explain A',
        'A is true, but R is false',
        'A is false, but R is true'
      ],
      correctIndex: 3,
      explanation: 'Bile contains NO enzymes! Assertion A is false, whereas Reason R accurately describes bile’s emulsifying role.'
    },
    {
      id: 'q10-13', grade: '10', topic: 'Control & Coordination', kind: 'assertion-reason',
      passage: 'Assertion (A): Reflex arcs bypass the conscious thinking center of the cerebrum.\nReason (R): Thinking involves complex neural connections that are too slow during sudden danger.',
      question: 'Choose the correct option evaluating Assertion (A) and Reason (R):',
      options: [
        'Both A and R are true, and R correctly explains A',
        'Both A and R are true, but R does not explain A',
        'A is true, but R is false',
        'A is false, but R is true'
      ],
      correctIndex: 0,
      explanation: 'Routing emergency responses through the spinal cord saves crucial milliseconds before alerting the brain.'
    },
    {
      id: 'q10-14', grade: '10', topic: 'Life Processes', kind: 'case-study',
      passage: 'Case Study: A sprinter finishes a 200 m race and experiences sudden sharp calf cramps. Lab analysis shows low O₂ supply in active muscle cells during peak sprinting.',
      question: 'Which compound temporarily accumulated in the sprinter’s muscles causing fatigue and cramps?',
      options: ['Ethanol', 'Lactic acid', 'Glucose-6-phosphate', 'Carbonic acid'],
      correctIndex: 1,
      explanation: 'Under oxygen deficit, human muscle cells convert pyruvate into 3-carbon lactic acid anaerobically, causing cramps.'
    },
    {
      id: 'q10-15', grade: '10', topic: 'Heredity', kind: 'case-study',
      passage: 'Case Study: A student crosses pure round-yellow pea plants (RRYY) with wrinkled-green plants (rryy) and self-pollinates the F₁ generation to obtain 160 F₂ seeds.',
      question: 'Approximately how many F₂ seeds are expected to be wrinkled and yellow?',
      options: ['90 seeds', '30 seeds', '10 seeds', '60 seeds'],
      correctIndex: 1,
      explanation: 'Dihybrid ratio is 9:3:3:1 (16 parts). Wrinkled-yellow is 3/16 × 160 = 30 seeds.'
    },
    {
      id: 'q10-16', grade: '10', topic: 'Reproduction', kind: 'case-study',
      passage: 'Case Study: A gardener places a paper bag over a bisexual Hibiscus bud after carefully removing its stamens with forceps before maturity, then dusts pollen from another plant onto its stigma.',
      question: 'Why were the stamens removed before the anthers matured?',
      options: ['To prevent fruit formation', 'To prevent unwanted self-pollination', 'To speed up photosynthesis', 'To enlarge the sepals'],
      correctIndex: 1,
      explanation: 'Emasculation removes anthers early to block self-pollination and ensure controlled cross-pollination.'
    }
  ],
  '11': [
    {
      id: 'q11-1', grade: '11', topic: 'Cell: Unit of Life', kind: 'mcq',
      question: 'Which of the following organelles is NOT part of the eukaryotic endomembrane system?',
      options: ['Endoplasmic Reticulum', 'Golgi Apparatus', 'Mitochondria', 'Lysosome'],
      correctIndex: 2,
      explanation: 'Mitochondria, chloroplasts, and peroxisomes function independently and are excluded from the endomembrane system.'
    },
    {
      id: 'q11-2', grade: '11', topic: 'Cell: Unit of Life', kind: 'mcq',
      question: 'What is the name of the single membrane enclosing the large central vacuole inside a plant cell?',
      options: ['Tonoplast', 'Cristae', 'Lamella', 'Glycocalyx'],
      correctIndex: 0,
      explanation: 'The tonoplast regulates active transport of ions and metabolites into plant vacuolar sap.'
    },
    {
      id: 'q11-3', grade: '11', topic: 'Cell Cycle', kind: 'mcq',
      question: 'During which stage of mitosis do chromosomes align neatly at the equatorial plate, making it best for studying morphology?',
      options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
      correctIndex: 1,
      explanation: 'Chromosomes reach maximum condensation and attach bilaterally at the metaphase plate.'
    },
    {
      id: 'q11-4', grade: '11', topic: 'Photosynthesis', kind: 'mcq',
      question: 'In which compartment of the chloroplast does the light-independent Calvin cycle occur?',
      options: ['Thylakoid lumen', 'Stroma', 'Intermembrane space', 'Outer envelope'],
      correctIndex: 1,
      explanation: 'Light reactions happen on thylakoid grana membranes, while RuBisCO fixes CO₂ inside the fluid stroma.'
    },
    {
      id: 'q11-5', grade: '11', topic: 'Cell: Unit of Life', kind: 'mcq',
      question: 'What type of ribosomes are found inside prokaryotic bacteria as well as eukaryotic mitochondria and chloroplasts?',
      options: ['80S', '70S', '90S', '60S only'],
      correctIndex: 1,
      explanation: 'Bacteria, mitochondria, and chloroplasts all contain smaller 70S ribosomes (50S + 30S subunits).'
    },
    {
      id: 'q11-6', grade: '11', topic: 'Cell Cycle', kind: 'mcq',
      question: 'If a diploid cell has 2C DNA content in G₁ phase, what will its DNA content be after completing S-phase?',
      options: ['1C', '2C', '4C', '8C'],
      correctIndex: 2,
      explanation: 'DNA doubles from 2C to 4C during S-phase, while the chromosome number (2n) stays unchanged.'
    },
    {
      id: 'q11-7', grade: '11', topic: 'Neural Control', kind: 'mcq',
      question: 'Which inner ear structure houses the Organ of Corti responsible for converting sound waves into nerve impulses?',
      options: ['Tympanic membrane', 'Semicircular canals', 'Cochlea', 'Eustachian tube'],
      correctIndex: 2,
      explanation: 'Hair cells inside the Organ of Corti sit on the basilar membrane within the coiled cochlea.'
    },
    {
      id: 'q11-8', grade: '11', topic: 'Neural Control', kind: 'mcq',
      question: 'Which of the following is the smallest bone in the human body, located in the middle ear ossicle chain?',
      options: ['Malleus', 'Incus', 'Stapes', 'Vomer'],
      correctIndex: 2,
      explanation: 'The stirrup-shaped stapes connects the incus to the oval window of the inner ear.'
    },
    {
      id: 'q11-9', grade: '11', topic: 'Respiration in Plants', kind: 'mcq',
      question: 'What is the net ATP gain produced directly by substrate-level phosphorylation during glycolysis of one glucose molecule?',
      options: ['2 ATP', '4 ATP', '36 ATP', '38 ATP'],
      correctIndex: 0,
      explanation: 'Glycolysis uses 2 ATP and generates 4 ATP directly, resulting in a net gain of 2 ATP (plus 2 NADH).'
    },
    {
      id: 'q11-10', grade: '11', topic: 'Cell Cycle', kind: 'mcq',
      question: 'During which substage of Prophase I in meiosis does crossing over between non-sister chromatids occur?',
      options: ['Leptotene', 'Zygotene', 'Pachytene', 'Diakinesis'],
      correctIndex: 2,
      explanation: 'Recombinase catalyzes genetic crossing over at recombination nodules during Pachytene.'
    },
    {
      id: 'q11-11', grade: '11', topic: 'Photosynthesis', kind: 'assertion-reason',
      passage: 'Assertion (A): C4 plants like maize and sugarcane show higher photosynthetic productivity at high temperatures.\nReason (R): Kranz anatomy concentrates CO₂ around RuBisCO, preventing wasteful photorespiration.',
      question: 'Choose the correct option evaluating Assertion (A) and Reason (R):',
      options: [
        'Both A and R are true, and R correctly explains A',
        'Both A and R are true, but R does not explain A',
        'A is true, but R is false',
        'A is false, but R is true'
      ],
      correctIndex: 0,
      explanation: 'PEP carboxylase lacks oxygenase activity and pumps CO₂ into bundle-sheath cells, maximizing RuBisCO efficiency.'
    },
    {
      id: 'q11-12', grade: '11', topic: 'Cell: Unit of Life', kind: 'assertion-reason',
      passage: 'Assertion (A): Plant cells contain chloroplasts instead of mitochondria.\nReason (R): Mitochondria generate ATP continuously for cellular functions in both light and darkness.',
      question: 'Choose the correct option evaluating Assertion (A) and Reason (R):',
      options: [
        'Both A and R are true, and R correctly explains A',
        'Both A and R are true, but R does not explain A',
        'A is true, but R is false',
        'A is false, but R is true'
      ],
      correctIndex: 3,
      explanation: 'Plant cells contain BOTH chloroplasts and mitochondria! Assertion A is false, while Reason R is true.'
    },
    {
      id: 'q11-13', grade: '11', topic: 'Cell Cycle', kind: 'assertion-reason',
      passage: 'Assertion (A): Splitting of centromeres marks the transition from Metaphase to Anaphase.\nReason (R): Shortening spindle fibers pull separated sister chromatids toward opposite poles.',
      question: 'Choose the correct option evaluating Assertion (A) and Reason (R):',
      options: [
        'Both A and R are true, and R correctly explains A',
        'Both A and R are true, but R does not explain A',
        'A is true, but R is false',
        'A is false, but R is true'
      ],
      correctIndex: 0,
      explanation: 'Simultaneous centromere splitting enables kinetochore microtubules to pull daughter chromosomes apart.'
    },
    {
      id: 'q11-14', grade: '11', topic: 'Photosynthesis', kind: 'case-study',
      passage: 'Case Study: A student isolates stroma lamellae vesicles from chloroplasts and illuminates them with 700 nm far-red light in the presence of ADP and Pi. ATP forms, but no O₂ or NADPH is detected.',
      question: 'Which process is occurring inside the isolated stroma lamellae?',
      options: ['Non-cyclic Z-scheme', 'Cyclic photophosphorylation', 'Calvin Cycle', 'Photorespiration'],
      correctIndex: 1,
      explanation: 'Stroma lamellae lack PSII and NADP reductase, so they run cyclic electron flow via PSI generating only ATP.'
    },
    {
      id: 'q11-15', grade: '11', topic: 'Respiration in Plants', kind: 'case-study',
      passage: 'Case Study: A germinating seed sample consumes 10 mL of O₂ and releases 7 mL of CO₂ during a respirometer lab test.',
      question: 'What is the Respiratory Quotient (RQ = CO₂/O₂), and which substrate is likely being oxidized?',
      options: ['RQ = 1.0 (Carbohydrates)', 'RQ = 0.7 (Fats)', 'RQ = 1.4 (Organic acids)', 'RQ = 0.9 (Proteins)'],
      correctIndex: 1,
      explanation: 'RQ = 7 / 10 = 0.7, characteristic of lipid/fat respiration which demands more oxygen per carbon oxidized.'
    },
    {
      id: 'q11-16', grade: '11', topic: 'Neural Control', kind: 'case-study',
      passage: 'Case Study: While riding a fast elevator up 25 floors, a passenger feels mild pressure and popping in both ears until swallowing relieves it.',
      question: 'Which anatomical structure opened during swallowing to equalize air pressure across the eardrum?',
      options: ['Cochlear duct', 'Eustachian tube', 'Semicircular canal', 'Auditory nerve'],
      correctIndex: 1,
      explanation: 'The Eustachian tube connects the middle ear cavity to the pharynx, balancing pressure on both sides of the tympanum.'
    }
  ],
  '12': [
    {
      id: 'q12-1', grade: '12', topic: 'Molecular Basis', kind: 'mcq',
      question: 'In the Hershey–Chase bacteriophage experiment, which radioactive isotope proved that DNA is the genetic material?',
      options: ['Sulfur-35 (³⁵S)', 'Phosphorus-32 (³²P)', 'Nitrogen-14 (¹⁴N)', 'Carbon-12 (¹²C)'],
      correctIndex: 1,
      explanation: 'DNA contains phosphorus (not sulfur), so finding ³²P inside infected bacteria proved DNA entered the host.'
    },
    {
      id: 'q12-2', grade: '12', topic: 'Flowering Plants', kind: 'mcq',
      question: 'How many cells and nuclei are present in a typical mature angiosperm embryo sac inside an anatropous ovule?',
      options: ['8 cells and 7 nuclei', '7 cells and 8 nuclei', '6 cells and 6 nuclei', '8 cells and 8 nuclei'],
      correctIndex: 1,
      explanation: '3 antipodals + 2 synergids + 1 egg + 1 large central cell (containing 2 polar nuclei) = 7 cells, 8 nuclei.'
    },
    {
      id: 'q12-3', grade: '12', topic: 'Human Health', kind: 'mcq',
      question: 'Which molecular formula accurately represents the heavy and light chains of a typical Y-shaped IgG antibody?',
      options: ['H₁L₁', 'H₂L₂', 'H₄L₂', 'H₂L₄'],
      correctIndex: 1,
      explanation: 'Each antibody consists of two longer heavy chains and two shorter light chains held by disulfide bonds (H₂L₂).'
    },
    {
      id: 'q12-4', grade: '12', topic: 'Biotechnology', kind: 'mcq',
      question: 'If foreign DNA is ligated into the BamHI restriction site of plasmid pBR322, which antibiotic resistance is lost?',
      options: ['Ampicillin (ampᴿ)', 'Tetracycline (tetᴿ)', 'Kanamycin', 'Penicillin'],
      correctIndex: 1,
      explanation: 'BamHI and SalI lie inside the tetᴿ marker gene, causing insertional inactivation of tetracycline resistance.'
    },
    {
      id: 'q12-5', grade: '12', topic: 'Human Reproduction', kind: 'mcq',
      question: 'Which part of a human sperm contains spirally arranged mitochondria that generate ATP for swimming motility?',
      options: ['Acrosome', 'Head nucleus', 'Middle piece', 'Tail end piece'],
      correctIndex: 2,
      explanation: 'The middle piece wraps mitochondria helically around the axoneme to supply energy for flagellar propulsion.'
    },
    {
      id: 'q12-6', grade: '12', topic: 'Molecular Basis', kind: 'mcq',
      question: 'According to Chargaff’s rule, if a double-stranded DNA sample contains 28% Adenine (A), what is its percentage of Cytosine (C)?',
      options: ['28%', '22%', '44%', '56%'],
      correctIndex: 1,
      explanation: 'A + T = 28% + 28% = 56%. The remaining 44% splits equally between G and C, yielding 22% Cytosine.'
    },
    {
      id: 'q12-7', grade: '12', topic: 'Biotechnology', kind: 'mcq',
      question: 'Why is Taq polymerase specifically used in Polymerase Chain Reaction (PCR)?',
      options: ['It cuts palindromic DNA', 'It remains stable at high denaturation temperatures', 'It inserts plasmids directly', 'It degrades RNA primers'],
      correctIndex: 1,
      explanation: 'Isolated from Thermus aquaticus, Taq polymerase withstands ~94°C denaturation cycles without losing activity.'
    },
    {
      id: 'q12-8', grade: '12', topic: 'Human Health', kind: 'mcq',
      question: 'Which antibody class is abundant in mother’s first milk (colostrum), giving newborns natural passive immunity?',
      options: ['IgE', 'IgA', 'IgM', 'IgD'],
      correctIndex: 1,
      explanation: 'Secretory IgA shields infant mucous membranes against pathogens during the first days of life.'
    },
    {
      id: 'q12-9', grade: '12', topic: 'Flowering Plants', kind: 'mcq',
      question: 'Which extremely resistant organic polymer forms the outer exine wall of angiosperm pollen grains?',
      options: ['Cellulose', 'Suberin', 'Sporopollenin', 'Lignin'],
      correctIndex: 2,
      explanation: 'Sporopollenin resists high temperature, strong acids, alkalis, and known biological enzymes.'
    },
    {
      id: 'q12-10', grade: '12', topic: 'Molecular Basis', kind: 'mcq',
      question: 'In a typical B-form DNA helix, one complete 360° turn spans 3.4 nm and contains approximately how many base pairs?',
      options: ['5 bp', '10 bp', '20 bp', '34 bp'],
      correctIndex: 1,
      explanation: 'Adjacent base pairs sit 0.34 nm apart, so 10 base pairs complete one full 3.4 nm pitch.'
    },
    {
      id: 'q12-11', grade: '12', topic: 'Molecular Basis', kind: 'assertion-reason',
      passage: 'Assertion (A): DNA is chemically much more stable and structurally less reactive than RNA.\nReason (R): DNA lacks the reactive 2′-OH group on its pentose sugar and uses Thymine instead of Uracil.',
      question: 'Choose the correct option evaluating Assertion (A) and Reason (R):',
      options: [
        'Both A and R are true, and R correctly explains A',
        'Both A and R are true, but R does not explain A',
        'A is true, but R is false',
        'A is false, but R is true'
      ],
      correctIndex: 0,
      explanation: 'Absence of 2′-OH prevents alkaline hydrolysis, and thymine confers extra resistance to mutation compared to uracil.'
    },
    {
      id: 'q12-12', grade: '12', topic: 'Biotechnology', kind: 'assertion-reason',
      passage: 'Assertion (A): During agarose gel electrophoresis, DNA fragments migrate toward the negative cathode.\nReason (R): Negatively charged phosphate groups give DNA an overall negative charge.',
      question: 'Choose the correct option evaluating Assertion (A) and Reason (R):',
      options: [
        'Both A and R are true, and R correctly explains A',
        'Both A and R are true, but R does not explain A',
        'A is true, but R is false',
        'A is false, but R is true'
      ],
      correctIndex: 3,
      explanation: 'DNA moves toward the POSITIVE anode (+), not the cathode. Assertion A is false; Reason R is true.'
    },
    {
      id: 'q12-13', grade: '12', topic: 'Flowering Plants', kind: 'assertion-reason',
      passage: 'Assertion (A): Angiosperm endosperm formed after triple fusion is typically triploid (3n).\nReason (R): One haploid male gamete fuses with two haploid polar nuclei inside the central cell.',
      question: 'Choose the correct option evaluating Assertion (A) and Reason (R):',
      options: [
        'Both A and R are true, and R correctly explains A',
        'Both A and R are true, but R does not explain A',
        'A is true, but R is false',
        'A is false, but R is true'
      ],
      correctIndex: 0,
      explanation: 'n (male gamete) + n + n (two polar nuclei) = 3n Primary Endosperm Nucleus (PEN).'
    },
    {
      id: 'q12-14', grade: '12', topic: 'Biotechnology', kind: 'case-study',
      passage: 'Case Study: A biotech student inserts a human insulin gene into the lacZ coding sequence of a plasmid vector and plates transformed E. coli onto agar containing the chromogenic substrate X-gal.',
      question: 'Which colony color identifies bacteria successfully carrying the recombinant plasmid?',
      options: ['Deep blue colonies', 'White colonies', 'Green glowing colonies', 'Red colonies'],
      correctIndex: 1,
      explanation: 'Insertional inactivation shuts off β-galactosidase (lacZ), so recombinants cannot cleave X-gal and remain WHITE.'
    },
    {
      id: 'q12-15', grade: '12', topic: 'Molecular Basis', kind: 'case-study',
      passage: 'Case Study: An E. coli culture growing in glucose-rich medium is suddenly transferred into a broth containing lactose as its sole energy source.',
      question: 'How does lactose directly enable transcription of the lacZ, lacY, and lacA structural genes?',
      options: [
        'By degrading RNA polymerase',
        'By binding and inactivating the repressor protein',
        'By cutting the operator region with ligase',
        'By doubling the chromosome copy number'
      ],
      correctIndex: 1,
      explanation: 'Lactose acts as an inducer, binding the repressor so it detaches from the operator and frees RNA polymerase.'
    },
    {
      id: 'q12-16', grade: '12', topic: 'Human Reproduction', kind: 'case-study',
      passage: 'Case Study: Following ovulation, a viable human secondary oocyte enters the fallopian tube while motile sperm swim upward from the cervix.',
      question: 'In which exact region of the fallopian tube does normal human fertilization take place?',
      options: ['Cervical canal', 'Uterine fundus', 'Ampullary region', 'Fimbriae rim'],
      correctIndex: 2,
      explanation: 'According to NCERT, fertilization occurs only when ovum and sperm reach the ampullary region simultaneously.'
    }
  ]
};
