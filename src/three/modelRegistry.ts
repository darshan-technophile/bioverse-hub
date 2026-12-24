import { ModelId } from '../data/ncertModelsData';
import {
  buildBrain,
  buildFlowerLS,
  buildHeart,
  buildNephron,
  buildNeuron,
  buildRespiratorySystem
} from './buildClass10Models';
import {
  buildAnimalCell,
  buildBacterium,
  buildChloroplast,
  buildMitochondria,
  buildMitosis,
  buildPlantCell
} from './buildClass11Models';
import {
  buildAnatropousOvule,
  buildAntibody,
  buildBacteriophage,
  buildDNA,
  buildHumanSperm,
  buildPlasmidVector
} from './buildClass12Models';
import { buildDigestiveSystem, buildHumanEar } from './buildNewNcertModels';
import {
  buildBiomolecule,
  buildEndocrineSystem,
  buildFernThallus,
  buildStomata,
  buildSynovialJoint,
  buildVascularBundle
} from './buildClass11UnitsModels';
import {
  buildExcretorySystem,
  buildFemaleRepro10,
  buildLeafSection,
  buildMaleRepro10,
  buildReflexArc,
  buildTrophicPyramid
} from './buildClass10ExtraModels';
import {
  buildAntherTS,
  buildBioreactor,
  buildFemaleRepro12,
  buildLacOperon,
  buildMaleRepro12,
  buildNucleosome
} from './buildClass12ExtraModels';
import { BuiltBioModel } from './modelUtils';

export const MODEL_BUILDERS: Record<ModelId, () => BuiltBioModel> = {
  // Class 10
  heart: buildHeart,
  nephron: buildNephron,
  brain: buildBrain,
  neuron: buildNeuron,
  flower: buildFlowerLS,
  respiratory: buildRespiratorySystem,
  digestive: buildDigestiveSystem,
  'female-repro-10': buildFemaleRepro10,
  'male-repro-10': buildMaleRepro10,
  'reflex-arc': buildReflexArc,
  'excretory-system': buildExcretorySystem,
  'leaf-section': buildLeafSection,
  'trophic-pyramid': buildTrophicPyramid,

  // Class 11
  'animal-cell': buildAnimalCell,
  'plant-cell': buildPlantCell,
  bacterium: buildBacterium,
  'fern-thallus': buildFernThallus,
  'vascular-bundle': buildVascularBundle,
  mitochondria: buildMitochondria,
  chloroplast: buildChloroplast,
  biomolecule: buildBiomolecule,
  mitosis: buildMitosis,
  stomata: buildStomata,
  'synovial-joint': buildSynovialJoint,
  ear: buildHumanEar,
  'endocrine-system': buildEndocrineSystem,

  // Class 12
  dna: buildDNA,
  bacteriophage: buildBacteriophage,
  antibody: buildAntibody,
  ovule: buildAnatropousOvule,
  sperm: buildHumanSperm,
  plasmid: buildPlasmidVector,
  'female-repro-12': buildFemaleRepro12,
  'male-repro-12': buildMaleRepro12,
  'anther-ts': buildAntherTS,
  'lac-operon': buildLacOperon,
  nucleosome: buildNucleosome,
  bioreactor: buildBioreactor
};
