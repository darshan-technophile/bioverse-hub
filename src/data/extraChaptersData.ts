import { ChapterData } from './biologyData';

/**
 * Chapters added to complete full NCERT coverage: Class 10 Our Environment
 * and the Class 12 chapters not in the original set. Content grounded in
 * the rationalised NCERT textbooks (Reprint 2026-27).
 */
export const EXTRA_CHAPTERS: ChapterData[] = [
  {
    id: 'c10-environment',
    grade: '10',
    number: '10.5',
    title: 'Our Environment',
    summary: 'Food chains and webs, trophic levels and the 10% law of energy flow, ozone depletion, and managing the waste we generate.',
    reviewTime: '35 min review',
    keyTopics: ['Food Chains & Webs', '10% Law', 'Ozone Layer & CFCs', 'Waste Management'],
    resources: [
      {
        id: 'c10en-r1',
        title: 'Our Environment NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class10_Our_Environment_Notes.txt',
        content: `CLASS 10: OUR ENVIRONMENT\n==========================\n- Producers capture about 1% of sunlight energy falling on green plants and convert it to food energy.\n- Only about 10% of energy is transferred from one trophic level to the next; the rest is lost as heat and in life processes.\n- Food chains are generally limited to 3-4 trophic levels because so little energy remains beyond that.\n- Ozone (O3) in the upper atmosphere shields Earth from harmful UV radiation; CFCs from refrigerators and ACs deplete it.\n- Biodegradable substances are broken down by decomposers; non-biodegradable ones persist and can enter food chains.`
      },
      {
        id: 'c10en-r2',
        title: 'Food Chain & Trophic Levels Diagram Guide',
        type: 'Diagram Guide',
        pages: '1 diagram',
        filename: 'BioVerse_Class10_Food_Chain_Guide.txt',
        content: `[ ] Draw grass -> grasshopper -> frog -> snake and label producer, herbivore, small carnivore, top carnivore.\n[ ] Mark the energy available at each level if producers have 10,000 J (10% law).\n[ ] Show decomposers acting on dead organisms at every level.`
      },
      {
        id: 'c10en-r3',
        title: 'Our Environment Board PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class10_Environment_PYQs.txt',
        content: `1. Why are food chains generally limited to three or four trophic levels? Explain with the 10% law.\n2. What is ozone and how is it formed in the upper atmosphere? Name the chemicals that deplete it.`
      }
    ]
  },
  {
    id: 'c12-human-repro',
    grade: '12',
    number: '12.2',
    title: 'Human Reproduction',
    summary: 'Male and female reproductive systems, gametogenesis, the menstrual cycle, fertilisation, implantation and parturition.',
    reviewTime: '45 min review',
    keyTopics: ['Spermatogenesis & Oogenesis', 'Menstrual Cycle', 'Fertilisation', 'Implantation & Placenta'],
    resources: [
      {
        id: 'c12hr-r1',
        title: 'Human Reproduction NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Human_Reproduction_Notes.txt',
        content: `CLASS 12: HUMAN REPRODUCTION\n=============================\n- Spermatogenesis in seminiferous tubules: spermatogonia -> primary spermatocytes (meiosis I) -> secondary spermatocytes -> spermatids -> spermatozoa, nourished by Sertoli cells.\n- Oogenesis begins before birth; primary oocytes arrest in prophase I and complete meiosis only after fertilisation.\n- LH surge around the 14th day of the menstrual cycle triggers ovulation; the ruptured follicle becomes the corpus luteum secreting progesterone.\n- Fertilisation normally occurs in the ampullary region of the fallopian tube; the blastocyst implants in the endometrium.\n- Placenta secretes hCG, hPL, oestrogens and progesterone; oxytocin drives uterine contractions at parturition.`
      },
      {
        id: 'c12hr-r2',
        title: 'Reproductive Systems Labelling Guide',
        type: 'Diagram Guide',
        pages: '2 diagrams',
        filename: 'BioVerse_Class12_Human_Repro_Guide.txt',
        content: `[ ] Label testis, epididymis, vas deferens, seminal vesicle, prostate, bulbourethral gland and urethra (male system, Fig. 2.1b).\n[ ] Label ovary, infundibulum with fimbriae, ampulla, isthmus, uterus, cervix and vagina (female system, Fig. 2.3b).\n[ ] Label head, middle piece and tail of a sperm, with acrosome and mitochondria.`
      },
      {
        id: 'c12hr-r3',
        title: 'Human Reproduction PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Human_Repro_PYQs.txt',
        content: `1. Explain the hormonal control of the menstrual cycle, naming the roles of FSH, LH, oestrogen and progesterone.\n2. Draw a labelled diagram of a human sperm and state the function of the acrosome and middle piece.`
      }
    ]
  },
  {
    id: 'c12-repro-health',
    grade: '12',
    number: '12.3',
    title: 'Reproductive Health',
    summary: 'Population explosion, contraceptive methods, MTP, sexually transmitted infections and assisted reproductive technologies.',
    reviewTime: '40 min review',
    keyTopics: ['Contraception', 'MTP', 'STIs', 'ART: IVF, ZIFT, ICSI'],
    resources: [
      {
        id: 'c12rh-r1',
        title: 'Reproductive Health NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Reproductive_Health_Notes.txt',
        content: `CLASS 12: REPRODUCTIVE HEALTH\n==============================\n- India population was about 350 million at independence and crossed 1 billion by 2000; the 2011 census growth rate was less than 2 per cent.\n- Contraceptives: natural (periodic abstinence, withdrawal, lactational amenorrhoea), barrier (condoms, diaphragm), IUDs (CuT, LNG-20), oral pills (Saheli is non-steroidal), implants/injections, and surgical vasectomy/tubectomy.\n- MTP is considered relatively safe during the first trimester, up to 12 weeks of pregnancy.\n- STIs include gonorrhoea, syphilis, genital herpes, chlamydiasis, genital warts, trichomoniasis and HIV; most are curable except hepatitis-B, genital herpes and HIV.\n- ART: IVF with embryo transfer, ZIFT (zygote into fallopian tube), IUT (embryo into uterus), ICSI and artificial insemination.`
      },
      {
        id: 'c12rh-r2',
        title: 'Contraceptive Methods Chart Guide',
        type: 'Diagram Guide',
        pages: '1 diagram',
        filename: 'BioVerse_Class12_Contraception_Guide.txt',
        content: `[ ] Make a table of contraceptive categories with one example and mode of action each.\n[ ] Mark which methods also protect against STIs (barrier methods only).\n[ ] Note where vasectomy and tubectomy block gamete transport.`
      },
      {
        id: 'c12rh-r3',
        title: 'Reproductive Health PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Repro_Health_PYQs.txt',
        content: `1. Differentiate between ZIFT and IUT as assisted reproductive technologies.\n2. Why is lactational amenorrhoea an effective contraceptive only for a limited period after childbirth?`
      }
    ]
  },
  {
    id: 'c12-inheritance',
    grade: '12',
    number: '12.4',
    title: 'Principles of Inheritance and Variation',
    summary: 'Mendel laws, incomplete dominance and co-dominance, sex determination, linkage, pedigree analysis and genetic disorders.',
    reviewTime: '50 min review',
    keyTopics: ['Mendelian Ratios', 'Sex Determination', 'Linkage & Recombination', 'Genetic Disorders'],
    resources: [
      {
        id: 'c12pi-r1',
        title: 'Inheritance & Variation NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Inheritance_Notes.txt',
        content: `CLASS 12: PRINCIPLES OF INHERITANCE AND VARIATION\n==================================================\n- Monohybrid cross F2 phenotypic ratio 3:1, genotypic 1:2:1; dihybrid F2 phenotypic ratio 9:3:3:1.\n- Incomplete dominance (snapdragon flower colour) gives F2 ratio 1:2:1; ABO blood groups show co-dominance and multiple alleles.\n- Human sex is determined by the father: X-bearing sperm gives a girl, Y-bearing gives a boy; birds show ZW-ZZ with female heterogamety.\n- Morgan showed genes on the same chromosome tend to stay linked; recombination frequency maps gene distance.\n- Disorders: haemophilia and colour blindness (sex-linked recessive), sickle-cell anaemia (autosomal recessive), Down syndrome (trisomy of chromosome 21), Klinefelter (XXY) and Turner (XO) syndromes.`
      },
      {
        id: 'c12pi-r2',
        title: 'Punnett Square & Pedigree Guide',
        type: 'Diagram Guide',
        pages: '2 diagrams',
        filename: 'BioVerse_Class12_Punnett_Guide.txt',
        content: `[ ] Draw Punnett squares for monohybrid and dihybrid crosses and write both ratios.\n[ ] Draw a pedigree for an autosomal recessive trait and mark carriers.\n[ ] Show a cross between a colour-blind father and a carrier mother with expected children.`
      },
      {
        id: 'c12pi-r3',
        title: 'Inheritance PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Inheritance_PYQs.txt',
        content: `1. A cross between red and white snapdragon flowers gives pink F1. Explain with the F2 ratio.\n2. Why are haemophilia and colour blindness more common in males than in females?`
      }
    ]
  },
  {
    id: 'c12-evolution',
    grade: '12',
    number: '12.6',
    title: 'Evolution',
    summary: 'Origin of life, evidences for evolution, natural selection, Hardy-Weinberg equilibrium and human evolution.',
    reviewTime: '45 min review',
    keyTopics: ['Origin of Life', 'Natural Selection', 'Hardy-Weinberg', 'Human Evolution'],
    resources: [
      {
        id: 'c12ev-r1',
        title: 'Evolution NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Evolution_Notes.txt',
        content: `CLASS 12: EVOLUTION\n====================\n- Miller experiment showed amino acids could form from methane, ammonia, hydrogen and water vapour under electric discharge.\n- Homologous organs share ancestry (divergent evolution); analogous organs share function (convergent evolution).\n- Industrial melanism in peppered moths is natural selection in action, not Lamarckian inheritance.\n- Hardy-Weinberg: allele frequencies stay constant (p² + 2pq + q² = 1) unless disturbed by gene flow, genetic drift, mutation, recombination or natural selection.\n- Dinosaurs disappeared about 65 mya; Dryopithecus and Ramapithecus lived about 15 mya; Homo erectus had a brain capacity of about 900 cc.`
      },
      {
        id: 'c12ev-r2',
        title: 'Human Evolution Timeline Guide',
        type: 'Diagram Guide',
        pages: '1 diagram',
        filename: 'BioVerse_Class12_Evolution_Guide.txt',
        content: `[ ] Arrange Dryopithecus, Australopithecus, Homo habilis, Homo erectus, Neanderthal and Homo sapiens in order.\n[ ] Note brain capacity and one key feature against each.\n[ ] Mark where agriculture and settlements appear (about 10,000 years ago).`
      },
      {
        id: 'c12ev-r3',
        title: 'Evolution PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Evolution_PYQs.txt',
        content: `1. State the Hardy-Weinberg principle and list the five factors that disturb genetic equilibrium.\n2. How does industrial melanism support Darwin natural selection over Lamarck theory?`
      }
    ]
  },
  {
    id: 'c12-human-health',
    grade: '12',
    number: '12.7',
    title: 'Human Health and Disease',
    summary: 'Common diseases, innate and acquired immunity, AIDS, cancer, and drugs and alcohol abuse.',
    reviewTime: '45 min review',
    keyTopics: ['Pathogens & Diseases', 'Immunity & Vaccination', 'AIDS & Cancer', 'Drug Abuse'],
    resources: [
      {
        id: 'c12hh-r1',
        title: 'Human Health & Disease NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Human_Health_Notes.txt',
        content: `CLASS 12: HUMAN HEALTH AND DISEASE\n===================================\n- Typhoid (Salmonella typhi, Widal test), pneumonia (Streptococcus pneumoniae), malaria (Plasmodium, female Anopheles), amoebiasis, ascariasis, filariasis and ringworm are NCERT-listed diseases with their pathogens.\n- Innate immunity has physical, physiological, cellular and cytokine barriers; interferons are cytokine barriers against viruses.\n- Acquired immunity: B-lymphocytes give humoral immunity, T-lymphocytes give cell-mediated immunity; primary lymphoid organs are bone marrow and thymus.\n- HIV attacks helper T-lymphocytes; ELISA is the diagnostic test. Cancer cells lose contact inhibition and form tumours.\n- Opioids (morphine, heroin), cannabinoids (ganja, hashish) and coca alkaloids (cocaine) are commonly abused drugs.`
      },
      {
        id: 'c12hh-r2',
        title: 'Antibody Structure & Immune Response Guide',
        type: 'Diagram Guide',
        pages: '2 diagrams',
        filename: 'BioVerse_Class12_Immunity_Guide.txt',
        content: `[ ] Label heavy and light chains and antigen-binding sites on an antibody (H2L2).\n[ ] Sketch primary vs secondary immune response curves and mark memory cells.\n[ ] List disease, pathogen and mode of transmission in a table for typhoid, malaria and pneumonia.`
      },
      {
        id: 'c12hh-r3',
        title: 'Human Health PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Human_Health_PYQs.txt',
        content: `1. Differentiate between active and passive immunity with one example each.\n2. Explain how HIV destroys the immune system of an infected person.`
      }
    ]
  },
  {
    id: 'c12-microbes',
    grade: '12',
    number: '12.8',
    title: 'Microbes in Human Welfare',
    summary: 'Microbes in household and industrial products, sewage treatment, biogas and biocontrol agents.',
    reviewTime: '35 min review',
    keyTopics: ['Fermented Products', 'Sewage Treatment & BOD', 'Biogas', 'Biocontrol & Biofertilisers'],
    resources: [
      {
        id: 'c12mi-r1',
        title: 'Microbes in Human Welfare NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Microbes_Notes.txt',
        content: `CLASS 12: MICROBES IN HUMAN WELFARE\n====================================\n- Lactobacillus curdles milk; Saccharomyces cerevisiae ferments dough and produces ethanol; Propionibacterium sharmanii ripens Swiss cheese.\n- Penicillin from Penicillium notatum; cyclosporin A from Trichoderma polysporum is an immunosuppressant; statins from Monascus purpureus lower blood cholesterol.\n- Sewage treatment: primary filtration and sedimentation, then secondary treatment where aerobic microbes form flocs and reduce BOD.\n- Biogas is mainly methane produced by methanogens such as Methanobacterium acting on cellulosic material.\n- Biocontrol: Bacillus thuringiensis against insect larvae, Trichoderma against plant pathogens; biofertilisers include Rhizobium, Azospirillum, Azotobacter and cyanobacteria like Nostoc.`
      },
      {
        id: 'c12mi-r2',
        title: 'Sewage Treatment Plant Guide',
        type: 'Diagram Guide',
        pages: '1 diagram',
        filename: 'BioVerse_Class12_Sewage_Guide.txt',
        content: `[ ] Flow-chart primary treatment: filtration, sedimentation, primary sludge and effluent.\n[ ] Show aeration tank flocs consuming organic matter and BOD falling.\n[ ] Mark anaerobic sludge digester producing biogas (methane, CO2, H2S).`
      },
      {
        id: 'c12mi-r3',
        title: 'Microbes PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Microbes_PYQs.txt',
        content: `1. What is BOD? Why does BOD fall during secondary sewage treatment?\n2. Name the microbes and products: cyclosporin A, statins, and the gas in Swiss cheese holes.`
      }
    ]
  },
  {
    id: 'c12-biotech-apps',
    grade: '12',
    number: '12.10',
    title: 'Biotechnology and Its Applications',
    summary: 'Bt cotton and pest-resistant crops, insulin production, gene therapy, transgenic animals and ethical issues.',
    reviewTime: '40 min review',
    keyTopics: ['Bt Cotton cry Genes', 'Insulin & Gene Therapy', 'Transgenic Animals', 'GEAC & Ethics'],
    resources: [
      {
        id: 'c12ba-r1',
        title: 'Biotech Applications NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Biotech_Applications_Notes.txt',
        content: `CLASS 12: BIOTECHNOLOGY AND ITS APPLICATIONS\n=============================================\n- Bt toxin from Bacillus thuringiensis exists as inactive protoxin and activates in the alkaline gut of the insect; cryIAc and cryIIAb control cotton bollworms, cryIAb controls corn borer.\n- RNA interference (RNAi) silences specific mRNA; used to protect tobacco from the nematode Meloidogyne incognita.\n- Human insulin (Humulin) is produced by introducing A and B chain genes separately into E. coli plasmids and joining the chains by disulphide bonds.\n- First gene therapy corrected ADA deficiency using a functional ADA cDNA delivered by a retroviral vector into lymphocytes.\n- Transgenic animals test vaccine safety and chemical toxicity; Rosie the cow produced milk enriched with human alpha-lactalbumin. GEAC decides on GM research and public release.`
      },
      {
        id: 'c12ba-r2',
        title: 'Bt Cotton & RNAi Mechanism Guide',
        type: 'Diagram Guide',
        pages: '2 diagrams',
        filename: 'BioVerse_Class12_BtCotton_Guide.txt',
        content: `[ ] Show protoxin -> alkaline gut activation -> pores in midgut cells -> insect death.\n[ ] Flow-chart RNAi: dsRNA -> silencing of complementary mRNA -> nematode cannot survive.\n[ ] Note which cry gene matches cotton bollworm and corn borer.`
      },
      {
        id: 'c12ba-r3',
        title: 'Biotech Applications PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Biotech_Apps_PYQs.txt',
        content: `1. Why does Bt toxin not kill the Bacillus that produces it, but kills bollworm larvae?\n2. Explain the steps of gene therapy used to treat ADA deficiency.`
      }
    ]
  },
  {
    id: 'c12-organisms-populations',
    grade: '12',
    number: '12.11',
    title: 'Organisms and Populations',
    summary: 'Organism adaptations, population attributes and growth models, and species interactions from mutualism to competition.',
    reviewTime: '45 min review',
    keyTopics: ['Adaptations', 'Population Growth', 'Species Interactions', 'Carrying Capacity'],
    resources: [
      {
        id: 'c12op-r1',
        title: 'Organisms & Populations NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Organisms_Populations_Notes.txt',
        content: `CLASS 12: ORGANISMS AND POPULATIONS\n====================================\n- Responses to abiotic stress: regulate (homeostasis), conform, migrate, or suspend (hibernation, aestivation, diapause).\n- Population attributes: birth and death rates, sex ratio and age pyramids (expanding, stable, declining).\n- Exponential growth dN/dt = rN when resources are unlimited; logistic growth dN/dt = rN[(K-N)/K] levels at carrying capacity K.\n- Interactions: mutualism (+/+), competition (-/-), predation (+/-), parasitism (+/-), commensalism (+/0), amensalism (-/0).\n- Competitive exclusion (Gause) and resource partitioning explain how species avoid direct competition.`
      },
      {
        id: 'c12op-r2',
        title: 'Growth Curves & Age Pyramids Guide',
        type: 'Diagram Guide',
        pages: '2 diagrams',
        filename: 'BioVerse_Class12_Population_Guide.txt',
        content: `[ ] Sketch exponential (J-shaped) and logistic (S-shaped) growth curves, marking K.\n[ ] Draw expanding, stable and declining age pyramids.\n[ ] Table each species interaction with its + / - / 0 signs and one NCERT example.`
      },
      {
        id: 'c12op-r3',
        title: 'Organisms & Populations PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Populations_PYQs.txt',
        content: `1. Write the logistic growth equation and explain each symbol.\n2. Differentiate between mutualism and commensalism with one example each.`
      }
    ]
  },
  {
    id: 'c12-ecosystem',
    grade: '12',
    number: '12.12',
    title: 'Ecosystem',
    summary: 'Ecosystem structure and function, productivity, decomposition, energy flow and ecological pyramids.',
    reviewTime: '40 min review',
    keyTopics: ['GPP & NPP', 'Decomposition', 'Energy Flow', 'Ecological Pyramids'],
    resources: [
      {
        id: 'c12ec-r1',
        title: 'Ecosystem NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Ecosystem_Notes.txt',
        content: `CLASS 12: ECOSYSTEM\n====================\n- Gross primary productivity (GPP) minus respiration losses (R) gives net primary productivity: GPP - R = NPP.\n- Annual NPP of the whole biosphere is about 170 billion tons dry weight; oceans contribute only about 55 billion tons.\n- Decomposition steps: fragmentation, leaching, catabolism, humification and mineralisation; warm and moist conditions speed it up.\n- Energy flow is unidirectional and follows the 10% law; grazing and detritus food chains run through ecosystems.\n- Pyramid of energy is always upright; pyramid of biomass can be inverted in the sea, and pyramid of numbers inverted for a tree ecosystem.`
      },
      {
        id: 'c12ec-r2',
        title: 'Ecological Pyramids Guide',
        type: 'Diagram Guide',
        pages: '1 diagram',
        filename: 'BioVerse_Class12_Pyramids_Guide.txt',
        content: `[ ] Draw upright pyramids of number, biomass and energy for a grassland.\n[ ] Draw the inverted biomass pyramid of a pond and label phytoplankton at the base.\n[ ] Mark producers, herbivores and carnivores with trophic levels.`
      },
      {
        id: 'c12ec-r3',
        title: 'Ecosystem PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Ecosystem_PYQs.txt',
        content: `1. Define GPP and NPP. Why is NPP the biomass available to heterotrophs?\n2. Why is the pyramid of energy always upright while the pyramid of biomass may be inverted?`
      }
    ]
  },
  {
    id: 'c12-biodiversity',
    grade: '12',
    number: '12.13',
    title: 'Biodiversity and Conservation',
    summary: 'Levels and patterns of biodiversity, causes of loss, and in-situ and ex-situ conservation strategies.',
    reviewTime: '40 min review',
    keyTopics: ['Levels of Biodiversity', 'Evil Quartet', 'In-situ Conservation', 'Ex-situ Conservation'],
    resources: [
      {
        id: 'c12bd-r1',
        title: 'Biodiversity & Conservation NCERT Summary',
        type: 'Revision Notes',
        pages: '6 sections',
        filename: 'BioVerse_Class12_Biodiversity_Notes.txt',
        content: `CLASS 12: BIODIVERSITY AND CONSERVATION\n========================================\n- Biodiversity levels: genetic (over 50,000 rice strains in India; reserpine variation in Rauwolfia), species, and ecological.\n- Species described so far are slightly more than 1.5 million; species richness increases from poles to tropics.\n- The Evil Quartet of biodiversity loss: habitat loss and fragmentation, over-exploitation, alien species invasion, and co-extinction.\n- In-situ conservation protects species in their habitat: national parks, wildlife sanctuaries, biosphere reserves and biodiversity hotspots (34 worldwide).\n- Ex-situ conservation protects species off site: zoos, botanical gardens, seed banks, cryopreservation and tissue culture.`
      },
      {
        id: 'c12bd-r2',
        title: 'Conservation Strategies Chart Guide',
        type: 'Diagram Guide',
        pages: '1 diagram',
        filename: 'BioVerse_Class12_Conservation_Guide.txt',
        content: `[ ] Two-column chart: in-situ vs ex-situ with three examples each.\n[ ] List the Evil Quartet with one NCERT example per cause (Nile perch, water hyacinth, passenger pigeon).\n[ ] Note the three biodiversity hotspots covering India.`
      },
      {
        id: 'c12bd-r3',
        title: 'Biodiversity PYQs',
        type: 'Board & NEET PYQs',
        pages: '8 questions',
        filename: 'BioVerse_Class12_Biodiversity_PYQs.txt',
        content: `1. What is the Evil Quartet? Explain any two causes of biodiversity loss with examples.\n2. Differentiate between in-situ and ex-situ conservation with two examples each.`
      }
    ]
  }
];
