import { CLASS_11_NEW_MODELS, CLASS_11_UNIT_MODEL_GROUPS } from './class11UnitModelsData';
import { NEW_MODELS } from './newModelsData';

export { CLASS_11_UNIT_MODEL_GROUPS };
export type GradeLevel = '10' | '11' | '12';

export type ModelId =
  // Class 10
  | 'heart'
  | 'nephron'
  | 'brain'
  | 'neuron'
  | 'flower'
  | 'respiratory'
  | 'digestive'
  | 'female-repro-10'
  | 'male-repro-10'
  | 'reflex-arc'
  | 'excretory-system'
  | 'leaf-section'
  | 'trophic-pyramid'
  // Class 11
  | 'animal-cell'
  | 'plant-cell'
  | 'bacterium'
  | 'fern-thallus'
  | 'vascular-bundle'
  | 'mitochondria'
  | 'chloroplast'
  | 'biomolecule'
  | 'mitosis'
  | 'stomata'
  | 'synovial-joint'
  | 'ear'
  | 'endocrine-system'
  // Class 12
  | 'dna'
  | 'bacteriophage'
  | 'antibody'
  | 'ovule'
  | 'sperm'
  | 'plasmid'
  | 'female-repro-12'
  | 'male-repro-12'
  | 'anther-ts'
  | 'lac-operon'
  | 'nucleosome'
  | 'bioreactor';

export interface ModelPartInfo {
  id: string;
  name: string;
  shortLabel: string;
  category: string;
  color: string;
  structure: string;
  function: string;
  examTip: string;
  focusOffset: [number, number, number];
}

export interface BioModelSpec {
  id: ModelId;
  grade: GradeLevel;
  title: string;
  shortTitle: string;
  chapterTag: string;
  subtitle: string;
  defaultCamera: { pos: [number, number, number]; target: [number, number, number] };
  shadowY: number;
  parts: ModelPartInfo[];
  animatedNote?: string;
}

export interface Class11UnitModelGroup {
  unit: string;
  title: string;
  items: Array<{ id: ModelId; label: string; chapterTag: string }>;
}

export const BIO_MODELS: BioModelSpec[] = [
  // ===================== CLASS 10 =====================
  {
    id: 'heart',
    grade: '10',
    title: 'Human Heart',
    shortTitle: 'Human Heart',
    chapterTag: 'Ch. Life Processes',
    subtitle: 'Four-chambered muscular pump with major vessels and septum',
    defaultCamera: { pos: [0.6, 0.8, 7.6], target: [0, 0.1, 0] },
    shadowY: -2.8,
    animatedNote: 'Subtle cardiac beat animation active',
    parts: [
      {
        id: 'right-chambers',
        name: 'Right Atrium & Right Ventricle',
        shortLabel: 'Right Side',
        category: 'Deoxygenated Flow',
        color: '#5A8FBD',
        structure: 'Thin-walled upper right atrium connected via the tricuspid valve to the muscular right ventricle.',
        function: 'Receives deoxygenated blood from the body via vena cava and pumps it to the lungs for oxygenation.',
        examTip: 'Remember: On heart diagrams facing you, the right chambers are drawn on the viewer’s left side.',
        focusOffset: [-1.4, -0.3, 2.8]
      },
      {
        id: 'left-chambers',
        name: 'Left Atrium & Left Ventricle',
        shortLabel: 'Left Side',
        category: 'Oxygenated Flow',
        color: '#C85A53',
        structure: 'Upper left atrium feeding through the bicuspid (mitral) valve into the thickest muscular chamber, the left ventricle.',
        function: 'Receives oxygenated blood from the lungs and pumps it under high pressure to the entire body through the aorta.',
        examTip: 'CBSE favorite: The left ventricle wall is thicker than the right because it pumps blood to the whole body.',
        focusOffset: [1.4, -0.4, 2.8]
      },
      {
        id: 'aorta',
        name: 'Aorta & Aortic Arch',
        shortLabel: 'Aorta',
        category: 'Systemic Artery',
        color: '#D96B52',
        structure: 'Largest elastic artery curving out of the left ventricle with superior branches toward the head and arms.',
        function: 'Distributes oxygen-rich blood from the heart to every systemic organ and tissue.',
        examTip: 'Arteries carry blood away from the heart under high pressure, so they have thick elastic walls; semilunar valves guard the exits to the aorta and pulmonary artery.',
        focusOffset: [0.5, 2.2, 2.4]
      },
      {
        id: 'vena-cava',
        name: 'Superior & Inferior Vena Cava',
        shortLabel: 'Vena Cava',
        category: 'Major Veins',
        color: '#46749E',
        structure: 'Wide thin-walled systemic veins entering the upper and lower surfaces of the right atrium.',
        function: 'Returns deoxygenated blood collected from upper and lower body regions back to the heart.',
        examTip: 'Double circulation ensures oxygenated and deoxygenated blood never mix inside warm-blooded mammals.',
        focusOffset: [-1.7, 1.5, 2.2]
      },
      {
        id: 'pulmonary',
        name: 'Pulmonary Artery & Veins',
        shortLabel: 'Pulmonary',
        category: 'Lung Circuit',
        color: '#7EA8C4',
        structure: 'Pulmonary trunk bifurcating toward left and right lungs, accompanied by paired pulmonary veins entering the left atrium.',
        function: 'Pulmonary artery takes deoxygenated blood to lungs; pulmonary veins return oxygenated blood to the heart.',
        examTip: 'Exception rule: the pulmonary artery carries deoxygenated blood to the lungs, while pulmonary veins bring oxygenated blood back.',
        focusOffset: [0.2, 1.4, 3.0]
      },
      {
        id: 'septum',
        name: 'Interventricular Septum',
        shortLabel: 'Septum',
        category: 'Dividing Wall',
        color: '#D4A373',
        structure: 'Thick muscular partition separating the left and right halves of the heart longitudinally.',
        function: 'Prevents mixing of oxygenated and deoxygenated blood, maintaining high cellular oxygen delivery.',
        examTip: 'Complete separation enables high metabolic efficiency needed for temperature regulation in birds and mammals.',
        focusOffset: [0.0, -0.8, 2.9]
      }
    ]
  },
  {
    id: 'nephron',
    grade: '10',
    title: 'Nephron',
    shortTitle: 'Nephron',
    chapterTag: 'Ch. Life Processes',
    subtitle: 'Structural and functional filtration unit of the human kidney',
    defaultCamera: { pos: [0.5, 0.5, 8.2], target: [0, 0, 0] },
    shadowY: -3.2,
    parts: [
      {
        id: 'bowman',
        name: "Bowman's Capsule",
        shortLabel: 'Bowman Cap.',
        category: 'Renal Corpuscle',
        color: '#D4A373',
        structure: 'Double-walled cup-shaped funnel cradling the coiled glomerular capillary tuft.',
        function: 'Collects glomerular filtrate containing water, urea, glucose, amino acids, and salts forced out of blood.',
        examTip: "Together, the glomerulus and Bowman's capsule form the Malpighian body (renal corpuscle).",
        focusOffset: [-2.0, 1.4, 2.2]
      },
      {
        id: 'glomerulus',
        name: 'Glomerulus',
        shortLabel: 'Glomerulus',
        category: 'Capillary Network',
        color: '#D96B52',
        structure: 'Dense tangled bundle of fenestrated blood capillaries fed by a wider afferent arteriole and drained by a narrower efferent arteriole.',
        function: 'Drives ultrafiltration under high hydrostatic blood pressure, filtering small solutes out of plasma.',
        examTip: 'Blood cells and large plasma proteins cannot pass through glomerular filtration slits.',
        focusOffset: [-1.8, 1.35, 2.0]
      },
      {
        id: 'pct',
        name: 'Proximal Convoluted Tubule (PCT)',
        shortLabel: 'PCT',
        category: 'Selective Reabsorption',
        color: '#6BA38A',
        structure: 'Highly coiled tubule lined with cuboidal brush-border epithelium immediately following Bowman’s capsule.',
        function: 'Selectively reabsorbs nearly 100% of glucose and amino acids along with essential ions and water back into blood.',
        examTip: 'The amount of water reabsorbed depends on how much excess water is present in the body.',
        focusOffset: [-0.8, 0.6, 2.5]
      },
      {
        id: 'henle',
        name: 'Loop of Henle',
        shortLabel: 'Loop of Henle',
        category: 'Concentration Gradient',
        color: '#E9C46A',
        structure: 'Hairpin U-shaped tubular loop dipping deep into the renal medulla with descending and ascending limbs.',
        function: 'Establishes an osmotic gradient allowing water conservation and urine concentration.',
        examTip: 'Desert mammals have extraordinarily long loops of Henle to minimize water loss.',
        focusOffset: [0.0, -1.6, 2.6]
      },
      {
        id: 'dct',
        name: 'Distal Convoluted Tubule (DCT)',
        shortLabel: 'DCT',
        category: 'Tubular Secretion',
        color: '#5A8FBD',
        structure: 'Coiled distal segment connecting the ascending limb of Henle to the collecting duct.',
        function: 'Fine-tunes blood pH and ion balance via conditional reabsorption of Na⁺/water and secretion of H⁺/K⁺.',
        examTip: 'Selective secretion here removes extra ions and metabolic wastes directly into the filtrate.',
        focusOffset: [1.0, 0.8, 2.4]
      },
      {
        id: 'collecting',
        name: 'Collecting Duct',
        shortLabel: 'Collecting Duct',
        category: 'Final Drainage',
        color: '#A78B71',
        structure: 'Long straight vertical conduit receiving urine from multiple neighboring nephrons.',
        function: 'Performs final water reabsorption under ADH hormone control and channels urine to the renal pelvis and ureter.',
        examTip: 'Each kidney holds roughly one million nephrons emptying into collecting ducts.',
        focusOffset: [2.1, -0.2, 2.4]
      }
    ]
  },
  {
    id: 'brain',
    grade: '10',
    title: 'Human Brain',
    shortTitle: 'Human Brain',
    chapterTag: 'Ch. Control & Coord.',
    subtitle: 'Forebrain, midbrain, and hindbrain structural regions',
    defaultCamera: { pos: [3.2, 1.4, 6.2], target: [0, 0, 0] },
    shadowY: -2.4,
    parts: [
      {
        id: 'cerebrum',
        name: 'Cerebrum (Forebrain)',
        shortLabel: 'Cerebrum',
        category: 'Thinking Part',
        color: '#D4A373',
        structure: 'Largest folded region composed of paired left and right cerebral hemispheres with raised gyri and grooves (sulci).',
        function: 'Main thinking center: processes vision, hearing, memory, reasoning, learning, and voluntary skeletal movement.',
        examTip: 'Forebrain specialization includes distinct sensory, association, and motor areas.',
        focusOffset: [0.4, 1.3, 2.6]
      },
      {
        id: 'thalamus',
        name: 'Thalamus & Hypothalamus',
        shortLabel: 'Hypothalamus',
        category: 'Forebrain Core',
        color: '#E07A5F',
        structure: 'Deep central relay structures nestled beneath the cerebral hemispheres right above the pituitary gland.',
        function: 'Coordinates sensory relay, hunger, thirst, sleep cycles, body temperature, and pituitary hormone release.',
        examTip: 'The hunger sensation center is located in a separate part of the forebrain (hypothalamus).',
        focusOffset: [0.2, 0.2, 2.4]
      },
      {
        id: 'midbrain',
        name: 'Midbrain',
        shortLabel: 'Midbrain',
        category: 'Reflex Relay',
        color: '#6BA38A',
        structure: 'Compact cylindrical tract linking the forebrain above to the pons and hindbrain below.',
        function: 'Coordinates involuntary visual and auditory reflex movements such as pupillary constriction and turning toward sounds.',
        examTip: 'Together, midbrain, pons, and medulla form the brainstem.',
        focusOffset: [-0.2, -0.4, 2.5]
      },
      {
        id: 'cerebellum',
        name: 'Cerebellum (Hindbrain)',
        shortLabel: 'Cerebellum',
        category: 'Balance & Posture',
        color: '#B57B5A',
        structure: 'Finely ridged rounded lobes positioned beneath the rear occipital part of the cerebrum.',
        function: 'Maintains posture, body equilibrium, and smooth precision of voluntary actions like walking or riding a bicycle.',
        examTip: 'Damage or alcohol primarily affects cerebellum coordination, causing unsteady balance.',
        focusOffset: [-1.4, -0.8, 2.5]
      },
      {
        id: 'pons',
        name: 'Pons',
        shortLabel: 'Pons',
        category: 'Hindbrain Bridge',
        color: '#5A8FBD',
        structure: 'Rounded anterior bulge situated on the brainstem directly above the medulla oblongata.',
        function: 'Relays signals between cerebrum and cerebellum and helps regulate the rhythm of breathing.',
        examTip: 'Pons means "bridge" — connecting higher brain areas with cerebellar control circuits.',
        focusOffset: [0.3, -1.0, 2.5]
      },
      {
        id: 'medulla',
        name: 'Medulla Oblongata',
        shortLabel: 'Medulla',
        category: 'Involuntary Control',
        color: '#8EA89A',
        structure: 'Tapered lower stem seamlessly continuing downward into the spinal cord.',
        function: 'Controls vital involuntary actions including blood pressure, salivation, vomiting, heartbeat, and breathing rate.',
        examTip: 'Classic board question: Match involuntary actions like salivation/vomiting to the medulla.',
        focusOffset: [-0.2, -1.8, 2.5]
      }
    ]
  },
  {
    id: 'neuron',
    grade: '10',
    title: 'Neuron (Nerve Cell)',
    shortTitle: 'Neuron',
    chapterTag: 'Ch. Control & Coord.',
    subtitle: 'Excitable signaling cell from dendrites to synaptic terminals',
    defaultCamera: { pos: [0.0, 1.4, 8.6], target: [0, 0, 0] },
    shadowY: -2.0,
    parts: [
      {
        id: 'dendrites',
        name: 'Dendrites',
        shortLabel: 'Dendrites',
        category: 'Signal Reception',
        color: '#84B09A',
        structure: 'Short, extensively branched cytoplasmic extensions radiating outward from the cell body.',
        function: 'Receive chemical neurotransmitter signals from receptors or neighboring neurons and initiate electrical impulses.',
        examTip: 'Signals always travel Dendrite → Cell Body → Axon → Nerve Ending.',
        focusOffset: [-2.8, 0.5, 2.2]
      },
      {
        id: 'soma',
        name: 'Cell Body (Soma) & Nucleus',
        shortLabel: 'Cell Body',
        category: 'Metabolic Hub',
        color: '#D4A373',
        structure: 'Bulbous central region containing the large spherical nucleus, mitochondria, and Nissl granules.',
        function: 'Integrates incoming electrical signals and sustains protein synthesis and metabolism for the neuron.',
        examTip: 'Mature neurons usually lack dividing centrioles, so they cannot readily divide once destroyed.',
        focusOffset: [-1.8, 0.4, 2.4]
      },
      {
        id: 'axon',
        name: 'Axon',
        shortLabel: 'Axon',
        category: 'Impulse Conduction',
        color: '#E9C46A',
        structure: 'Long slender cylindrical nerve fiber carrying action potentials away from the soma.',
        function: 'Transmits electrical impulses rapidly over long distances without losing signal strength.',
        examTip: 'A single human sciatic motor axon can extend nearly one meter from spine to foot.',
        focusOffset: [0.5, 0.2, 2.5]
      },
      {
        id: 'myelin',
        name: 'Myelin Sheath & Nodes of Ranvier',
        shortLabel: 'Myelin Sheath',
        category: 'Insulation',
        color: '#5A8FBD',
        structure: 'Segmented fatty insulating sleeves wrapped by Schwann cells, separated by tiny bare gaps called Nodes of Ranvier.',
        function: 'Electrically insulates the axon so impulses leap rapidly from node to node (saltatory conduction).',
        examTip: 'Unmyelinated axons conduct signals much more slowly than myelinated motor neurons.',
        focusOffset: [0.9, 0.6, 2.4]
      },
      {
        id: 'terminals',
        name: 'Nerve Endings (Axon Terminals)',
        shortLabel: 'Nerve Endings',
        category: 'Synaptic Output',
        color: '#E07A5F',
        structure: 'Fine branched terminal knobs packed with neurotransmitter-filled synaptic vesicles.',
        function: 'Convert the electrical impulse into chemical messengers crossing the synapse to the next dendrite or muscle.',
        examTip: 'The microscopic gap between two neurons is called the synapse.',
        focusOffset: [3.0, 0.0, 2.2]
      }
    ]
  },
  {
    id: 'flower',
    grade: '10',
    title: 'L.S. of a Flower',
    shortTitle: 'Flower (L.S.)',
    chapterTag: 'Ch. Reproduction',
    subtitle: 'Longitudinal section showing calyx, corolla, stamen & pistil',
    defaultCamera: { pos: [0.2, 1.4, 7.6], target: [0, 0.1, 0] },
    shadowY: -2.8,
    parts: [
      {
        id: 'sepals',
        name: 'Sepals (Calyx)',
        shortLabel: 'Sepals',
        category: 'Outer Protective Whorl',
        color: '#5E9B6E',
        structure: 'Green leaf-like outer whorl mounted on the swollen receptacle base (thalamus).',
        function: 'Enclose and protect delicate floral parts during the bud stage and perform minor photosynthesis.',
        examTip: 'Petals and sepals are non-essential (accessory) whorls; stamens and pistil are essential whorls.',
        focusOffset: [0.0, -1.4, 2.8]
      },
      {
        id: 'petals',
        name: 'Petals (Corolla)',
        shortLabel: 'Petals',
        category: 'Attraction Whorl',
        color: '#E8C6A2',
        structure: 'Broad, brightly colored curved floral leaves surrounding the reproductive organs.',
        function: 'Attract insect and bird pollinators with vivid color and fragrance to facilitate cross-pollination.',
        examTip: 'Wind-pollinated flowers usually have small, dull petals with feathery stigmas.',
        focusOffset: [1.8, 0.8, 2.5]
      },
      {
        id: 'stamen',
        name: 'Stamen (Filament & Anther)',
        shortLabel: 'Stamen',
        category: 'Male Organ',
        color: '#D4A373',
        structure: 'Slender stalk (filament) topped by a bilobed pollen-producing anther.',
        function: 'Produces yellowish haploid pollen grains containing male gametes for fertilization.',
        examTip: 'Flowers with both stamens and pistil (like Hibiscus and Mustard) are called bisexual.',
        focusOffset: [-1.4, 1.3, 2.4]
      },
      {
        id: 'stigma-style',
        name: 'Stigma & Style',
        shortLabel: 'Stigma & Style',
        category: 'Female Upper Tract',
        color: '#E07A5F',
        structure: 'Sticky lobed upper landing pad (stigma) connected downward via the elongated tubular style.',
        function: 'Stigma captures pollen grains; style guides the growing pollen tube downward to the ovary.',
        examTip: 'Pollen grain germinates on a compatible stigma to carry male gametes inside the pollen tube.',
        focusOffset: [0.0, 1.9, 2.4]
      },
      {
        id: 'ovary',
        name: 'Ovary & Ovules',
        shortLabel: 'Ovary & Ovules',
        category: 'Female Base',
        color: '#7EA888',
        structure: 'Swollen basal chamber of the pistil shown in cutaway exposing rounded inner ovules.',
        function: 'After fertilization, the ovary ripens into the fruit and each ovule develops into a seed.',
        examTip: 'High-frequency MCQ: Ovary → Fruit, Ovule → Seed, Zygote → Embryo.',
        focusOffset: [0.0, -0.4, 2.5]
      }
    ]
  },
  {
    id: 'respiratory',
    grade: '10',
    title: 'Human Respiratory System',
    shortTitle: 'Respiratory',
    chapterTag: 'Ch. Life Processes',
    subtitle: 'Trachea, bronchi, bronchioles, lungs & alveoli gas exchange',
    defaultCamera: { pos: [0.3, 0.4, 8.2], target: [0, 0, 0] },
    shadowY: -3.0,
    parts: [
      {
        id: 'trachea',
        name: 'Trachea (Windpipe)',
        shortLabel: 'Trachea',
        category: 'Air Conduit',
        color: '#B8D4C9',
        structure: 'Wide vertical airway reinforced externally with C-shaped rings of hyaline cartilage.',
        function: 'Carries inhaled air smoothly down to the lungs; cartilage rings prevent the airway from collapsing.',
        examTip: 'Classic NCERT question: Rings of cartilage ensure the air-passage does not collapse.',
        focusOffset: [0.0, 2.0, 2.6]
      },
      {
        id: 'bronchi',
        name: 'Primary Bronchi',
        shortLabel: 'Bronchi',
        category: 'Major Forks',
        color: '#7DA896',
        structure: 'Paired main airway branches splitting left and right from the lower end of the trachea into each lung.',
        function: 'Channel conditioned air evenly into both left and right thoracic lungs.',
        examTip: 'The right bronchus is slightly shorter and wider than the left.',
        focusOffset: [0.0, 0.6, 2.6]
      },
      {
        id: 'bronchioles',
        name: 'Bronchioles',
        shortLabel: 'Bronchioles',
        category: 'Terminal Tree',
        color: '#D4A373',
        structure: 'Progressively finer branching tubes lacking cartilage plates inside the spongy lung tissue.',
        function: 'Distribute air deep into microscopic alveolar sacs across the entire lung volume.',
        examTip: 'Smooth muscle walls around bronchioles adjust airflow resistance during exercise.',
        focusOffset: [-1.1, -0.3, 2.5]
      },
      {
        id: 'lungs',
        name: 'Left & Right Lungs',
        shortLabel: 'Lungs',
        category: 'Thoracic Organs',
        color: '#C77A6C',
        structure: 'Paired translucent spongy cone-shaped organs nested inside the rib cage above the diaphragm.',
        function: 'House millions of alveoli and expand/contract passively as the diaphragm and ribs move.',
        examTip: 'A slight residual volume of air always remains in the lungs to keep gas exchange continuous.',
        focusOffset: [1.4, -0.1, 2.8]
      },
      {
        id: 'alveoli',
        name: 'Alveoli (Air Sacs)',
        shortLabel: 'Alveoli',
        category: 'Gas Exchange Site',
        color: '#E8B8A2',
        structure: 'Grape-like clusters of balloon-thin epithelial sacs wrapped tightly in blood capillaries.',
        function: 'Maximize surface area (~80 m²) for rapid diffusion of O₂ into blood hemoglobin and CO₂ out.',
        examTip: 'Walls are one cell thick to minimize diffusion distance.',
        focusOffset: [1.2, -1.0, 2.4]
      }
    ]
  },
  {
    id: 'digestive',
    grade: '10',
    title: 'Human Digestive System',
    shortTitle: 'Digestive System',
    chapterTag: 'Ch. Life Processes',
    subtitle: 'Alimentary canal with liver, gall bladder, stomach, pancreas & intestines',
    defaultCamera: { pos: [0.3, 0.2, 8.8], target: [0, -0.1, 0] },
    shadowY: -3.2,
    parts: [
      {
        id: 'oesophagus',
        name: 'Oesophagus (Food Pipe)',
        shortLabel: 'Oesophagus',
        category: 'Conduction Tube',
        color: '#D4A373',
        structure: 'Muscular vertical tube connecting the pharynx to the upper cardiac end of the stomach.',
        function: 'Moves food downward by rhythmic waves of muscular contraction called peristalsis.',
        examTip: 'Peristaltic movements occur all along the gut, not only inside the oesophagus.',
        focusOffset: [0.2, 2.2, 2.4]
      },
      {
        id: 'liver',
        name: 'Liver',
        shortLabel: 'Liver',
        category: 'Largest Gland',
        color: '#8E3B31',
        structure: 'Large reddish-brown bilobed gland resting under the diaphragm on the right side of the abdomen.',
        function: 'Secretes alkaline bile juice to neutralize acidic chyme and emulsify large fat globules.',
        examTip: 'Bile contains no digestive enzymes yet is essential for efficient fat digestion.',
        focusOffset: [-1.1, 1.0, 2.6]
      },
      {
        id: 'gall-bladder',
        name: 'Gall Bladder',
        shortLabel: 'Gall Bladder',
        category: 'Bile Storage',
        color: '#6BA368',
        structure: 'Small pear-shaped greenish sac tucked beneath the right lobe of the liver.',
        function: 'Stores and concentrates bile juice before releasing it into the small intestine.',
        examTip: 'Emulsification breaks large fat droplets into smaller micelles so lipase works faster.',
        focusOffset: [-0.7, 0.2, 2.4]
      },
      {
        id: 'stomach',
        name: 'Stomach',
        shortLabel: 'Stomach',
        category: 'Gastric Digestion',
        color: '#C86452',
        structure: 'Elastic J-shaped muscular sac lined with gastric glands and a protective mucus coating.',
        function: 'Releases HCl (activates pepsin & kills microbes), pepsin (digests proteins), and mucus.',
        examTip: 'Mucus protects the inner stomach lining from corrosion by strong hydrochloric acid.',
        focusOffset: [1.0, 0.4, 2.6]
      },
      {
        id: 'pancreas',
        name: 'Pancreas',
        shortLabel: 'Pancreas',
        category: 'Mixed Gland',
        color: '#E9C46A',
        structure: 'Leaf-shaped yellowish gland tucked horizontally behind the lower curvature of the stomach.',
        function: 'Secretes pancreatic juice with trypsin (proteins), lipase (fats), and amylase (starch).',
        examTip: 'Pancreas acts as both an exocrine digestive gland and an endocrine gland (insulin).',
        focusOffset: [0.9, -0.2, 2.4]
      },
      {
        id: 'small-intestine',
        name: 'Small Intestine',
        shortLabel: 'Small Intestine',
        category: 'Absorption Hub',
        color: '#E09F87',
        structure: 'Long highly coiled tube (~6.5 m) lined internally with finger-like villi rich in blood vessels.',
        function: 'Completes digestion of carbohydrates (→ glucose), proteins (→ amino acids), and fats (→ fatty acids + glycerol) and absorbs nutrients.',
        examTip: 'Herbivores have longer small intestines than carnivores to digest cellulose.',
        focusOffset: [0.0, -1.2, 2.6]
      },
      {
        id: 'large-intestine',
        name: 'Large Intestine (Colon)',
        shortLabel: 'Large Intestine',
        category: 'Water Recovery',
        color: '#9B6B59',
        structure: 'Wide frame-like tube arching around the coiled small intestine toward the rectum and anus.',
        function: 'Absorbs excess water and minerals from undigested food before compacting waste for egestion.',
        examTip: 'Final removal of undigested residue is controlled by the anal sphincter.',
        focusOffset: [-1.1, -1.2, 2.6]
      }
    ]
  },

  // ===================== CLASS 11 =====================
  {
    id: 'animal-cell',
    grade: '11',
    title: 'Eukaryotic Animal Cell',
    shortTitle: 'Animal Cell',
    chapterTag: 'Ch. Cell: Unit of Life',
    subtitle: 'Cutaway cell with nucleus, ER, Golgi, mitochondria & lysosomes',
    defaultCamera: { pos: [3.2, 3.6, 5.4], target: [0, -0.1, 0] },
    shadowY: -2.85,
    parts: [
      {
        id: 'membrane',
        name: 'Plasma Membrane',
        shortLabel: 'Membrane',
        category: 'Fluid Mosaic',
        color: '#7FB8A0',
        structure: 'Selective phospholipid bilayer embedded with integral channel proteins and cholesterol.',
        function: 'Controls transport of ions/molecules and mediates cellular signaling.',
        examTip: 'Singer & Nicolson proposed the Fluid Mosaic Model in 1972.',
        focusOffset: [2.4, 0.9, 3.6]
      },
      {
        id: 'nucleus',
        name: 'Nucleus & Nuclear Envelope',
        shortLabel: 'Nucleus',
        category: 'Control Center',
        color: '#6C6EA0',
        structure: 'Double-membraned organelle pierced by nuclear pores enclosing chromatin DNA threads.',
        function: 'Protects genetic material and orchestrates transcription and cell division.',
        examTip: 'Nuclear pores allow bidirectional traffic of RNA and ribosomal proteins.',
        focusOffset: [0.0, 0.9, 2.8]
      },
      {
        id: 'nucleolus',
        name: 'Nucleolus',
        shortLabel: 'Nucleolus',
        category: 'rRNA Factory',
        color: '#E07A5F',
        structure: 'Dense non-membranous spherical body inside the nucleoplasm.',
        function: 'Site of active ribosomal RNA (rRNA) synthesis and ribosome subunit assembly.',
        examTip: 'Cells synthesizing heavy proteins show prominent or multiple nucleoli.',
        focusOffset: [0.3, 0.6, 2.1]
      },
      {
        id: 'mitochondria',
        name: 'Mitochondria',
        shortLabel: 'Mitochondria',
        category: 'ATP Powerhouse',
        color: '#D97B48',
        structure: 'Double-membraned bean organelles with folded inner cristae.',
        function: 'Perform aerobic cellular respiration to synthesize ATP.',
        examTip: 'Semi-autonomous organelle containing its own circular DNA and 70S ribosomes.',
        focusOffset: [2.2, -0.5, 2.4]
      },
      {
        id: 'rough-er',
        name: 'Rough Endoplasmic Reticulum',
        shortLabel: 'Rough ER',
        category: 'Protein Synthesis',
        color: '#4E8F85',
        structure: 'Flattened stacked cisternae studded with ribosomes, continuous with nuclear membrane.',
        function: 'Folds, modifies, and packages secretory and membrane proteins.',
        examTip: 'RER + SER + Golgi + Lysosomes + Vacuoles constitute the endomembrane system.',
        focusOffset: [-1.4, 0.6, 2.6]
      },
      {
        id: 'smooth-er',
        name: 'Smooth Endoplasmic Reticulum',
        shortLabel: 'Smooth ER',
        category: 'Lipid Synthesis',
        color: '#84B09A',
        structure: 'Interconnected smooth branching membrane tubules lacking ribosomes.',
        function: 'Major site for lipid/steroid hormone synthesis and cellular detoxification.',
        examTip: 'Smooth ER lacks ribosomes, hence its "smooth" electron microscope texture.',
        focusOffset: [-2.1, -0.8, 2.3]
      },
      {
        id: 'golgi',
        name: 'Golgi Apparatus',
        shortLabel: 'Golgi Body',
        category: 'Packaging Hub',
        color: '#E9C46A',
        structure: 'Stacked flattened curved cisternae with cis (forming) and trans (maturing) faces.',
        function: 'Glycosylates proteins/lipids, tags destinations, and releases secretory vesicles.',
        examTip: 'First observed by Camillo Golgi in 1898 near the nucleus.',
        focusOffset: [1.5, 1.3, 2.4]
      },
      {
        id: 'ribosomes',
        name: 'Ribosomes (80S)',
        shortLabel: 'Ribosomes',
        category: 'Protein Builders',
        color: '#D4A373',
        structure: 'Granular non-membrane-bound rRNA-protein particles (60S + 40S subunits).',
        function: 'Translate mRNA sequences into polypeptide chains.',
        examTip: 'Eukaryotic cytoplasmic ribosomes are 80S; mitochondrial ribosomes are 70S.',
        focusOffset: [0.8, -1.4, 2.5]
      },
      {
        id: 'lysosomes',
        name: 'Lysosomes & Centrioles',
        shortLabel: 'Lysosomes',
        category: 'Digestion & Division',
        color: '#5A8FBD',
        structure: 'Acidic hydrolytic enzyme sacs plus perpendicular microtubule centriole pair.',
        function: 'Digest macromolecules/damaged organelles; centrioles organize mitotic spindle fibers.',
        examTip: 'Centrioles occur in animal cells and show a 9+0 cartwheel arrangement.',
        focusOffset: [-1.1, -1.2, 2.3]
      }
    ]
  },
  {
    id: 'plant-cell',
    grade: '11',
    title: 'Eukaryotic Plant Cell',
    shortTitle: 'Plant Cell',
    chapterTag: 'Ch. Cell: Unit of Life',
    subtitle: 'Rigid cellulose cell wall, central vacuole, chloroplasts & nucleus',
    defaultCamera: { pos: [0.8, 4.4, 5.4], target: [0, 0, 0] },
    shadowY: -2.0,
    parts: [
      {
        id: 'cell-wall',
        name: 'Cellulose Cell Wall',
        shortLabel: 'Cell Wall',
        category: 'Rigid Boundary',
        color: '#4F7A5B',
        structure: 'Outer non-living rigid hexagonal wall woven from cellulose, hemicellulose, and pectin.',
        function: 'Provides structural shape, withstands turgor pressure, and blocks mechanical damage.',
        examTip: 'Adjacent plant cell walls are cemented together by calcium pectate middle lamella.',
        focusOffset: [2.6, 1.0, 2.8]
      },
      {
        id: 'vacuole',
        name: 'Large Central Vacuole',
        shortLabel: 'Vacuole',
        category: 'Turgor & Storage',
        color: '#73B4C2',
        structure: 'Massive sap-filled chamber occupying up to 90% of mature plant cell volume, bounded by the tonoplast.',
        function: 'Stores water, ions, pigments, and wastes while generating turgor pressure for stem rigidity.',
        examTip: 'The single vacuolar membrane is called the tonoplast.',
        focusOffset: [-0.6, 0.8, 2.2]
      },
      {
        id: 'chloroplasts',
        name: 'Chloroplasts',
        shortLabel: 'Chloroplasts',
        category: 'Photosynthesis',
        color: '#4B9B60',
        structure: 'Green lens-shaped plastids holding internal stacked thylakoid grana inside stroma.',
        function: 'Capture sunlight to convert CO₂ and water into glucose and O₂.',
        examTip: 'Like mitochondria, chloroplasts contain circular DNA and 70S ribosomes.',
        focusOffset: [1.5, 0.6, 2.4]
      },
      {
        id: 'nucleus',
        name: 'Peripheral Nucleus',
        shortLabel: 'Nucleus',
        category: 'Control Center',
        color: '#6C6EA0',
        structure: 'Spherical double-membraned organelle pushed near the cell wall by the giant central vacuole.',
        function: 'Directs gene expression, protein production, and cell division.',
        examTip: 'Contrast: Nucleus is central in animal cells, peripheral in mature plant cells.',
        focusOffset: [-1.4, 0.7, 2.2]
      },
      {
        id: 'mitochondria',
        name: 'Mitochondria',
        shortLabel: 'Mitochondria',
        category: 'ATP Production',
        color: '#D97B48',
        structure: 'Oval double-membraned organelles scattered in the thin peripheral cytosol.',
        function: 'Generate ATP continuously, especially in darkness when photosynthesis pauses.',
        examTip: 'Plant cells contain BOTH chloroplasts AND mitochondria.',
        focusOffset: [1.4, -0.4, 2.5]
      },
      {
        id: 'golgi-er',
        name: 'Golgi (Dictyosomes) & ER',
        shortLabel: 'ER & Golgi',
        category: 'Secretion',
        color: '#E9C46A',
        structure: 'Folded membrane ribbons near the nucleus and scattered curved Golgi stacks.',
        function: 'Process proteins and synthesize wall polysaccharides for cell plate formation.',
        examTip: 'In plants, scattered Golgi units are often referred to as dictyosomes.',
        focusOffset: [-1.3, -0.4, 2.5]
      }
    ]
  },
  {
    id: 'bacterium',
    grade: '11',
    title: 'Prokaryotic Bacterium',
    shortTitle: 'Bacterium',
    chapterTag: 'Ch. Cell: Unit of Life',
    subtitle: 'Capsule, cell wall, nucleoid DNA, plasmids, pili & flagellum',
    defaultCamera: { pos: [1.2, 2.2, 7.6], target: [-0.2, 0, 0] },
    shadowY: -2.0,
    animatedNote: 'Gentle flagellar rotation active',
    parts: [
      {
        id: 'capsule',
        name: 'Glycocalyx / Capsule',
        shortLabel: 'Capsule',
        category: 'Outermost Coat',
        color: '#73A892',
        structure: 'Thick sticky polysaccharide sheath enveloping the outer cell wall.',
        function: 'Protects bacterium from host immune phagocytosis, desiccation, and helps surface attachment.',
        examTip: 'If loose it is called a slime layer; if thick and tough it is a capsule.',
        focusOffset: [-1.8, 1.0, 2.4]
      },
      {
        id: 'cell-wall',
        name: 'Peptidoglycan Cell Wall',
        shortLabel: 'Cell Wall',
        category: 'Support Layer',
        color: '#D4A373',
        structure: 'Cross-linked mesh layer immediately beneath the capsule (cutaway shown in cream-gold).',
        function: 'Prevents bursting or collapsing under osmotic stress and determines bacterial shape.',
        examTip: 'Gram-positive vs. Gram-negative classification depends on cell envelope staining.',
        focusOffset: [-0.4, 1.1, 2.2]
      },
      {
        id: 'nucleoid',
        name: 'Nucleoid (Genomic DNA)',
        shortLabel: 'Nucleoid',
        category: 'Genetic Region',
        color: '#E07A5F',
        structure: 'Single long naked circular chromosome tightly looped directly in the cytoplasm without a nuclear membrane.',
        function: 'Stores essential prokaryotic genes governing growth and survival.',
        examTip: 'Prokaryotes lack membrane-bound nuclei and organelles.',
        focusOffset: [-0.5, 0.2, 2.1]
      },
      {
        id: 'plasmids',
        name: 'Plasmids',
        shortLabel: 'Plasmids',
        category: 'Extra DNA',
        color: '#E9C46A',
        structure: 'Small self-replicating circular double-stranded DNA rings separate from the nucleoid.',
        function: 'Confer advantageous traits such as antibiotic resistance; widely used as gene vectors.',
        examTip: 'Plasmids form the backbone of recombinant DNA technology in Class 12.',
        focusOffset: [0.6, 0.1, 2.2]
      },
      {
        id: 'ribosomes',
        name: 'Ribosomes (70S) & Pili',
        shortLabel: '70S Ribosomes',
        category: 'Translation & Adhesion',
        color: '#A7D7C5',
        structure: 'Small granular 70S particles (50S + 30S) plus hair-like outer pili filaments.',
        function: 'Ribosomes synthesize proteins; pili aid bacterial conjugation and surface adhesion.',
        examTip: 'Polyribosome (polysome) chains translate a single mRNA simultaneously.',
        focusOffset: [-1.4, -0.5, 2.3]
      },
      {
        id: 'flagellum',
        name: 'Flagellum',
        shortLabel: 'Flagellum',
        category: 'Locomotion',
        color: '#5A8FBD',
        structure: 'Long helical whip-like filament anchored by a rotating basal body and hook.',
        function: 'Propels motile bacteria toward nutrients or away from toxins (chemotaxis).',
        examTip: 'Three parts of bacterial flagellum: Filament, Hook, and Basal Body.',
        focusOffset: [2.8, 0.2, 2.4]
      }
    ]
  },
  {
    id: 'mitochondria',
    grade: '11',
    title: 'Mitochondria (Cutaway)',
    shortTitle: 'Mitochondria',
    chapterTag: 'Ch. Cell: Unit of Life',
    subtitle: 'Detailed outer membrane, folded cristae, matrix & mtDNA',
    defaultCamera: { pos: [0.6, 3.0, 5.8], target: [0, 0, 0] },
    shadowY: -1.8,
    parts: [
      {
        id: 'outer-mem',
        name: 'Outer Membrane',
        shortLabel: 'Outer Mem.',
        category: 'Smooth Boundary',
        color: '#C96A3B',
        structure: 'Smooth continuous outer lipid bilayer studded with wide porin transport channels.',
        function: 'Encloses the organelle and allows free passage of small metabolites and ions.',
        examTip: 'Divides the organelle lumen into outer intermembrane and inner matrix compartments.',
        focusOffset: [1.6, 1.0, 2.4]
      },
      {
        id: 'cristae',
        name: 'Inner Membrane & Cristae',
        shortLabel: 'Cristae',
        category: 'ATP Surface',
        color: '#E9C46A',
        structure: 'Deeply infolded finger-like pleats projecting into the matrix cavity.',
        function: 'Expands surface area for electron transport chain complexes and ATP synthase (F₀-F₁ oxysomes).',
        examTip: 'High-energy tissues like heart muscle pack denser cristae folds.',
        focusOffset: [-0.2, 0.8, 2.1]
      },
      {
        id: 'matrix',
        name: 'Mitochondrial Matrix',
        shortLabel: 'Matrix',
        category: 'Krebs Cycle Site',
        color: '#7A3E24',
        structure: 'Dense aqueous inner chamber filled with enzymes, substrates, and soluble proteins.',
        function: 'Hosts the citric acid (Krebs) cycle and fatty acid beta-oxidation.',
        examTip: 'Matrix contains pyruvate dehydrogenase complex converting pyruvate to acetyl-CoA.',
        focusOffset: [0.5, 0.3, 2.0]
      },
      {
        id: 'mtdna',
        name: 'Circular DNA & 70S Ribosomes',
        shortLabel: 'mtDNA & Ribo',
        category: 'Semi-Autonomous',
        color: '#7FB8A0',
        structure: 'Naked circular double-stranded DNA rings alongside miniature 70S ribosomes.',
        function: 'Synthesizes key inner-membrane respiratory proteins independently; divides by binary fission.',
        examTip: 'Strong evidence supporting endosymbiotic evolutionary origin.',
        focusOffset: [-1.1, 0.4, 2.1]
      },
      {
        id: 'oxysomes',
        name: 'F₀–F₁ Particles (ATP Synthase)',
        shortLabel: 'ATP Synthase',
        category: 'Energy Enzyme',
        color: '#D4A373',
        structure: 'Pinhead-shaped enzymatic stalks lining the inner cristae surface.',
        function: 'Harness proton (H⁺) gradient energy via chemiosmosis to phosphorylate ADP into ATP.',
        examTip: 'Chemiosmotic coupling explains ATP synthesis across inner cristae.',
        focusOffset: [0.8, 0.5, 2.0]
      }
    ]
  },
  {
    id: 'chloroplast',
    grade: '11',
    title: 'Chloroplast (Cutaway)',
    shortTitle: 'Chloroplast',
    chapterTag: 'Ch. Cell: Unit of Life',
    subtitle: 'Double membrane, thylakoid grana stacks, lamellae & stroma',
    defaultCamera: { pos: [0.6, 3.0, 6.0], target: [0, 0, 0] },
    shadowY: -1.8,
    parts: [
      {
        id: 'envelope',
        name: 'Double Membrane Envelope',
        shortLabel: 'Outer Envelope',
        category: 'Plastid Boundary',
        color: '#3D7A4F',
        structure: 'Pair of smooth concentric membranes separated by a narrow intermembrane space.',
        function: 'Controls metabolite exchange between cytosol and chloroplast stroma.',
        examTip: 'The inner membrane is noticeably less permeable than the outer membrane.',
        focusOffset: [1.7, 1.0, 2.4]
      },
      {
        id: 'grana',
        name: 'Grana Stacks (Thylakoids)',
        shortLabel: 'Grana Stacks',
        category: 'Light Reaction Site',
        color: '#6BBF7A',
        structure: 'Coin-like stacks of flattened membranous discs housing chlorophyll pigments.',
        function: 'Capture solar photons during light-dependent reactions to split water and make ATP + NADPH.',
        examTip: 'A single disc is a thylakoid; a vertical stack of discs is called a granum.',
        focusOffset: [-0.8, 0.8, 2.1]
      },
      {
        id: 'lamellae',
        name: 'Stroma Lamellae',
        shortLabel: 'Lamellae',
        category: 'Membrane Bridges',
        color: '#9CD1A3',
        structure: 'Flat elongated membrane channels bridging adjacent grana stacks together.',
        function: 'Maintain physical alignment of stacks and host Photosystem I cyclic photophosphorylation.',
        examTip: 'Stroma lamellae lack PSII and NADP reductase enzymes.',
        focusOffset: [0.1, 0.6, 2.1]
      },
      {
        id: 'stroma',
        name: 'Stroma Matrix',
        shortLabel: 'Stroma',
        category: 'Calvin Cycle Site',
        color: '#2B593B',
        structure: 'Enzyme-rich clear fluid filling the interior cavity around the grana.',
        function: 'Site of the light-independent Calvin cycle where RuBisCO fixes CO₂ into sugars.',
        examTip: 'RuBisCO is the most abundant enzyme on Earth.',
        focusOffset: [0.9, 0.4, 2.2]
      },
      {
        id: 'starch',
        name: 'Starch Granules & cpDNA',
        shortLabel: 'Starch & DNA',
        category: 'Storage & Genetics',
        color: '#E9C46A',
        structure: 'Pale carbohydrate storage granules alongside small circular chloroplast DNA.',
        function: 'Stores surplus synthesized sugars temporarily and codes select plastid proteins.',
        examTip: 'Chloroplasts also contain 70S ribosomes just like prokaryotes.',
        focusOffset: [1.1, 0.5, 2.0]
      }
    ]
  },
  {
    id: 'mitosis',
    grade: '11',
    title: 'Mitosis / Cell Division',
    shortTitle: 'Mitosis Stages',
    chapterTag: 'Ch. Cell Cycle',
    subtitle: 'Live animated chromosome alignment & sister chromatid separation',
    defaultCamera: { pos: [0.0, 1.5, 7.6], target: [0, 0, 0] },
    shadowY: -2.4,
    animatedNote: 'Continuous Prophase → Metaphase → Anaphase → Telophase loop',
    parts: [
      {
        id: 'centrosomes',
        name: 'Centrosomes (Spindle Poles)',
        shortLabel: 'Centrosomes',
        category: 'Microtubule Organizers',
        color: '#E9C46A',
        structure: 'Paired barrel-shaped centrioles positioned at opposite cellular poles.',
        function: 'Radiate astral rays and mitotic spindle microtubules that anchor and pull chromosomes.',
        examTip: 'Plant cells lack centrioles yet still organize anastral spindle fibers.',
        focusOffset: [-2.4, 0.4, 2.4]
      },
      {
        id: 'spindle',
        name: 'Spindle Fibers',
        shortLabel: 'Spindle Fibers',
        category: 'Motor Tracks',
        color: '#A7D7C5',
        structure: 'Fine elastic tubulin filaments spanning between opposite centrosomes and centromeres.',
        function: 'Align chromosomes cleanly at the equator and shorten to pull chromatids apart.',
        examTip: 'Kinetochore microtubules attach specifically at the disc-shaped kinetochore on each centromere.',
        focusOffset: [-1.2, 0.7, 2.4]
      },
      {
        id: 'chromosomes',
        name: 'Chromosomes & Sister Chromatids',
        shortLabel: 'Chromosomes',
        category: 'Condensed DNA',
        color: '#E07A5F',
        structure: 'X-shaped duplicated sister chromatids joined at the centromere; split into V-shaped daughter chromosomes during Anaphase.',
        function: 'Guarantee identical copies of genetic information reach each new daughter cell.',
        examTip: 'Best stage to study chromosome morphology under a microscope: Metaphase.',
        focusOffset: [0.0, 0.4, 2.4]
      },
      {
        id: 'equator',
        name: 'Metaphase Plate (Equator)',
        shortLabel: 'Metaphase Plate',
        category: 'Alignment Plane',
        color: '#D4A373',
        structure: 'Imaginary central geometric plane equidistant between the two dividing poles.',
        function: 'Serves as the quality-control checkpoint ensuring every chromosome attaches bilaterally before splitting.',
        examTip: 'Splitting of centromeres defines the onset of Anaphase.',
        focusOffset: [0.0, -1.2, 2.4]
      },
      {
        id: 'membrane',
        name: 'Dividing Cell Membrane',
        shortLabel: 'Cleavage Furrow',
        category: 'Cytokinesis',
        color: '#6BA38A',
        structure: 'Outer translucent plasma membrane that pinches inward during late Anaphase / Telophase.',
        function: 'Separates cytoplasmic contents into two genetically identical diploid (2n) daughter cells.',
        examTip: 'Animal cells divide by inward cleavage furrow; plant cells form a centrifugal cell plate.',
        focusOffset: [1.8, 1.0, 2.6]
      }
    ]
  },
  {
    id: 'ear',
    grade: '11',
    title: 'Human Ear',
    shortTitle: 'Human Ear',
    chapterTag: 'Ch. Neural Control',
    subtitle: 'Outer pinna, eardrum, middle ear ossicles, semicircular canals & cochlea',
    defaultCamera: { pos: [0.2, 0.5, 8.6], target: [0.1, 0.1, 0] },
    shadowY: -2.2,
    parts: [
      {
        id: 'pinna',
        name: 'Pinna (Auricle)',
        shortLabel: 'Pinna',
        category: 'Outer Ear',
        color: '#D4A373',
        structure: 'Funnel-shaped elastic cartilage fold projecting on the side of the head.',
        function: 'Collects sound vibrations from the environment and funnels them into the ear canal.',
        examTip: 'Outer ear consists of pinna and external auditory meatus.',
        focusOffset: [-2.6, 1.0, 2.4]
      },
      {
        id: 'canal',
        name: 'External Auditory Canal',
        shortLabel: 'Auditory Canal',
        category: 'Outer Ear',
        color: '#C48B63',
        structure: 'Curved passage lined with fine hairs and wax-secreting sebaceous glands.',
        function: 'Channels sound waves inward to the eardrum while trapping dust and small insects.',
        examTip: 'Earwax (cerumen) protects the delicate tympanic membrane.',
        focusOffset: [-1.3, 0.6, 2.4]
      },
      {
        id: 'tympanum',
        name: 'Tympanic Membrane (Eardrum)',
        shortLabel: 'Eardrum',
        category: 'Boundary Membrane',
        color: '#E8D9C5',
        structure: 'Thin taut oval connective-tissue membrane separating outer and middle ear.',
        function: 'Vibrates proportionally to incoming sound pressure and passes motion to the malleus.',
        examTip: 'Outer surface is covered by skin; inner surface is lined with mucous membrane.',
        focusOffset: [-0.5, -0.2, 2.2]
      },
      {
        id: 'ossicles',
        name: 'Ear Ossicles (Malleus, Incus, Stapes)',
        shortLabel: 'Ossicles',
        category: 'Middle Ear',
        color: '#F4EFE6',
        structure: 'Chain of three tiny hinged bones: malleus (hammer), incus (anvil), and stapes (stirrup).',
        function: 'Amplify sound vibration force more than 20× before transmitting it through the oval window.',
        examTip: 'Stapes is the smallest bone in the human body.',
        focusOffset: [0.1, 0.8, 2.2]
      },
      {
        id: 'eustachian',
        name: 'Eustachian Tube',
        shortLabel: 'Eustachian Tube',
        category: 'Pressure Valve',
        color: '#C48B63',
        structure: 'Narrow canal linking the middle ear cavity down to the pharynx.',
        function: 'Equalizes air pressure on both sides of the eardrum during altitude changes.',
        examTip: 'Swallowing or yawning opens the Eustachian tube to relieve ear popping.',
        focusOffset: [-0.3, -1.2, 2.3]
      },
      {
        id: 'semicircular',
        name: 'Semicircular Canals',
        shortLabel: 'Balance Canals',
        category: 'Vestibular System',
        color: '#5A8FBD',
        structure: 'Three fluid-filled looped tubes oriented perpendicular to each other in three planes.',
        function: 'Detect rotational head motion and help maintain dynamic body balance and posture.',
        examTip: 'Crista ampullaris inside the swollen ampulla senses angular acceleration.',
        focusOffset: [1.1, 1.4, 2.4]
      },
      {
        id: 'cochlea',
        name: 'Cochlea',
        shortLabel: 'Cochlea',
        category: 'Hearing Organ',
        color: '#6BA38A',
        structure: 'Snail-shaped coiled bony labyrinth housing the Organ of Corti on the basilar membrane.',
        function: 'Converts fluid pressure waves into electrical impulses via mechanosensory hair cells.',
        examTip: 'Organ of Corti contains stereocilia-bearing hair cells for pitch perception.',
        focusOffset: [1.8, -0.2, 2.4]
      },
      {
        id: 'auditory-nerve',
        name: 'Auditory (Vestibulocochlear) Nerve',
        shortLabel: 'Auditory Nerve',
        category: 'Neural Output',
        color: '#E9C46A',
        structure: 'Paired cranial nerve bundle emerging from the cochlea and vestibule.',
        function: 'Carries both hearing and balance action potentials to the auditory cortex of the brain.',
        examTip: 'Cranial Nerve VIII transmits sensory signals from the inner ear.',
        focusOffset: [2.7, 0.7, 2.4]
      }
    ]
  },

  // ===================== CLASS 12 =====================
  {
    id: 'dna',
    grade: '12',
    title: 'DNA Double Helix',
    shortTitle: 'DNA Helix',
    chapterTag: 'Ch. Molecular Basis',
    subtitle: 'B-form antiparallel strands with A–T & G–C base pairs',
    defaultCamera: { pos: [0.4, 0.5, 8.6], target: [0, 0, 0] },
    shadowY: -3.45,
    parts: [
      {
        id: 'backbone',
        name: 'Sugar-Phosphate Backbone',
        shortLabel: 'Backbone',
        category: 'Outer Helix Strands',
        color: '#D4A373',
        structure: 'Alternating deoxyribose sugars and phosphate groups linked by covalent phosphodiester bonds.',
        function: 'Forms the structural rails shielding inner hydrophobic bases; strands run antiparallel (5′→3′ & 3′→5′).',
        examTip: 'DNA polymerase reads the template 3′→5′ and builds the new strand 5′→3′.',
        focusOffset: [2.6, 1.2, 2.2]
      },
      {
        id: 'at-pair',
        name: 'Adenine–Thymine (A–T)',
        shortLabel: 'A–T Pair',
        category: 'Complementary Base Pair',
        color: '#E07A5F',
        structure: 'Purine Adenine paired with Pyrimidine Thymine across the center via exactly 2 hydrogen bonds.',
        function: 'Keeps the helix a constant ~2 nm across, with one full turn (pitch) of 3.4 nm, and encodes genetic triplets.',
        examTip: "Chargaff's rule: %A = %T and %G = %C in double-stranded DNA.",
        focusOffset: [1.8, 0.4, 2.5]
      },
      {
        id: 'gc-pair',
        name: 'Guanine–Cytosine (G–C)',
        shortLabel: 'G–C Pair',
        category: 'Complementary Base Pair',
        color: '#E9C46A',
        structure: 'Purine Guanine paired tightly with Pyrimidine Cytosine via 3 hydrogen bonds.',
        function: 'Confers extra thermal stability because three bonds take more energy to unzip.',
        examTip: 'Pitch of one full B-DNA turn = 3.4 nm containing roughly 10 base pairs.',
        focusOffset: [1.6, -0.8, 2.6]
      },
      {
        id: 'hbonds',
        name: 'Hydrogen Bonds',
        shortLabel: 'H-Bonds',
        category: 'Inter-strand Links',
        color: '#A7D7C5',
        structure: 'Weak electrostatic attractions linking complementary base edges across the helix core.',
        function: 'Keep both strands paired yet allow helicase to smoothly unzip DNA for replication.',
        examTip: 'Strong covalent bonds along rails; weak hydrogen bonds across rungs.',
        focusOffset: [0.8, 0.0, 2.3]
      },
      {
        id: 'phosphate',
        name: 'Phosphate Group',
        shortLabel: 'Phosphate',
        category: 'Nucleotide Unit',
        color: '#6BA38A',
        structure: 'Phosphorus-oxygen moiety bound at the 5′ carbon of each deoxyribose sugar.',
        function: 'Gives DNA its overall negative charge used in gel electrophoresis separation.',
        examTip: 'Negatively charged DNA winds tightly around positively charged histone octamers.',
        focusOffset: [2.4, 2.1, 1.8]
      },
      {
        id: 'sugar',
        name: 'Deoxyribose Sugar',
        shortLabel: 'Deoxyribose',
        category: 'Nucleotide Unit',
        color: '#C78E56',
        structure: 'Five-carbon pentose ring lacking an oxygen atom at its 2′ carbon position.',
        function: 'Central anchor attaching phosphate (5′), nitrogen base (1′), and next nucleotide (3′).',
        examTip: 'Absence of 2′-OH makes DNA far more chemically stable than RNA.',
        focusOffset: [-2.2, -1.5, 2.0]
      }
    ]
  },
  {
    id: 'bacteriophage',
    grade: '12',
    title: 'Bacteriophage',
    shortTitle: 'Bacteriophage',
    chapterTag: 'Ch. Molecular Basis',
    subtitle: 'Virus infecting bacteria (Hershey–Chase DNA proof experiment)',
    defaultCamera: { pos: [2.6, 1.4, 7.6], target: [0, 0.1, 0] },
    shadowY: -2.9,
    parts: [
      {
        id: 'capsid',
        name: 'Icosahedral Protein Head (Capsid)',
        shortLabel: 'Capsid Head',
        category: 'Protein Coat',
        color: '#6BA38A',
        structure: 'Geometric polyhedral protein shell enclosing tightly coiled double-stranded viral DNA.',
        function: 'Protects genetic material outside host cells and builds the sulfur-labeled coat in Hershey–Chase.',
        examTip: 'Hershey & Chase labeled protein coats with radioactive ³⁵S and DNA with ³²P.',
        focusOffset: [0.6, 2.2, 2.4]
      },
      {
        id: 'viral-dna',
        name: 'Coiled Viral DNA',
        shortLabel: 'Viral DNA',
        category: 'Genetic Material',
        color: '#E07A5F',
        structure: 'Linear double-stranded DNA tightly packaged inside the translucent icosahedral head.',
        function: 'Injected into host bacteria to hijack ribosomes and mass-produce new phage copies.',
        examTip: 'Finding ³²P inside E. coli proved unequivocally that DNA is the genetic material.',
        focusOffset: [0.2, 2.0, 2.0]
      },
      {
        id: 'collar',
        name: 'Neck & Collar',
        shortLabel: 'Collar',
        category: 'Junction Ring',
        color: '#D4A373',
        structure: 'Narrow cylindrical neck flanked by a flanged disc right below the capsid head.',
        function: 'Connects the DNA-holding capsid seamlessly to the contractile hollow tail core.',
        examTip: 'Acts as a structural seal holding whiskers and initiating DNA release.',
        focusOffset: [0.5, 0.8, 2.4]
      },
      {
        id: 'sheath',
        name: 'Contractile Tail Sheath',
        shortLabel: 'Tail Sheath',
        category: 'Injection Tube',
        color: '#5A8FBD',
        structure: 'Spring-like helically stacked protein rings encircling an inner hollow tail tube.',
        function: 'Contracts sharply upon host landing, driving the inner tube through the bacterial wall to inject DNA.',
        examTip: 'Works like a microscopic mechanical syringe leaving the empty capsid outside.',
        focusOffset: [0.8, -0.3, 2.4]
      },
      {
        id: 'baseplate',
        name: 'Hexagonal Base Plate & Pins',
        shortLabel: 'Base Plate',
        category: 'Docking Foot',
        color: '#E9C46A',
        structure: 'Rigid six-sided plate carrying short downward tail spikes/pins.',
        function: 'Anchors squarely onto bacterial lipopolysaccharide receptors and releases lysozyme to pierce the wall.',
        examTip: 'Base plate conformation shift triggers sheath contraction.',
        focusOffset: [0.8, -1.6, 2.4]
      },
      {
        id: 'fibers',
        name: 'Tail Fibers (6)',
        shortLabel: 'Tail Fibers',
        category: 'Host Recognition',
        color: '#C78E56',
        structure: 'Six long hinged jointed protein legs radiating outward from the base plate.',
        function: 'Recognize and lock specifically onto E. coli surface receptors like landing gear.',
        examTip: 'High specificity explains why bacteriophages infect only particular bacterial strains.',
        focusOffset: [2.2, -1.4, 2.6]
      }
    ]
  },
  {
    id: 'antibody',
    grade: '12',
    title: 'Antibody Molecule (IgG)',
    shortTitle: 'Antibody (H₂L₂)',
    chapterTag: 'Ch. Human Health',
    subtitle: 'Y-shaped immunoglobulin with heavy & light chains and binding sites',
    defaultCamera: { pos: [0.0, 0.5, 7.6], target: [0, 0.2, 0] },
    shadowY: -2.6,
    parts: [
      {
        id: 'heavy',
        name: 'Heavy Chains (2)',
        shortLabel: 'Heavy Chains',
        category: 'H₂ Core',
        color: '#4E8F85',
        structure: 'Two long identical polypeptide chains spanning the vertical stem (Fc) and diverging up into both arms.',
        function: 'Form the primary structural scaffold and trigger immune effector signaling via the constant Fc tail.',
        examTip: 'Classic NCERT formula for an antibody molecule is H₂L₂.',
        focusOffset: [0.0, -0.8, 2.6]
      },
      {
        id: 'light',
        name: 'Light Chains (2)',
        shortLabel: 'Light Chains',
        category: 'L₂ Arms',
        color: '#D4A373',
        structure: 'Two shorter identical polypeptide chains aligned parallel to the upper halves of the heavy chains.',
        function: 'Pair alongside heavy chains to shape the dual variable antigen-binding pockets.',
        examTip: 'Light and heavy chains are held firmly together by covalent disulfide bonds.',
        focusOffset: [-1.8, 1.3, 2.4]
      },
      {
        id: 'disulfide',
        name: 'Disulfide Bridges (–S–S–)',
        shortLabel: 'Disulfide Bonds',
        category: 'Cross-Links',
        color: '#E9C46A',
        structure: 'Covalent sulfur–sulfur bridges linking the two heavy chains at the flexible hinge and each light chain to a heavy chain.',
        function: 'Stabilize the iconic Y-shaped quaternary conformation while letting the arms swivel flexibly.',
        examTip: 'B-lymphocytes secrete humoral antibodies into blood serum (humoral immunity).',
        focusOffset: [0.0, 0.4, 2.4]
      },
      {
        id: 'paratope',
        name: 'Antigen-Binding Sites (Fab Tips)',
        shortLabel: 'Binding Sites',
        category: 'Variable Region',
        color: '#E07A5F',
        structure: 'Hypervariable tips of each Y-arm uniquely folded to match a specific pathogen epitope (antigen shown docked).',
        function: 'Lock onto foreign antigens specifically like a lock and key to neutralize toxins or agglutinate pathogens.',
        examTip: 'Each IgG antibody can bind two identical antigens simultaneously.',
        focusOffset: [1.9, 2.1, 2.2]
      },
      {
        id: 'fc-stem',
        name: 'Constant Stem Region (Fc)',
        shortLabel: 'Fc Region',
        category: 'Effector Tail',
        color: '#6BA38A',
        structure: 'Lower conserved stem formed purely by the paired constant domains of the heavy chains.',
        function: 'Recognized by macrophage receptors and complement proteins to clear tagged pathogens.',
        examTip: 'Five major antibody classes: IgG, IgA, IgM, IgE (allergy), and IgD.',
        focusOffset: [0.0, -1.7, 2.5]
      }
    ]
  },
  {
    id: 'ovule',
    grade: '12',
    title: 'Anatropous Ovule & Embryo Sac',
    shortTitle: 'Anatropous Ovule',
    chapterTag: 'Ch. Flowering Plants',
    subtitle: 'Inverted ovule cutaway showing 7-celled, 8-nucleate embryo sac',
    defaultCamera: { pos: [0.3, 0.4, 8.0], target: [0, 0, 0] },
    shadowY: -2.8,
    parts: [
      {
        id: 'funicle',
        name: 'Funicle & Hilum',
        shortLabel: 'Funicle & Hilum',
        category: 'Attachment Stalk',
        color: '#73A892',
        structure: 'Curved stalk (funicle) attaching the inverted ovule to the placenta; hilum marks the junction scar.',
        function: 'Anchors the ovule and supplies water and organic nutrients from maternal ovary tissue.',
        examTip: 'Anatropous (180° inverted) is the most common ovule type in angiosperms.',
        focusOffset: [-1.8, -1.0, 2.6]
      },
      {
        id: 'integuments',
        name: 'Outer & Inner Integuments',
        shortLabel: 'Integuments',
        category: 'Protective Envelopes',
        color: '#D4A373',
        structure: 'Double protective tissue layers enveloping the nucellus body except at the narrow tip opening.',
        function: 'Shield the developing embryo sac and transform into tough seed coats (testa & tegmen) after fertilization.',
        examTip: 'The base opposite the micropyle where integuments originate is the chalaza.',
        focusOffset: [1.6, 0.8, 2.6]
      },
      {
        id: 'micropyle',
        name: 'Micropyle & Chalaza',
        shortLabel: 'Micropyle',
        category: 'Entry Pore',
        color: '#E9C46A',
        structure: 'Narrow uncovered pore at the inverted lower apex right next to the funicle base.',
        function: 'Guides the pollen tube containing two male gametes into the embryo sac and later admits water during germination.',
        examTip: 'Porogamy refers to pollen tube entry directly through the micropyle.',
        focusOffset: [-0.2, -2.0, 2.6]
      },
      {
        id: 'antipodals',
        name: 'Antipodal Cells (3)',
        shortLabel: 'Antipodals',
        category: 'Chalazal End',
        color: '#5A8FBD',
        structure: 'Three haploid (n) cells positioned neatly at the upper chalazal pole of the embryo sac.',
        function: 'Assist in early nutritive transfer from nucellus; typically degenerate after fertilization.',
        examTip: 'Upper pole in an inverted anatropous diagram is always the chalazal end.',
        focusOffset: [0.0, 1.4, 2.3]
      },
      {
        id: 'polar',
        name: 'Central Cell & 2 Polar Nuclei',
        shortLabel: 'Polar Nuclei',
        category: 'Double Fertilization',
        color: '#8D7BB8',
        structure: 'Large central cell carrying two separate haploid (n + n) polar nuclei.',
        function: 'Fuses with the second male gamete (triple fusion) to form the triploid (3n) Primary Endosperm Nucleus.',
        examTip: 'Total count inside mature embryo sac: 7 cells and 8 nuclei!',
        focusOffset: [0.0, 0.2, 2.3]
      },
      {
        id: 'egg-apparatus',
        name: 'Egg Cell & 2 Synergids',
        shortLabel: 'Egg Apparatus',
        category: 'Micropylar End',
        color: '#E07A5F',
        structure: 'Cluster at the micropylar pole comprising one larger egg cell flanked by two synergids bearing filiform apparatus.',
        function: 'Synergids chemically guide the pollen tube; egg fuses with one male gamete (syngamy) to form the diploid zygote (2n).',
        examTip: 'Syngamy + Triple Fusion = Double Fertilization (unique to flowering plants).',
        focusOffset: [0.0, -1.0, 2.3]
      }
    ]
  },
  {
    id: 'sperm',
    grade: '12',
    title: 'Human Sperm (Spermatozoon)',
    shortTitle: 'Human Sperm',
    chapterTag: 'Ch. Human Repro.',
    subtitle: 'Acrosome, haploid head, mitochondrial middle piece & undulating tail',
    defaultCamera: { pos: [0.6, 1.2, 8.2], target: [0.2, 0, 0] },
    shadowY: -1.8,
    animatedNote: 'Flagellar wave motion active',
    parts: [
      {
        id: 'acrosome',
        name: 'Acrosome Cap',
        shortLabel: 'Acrosome',
        category: 'Anterior Cap',
        color: '#E07A5F',
        structure: 'Helmet-like enzyme-filled cap derived from the Golgi apparatus covering the front two-thirds of the head.',
        function: 'Releases hydrolytic enzymes (hyaluronidase, acrosin) to dissolve the egg’s corona radiata and zona pellucida.',
        examTip: 'NCERT key point: The acrosome is packed with enzymes that facilitate fertilization.',
        focusOffset: [-2.8, 0.4, 2.2]
      },
      {
        id: 'nucleus',
        name: 'Head & Haploid Nucleus',
        shortLabel: 'Head / Nucleus',
        category: 'Genetic Payload',
        color: '#6C6EA0',
        structure: 'Flattened elongated oval head tightly filled with condensed haploid chromosomal DNA (23 chromosomes).',
        function: 'Delivers the paternal genome into the secondary oocyte during fertilization.',
        examTip: 'Sperm carries either an X or Y sex chromosome determining biological sex.',
        focusOffset: [-2.0, 0.3, 2.2]
      },
      {
        id: 'neck',
        name: 'Neck & Centrioles',
        shortLabel: 'Neck',
        category: 'Junction',
        color: '#D4A373',
        structure: 'Short constricted bridge joining head to middle piece containing proximal and distal centrioles.',
        function: 'Distal centriole forms the axial axoneme filament; proximal centriole aids first zygotic cleavage.',
        examTip: 'Human egg lacks centrioles, so the sperm supplies the first cleavage centriole.',
        focusOffset: [-1.1, 0.2, 2.2]
      },
      {
        id: 'middle-piece',
        name: 'Middle Piece (Mitochondrial Spiral)',
        shortLabel: 'Middle Piece',
        category: 'Energy Engine',
        color: '#E9C46A',
        structure: 'Cylindrical sheath packed with spirally coiled mitochondria.',
        function: 'Generates abundant ATP needed to power rhythmic tail swimming motility.',
        examTip: 'Frequently asked in NEET/CBSE: Which sperm region contains energy-producing mitochondria?',
        focusOffset: [-0.2, 0.2, 2.3]
      },
      {
        id: 'tail',
        name: 'Flagellum Tail',
        shortLabel: 'Tail',
        category: 'Propulsion',
        color: '#7FB8A0',
        structure: 'Long tapering whip-like axial filament encased in plasma membrane.',
        function: 'Executes rapid wave-like strokes propelling the sperm up the female reproductive tract toward the ampulla.',
        examTip: 'Fertilization in humans normally occurs in the ampullary region of the fallopian tube.',
        focusOffset: [2.4, 0.2, 2.4]
      }
    ]
  },
  {
    id: 'plasmid',
    grade: '12',
    title: 'pBR322 Plasmid Vector',
    shortTitle: 'pBR322 Plasmid',
    chapterTag: 'Ch. Biotechnology',
    subtitle: 'Circular DNA vector with marker genes, ori & restriction sites',
    defaultCamera: { pos: [0.0, 1.4, 7.6], target: [0, 0, 0] },
    shadowY: -2.6,
    parts: [
      {
        id: 'ori',
        name: 'Origin of Replication (ori)',
        shortLabel: 'ori Site',
        category: 'Copy Number Control',
        color: '#E9C46A',
        structure: 'Specific nucleotide sequence on the plasmid ring where DNA replication begins.',
        function: 'Enables independent plasmid replication inside E. coli and controls copy number of cloned genes.',
        examTip: 'To obtain high copies of foreign DNA, clone it into a plasmid with a high-copy ori.',
        focusOffset: [0.0, -2.0, 2.4]
      },
      {
        id: 'ampr',
        name: 'Ampicillin Resistance (ampᴿ)',
        shortLabel: 'ampᴿ Gene',
        category: 'Selectable Marker',
        color: '#E07A5F',
        structure: 'Functional selectable marker gene arc carrying internal restriction sites PstI and PvuI.',
        function: 'Allows scientists to select transformed bacteria on ampicillin agar and spot insertional inactivation.',
        examTip: 'Ligating foreign DNA into PstI/PvuI inactivates ampᴿ while leaving tetᴿ active.',
        focusOffset: [-2.0, 0.6, 2.4]
      },
      {
        id: 'tetr',
        name: 'Tetracycline Resistance (tetᴿ)',
        shortLabel: 'tetᴿ Gene',
        category: 'Selectable Marker',
        color: '#5A8FBD',
        structure: 'Selectable marker gene arc containing key cloning restriction sites BamHI and SalI.',
        function: 'Provides resistance against tetracycline; classic site for replica-plating screening of recombinants.',
        examTip: 'CBSE classic: Foreign DNA ligated at BamHI disrupts tetracycline resistance (insertional inactivation).',
        focusOffset: [2.0, 0.5, 2.4]
      },
      {
        id: 'rop',
        name: 'rop Coding Region',
        shortLabel: 'rop Gene',
        category: 'Replication Regulator',
        color: '#84B09A',
        structure: 'Regulatory gene segment containing the PvuII restriction site opposite the antibiotic markers.',
        function: 'Encodes proteins directly involved in regulating plasmid replication inside the bacterial host.',
        examTip: 'Always remember the pBR322 label positions: ampᴿ, tetᴿ, ori, rop.',
        focusOffset: [1.3, -1.5, 2.4]
      },
      {
        id: 'restriction',
        name: 'Restriction Sites (EcoRI, HindIII, BamHI)',
        shortLabel: 'Restriction Sites',
        category: 'Cloning Cuts',
        color: '#D4A373',
        structure: 'Color-coded marker beacons pinpointing exact palindromic enzyme recognition loci around the circular backbone.',
        function: 'Allow restriction endonucleases to slice the vector cleanly with sticky ends for ligating foreign DNA.',
        examTip: 'pBR322 carries unique recognition sites for EcoRI, ClaI, HindIII, BamHI, SalI, PvuI, PstI, and PvuII.',
        focusOffset: [0.0, 2.0, 2.4]
      }
    ]
  },
  ...CLASS_11_NEW_MODELS,
  ...NEW_MODELS
];

export const MODELS_BY_GRADE: Record<GradeLevel, BioModelSpec[]> = {
  '10': BIO_MODELS.filter((m) => m.grade === '10'),
  '11': CLASS_11_UNIT_MODEL_GROUPS.flatMap((group) =>
    group.items.map((item) => {
      const base = BIO_MODELS.find((m) => m.id === item.id) ?? BIO_MODELS[0];
      return {
        ...base,
        shortTitle: item.label,
        chapterTag: `${group.unit} · ${item.chapterTag}`,
      };
    })
  ),
  '12': BIO_MODELS.filter((m) => m.grade === '12')
};

export function getModelSpec(id: ModelId): BioModelSpec {
  return BIO_MODELS.find((m) => m.id === id) ?? BIO_MODELS[0];
}
