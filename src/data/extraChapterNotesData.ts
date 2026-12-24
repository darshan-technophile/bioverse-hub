import { IllustratedChapterNote } from './chapterNotesData';

/**
 * Illustrated notes for the chapters in extraChaptersData.ts, grounded in
 * the rationalised NCERT textbooks (Reprint 2026-27).
 */
export const EXTRA_CHAPTER_NOTES: Record<string, IllustratedChapterNote> = {
  'c10-environment': {
    chapterId: 'c10-environment',
    diagramTitle: 'Trophic Levels & Energy Flow Pyramid',
    diagramCaption: 'Energy shrinks roughly tenfold at every step up the food chain, which is why top carnivores are few.',
    keyTakeaways: [
      'Green plants capture only about 1% of the sunlight falling on them and convert it into food energy.',
      'About 10% of energy passes to the next trophic level; the rest is lost as heat, movement and life processes.',
      'Ozone (O3) high in the atmosphere absorbs harmful ultraviolet radiation, and CFCs from refrigerators and air conditioners destroy it.',
      'Non-biodegradable substances like plastic and pesticides persist in the environment and concentrate along food chains.',
    ],
    comparison: {
      title: 'Biodegradable vs Non-biodegradable',
      headers: ['Feature', 'Biodegradable', 'Non-biodegradable'],
      rows: [
        ['Breakdown', 'Decomposed by bacteria and fungi', 'Not broken down by decomposers'],
        ['Examples', 'Vegetable peels, paper, wood', 'Plastic, glass, DDT, metal cans'],
        ['Effect', 'Returns nutrients to soil', 'Persists and accumulates in food chains'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c10en-1',
        marks: '2 Marks',
        prompt: 'If producers in a food chain have 10,000 J of energy, how much reaches the top carnivore in a four-level chain?',
        answer: 'Applying the 10% law at each transfer: herbivores get 1,000 J, small carnivores 100 J and the top carnivore only 10 J.',
      },
      {
        id: 'sc-c10en-2',
        marks: '2 Marks',
        prompt: 'Why is the ozone layer important, and which chemicals deplete it?',
        answer: 'Ozone in the upper atmosphere shields Earth from harmful ultraviolet radiation. Chlorofluorocarbons (CFCs) used in refrigerators and air conditioners react with and deplete it.',
      },
      {
        id: 'sc-c10en-3',
        marks: '1 Mark',
        prompt: 'Name the organisms that break down dead plants and animals into simple substances.',
        answer: 'Decomposers, mainly bacteria and fungi, break down dead organisms and waste into simple inorganic substances.',
      },
    ],
  },
  'c12-human-repro': {
    chapterId: 'c12-human-repro',
    diagramTitle: 'Menstrual Cycle Hormone Schematic',
    diagramCaption: 'FSH grows the follicle, the LH surge triggers ovulation near day 14, and progesterone from the corpus luteum maintains the endometrium.',
    keyTakeaways: [
      'Spermatogenesis runs continuously from puberty in seminiferous tubules, while oogenesis begins before birth and arrests in prophase I.',
      'The LH surge around the 14th day of the cycle causes ovulation; the ruptured Graafian follicle becomes the corpus luteum.',
      'Fertilisation occurs in the ampullary region of the fallopian tube, and the blastocyst implants in the endometrium.',
      'The placenta acts as an endocrine tissue, secreting hCG, hPL, oestrogens and progesterone to maintain pregnancy.',
    ],
    comparison: {
      title: 'Spermatogenesis vs Oogenesis',
      headers: ['Feature', 'Spermatogenesis', 'Oogenesis'],
      rows: [
        ['Site', 'Seminiferous tubules of testes', 'Ovarian follicles'],
        ['Timing', 'Starts at puberty, continuous', 'Starts before birth, cyclic'],
        ['Products', 'Four functional spermatids', 'One ovum and polar bodies'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12hr-1',
        marks: '2 Marks',
        prompt: 'What triggers ovulation, and what happens to the ruptured follicle afterwards?',
        answer: 'A rapid secretion of LH (LH surge) around the 14th day ruptures the Graafian follicle and releases the ovum. The remaining follicle transforms into the corpus luteum, which secretes progesterone.',
      },
      {
        id: 'sc-c12hr-2',
        marks: '2 Marks',
        prompt: 'Where does fertilisation occur in humans, and where does the embryo implant?',
        answer: 'Fertilisation occurs in the ampullary region of the fallopian tube. The resulting blastocyst travels to the uterus and implants in the endometrium.',
      },
      {
        id: 'sc-c12hr-3',
        marks: '1 Mark',
        prompt: 'Which hormone is essential for maintenance of the endometrium during pregnancy?',
        answer: 'Progesterone, first from the corpus luteum and later from the placenta, maintains the endometrium.',
      },
    ],
  },
  'c12-repro-health': {
    chapterId: 'c12-repro-health',
    diagramTitle: 'Contraceptive Methods Overview Chart',
    diagramCaption: 'Methods range from natural and barrier to IUDs, pills and surgical blocks; only barrier methods also guard against STIs.',
    keyTakeaways: [
      'India population rose from about 350 million at independence to over a billion by 2000, though the 2011 census growth rate fell below 2 per cent.',
      'Copper-releasing IUDs increase phagocytosis of sperms and suppress sperm motility; hormone-releasing IUDs also make the uterus unsuitable for implantation.',
      'MTP is considered relatively safe in the first trimester, up to 12 weeks, and is legalised in India under strict conditions.',
      'Most STIs are curable if detected early, except hepatitis-B, genital herpes and HIV infections.',
    ],
    comparison: {
      title: 'ZIFT vs IUT',
      headers: ['Feature', 'ZIFT', 'IUT'],
      rows: [
        ['What is transferred', 'Zygote or early embryo (up to 8 blastomeres)', 'Embryo with more than 8 blastomeres'],
        ['Transferred into', 'Fallopian tube', 'Uterus'],
        ['Full form', 'Zygote intra fallopian transfer', 'Intra uterine transfer'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12rh-1',
        marks: '2 Marks',
        prompt: 'How do copper-releasing IUDs prevent pregnancy?',
        answer: 'Cu ions released by the IUD suppress sperm motility and fertilising capacity, and increase phagocytosis of sperms within the uterus.',
      },
      {
        id: 'sc-c12rh-2',
        marks: '2 Marks',
        prompt: 'Why are barrier methods recommended in addition to contraception for STI protection?',
        answer: 'Condoms physically block exchange of body fluids during coitus, so they protect against sexually transmitted infections as well as pregnancy, unlike pills or IUDs.',
      },
      {
        id: 'sc-c12rh-3',
        marks: '1 Mark',
        prompt: 'Name the non-steroidal oral contraceptive pill developed in India.',
        answer: 'Saheli, a once-a-week pill with very few side effects and high contraceptive value.',
      },
    ],
  },
  'c12-inheritance': {
    chapterId: 'c12-inheritance',
    diagramTitle: 'Dihybrid Cross Punnett Square',
    diagramCaption: 'Independent assortment of two gene pairs gives the classic 9:3:3:1 phenotypic ratio in the F2 generation.',
    keyTakeaways: [
      'A monohybrid cross gives F2 phenotypic ratio 3:1 and genotypic ratio 1:2:1; a dihybrid cross gives 9:3:3:1.',
      'Snapdragon flower colour shows incomplete dominance, while ABO blood grouping shows co-dominance with multiple alleles.',
      'In humans the father determines the sex of the child: X-bearing sperm produces a girl, Y-bearing sperm a boy.',
      'Down syndrome is trisomy of chromosome 21; Klinefelter syndrome is XXY and Turner syndrome is XO.',
    ],
    comparison: {
      title: 'Incomplete Dominance vs Co-dominance',
      headers: ['Feature', 'Incomplete Dominance', 'Co-dominance'],
      rows: [
        ['Heterozygote', 'Intermediate phenotype (pink flowers)', 'Both traits expressed (AB blood group)'],
        ['F2 ratio', '1:2:1 phenotypic and genotypic', 'Both alleles detectable in heterozygote'],
        ['Example', 'Snapdragon flower colour', 'ABO blood groups (IA and IB)'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12pi-1',
        marks: '3 Marks',
        prompt: 'A red-flowered snapdragon is crossed with a white-flowered one. Give the F1 and F2 phenotypes with ratios and name the phenomenon.',
        answer: 'All F1 plants are pink. Selfing the F1 gives red : pink : white in the ratio 1:2:1 in F2. This is incomplete dominance, where neither allele is fully dominant.',
      },
      {
        id: 'sc-c12pi-2',
        marks: '2 Marks',
        prompt: 'Why do males suffer from haemophilia more often than females?',
        answer: 'Haemophilia is a sex-linked recessive disorder on the X chromosome. A male needs only one defective allele to be affected, while a female needs it on both X chromosomes.',
      },
      {
        id: 'sc-c12pi-3',
        marks: '1 Mark',
        prompt: 'Which chromosomal disorder results from trisomy of chromosome 21?',
        answer: 'Down syndrome, caused by an extra copy of chromosome 21.',
      },
    ],
  },
  'c12-evolution': {
    chapterId: 'c12-evolution',
    diagramTitle: 'Human Evolution Timeline',
    diagramCaption: 'From Dryopithecus about 15 mya through Homo erectus to modern Homo sapiens, brain size and bipedalism increased together.',
    keyTakeaways: [
      'The Miller experiment produced amino acids from methane, ammonia, hydrogen and water vapour, supporting chemical evolution.',
      'Homologous organs indicate common ancestry and divergent evolution; analogous organs indicate convergent evolution.',
      'Hardy-Weinberg equilibrium (p² + 2pq + q² = 1) is disturbed by gene flow, genetic drift, mutation, recombination and natural selection.',
      'Dinosaurs vanished about 65 mya, and Homo erectus, with a brain of about 900 cc, probably ate meat.',
    ],
    comparison: {
      title: 'Homologous vs Analogous Organs',
      headers: ['Feature', 'Homologous', 'Analogous'],
      rows: [
        ['Similarity', 'Same structure and origin', 'Same function, different origin'],
        ['Evolution type', 'Divergent evolution', 'Convergent evolution'],
        ['Example', 'Forelimbs of whale, bat, cheetah and human', 'Wings of insect and bird'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12ev-1',
        marks: '2 Marks',
        prompt: 'State the Hardy-Weinberg principle in equation form.',
        answer: 'In a stable population allele frequencies remain constant generation after generation, expressed as p² + 2pq + q² = 1, where p and q are allele frequencies.',
      },
      {
        id: 'sc-c12ev-2',
        marks: '2 Marks',
        prompt: 'How did industrial melanism in peppered moths support natural selection?',
        answer: 'After industrialisation, dark-winged moths survived better on soot-covered trees while white moths were picked off by predators, shifting the population towards dark forms by selection.',
      },
      {
        id: 'sc-c12ev-3',
        marks: '1 Mark',
        prompt: 'Which experiment simulated conditions of primitive Earth to form amino acids?',
        answer: 'The Miller (Urey-Miller) experiment, using methane, ammonia, hydrogen and water vapour with electric discharge.',
      },
    ],
  },
  'c12-human-health': {
    chapterId: 'c12-human-health',
    diagramTitle: 'Antibody H2L2 Structure',
    diagramCaption: 'Two heavy and two light chains form the Y-shaped antibody, with antigen-binding sites at the tips of the arms.',
    keyTakeaways: [
      'Plasmodium, spread by female Anopheles mosquitoes, causes malaria; P. falciparum infection is the most serious and can be fatal.',
      'Innate immunity uses physical, physiological, cellular and cytokine barriers, with interferons protecting uninfected cells from viruses.',
      'B-lymphocytes produce antibodies for humoral immunity while T-lymphocytes mediate cell-mediated immunity.',
      'HIV destroys helper T-lymphocytes, collapsing immunity; ELISA is the widely used diagnostic test for AIDS.',
    ],
    comparison: {
      title: 'Active vs Passive Immunity',
      headers: ['Feature', 'Active Immunity', 'Passive Immunity'],
      rows: [
        ['Antibodies', 'Produced by own body', 'Readymade antibodies given'],
        ['Speed and memory', 'Slow first response, has memory', 'Immediate, no memory'],
        ['Example', 'Vaccination, natural infection', 'Antivenom, colostrum IgA'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12hh-1',
        marks: '2 Marks',
        prompt: 'Why does a second encounter with the same pathogen produce a stronger immune response?',
        answer: 'The first encounter generates memory B and T cells. On re-encounter these respond rapidly and massively, producing a heightened secondary response.',
      },
      {
        id: 'sc-c12hh-2',
        marks: '2 Marks',
        prompt: 'Name the primary lymphoid organs and state their role.',
        answer: 'Bone marrow and thymus are the primary lymphoid organs, where immature lymphocytes differentiate into antigen-sensitive lymphocytes.',
      },
      {
        id: 'sc-c12hh-3',
        marks: '1 Mark',
        prompt: 'Which test confirms typhoid fever?',
        answer: 'The Widal test confirms typhoid, caused by Salmonella typhi.',
      },
    ],
  },
  'c12-microbes': {
    chapterId: 'c12-microbes',
    diagramTitle: 'Sewage Treatment Flow Schematic',
    diagramCaption: 'Primary settling removes solids, then aerobic flocs in the aeration tank consume organic matter and bring BOD down.',
    keyTakeaways: [
      'Lactobacillus curdles milk and improves its nutritional quality by increasing vitamin B12.',
      'Cyclosporin A from Trichoderma polysporum is used as an immunosuppressive agent in organ-transplant patients.',
      'BOD measures organic matter in water; greater BOD means greater polluting potential, so sewage is treated till BOD falls.',
      'Methanogens such as Methanobacterium produce methane-rich biogas from cellulosic material in anaerobic sludge digesters.',
    ],
    comparison: {
      title: 'Primary vs Secondary Sewage Treatment',
      headers: ['Feature', 'Primary Treatment', 'Secondary Treatment'],
      rows: [
        ['Nature', 'Physical: filtration and sedimentation', 'Biological: microbial activity'],
        ['Removes', 'Floating debris and grit; primary sludge settles', 'Organic matter consumed by aerobic flocs'],
        ['Key output', 'Primary effluent', 'Reduced BOD effluent and activated sludge'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12mi-1',
        marks: '2 Marks',
        prompt: 'What is BOD and why is it measured in sewage treatment?',
        answer: 'Biochemical oxygen demand is the oxygen microbes would consume to oxidise organic matter in water. It indirectly measures organic pollution, so effluent is treated until BOD is significantly reduced.',
      },
      {
        id: 'sc-c12mi-2',
        marks: '2 Marks',
        prompt: 'Name two biofertilisers and how they enrich soil.',
        answer: 'Rhizobium fixes atmospheric nitrogen in legume root nodules, and cyanobacteria such as Nostoc and Anabaena fix nitrogen in paddy fields, enriching soil fertility.',
      },
      {
        id: 'sc-c12mi-3',
        marks: '1 Mark',
        prompt: 'Which bacterium produces the large holes in Swiss cheese?',
        answer: 'Propionibacterium sharmanii, whose CO2 production forms the large holes.',
      },
    ],
  },
  'c12-biotech-apps': {
    chapterId: 'c12-biotech-apps',
    diagramTitle: 'Bt Toxin Activation Pathway',
    diagramCaption: 'Inactive Bt protoxin becomes active only in the alkaline insect gut, punching pores in midgut cells.',
    keyTakeaways: [
      'Bt toxin is an inactive protoxin in Bacillus thuringiensis and activates in the alkaline pH of the insect gut.',
      'cryIAc and cryIIAb genes control cotton bollworms, while cryIAb controls corn borer.',
      'RNA interference silences specific mRNA and was used to protect tobacco plants from the nematode Meloidogyne incognita.',
      'The first clinical gene therapy treated ADA deficiency by introducing functional ADA cDNA into lymphocytes via a retroviral vector.',
    ],
    comparison: {
      title: 'Bt Cotton vs RNAi Tobacco',
      headers: ['Feature', 'Bt Cotton', 'RNAi Tobacco'],
      rows: [
        ['Target pest', 'Cotton bollworms (insect larvae)', 'Root-knot nematode Meloidogyne incognita'],
        ['Mechanism', 'cry toxin pores in insect midgut', 'dsRNA silences nematode mRNA'],
        ['Gene source', 'Bacillus thuringiensis cry genes', 'Nematode-specific genes in host plant'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12ba-1',
        marks: '2 Marks',
        prompt: 'Why does Bt toxin kill bollworm larvae but not the bacterium producing it?',
        answer: 'The toxin exists as an inactive protoxin in the bacterium. It becomes active only in the alkaline gut of the insect, where it forms pores in midgut cells and kills the larva.',
      },
      {
        id: 'sc-c12ba-2',
        marks: '2 Marks',
        prompt: 'How is human insulin produced commercially by recombinant DNA technology?',
        answer: 'Genes for insulin A and B chains are introduced separately into E. coli plasmids, the chains are produced and extracted, then joined by disulphide bonds to form mature insulin (Humulin).',
      },
      {
        id: 'sc-c12ba-3',
        marks: '1 Mark',
        prompt: 'Which body in India decides the validity of GM research and safety of introducing GM organisms for public services?',
        answer: 'The Genetic Engineering Approval Committee (GEAC).',
      },
    ],
  },
  'c12-organisms-populations': {
    chapterId: 'c12-organisms-populations',
    diagramTitle: 'Logistic Growth Curve with Carrying Capacity',
    diagramCaption: 'With limited resources, population growth slows as it approaches carrying capacity K, giving the S-shaped curve.',
    keyTakeaways: [
      'Organisms respond to abiotic stress by regulating, conforming, migrating or suspending activity through hibernation, aestivation or diapause.',
      'Exponential growth (dN/dt = rN) occurs with unlimited resources; logistic growth levels off at carrying capacity K.',
      'Age pyramids are expanding, stable or declining depending on the proportion of pre-reproductive individuals.',
      'Competition is (-/-), predation and parasitism are (+/-), commensalism is (+/0) and amensalism is (-/0).',
    ],
    comparison: {
      title: 'Exponential vs Logistic Growth',
      headers: ['Feature', 'Exponential', 'Logistic'],
      rows: [
        ['Resources', 'Unlimited', 'Limited'],
        ['Curve shape', 'J-shaped', 'S-shaped (sigmoid)'],
        ['Equation', 'dN/dt = rN', 'dN/dt = rN[(K-N)/K]'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12op-1',
        marks: '2 Marks',
        prompt: 'Write the logistic growth equation and define K.',
        answer: 'dN/dt = rN[(K-N)/K], where N is population density, r is intrinsic rate of natural increase and K is carrying capacity, the maximum population the habitat can sustain.',
      },
      {
        id: 'sc-c12op-2',
        marks: '2 Marks',
        prompt: 'Give one example each of mutualism and commensalism from NCERT.',
        answer: 'Lichens, an association of fungus and photosynthetic algae or cyanobacteria, show mutualism. An orchid growing on a mango tree branch shows commensalism.',
      },
      {
        id: 'sc-c12op-3',
        marks: '1 Mark',
        prompt: 'What does a triangular, expanding age pyramid indicate?',
        answer: 'A growing population, with a large proportion of pre-reproductive individuals.',
      },
    ],
  },
  'c12-ecosystem': {
    chapterId: 'c12-ecosystem',
    diagramTitle: 'Ecological Pyramids of Number, Biomass and Energy',
    diagramCaption: 'The energy pyramid is always upright because energy is lost as heat at every trophic transfer.',
    keyTakeaways: [
      'GPP minus respiration losses equals NPP (GPP - R = NPP), the biomass available to heterotrophs.',
      'Annual net primary productivity of the biosphere is about 170 billion tons dry weight, with oceans contributing only about 55 billion tons.',
      'Decomposition proceeds through fragmentation, leaching, catabolism, humification and mineralisation, fastest in warm, moist conditions.',
      'Energy flow is unidirectional and obeys the 10% law, while nutrients cycle between biotic and abiotic components.',
    ],
    comparison: {
      title: 'GPP vs NPP',
      headers: ['Feature', 'GPP', 'NPP'],
      rows: [
        ['Meaning', 'Total organic matter produced in photosynthesis', 'GPP minus respiration losses'],
        ['Relation', 'Gross primary productivity', 'GPP - R = NPP'],
        ['Availability', 'Partly used by plants themselves', 'Available to herbivores and decomposers'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12ec-1',
        marks: '2 Marks',
        prompt: 'Why is the pyramid of energy always upright?',
        answer: 'Energy is lost as heat at each trophic transfer and only about 10% passes to the next level, so energy content always decreases from producers upwards.',
      },
      {
        id: 'sc-c12ec-2',
        marks: '2 Marks',
        prompt: 'Name the steps of decomposition in order.',
        answer: 'Fragmentation, leaching, catabolism, humification and mineralisation, carried out by detritivores and decomposer microbes.',
      },
      {
        id: 'sc-c12ec-3',
        marks: '1 Mark',
        prompt: 'Which food chain begins with dead organic matter?',
        answer: 'The detritus food chain (DFC), which starts with dead plant and animal remains.',
      },
    ],
  },
  'c12-biodiversity': {
    chapterId: 'c12-biodiversity',
    diagramTitle: 'Species Richness from Poles to Tropics',
    diagramCaption: 'Species diversity increases from the poles towards the equator, peaking in tropical rain forests.',
    keyTakeaways: [
      'India holds over 50,000 genetically different strains of rice, an example of genetic diversity within one species.',
      'Species described so far number slightly more than 1.5 million, with richness highest in the tropics.',
      'The Evil Quartet causing biodiversity loss is habitat loss and fragmentation, over-exploitation, alien species invasion and co-extinction.',
      'In-situ conservation protects species on site in national parks, sanctuaries and hotspots; ex-situ protects them off site in zoos, seed banks and cryopreservation.',
    ],
    comparison: {
      title: 'In-situ vs Ex-situ Conservation',
      headers: ['Feature', 'In-situ', 'Ex-situ'],
      rows: [
        ['Where', 'Natural habitat (on site)', 'Outside habitat (off site)'],
        ['Examples', 'National parks, sanctuaries, biosphere reserves', 'Zoos, botanical gardens, seed banks'],
        ['Protects', 'Whole ecosystem and its species', 'Threatened species under human care'],
      ],
    },
    selfChecks: [
      {
        id: 'sc-c12bd-1',
        marks: '2 Marks',
        prompt: 'What is the Evil Quartet of biodiversity loss?',
        answer: 'Habitat loss and fragmentation, over-exploitation, alien species invasion and co-extinction are the four major causes driving species to extinction.',
      },
      {
        id: 'sc-c12bd-2',
        marks: '2 Marks',
        prompt: 'Differentiate between in-situ and ex-situ conservation with examples.',
        answer: 'In-situ conservation protects species in their natural habitat, as in national parks and wildlife sanctuaries. Ex-situ conservation protects threatened species off site, as in zoos, seed banks and cryopreservation.',
      },
      {
        id: 'sc-c12bd-3',
        marks: '1 Mark',
        prompt: 'How many biodiversity hotspots are there in the world according to NCERT?',
        answer: '34 biodiversity hotspots, three of which cover the high biodiversity regions of India.',
      },
    ],
  },
};
