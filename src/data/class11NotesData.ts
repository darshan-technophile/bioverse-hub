import type { IllustratedChapterNote } from './chapterNotesData';

export const CLASS_11_EXTRA_NOTES: Record<string, IllustratedChapterNote> = {
  'c11-living-world': {
    chapterId: 'c11-living-world',
    diagramTitle: 'Taxonomic Hierarchy Ladder',
    diagramCaption: 'Specific shared characters increase steadily as you descend from Kingdom down to Species.',
    keyTakeaways: [
      'Binomial names consist of a capitalized Genus and lowercase specific epithet printed in italics.',
      'ICBN governs botanical names; ICZN governs zoological names worldwide.',
      'Seven obligate ranks: Kingdom → Phylum/Division → Class → Order → Family → Genus → Species.',
    ],
    comparison: {
      title: 'Classification Codes',
      headers: ['Code', 'Scope', 'Example'],
      rows: [
        ['ICBN', 'Flowering & non-flowering plants', 'Mangifera indica'],
        ['ICZN', 'All animal species', 'Panthera leo'],
        ['Systematics', 'Taxonomy + evolutionary links', 'Systema Naturae'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11lw-1', marks: '2 Marks', prompt: 'List the four universal rules of binomial nomenclature.', answer: 'Names are Latinized and italicized (underlined separately when handwritten); genus begins with a capital letter and specific epithet with a lowercase letter; author name may follow in abbreviated Roman script.' },
      { id: 'sc-c11lw-2', marks: '1 Mark', prompt: 'Which taxonomic category contains organisms with the greatest number of shared characters?', answer: 'Species — the lowest basic taxonomic rank.' },
    ],
  },
  'c11-bio-classification': {
    chapterId: 'c11-bio-classification',
    diagramTitle: 'Five-Kingdom Overview',
    diagramCaption: 'Whittaker’s 1969 system separates prokaryotes, unicellular eukaryotes, fungi, plants, and animals.',
    keyTakeaways: [
      'Archaebacteria tolerate extreme salt, heat, and anaerobic gut environments thanks to unique membrane lipids.',
      'Fungal cell walls contain chitin rather than cellulose.',
      'Viroids are infectious free RNA strands smaller than viruses lacking any protein coat.',
    ],
    comparison: {
      title: 'Viruses vs Viroids',
      headers: ['Feature', 'Viruses', 'Viroids'],
      rows: [
        ['Genetic Material', 'DNA OR RNA', 'Free low-MW RNA only'],
        ['Protein Coat', 'Capsid present', 'Absent'],
        ['Example Disease', 'TMV / Bacteriophage', 'Potato spindle tuber'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11bc-1', marks: '2 Marks', prompt: 'Why are lichens regarded as reliable indicators of air pollution?', answer: 'Lichens are extremely sensitive to sulfur dioxide (SO₂) and fail to grow in polluted urban areas.' },
      { id: 'sc-c11bc-2', marks: '1 Mark', prompt: 'Name the specialized cells in Nostoc/Anabaena that fix atmospheric nitrogen.', answer: 'Heterocysts.' },
    ],
  },
  'c11-plant-kingdom': {
    chapterId: 'c11-plant-kingdom',
    diagramTitle: 'Algae to Angiosperms Progression',
    diagramCaption: 'Shift from water-dependent haploid gametophytes toward independent vascular sporophytes.',
    keyTakeaways: [
      'Bryophytes rely on water for fertilization and possess a dominant photosynthetic gametophyte.',
      'Pteridophytes (ferns) are the earliest vascular plants; their gametophyte is the heart-shaped prothallus.',
      'Gymnosperms produce exposed seeds without ovary enclosure.',
    ],
    comparison: {
      title: 'Algae Divisions',
      headers: ['Class', 'Major Pigment', 'Stored Food'],
      rows: [
        ['Chlorophyceae', 'Chlorophyll a, b', 'Starch'],
        ['Phaeophyceae', 'Fucoxanthin', 'Mannitol & Laminarin'],
        ['Rhodophyceae', 'Phycoerythrin', 'Floridean starch'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11pk-1', marks: '2 Marks', prompt: 'How does the fern prothallus differ from the leafy fern frond?', answer: 'The prothallus is a small, haploid (n), heart-shaped gametophyte producing gametes, whereas the frond is the dominant diploid (2n) sporophyte producing spores inside sori.' },
      { id: 'sc-c11pk-2', marks: '1 Mark', prompt: 'Name two red algae harvested commercially to obtain agar.', answer: 'Gelidium and Gracilaria.' },
    ],
  },
  'c11-animal-kingdom': {
    chapterId: 'c11-animal-kingdom',
    diagramTitle: 'Chordate Diagnostic Plan',
    diagramCaption: 'All chordates share a notochord, dorsal hollow nerve cord, and pharyngeal gill slits during development.',
    keyTakeaways: [
      'Arthropoda is the largest animal phylum (jointed appendages, chitinous exoskeleton).',
      'Echinoderms exhibit radial symmetry as adults and possess a water vascular system.',
      'Birds and mammals maintain warm-blooded homeothermy via complete 4-chambered hearts.',
    ],
    comparison: {
      title: 'Chordates vs Non-Chordates',
      headers: ['Trait', 'Chordates', 'Non-Chordates'],
      rows: [
        ['Notochord', 'Present', 'Absent'],
        ['Nerve Cord', 'Dorsal, hollow, single', 'Ventral, solid, double'],
        ['Heart Position', 'Ventral', 'Dorsal (if present)'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11ak-1', marks: '2 Marks', prompt: 'Distinguish between acoelomate, pseudocoelomate, and coelomate body plans.', answer: 'Acoelomates lack any body cavity (Platyhelminthes); pseudocoelomates show scattered mesodermal pouches (Aschelminthes); coelomates hold a true fluid cavity completely lined by mesoderm (Annelida–Chordata).' },
    ],
  },
  'c11-morphology-plants': {
    chapterId: 'c11-morphology-plants',
    diagramTitle: 'Floral Whorl Organization',
    diagramCaption: 'Calyx and corolla form accessory whorls; androecium and gynoecium form essential reproductive whorls.',
    keyTakeaways: [
      'Hypogynous flowers bear superior ovaries; epigynous flowers bear inferior ovaries.',
      'Vexillary aestivation characterizes legumes (pea/bean) with standard, wings, and keel petals.',
      'Placentation tracks ovule attachment geometry inside the ovary.',
    ],
    comparison: {
      title: 'Racemose vs Cymose',
      headers: ['Feature', 'Racemose', 'Cymose'],
      rows: [
        ['Main Axis', 'Continues growing', 'Terminates in a flower'],
        ['Flower Order', 'Acropetal (youngest on top)', 'Basipetal (oldest on top)'],
        ['Growth Type', 'Indefinite', 'Definite'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11mp-1', marks: '2 Marks', prompt: 'Contrast actinomorphic and zygomorphic floral symmetry.', answer: 'Actinomorphic flowers divide into equal halves along any radial plane (mustard); zygomorphic flowers divide equally along only one vertical plane (pea).' },
    ],
  },
  'c11-anatomy-plants': {
    chapterId: 'c11-anatomy-plants',
    diagramTitle: 'Dicot Stem T.S. Vascular Layout',
    diagramCaption: 'Ring of open conjoint collateral vascular bundles around a wide central pith.',
    keyTakeaways: [
      'Dicot stem bundles contain cambium ("open"), enabling secondary thickness growth.',
      'Stem xylem is endarch (protoxylem faces pith center); root xylem is exarch.',
      'Guard cells are the only epidermal cells that contain functional chloroplasts.',
    ],
    comparison: {
      title: 'Dicot vs Monocot Stem',
      headers: ['Feature', 'Dicot Stem', 'Monocot Stem'],
      rows: [
        ['Bundles', 'Arranged in a ring', 'Scattered'],
        ['Cambium', 'Present (Open)', 'Absent (Closed)'],
        ['Hypodermis', 'Collenchymatous', 'Sclerenchymatous'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11ap-1', marks: '2 Marks', prompt: 'Why are dicot stem vascular bundles described as conjoint, collateral, and open?', answer: 'Xylem and phloem sit on the same radius (conjoint) with phloem outward (collateral) and dividing cambium wedged between them (open).' },
    ],
  },
  'c11-structural-animals': {
    chapterId: 'c11-structural-animals',
    diagramTitle: 'Animal Tissue Classes',
    diagramCaption: 'Four primary tissues collaborate to form every vertebrate organ system.',
    keyTakeaways: [
      'Tight junctions seal leaks; adhering junctions cement cells; gap junctions pass ions rapidly.',
      'Cardiac muscle fibers are branched, uninucleate, striated, and joined by intercalated discs.',
      'Frogs respire cutaneously in water and buccally/pulmonarily on land.',
    ],
    comparison: {
      title: 'Tendon vs Ligament',
      headers: ['Feature', 'Tendon', 'Ligament'],
      rows: [
        ['Connects', 'Muscle to Bone', 'Bone to Bone'],
        ['Elasticity', 'Low, high tensile strength', 'More elastic'],
        ['Tissue Type', 'Dense regular', 'Dense regular'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11sa-1', marks: '1 Mark', prompt: 'What is the functional significance of gap junctions in cardiac muscle?', answer: 'They allow ions and electrical impulses to spread rapidly across adjacent cells so heart chambers contract simultaneously.' },
    ],
  },
  'c11-biomolecules': {
    chapterId: 'c11-biomolecules',
    diagramTitle: 'Protein Structure & Active Site',
    diagramCaption: 'Polypeptide chains fold from primary sequence into functional 3D enzyme pockets.',
    keyTakeaways: [
      'Peptide bonds join amino acids; glycosidic bonds join sugars; phosphodiester bonds join nucleotides.',
      'Tertiary structure creates the precise catalytic active site; heat denaturation destroys it.',
      'Competitive inhibitors resemble the substrate and raise apparent Km without lowering Vmax.',
    ],
    comparison: {
      title: 'Protein Structural Levels',
      headers: ['Level', 'Key Feature', 'Stabilizing Bonds'],
      rows: [
        ['Primary', 'Linear amino acid order', 'Peptide bonds'],
        ['Secondary', 'α-helix & β-pleated sheet', 'Hydrogen bonds'],
        ['Tertiary', '3D functional fold', 'Disulfide, ionic, H-bonds'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11bm-1', marks: '2 Marks', prompt: 'Differentiate between a nucleoside and a nucleotide.', answer: 'A nucleoside contains a nitrogenous base linked to a pentose sugar. Adding one or more phosphate groups turns it into a nucleotide.' },
    ],
  },
  'c11-plant-growth': {
    chapterId: 'c11-plant-growth',
    diagramTitle: 'PGR Balance in Plants',
    diagramCaption: 'Growth promoters drive elongation and division while ABA and ethylene govern stress and ripening.',
    keyTakeaways: [
      'Geometric growth exhibits an S-shaped sigmoid curve: lag → log → stationary phases.',
      'Auxin enforces apical dominance; pruning shoot tips encourages bushy lateral growth.',
      'ABA closes stomata during water stress and promotes seed dormancy.',
    ],
    comparison: {
      title: 'Promoters vs Inhibitors',
      headers: ['Hormone', 'Category', 'Key Classroom Effect'],
      rows: [
        ['Auxin / GA₃', 'Promoter', 'Elongation & bolting'],
        ['Cytokinin', 'Promoter', 'Delays leaf senescence'],
        ['ABA', 'Inhibitor', 'Closes stomata (stress)'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11pg-1', marks: '2 Marks', prompt: 'Why is abscisic acid called the plant stress hormone?', answer: 'Under drought or environmental stress, ABA triggers rapid stomatal closure by emptying guard cell ions, preventing fatal water loss.' },
    ],
  },
  'c11-breathing': {
    chapterId: 'c11-breathing',
    diagramTitle: 'Alveolar Gas Exchange Flow',
    diagramCaption: 'Simple diffusion moves O₂ into blood and CO₂ outward strictly down partial pressure gradients.',
    keyTakeaways: [
      'Diaphragm contraction flattens it downward, raising thoracic volume to draw air inward.',
      '70% of CO₂ travels as bicarbonate (HCO₃⁻) catalyzed rapidly by carbonic anhydrase.',
      'High pCO₂ and low pH shift the O₂-Hb curve right (Bohr effect), promoting unloading in tissues.',
    ],
    comparison: {
      title: 'Inspiration vs Expiration',
      headers: ['Step', 'Inspiration', 'Expiration'],
      rows: [
        ['Diaphragm', 'Contracts (flattens)', 'Relaxes (dome-shaped)'],
        ['Thoracic Volume', 'Increases', 'Decreases'],
        ['Intrapulmonary Pressure', 'Below atmospheric', 'Above atmospheric'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11br-1', marks: '2 Marks', prompt: 'List the three main forms in which CO₂ is transported in human blood.', answer: 'Roughly 70% as bicarbonate ions (HCO₃⁻), 20–25% bound to hemoglobin (carbaminohemoglobin), and ~7% dissolved physically in plasma.' },
    ],
  },
  'c11-body-fluids': {
    chapterId: 'c11-body-fluids',
    diagramTitle: 'Cardiac Cycle & ECG Timing',
    diagramCaption: 'Every 0.8 s beat synchronizes atrial filling, ventricular pumping, and valve closure sounds.',
    keyTakeaways: [
      'SA node is the heart’s natural pacemaker generating ~72 impulses/min.',
      'Cardiac output = Stroke Volume (~70 mL) × Heart Rate (~72 bpm) ≈ 5 L/min.',
      'ECG P wave = atrial depolarization; QRS = ventricular depolarization; T = ventricular repolarization.',
    ],
    comparison: {
      title: 'Heart Sounds',
      headers: ['Sound', 'Cause', 'Cardiac Phase'],
      rows: [
        ['Lub (S₁)', 'Closure of AV valves', 'Ventricular systole start'],
        ['Dub (S₂)', 'Closure of semilunar valves', 'Ventricular diastole start'],
        ['ECG Peak', 'QRS complex', 'Ventricles contract'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11bf-1', marks: '2 Marks', prompt: 'Calculate cardiac output if stroke volume is 70 mL and heart rate is 80 bpm.', answer: 'Cardiac Output = 70 mL × 80 = 5,600 mL/min (5.6 L/min).' },
    ],
  },
  'c11-excretory': {
    chapterId: 'c11-excretory',
    diagramTitle: 'Counter-Current Osmolarity',
    diagramCaption: 'Opposite fluid flow between Loop of Henle and vasa recta concentrates urine cleanly.',
    keyTakeaways: [
      'Healthy kidneys filter ~180 L/day (GFR 125 mL/min) yet excrete only ~1.5 L of urine.',
      'Descending limb is permeable to water; ascending limb actively pumps NaCl out (impermeable to water).',
      'ADH increases water recovery at DCT and collecting duct; ANF opposes RAAS to lower BP.',
    ],
    comparison: {
      title: 'Excretory Wastes',
      headers: ['Mode', 'Main Waste', 'Example'],
      rows: [
        ['Ammonotelic', 'Ammonia (most toxic)', 'Bony fishes'],
        ['Ureotelic', 'Urea', 'Mammals / Frogs'],
        ['Uricotelic', 'Uric acid (least water)', 'Birds / Reptiles'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11ex-1', marks: '2 Marks', prompt: 'How does ADH help conserve body water during dehydration?', answer: 'ADH increases water permeability across the distal convoluted tubule and collecting duct, promoting reabsorption back into blood.' },
    ],
  },
  'c11-locomotion': {
    chapterId: 'c11-locomotion',
    diagramTitle: 'Sliding Filament Mechanism',
    diagramCaption: 'Actin filaments slide inward over thick myosin heads powered by ATP and Ca²⁺ ions.',
    keyTakeaways: [
      'Human adults possess 206 bones: 80 axial + 126 appendicular.',
      'During contraction, Z-lines pull closer, I-band & H-zone shrink, while A-band stays constant.',
      'Synovial joints feature smooth hyaline cartilage caps and lubricating synovial fluid.',
    ],
    comparison: {
      title: 'Joint Classes',
      headers: ['Joint Class', 'Mobility', 'Example'],
      rows: [
        ['Fibrous', 'Immovable', 'Skull sutures'],
        ['Cartilaginous', 'Limited movement', 'Adjacent vertebrae'],
        ['Synovial', 'Freely movable', 'Shoulder / Knee'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11lm-1', marks: '1 Mark', prompt: 'Which sarcomere band remains unchanged in length during muscle contraction?', answer: 'The A-band (thick myosin filament length).' },
    ],
  },
  'c11-neural-control': {
    chapterId: 'c11-neural-control',
    diagramTitle: 'Action Potential & Ear Pathway',
    diagramCaption: 'Rapid Na⁺ influx drives nerve impulses while inner ear hair cells translate vibration into signals.',
    keyTakeaways: [
      'Resting axons stay polarized (~−70 mV) via the Na⁺/K⁺ pump (3 Na⁺ out, 2 K⁺ in).',
      'Middle ear ossicles (Malleus, Incus, Stapes) amplify eardrum vibrations ~20×.',
      'Organ of Corti detects hearing; semicircular canals + otolith organs maintain balance.',
    ],
    comparison: {
      title: 'Synapse Types',
      headers: ['Feature', 'Electrical Synapse', 'Chemical Synapse'],
      rows: [
        ['Gap Width', 'Extremely narrow', 'Wider synaptic cleft'],
        ['Signal Carrier', 'Direct ionic current', 'Neurotransmitters'],
        ['Speed', 'Instantaneous', 'Slight synaptic delay'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11nc-1', marks: '2 Marks', prompt: 'Name the three middle ear ossicles in order from the eardrum to the oval window.', answer: 'Malleus (hammer) → Incus (anvil) → Stapes (stirrup).' },
    ],
  },
  'c11-chemical-coord': {
    chapterId: 'c11-chemical-coord',
    diagramTitle: 'Hormone Signaling Axis',
    diagramCaption: 'Hypothalamus steers the pituitary, which coordinates thyroid, adrenal, and gonadal glands.',
    keyTakeaways: [
      'Posterior pituitary releases oxytocin and ADH made directly inside the hypothalamus.',
      'Peptide hormones rely on surface receptors and second messengers (cAMP/Ca²⁺); steroid hormones act intracellularly.',
      'Insulin (β-cells) lowers blood glucose; glucagon (α-cells) raises it.',
    ],
    comparison: {
      title: 'Hormone Action Modes',
      headers: ['Class', 'Receptor Location', 'Examples'],
      rows: [
        ['Peptide / Protein', 'Plasma membrane', 'Insulin, GH, Epinephrine'],
        ['Steroid', 'Intracellular / nuclear', 'Cortisol, Estrogen'],
        ['Iodothyronines', 'Nuclear', 'Thyroxine (T₄/T₃)'],
      ],
    },
    selfChecks: [
      { id: 'sc-c11cc-1', marks: '2 Marks', prompt: 'Explain the antagonistic roles of insulin and glucagon in glucose homeostasis.', answer: 'Insulin promotes glucose uptake and glycogen storage (lowering blood sugar), while glucagon stimulates glycogen breakdown into glucose (raising blood sugar).' },
    ],
  },
};
