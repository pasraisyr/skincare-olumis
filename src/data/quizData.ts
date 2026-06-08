import { productsData } from './skincareData';
import type { Product } from './skincareData';

export interface QuizOption {
  value: string;
  title: string;
  desc: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  stepIndicator: string;
  field: 'skinType' | 'skinConcern';
  options: QuizOption[];
}

export interface Recommendation {
  title: string;
  desc: string;
  steps: { step: string; product: Product }[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What is your current skin type?",
    stepIndicator: "Step 1 of 2",
    field: 'skinType',
    options: [
      { value: 'Dry', title: "Dry / Dehydrated", desc: "Feels tight, shows fine lines, needs oil & water." },
      { value: 'Oily', title: "Oily / Acne-Prone", desc: "Shiny t-zone, visible pores, prone to congestion." },
      { value: 'Combination', title: "Combination", desc: "Oily in the center, drier or normal on the cheeks." },
      { value: 'Sensitive', title: "Sensitive", desc: "Easily irritated, prone to redness and burning." }
    ]
  },
  {
    id: 2,
    question: "Select your primary skin concern.",
    stepIndicator: "Step 2 of 2",
    field: 'skinConcern',
    options: [
      { value: 'Dullness', title: "Dull / Uneven Tone", desc: "Lacks vibrancy and natural radiance." },
      { value: 'Dehydration', title: "Dehydration / Flaking", desc: "Needs deeply locked-in cellular hydration." },
      { value: 'Aging', title: "Fine Lines & Elasticity", desc: "Wants firming peptides and youth regeneration." },
      { value: 'Congestion', title: "Enlarged Pores / Shine", desc: "Needs clean pores and oil balancing." }
    ]
  }
];

export const getQuizRecommendation = (skinType: string, skinConcern: string): Recommendation => {
  if (skinConcern === 'Dullness') {
    return {
      title: "Luminous Radiance Routine",
      desc: "Designed specifically to tackle dullness and uneven tone, this two-step routine uses French pink clay and white truffle to immediately revive your skin's natural glow.",
      steps: [
        { step: "Step 1: Cleanse", product: productsData[1] }, // Crystal Glow Mask
        { step: "Step 2: Treat", product: productsData[0] },   // Brightening Face Serum
      ],
    };
  } else if (skinConcern === 'Dehydration' || skinType === 'Dry') {
    return {
      title: "Intense Moisture Infusion",
      desc: "For dry, thirsty skin, this combination delivers layered hydration. The white truffle serum locks in hydration, while the peptide cream seals the barrier with a satin-smooth finish.",
      steps: [
        { step: "Step 1: Treat", product: productsData[0] },   // Brightening Face Serum
        { step: "Step 2: Moisture", product: productsData[3] }, // Intensive Depigmentation Cream
      ],
    };
  } else if (skinConcern === 'Aging') {
    return {
      title: "Gold & Peptide Firming Routine",
      desc: "Targeting fine lines and loss of elasticity. Our Champagne Peptide cream builds structure, while the 24K Golden Elixir oil locks in nutrients and provides a premium luminous finish.",
      steps: [
        { step: "Step 1: Moisturize & Firm", product: productsData[2] }, // GHK Anti-Aging Serum
        { step: "Step 2: Lock-in & Glow", product: productsData[5] },   // PDRN Glow Serum
      ],
    };
  } else {
    // Congestion / Oily / Sensitive
    return {
      title: "Purifying & Balancing Routine",
      desc: "A balancing combination that uses French pink clay to clear pores, and a lightweight facial oil to nourish and balance sebum levels without clogging pores.",
      steps: [
        { step: "Step 1: Purify & Cleanse", product: productsData[1] }, // Crystal Glow Mask
        { step: "Step 2: Nourish & Balance", product: productsData[4] }, // Niacinamide Brightening Serum
      ],
    };
  }
};
