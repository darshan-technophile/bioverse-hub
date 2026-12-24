import { CLASS_11_EXTRA_NOTES } from './class11NotesData';
import { EXTRA_CHAPTER_NOTES } from './extraChapterNotesData';

export interface SelfCheckItem {
  id: string;
  marks: string;
  prompt: string;
  answer: string;
}

export interface ChapterComparisonTable {
  title: string;
  headers: [string, string, string];
  rows: Array<[string, string, string]>;
}

export interface IllustratedChapterNote {
  chapterId: string;
  diagramTitle: string;
  diagramCaption: string;
  keyTakeaways: string[];
  comparison: ChapterComparisonTable;
  selfChecks: SelfCheckItem[];
}

export const CHAPTER_NOTES_BY_ID: Record<string, IllustratedChapterNote> = {
  'c10-life-processes': {
    chapterId: 'c10-life-processes',
    diagramTitle: 'Double Circulation Flow Schematic',
    diagramCaption: 'Two separate blood loops ensure oxygen-rich and oxygen-poor blood never mix in humans.',
    keyTakeaways: [
      'Aerobic breakdown of glucose releases ~38 ATP inside mitochondria; lactic acid forms in oxygen-starved muscles.',
      'Left ventricle walls are thicker than right ventricle walls to pump blood to the entire body at high pressure.',
      'Rings of C-shaped hyaline cartilage keep the trachea open when air pressure drops during inhalation.',
      'Selective reabsorption in the nephron tubule recovers glucose, amino acids, salts, and regulated water.',
    ],
    comparison: {
      title: 'Arteries vs Veins',
      headers: ['Feature', 'Arteries', 'Veins'],
      rows: [
        ['Direction', 'Away from the heart', 'Toward the heart'],
        ['Wall Thickness', 'Thick, muscular & elastic', 'Thinner, less elastic'],
        ['Valves', 'Absent (except semilunar)', 'Present to prevent backflow'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c10lp-1',
        marks: '2 Marks',
        prompt: 'Why is the wall of the left ventricle noticeably thicker than the right ventricle?',
        answer: 'The right ventricle pumps blood only to the nearby lungs, whereas the left ventricle must generate high pressure to push oxygenated blood through the aorta to the entire body.',
      },
      {
        id: 'sc-c10lp-2',
        marks: '2 Marks',
        prompt: 'Bile juice contains no digestive enzymes yet is critical for digestion. Explain.',
        answer: 'Bile creates an alkaline medium in the small intestine for pancreatic enzymes to act and emulsifies large fat globules into fine droplets, vastly increasing surface area for lipase.',
      },
      {
        id: 'sc-c10lp-3',
        marks: '1 Mark',
        prompt: 'Which two substances are completely reabsorbed along a healthy nephron tubule?',
        answer: 'Glucose and amino acids are selectively reabsorbed back into the blood capillaries under normal conditions.',
      },
    ],
  },
  'c10-control': {
    chapterId: 'c10-control',
    diagramTitle: 'Reflex Arc Signal Pathway',
    diagramCaption: 'Receptor → Sensory Neuron → Spinal Cord Interneuron → Motor Neuron → Effector muscle.',
    keyTakeaways: [
      'Impulse direction is strictly unidirectional: Dendrite → Cell Body → Axon → Axon Terminal → Synapse.',
      'Cerebrum governs thinking & memory; Cerebellum coordinates posture & balance; Medulla controls involuntary actions.',
      'Auxin migrates to the shaded side of shoots, elongating cells there to bend the stem toward light.',
      'Iodine is essential for thyroxine synthesis; deficiency causes enlargement of the thyroid gland (goitre).',
    ],
    comparison: {
      title: 'Nervous vs Hormonal Coordination',
      headers: ['Property', 'Nervous System', 'Endocrine Hormones'],
      rows: [
        ['Signal Type', 'Electrical + neurotransmitter', 'Chemical messengers in blood'],
        ['Speed', 'Very rapid (milliseconds)', 'Slower, sustained onset'],
        ['Target Reach', 'Specific muscle/gland cells', 'Widespread target tissues'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c10cc-1',
        marks: '2 Marks',
        prompt: 'How do chemical signals cross the microscopic gap between two neurons?',
        answer: 'At the axon terminal, the electrical impulse triggers release of neurotransmitters across the synapse. These bind receptors on the next dendrite to spark a new electrical impulse.',
      },
      {
        id: 'sc-c10cc-2',
        marks: '2 Marks',
        prompt: 'State one function each of the cerebellum and medulla oblongata.',
        answer: 'The cerebellum maintains body balance and precision of voluntary actions (e.g., cycling), while the medulla controls involuntary activities like blood pressure, salivation, and vomiting.',
      },
      {
        id: 'sc-c10cc-3',
        marks: '1 Mark',
        prompt: 'Why is the use of iodised salt advised in daily meals?',
        answer: 'Iodine is required by the thyroid gland to synthesize thyroxine hormone, which regulates carbohydrate, protein, and fat metabolism.',
      },
    ],
  },
  'c10-reproduction': {
    chapterId: 'c10-reproduction',
    diagramTitle: 'Flower Fertilization Flow',
    diagramCaption: 'Essential floral whorls unite haploid pollen and ovule gametes to form seed and fruit.',
    keyTakeaways: [
      'Asexual reproduction creates near-identical clones; sexual reproduction generates variation aiding species survival.',
      'Bisexual flowers (Hibiscus, Mustard) carry both stamens and pistil; unisexual (Papaya, Watermelon) carry one.',
      'After fertilization: Ovary → Fruit, Ovule → Seed, Zygote → Embryo, Integuments → Seed Coat.',
      'Placenta is a disc-shaped maternal–fetal interface exchanging nutrients, oxygen, and waste.',
    ],
    comparison: {
      title: 'Self vs Cross-Pollination',
      headers: ['Aspect', 'Self-Pollination', 'Cross-Pollination'],
      rows: [
        ['Transfer Path', 'Same flower or same plant', 'Different plant of same species'],
        ['External Agents', 'Usually not required', 'Needs wind, water, or insects'],
        ['Variation', 'Low genetic diversity', 'Higher adaptive variation'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c10rp-1',
        marks: '2 Marks',
        prompt: 'Distinguish between pollination and fertilization in flowering plants.',
        answer: 'Pollination is the physical transfer of pollen grains from anther to stigma. Fertilization is the biological fusion of male and female gametes inside the ovule to form a zygote.',
      },
      {
        id: 'sc-c10rp-2',
        marks: '2 Marks',
        prompt: 'Why does DNA copying play a central role in reproduction?',
        answer: 'Accurate DNA replication passes the inherited body-design blueprint to offspring, while minor copying variations provide raw material for evolution.',
      },
      {
        id: 'sc-c10rp-3',
        marks: '1 Mark',
        prompt: 'What do the ovary and ovule develop into after fertilization?',
        answer: 'The ovary ripens into the fruit, and each fertilized ovule develops into a seed.',
      },
    ],
  },
  'c10-heredity': {
    chapterId: 'c10-heredity',
    diagramTitle: 'Mendelian Monohybrid F2 Square',
    diagramCaption: 'Crossing heterozygous Tt × Tt produces 1 TT : 2 Tt : 1 tt (3 Tall : 1 Short).',
    keyTakeaways: [
      'A dominant allele expresses in both homozygous (TT) and heterozygous (Tt) states; recessive needs two copies (tt).',
      'Monohybrid F2 ratios: 3:1 phenotypic, 1:2:1 genotypic. Dihybrid F2 phenotypic ratio: 9:3:3:1.',
      'Traits are inherited independently across separate gene loci (Law of Independent Assortment).',
      'Human mothers contribute only X chromosomes; fathers contribute X (XX daughter) or Y (XY son).',
    ],
    comparison: {
      title: 'Monohybrid vs Dihybrid Cross',
      headers: ['Metric', 'Monohybrid (1 trait)', 'Dihybrid (2 traits)'],
      rows: [
        ['F1 Genotype', 'Tt (all Tall)', 'RrYy (all Round-Yellow)'],
        ['F2 Phenotypes', '3 : 1', '9 : 3 : 3 : 1'],
        ['Concept Tested', 'Segregation & Dominance', 'Independent Assortment'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c10hr-1',
        marks: '2 Marks',
        prompt: 'How did Mendel show that traits may be inherited without being visibly expressed?',
        answer: 'In F1 plants (Tt), only tallness appeared while dwarfness stayed hidden. When F1 self-pollinated, short (tt) plants reappeared in a 1/4 fraction in F2, proving the recessive allele persisted.',
      },
      {
        id: 'sc-c10hr-2',
        marks: '2 Marks',
        prompt: 'Explain why human sex determination depends on the sperm rather than the egg.',
        answer: 'Every ovum carries an X chromosome (XX mother). Sperm carry either an X or a Y chromosome (XY father), so whichever sperm fertilizes the egg sets XX (female) or XY (male).',
      },
      {
        id: 'sc-c10hr-3',
        marks: '1 Mark',
        prompt: 'State the F2 genotypic ratio of Mendel’s monohybrid cross.',
        answer: '1 TT : 2 Tt : 1 tt.',
      },
    ],
  },
  'c11-cell-unit': {
    chapterId: 'c11-cell-unit',
    diagramTitle: 'Endomembrane System Flow',
    diagramCaption: 'RER synthesizes proteins → Golgi modifies & packages → Lysosomes / Plasma Membrane.',
    keyTakeaways: [
      'Fluid Mosaic Model (Singer & Nicolson, 1972): lipid bilayer with quasi-fluid lateral movement of proteins.',
      'Endomembrane system unites ER, Golgi apparatus, lysosomes, and vacuoles through coordinated vesicle traffic.',
      'Mitochondria and chloroplasts are semi-autonomous with circular DNA and 70S ribosomes.',
      'Prokaryotes possess 70S ribosomes and naked nucleoid DNA without membrane-bound organelles.',
    ],
    comparison: {
      title: 'Prokaryotic vs Eukaryotic Cell',
      headers: ['Feature', 'Prokaryote', 'Eukaryote'],
      rows: [
        ['Nucleus', 'Absent (naked nucleoid)', 'Double-membraned nucleus'],
        ['Ribosomes', '70S (50S + 30S)', '80S cytosol / 70S organelle'],
        ['Membrane Organelles', 'Absent', 'ER, Golgi, Mito, Lysosomes'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c11cu-1',
        marks: '2 Marks',
        prompt: 'Why are mitochondria and chloroplasts called semi-autonomous organelles?',
        answer: 'Both contain their own circular double-stranded DNA, RNA, and 70S ribosomes, enabling them to synthesize some of their own proteins and replicate by fission.',
      },
      {
        id: 'sc-c11cu-2',
        marks: '2 Marks',
        prompt: 'Name the organelles included in the endomembrane system and state why mitochondria are excluded.',
        answer: 'ER, Golgi, lysosomes, and vacuoles work in a coordinated secretory pathway. Mitochondria, chloroplasts, and peroxisomes are excluded because their functions are not coordinated with this pathway.',
      },
      {
        id: 'sc-c11cu-3',
        marks: '1 Mark',
        prompt: 'What is the name of the single membrane bounding a plant central vacuole?',
        answer: 'The tonoplast.',
      },
    ],
  },
  'c11-cell-cycle': {
    chapterId: 'c11-cell-cycle',
    diagramTitle: 'Mitosis & Cell Cycle Ring',
    diagramCaption: 'Interphase (G1 → S → G2) prepares DNA and proteins prior to M-phase equational division.',
    keyTakeaways: [
      'DNA amount doubles from 2C to 4C during S-phase, yet chromosome number (2n) remains unchanged.',
      'Metaphase is the ideal stage to study chromosome morphology clearly under a light microscope.',
      'Splitting of centromeres and poleward migration of sister chromatids mark the onset of Anaphase.',
      'Crossing over occurs during Pachytene of Prophase I in Meiosis, recombining maternal and paternal alleles.',
    ],
    comparison: {
      title: 'Mitosis vs Meiosis',
      headers: ['Trait', 'Mitosis', 'Meiosis'],
      rows: [
        ['Daughter Cells', '2 identical diploid (2n)', '4 diverse haploid (n)'],
        ['Crossing Over', 'Does not occur', 'Occurs in Pachytene'],
        ['Biological Role', 'Growth & tissue repair', 'Gamete formation & variation'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c11cc-1',
        marks: '2 Marks',
        prompt: 'If a diploid cell has 2n = 16 chromosomes before S-phase, how many chromosomes and chromatids exist after S-phase?',
        answer: 'The chromosome count remains 16 (still 2n), while DNA content doubles to 32 sister chromatids (4C).',
      },
      {
        id: 'sc-c11cc-2',
        marks: '2 Marks',
        prompt: 'How does cytokinesis differ between animal and plant cells?',
        answer: 'Animal cells divide via an inward cleavage furrow of the plasma membrane. Plant cells build a rigid cell plate centrifugally outward from the center.',
      },
      {
        id: 'sc-c11cc-3',
        marks: '1 Mark',
        prompt: 'Which phase of Prophase I features crossing over catalyzed by recombinase?',
        answer: 'Pachytene.',
      },
    ],
  },
  'c11-photosynthesis': {
    chapterId: 'c11-photosynthesis',
    diagramTitle: 'Light vs Dark Reaction Coupling',
    diagramCaption: 'Thylakoids generate ATP & NADPH (light); Stroma fixes CO₂ via RuBisCO (Calvin Cycle).',
    keyTakeaways: [
      'Non-cyclic photophosphorylation (Z-scheme) splits water at PSII, releasing O₂ and producing ATP + NADPH.',
      'Stroma lamellae lack PSII and NADP reductase, so they execute only cyclic photophosphorylation (ATP only).',
      'RuBisCO fixes CO₂ into 3-PGA in the Calvin Cycle; 6 turns build 1 glucose (costs 18 ATP + 12 NADPH).',
      'C4 plants (maize, sugarcane) use Kranz anatomy and PEP carboxylase to bypass wasteful photorespiration.',
    ],
    comparison: {
      title: 'C3 vs C4 Plants',
      headers: ['Feature', 'C3 Pathway', 'C4 Pathway'],
      rows: [
        ['Primary CO₂ Acceptor', 'RuBP (5-carbon)', 'PEP (3-carbon)'],
        ['First Stable Product', '3-PGA (3C)', 'Oxaloacetic acid (4C)'],
        ['Kranz Anatomy', 'Absent', 'Present (bundle sheath)'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c11ph-1',
        marks: '2 Marks',
        prompt: 'Why is Kranz anatomy advantageous for plants living in hot, dry tropical climates?',
        answer: 'PEP carboxylase in mesophyll cells fixes CO₂ without oxygenase activity and concentrates CO₂ inside thick-walled bundle sheath cells around RuBisCO, preventing photorespiration.',
      },
      {
        id: 'sc-c11ph-2',
        marks: '2 Marks',
        prompt: 'State the exact ATP and NADPH requirement to synthesize one molecule of glucose in the Calvin cycle.',
        answer: '6 CO₂ fixations require 18 ATP and 12 NADPH molecules to produce one glucose molecule.',
      },
      {
        id: 'sc-c11ph-3',
        marks: '1 Mark',
        prompt: 'Name the most abundant enzyme protein in the biosphere.',
        answer: 'RuBisCO (Ribulose-1,5-bisphosphate carboxylase-oxygenase).',
      },
    ],
  },
  'c11-respiration': {
    chapterId: 'c11-respiration',
    diagramTitle: 'Cellular Respiration Pathway',
    diagramCaption: 'Glycolysis (cytosol) → Link & Krebs Cycle (matrix) → ETS / ATP Synthase (cristae).',
    keyTakeaways: [
      'Glycolysis (EMP pathway) occurs in cytosol, needs no O₂, and yields 2 pyruvate + 2 net ATP + 2 NADH.',
      'Pyruvate dehydrogenase converts 3C pyruvate to 2C acetyl-CoA in the mitochondrial matrix.',
      'Each turn of Krebs cycle releases 2 CO₂, 3 NADH, 1 FADH₂, and 1 GTP/ATP.',
      'Oxidative phosphorylation uses proton gradient energy across inner cristae via F₀–F₁ ATP synthase.',
    ],
    comparison: {
      title: 'Aerobic vs Anaerobic Respiration',
      headers: ['Metric', 'Aerobic', 'Fermentation / Anaerobic'],
      rows: [
        ['Final e⁻ Acceptor', 'Molecular Oxygen (O₂)', 'Organic intermediate'],
        ['Net ATP / Glucose', '~36–38 ATP', '2 ATP only'],
        ['End Products', 'CO₂ + H₂O', 'Ethanol + CO₂ or Lactate'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c11rs-1',
        marks: '2 Marks',
        prompt: 'What is the Respiratory Quotient (RQ) for carbohydrates compared with fats?',
        answer: 'Carbohydrates have RQ = 1.0 (equal CO₂ released and O₂ consumed). Fats have RQ ≈ 0.7 because they require more oxygen for complete oxidation.',
      },
      {
        id: 'sc-c11rs-2',
        marks: '2 Marks',
        prompt: 'Why is glycolysis considered the universal pathway in living organisms?',
        answer: 'It occurs in the cytoplasm of both aerobes and anaerobes, requires no oxygen, and is shared from simple microbes to human cells.',
      },
      {
        id: 'sc-c11rs-3',
        marks: '1 Mark',
        prompt: 'Where in the mitochondrion is the electron transport system (ETS) located?',
        answer: 'On the inner mitochondrial membrane (cristae).',
      },
    ],
  },
  'c12-molecular': {
    chapterId: 'c12-molecular',
    diagramTitle: 'Central Dogma & Replication Fork',
    diagramCaption: 'DNA → (transcription) → mRNA → (translation) → Protein; antiparallel semiconservative synthesis.',
    keyTakeaways: [
      'A=T (2 H-bonds), G≡C (3 H-bonds). B-DNA pitch = 3.4 nm containing 10 bp per complete turn.',
      'DNA replication is semiconservative (Meselson–Stahl, ¹⁵N/¹⁴N) and proceeds strictly 5′→3′.',
      'Hershey–Chase proved DNA is genetic material using ³²P (DNA) and ³⁵S (protein coat) in T2 phage.',
      'Lac Operon is inducible: lactose acts as inducer, binding repressor so RNA polymerase transcribes lacZ, lacY, lacA.',
    ],
    comparison: {
      title: 'DNA vs RNA',
      headers: ['Feature', 'DNA', 'RNA'],
      rows: [
        ['Pentose Sugar', 'Deoxyribose (no 2′-OH)', 'Ribose (reactive 2′-OH)'],
        ['Pyrimidine Bases', 'Cytosine & Thymine', 'Cytosine & Uracil'],
        ['Stability', 'High — ideal for storage', 'Lower — catalytic/transient'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12mb-1',
        marks: '2 Marks',
        prompt: 'Why is DNA replication continuous on one strand and discontinuous on the other?',
        answer: 'DNA polymerase can synthesize new strands only in the 5′→3′ direction. Because the two template strands are antiparallel, the 3′→5′ template copies continuously while the 5′→3′ template builds short Okazaki fragments.',
      },
      {
        id: 'sc-c12mb-2',
        marks: '2 Marks',
        prompt: 'Explain the role of lactose in switching on the lac operon.',
        answer: 'Lactose (allolactose) binds the repressor protein, changing its shape so it detaches from the operator site. This frees RNA polymerase to transcribe lacZ, lacY, and lacA.',
      },
      {
        id: 'sc-c12mb-3',
        marks: '1 Mark',
        prompt: 'Which radioactive isotopes did Hershey and Chase use to label DNA and protein?',
        answer: '³²P for DNA and ³⁵S for the bacteriophage protein coat.',
      },
    ],
  },
  'c12-plants': {
    chapterId: 'c12-plants',
    diagramTitle: 'Mature 7-Celled Embryo Sac',
    diagramCaption: '3 Antipodals (chalazal) + 1 Central Cell (2 polar nuclei) + 1 Egg & 2 Synergids (micropylar).',
    keyTakeaways: [
      'Microsporogenesis forms haploid pollen with tough outer sporopollenin exine and cellulosic intine.',
      'Anatropous (180° inverted) ovule is the standard angiosperm type; nucellus feeds the embryo sac.',
      'Syngamy (n + n → 2n zygote) + Triple fusion (n + 2n → 3n PEN) = Double Fertilization.',
      'Apomixis produces seeds without fertilization — valuable for maintaining hybrid vigor in crops.',
    ],
    comparison: {
      title: 'Syngamy vs Triple Fusion',
      headers: ['Aspect', 'Syngamy', 'Triple Fusion'],
      rows: [
        ['Fusion Partners', '1 male gamete + Egg', '1 male gamete + 2 polar nuclei'],
        ['Ploidy Formed', 'Diploid (2n) Zygote', 'Triploid (3n) PEN'],
        ['Develops Into', 'Embryo (next sporophyte)', 'Nutritive Endosperm'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12pl-1',
        marks: '2 Marks',
        prompt: 'Why is a mature angiosperm embryo sac described as 7-celled yet 8-nucleate?',
        answer: 'It holds 3 antipodals (3 cells, 3 nuclei), 1 egg + 2 synergids (3 cells, 3 nuclei), and 1 large central cell containing 2 polar nuclei — totaling 7 cells and 8 nuclei.',
      },
      {
        id: 'sc-c12pl-2',
        marks: '2 Marks',
        prompt: 'What is the role of the filiform apparatus in synergids?',
        answer: 'These finger-like wall thickenings at the micropylar tip secrete chemotropic signals that guide the entering pollen tube accurately into the synergid.',
      },
      {
        id: 'sc-c12pl-3',
        marks: '1 Mark',
        prompt: 'Which organic polymer makes pollen exine resistant to heat, acids, and enzymes?',
        answer: 'Sporopollenin.',
      },
    ],
  },
  'c12-biotech': {
    chapterId: 'c12-biotech',
    diagramTitle: 'pBR322 Plasmid Map',
    diagramCaption: 'ori controls copy number; ampᴿ and tetᴿ markers enable insertional inactivation screening.',
    keyTakeaways: [
      'Restriction endonucleases recognize specific palindromic sequences (e.g., EcoRI cuts GAATTC) producing sticky ends.',
      'DNA ligase seals sugar-phosphate phosphodiester backbones to join vector and foreign gene fragments.',
      'PCR steps: Denaturation (94°C) → Annealing (54°C) → Extension (72°C) using thermostable Taq polymerase.',
      'Gel electrophoresis separates negatively charged DNA fragments toward the anode (+), smallest moving fastest.',
    ],
    comparison: {
      title: 'Restriction Screening Methods',
      headers: ['Method', 'Gene Disrupted', 'Visual Outcome'],
      rows: [
        ['Replica Plating (BamHI)', 'tetᴿ inactivated', 'Grows on amp, dies on tet'],
        ['Blue–White Screening', 'lacZ (β-galactosidase)', 'Recombinants appear WHITE'],
        ['Non-recombinants', 'lacZ intact', 'Colonies appear BLUE'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12bt-1',
        marks: '2 Marks',
        prompt: 'Explain how insertional inactivation simplifies selecting recombinant bacteria.',
        answer: 'Inserting foreign DNA inside a marker gene (like lacZ or tetᴿ) shuts off that gene. Recombinants lose enzyme activity (white colonies) or antibiotic resistance, distinguishing them immediately from non-recombinants.',
      },
      {
        id: 'sc-c12bt-2',
        marks: '2 Marks',
        prompt: 'Why is Taq polymerase uniquely suited for Polymerase Chain Reaction (PCR)?',
        answer: 'Isolated from the thermophilic bacterium Thermus aquaticus, Taq polymerase stays active during high-temperature (~94°C) denaturation steps without needing replenishment each cycle.',
      },
      {
        id: 'sc-c12bt-3',
        marks: '1 Mark',
        prompt: 'Toward which electrode do DNA fragments migrate during agarose gel electrophoresis?',
        answer: 'Toward the positively charged anode (+), because phosphate groups give DNA a net negative charge.',
      },
    ],
  },
  ...CLASS_11_EXTRA_NOTES,
  ...EXTRA_CHAPTER_NOTES,
};
